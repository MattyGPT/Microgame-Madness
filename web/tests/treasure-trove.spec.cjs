const {test,expect,openGame,leaveFullscreen}=require('./fixtures/game.cjs');
test.use({deterministicMusic:true});
test('Treasure Trove plays a full round with touch or mouse and exposes its theme in the jukebox',async({page,isMobile},info)=>{
  const errors=[];page.on('pageerror',error=>errors.push(error.message));
  await openGame(page);await leaveFullscreen(page);await page.locator('[data-game="treasure"]').click();
  await page.locator('#trove-next').click();
  await expect(page.locator('#trove-status')).toContainText('Follow this chest');
  await expect(page.locator('.trove-chest')).toHaveCount(3);await expect(page.locator('.trove-number')).toHaveCount(0);
  // Track the revealed chest through the actual shuffle by its stable DOM node.
  const target=await page.locator('.trove-chest.has-treasure').elementHandle();
  await expect(page.locator('#trove-status')).toContainText('Which chest',{timeout:15000});
  if(isMobile)await target.tap();else await target.click();
  await expect(page.locator('#trove-status')).toContainText('Treasure found');await expect(page.locator('#trove-best')).toHaveText('1');
  await page.locator('#treasure-room').screenshot({path:info.outputPath('treasure-trove.png')});
  await page.locator('#trove-next').click();await expect(page.locator('#trove-round')).toContainText('Round 2');
  await page.locator('#trove-pause').click();await expect(page.locator('#trove-status')).toContainText('Paused');
  const before=await page.evaluate(()=>treasureTrove.round.age);await page.evaluate(()=>treasureTrove.tick(performance.now()+2000));expect(await page.evaluate(()=>treasureTrove.round.age)).toBe(before);
  await page.evaluate(()=>selectGame('jukebox'));
  await expect(page.locator('[data-difficulty="treasure_trove"]')).toContainText('Gilded Tides');
  await page.reload();await expect(page.locator('#runtime-status')).toContainText('All games ready',{timeout:30000});await page.evaluate(()=>selectGame('treasure'));await expect(page.locator('#trove-best')).toHaveText('1');
  expect(errors).toEqual([]);
});
test('unaffordable shop items are gray and labeled Too Expensive, then update when funded; turtle tile is static',async({page})=>{
  await openGame(page);await leaveFullscreen(page);await page.evaluate(()=>selectGame('shop'));
  for(const [tab,grid] of [['#shop-customs-tab','#shop-grid'],['#shop-turtles-tab','#turtle-custom-grid'],['#shop-trails-tab','#trail-grid']]){
    await page.locator(tab).click();const button=page.locator(grid+' .custom-equip').first();await expect(button).toHaveText('Too Expensive');await expect(button).toHaveCSS('background-color','rgb(52, 58, 64)');
  }
  await page.evaluate(async()=>{await accountApp.ready;const owner=accountApp.controller.state().owner;await accountApp.store.mutate(owner,record=>{record.confirmed.shop.units=10000000;return accountApp.store.rebase(record);});await accountApp.controller.refreshLocal();accountApp.applyCurrent();});
  await expect(page.locator('#trail-grid .custom-equip').first()).toContainText('Buy');
  const animations=await page.locator('[data-game="turtles"]').evaluate(el=>el.getAnimations({subtree:true}).filter(a=>a.playState==='running').length);expect(animations).toBe(0);
});

test('shop chest and diamond colors persist and paint every chest in a voyage',async({page})=>{
 await openGame(page);await leaveFullscreen(page);
 await page.evaluate(async()=>{
  await accountApp.ready;
  const owner=accountApp.controller.state().owner;
  await accountApp.store.mutate(owner,r=>{r.confirmed.shop.units=30000;return accountApp.store.rebase(r);});
  await accountApp.controller.refreshLocal();accountApp.applyCurrent();
 });
 await page.locator('[data-game="shop"]').click();await page.locator('#shop-treasure-tab').click();
 for(const id of ['chest_cobalt','diamond_ruby']){
  if(id==='diamond_ruby')await page.getByRole('tab',{name:'Diamonds'}).click();
  const button=page.locator('[data-color="'+id+'"] button');
  await button.click();await expect(button).toHaveText('Equip');await button.click();
  await expect(button).toContainText('Equipped');
 }
 await expect(page.locator('#shop-balance')).toHaveText('0 Cubie Cash');
 await page.evaluate(()=>accountApp.settle());await page.reload();
 await page.locator('[data-game="treasure"]').click();await page.locator('#trove-next').click();
 await expect(page.locator('.trove-chest')).toHaveCount(3);
 for(const chest of await page.locator('.trove-chest').all()){
  await expect(chest.locator('path[fill*="--trove-wood"]')).toHaveCSS('fill','rgb(25, 49, 92)');
  await expect(chest.locator('path[fill*="--trove-gem"]')).toHaveCSS('fill','rgb(255, 130, 151)');
 }
});

test('Terrastrial Angel and Starheart material details carry from shop previews into a round',async({page})=>{
 await openGame(page);await leaveFullscreen(page);
 await page.evaluate(async()=>{
  await accountApp.ready;const owner=accountApp.controller.state().owner;
  await accountApp.store.mutate(owner,r=>{r.confirmed.shop.units=8000000;return accountApp.store.rebase(r);});
  await accountApp.controller.refreshLocal();accountApp.applyCurrent();
 });
 await page.locator('[data-game="shop"]').click();await page.locator('#shop-treasure-tab').click();
 const grid=page.locator('#shop-treasure-grid');
 await expect(grid.locator('[data-color^="chest_"]')).toHaveCount(25);
 await expect(grid.locator('[data-color^="diamond_"]')).toHaveCount(0);
 for(const id of ['chest_terrastrial','diamond_starheart']){
  if(id==='diamond_starheart'){
   await page.getByRole('tab',{name:'Chests'}).press('ArrowRight');
   await expect(page.getByRole('tab',{name:'Diamonds'})).toBeFocused();
   await expect(grid.locator('[data-color^="diamond_"]')).toHaveCount(25);
   await expect(grid.locator('[data-color^="chest_"]')).toHaveCount(0);
  }
  const button=grid.locator('[data-color="'+id+'"] button');
  await button.click();await expect(button).toHaveText('Equip');await button.click();await expect(button).toContainText('Equipped');
 }
 await page.getByRole('tab',{name:'Chests'}).click();
 const preview=grid.locator('[data-color="chest_terrastrial"] .trove-shop-preview');
 const detail=await preview.locator('svg').innerHTML();
 await expect(grid.locator('[data-color="chest_terrastrial"] .shop-price')).toHaveText('Owned');
 await page.locator('[data-game="treasure"]').click();await page.locator('#trove-next').click();
 await expect(page.locator('#treasure-room')).toHaveAttribute('data-chest-material','seraph');
 await expect(page.locator('#treasure-room')).toHaveAttribute('data-gem-material','starheart');
 for(const svg of await page.locator('.trove-chest svg').all())expect(await svg.innerHTML()).toBe(detail);
 await page.locator('#treasure-room').screenshot({path:test.info().outputPath('angel-voyage.png')});
});
