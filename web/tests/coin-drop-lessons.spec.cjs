const {test,expect,openGame}=require('./fixtures/game.cjs');
test.beforeEach(async({page})=>{await openGame(page);await page.locator('[data-game="nanolab"]').click();});
test('binary lesson teaches place values interactively without running timer or music',async({page},info)=>{
 await expect(page.locator('[data-nano-learn]')).toHaveCount(60);
 const before=await page.evaluate(()=>JSON.stringify(coinDropGame.p));
 await page.locator('#cd-lab-search').fill('binary');await page.locator('[data-nano-learn="nano_binary"]').click();
 await expect(page.locator('#cd-nano-lesson')).toHaveAttribute('open','');
 await expect(page.locator('.cd-lesson-answer')).toHaveText('1010 = 8 + 2 = 10');
 await page.locator('[data-bit="1"]').click();await expect(page.locator('.cd-lesson-answer')).toHaveText('1110 = 8 + 4 + 2 = 14');
 await page.evaluate(()=>coinDropGame.tickNano(40));expect(await page.evaluate(()=>({phase:coinDropGame.nano.phase,elapsed:coinDropGame.nano.elapsed,music:coinDropGame.nanoMusic?.playing??false}))).toEqual({phase:'ready',elapsed:0,music:false});
 await page.locator('.cd-nano').screenshot({path:info.outputPath('binary-lesson.png')});
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 await page.locator('#cd-nano-start').click();await expect(page.locator('#cd-nano-lesson')).toBeHidden();await expect(page.locator('#cd-nano-stage button')).toHaveCount(4);
 await page.locator('#cd-nano-skip').click();expect(await page.evaluate(()=>JSON.stringify(coinDropGame.p))).toBe(before);
});
test('Roman key and all other lessons are accessible before a test, but absent in campaign',async({page},info)=>{
 await page.locator('[data-nano-learn="nano_roman"]').click();await expect(page.locator('.cd-roman-key tbody tr')).toHaveCount(10);
 await expect(page.locator('.cd-roman-key')).toContainText('IV');await expect(page.locator('.cd-lesson-example')).toContainText('IX = 10 − 1 = 9');
 await page.locator('.cd-nano').screenshot({path:info.outputPath('roman-key.png')});await page.locator('#cd-nano-skip').click();
 const missing=await page.evaluate(()=>{const host=document.createElement('div'),missing=[];for(const game of CoinDrop.nanogames){CoinDropLessons.render(host,game);if(host.querySelectorAll('li').length!==2||!host.querySelector('.cd-lesson-example')?.textContent)missing.push(game.id);}return missing;});expect(missing).toEqual([]);
 await page.locator('[data-nano-test="nano_roman"]').click();await expect(page.locator('#cd-nano-lesson')).not.toHaveAttribute('open','');await page.locator('#cd-nano-lesson summary').click();await expect(page.locator('.cd-roman-key')).toBeVisible();await page.locator('#cd-nano-skip').click();
 await page.locator('[data-game="coindrop"]').click();await page.evaluate(()=>{const g=coinDropGame;g.drop();g.enterNano(g.coins[0],g.features.find(f=>f.type==='nano'));});await expect(page.locator('#cd-nano-lesson')).toBeHidden();
});

test('auto-start applies to practice, random games and retries, and keeps lessons untimed',async({page})=>{
 const toggle=page.getByRole('checkbox',{name:'Auto-start practice'});
 await expect(toggle).not.toBeChecked();
 await toggle.check();
 await page.reload();await page.locator('[data-game="nanolab"]').click();
 await expect(toggle).toBeChecked();
 await page.locator('[data-nano-learn="timing"]').click();
 await expect(page.locator('#cd-nano-lesson')).toHaveAttribute('open','');
 expect(await page.evaluate(()=>coinDropGame.nano.phase)).toBe('ready');
 await page.locator('#cd-nano-skip').click();
 await page.locator('[data-nano-test="timing"]').click();
 await expect(page.locator('#cd-nano-stop')).toBeVisible();
 await page.locator('#cd-nano-skip').click();
 await page.getByRole('button',{name:'Try again'}).click();
 await expect(page.locator('#cd-nano-stop')).toBeVisible();
 await page.locator('#cd-nano-skip').click();
 await page.locator('#cd-lab-random').click();
 expect(await page.evaluate(()=>coinDropGame.nano.phase)).toBe('playing');
 await page.locator('#cd-nano-skip').click();
 await toggle.uncheck();
 await page.locator('[data-nano-test="timing"]').click();
 await expect(page.locator('#cd-nano-start')).toBeVisible();
});

test('Settings and Nano Lab share the existing auto-start preference',async({page})=>{
 await page.evaluate(()=>{
  const prefs=JSON.parse(localStorage.getItem('microgame.settings.v1')||'{}');
  delete prefs.nanoAutoStart;
  localStorage.setItem('microgame.settings.v1',JSON.stringify(prefs));
  localStorage.setItem('microgame-madness.nanolab.autoStart','true');
 });
 await page.reload();await page.locator('[data-game="nanolab"]').click();
 const local=page.locator('#cd-lab-autostart'),setting=page.locator('#setting-nanoAutoStart');
 await expect(local).toBeChecked();
 await page.locator('#settings-open').click();
 await page.locator('#settings-tabs').getByRole('button',{name:'Controls'}).click();
 await page.locator('#settings-subtabs').getByRole('button',{name:'Nano Lab'}).click();
 await expect(setting).toBeChecked();await setting.uncheck();
 await page.locator('#settings-close').click();await expect(local).not.toBeChecked();
 await local.check();await page.locator('#settings-open').click();await expect(setting).toBeChecked();
});
