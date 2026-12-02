**[Play at microgame-madness.com →](https://microgame-madness.com/)**  
**[Play on MattyGPT’s GitHub Pages →](https://mattygpt.github.io/Microgame-Madness/)**

# Microgame Madness

A collection of browser and Python games powered by the same Python rules. Play Hangman, Key Rush, Turtle Dodge, Boss Crush, The Pumpkin King, The King’s Wrath, and Geomayhem—plus a secret unlockable boss.

Earn achievements, collect Cubie Customs and Turtle Trails, and explore the arcade jukebox. The browser supports keyboard and touch controls, local progress, and global leaderboards when connected. Optional accounts add cloud saves, history, and settings when the Supabase account service is configured.

## Run locally

From the repository root, build and serve the browser version:

```sh
python3 scripts/build_web.py
python3 -m http.server 8777 --bind 127.0.0.1 --directory dist
```

Open [localhost:8777](http://localhost:8777). The first load needs internet access to download Pyodide. `dist/` is generated; edit the source files instead.

For the Python desktop/terminal version, use Python 3.10+:

```sh
python3 hangman.py
```

Graphical games require Tkinter/Tcl/Tk. See the [setup and controls](docs/game-and-development-reference.md#play-the-python-version) for platform details.

## Development

Python checks:

```sh
python3 -m unittest discover -v
```

Web checks require Node 22+:

```sh
npm ci
npm test
npx playwright install chromium
npm run test:browser
```

## Documentation

- [Game and development reference](docs/game-and-development-reference.md): detailed rules, achievements, cosmetics, music, controls, and feature notes. Contains spoilers.
- [Global leaderboard setup](docs/game-and-development-reference.md#connect-the-global-leaderboards), [source architecture](docs/game-and-development-reference.md#maintain-both-versions), and hosting via [Cloudflare Workers static assets](docs/game-and-development-reference.md#cloudflare-workers-static-assets) with a [GitHub Pages mirror](docs/game-and-development-reference.md#github-pages).
- [Account service setup and operation](docs/accounts-backend.md), and [implementation status](docs/accounts-implementation-status.md).
- [Usage analytics](docs/usage-analytics.md): aggregate visit, login, and per-game counters, what is never collected, and how to read the report.
- [Accounts and progression design](docs/accounts-and-progression-design.md): proposed player experience, data model, sync, migration, and review decisions.
- [Accounts and progression implementation plan](docs/accounts-and-progression-plan.md): dependencies, subagent work packages, integration gates, tests, and rollout.

## Microgame News and private moderation

**Never make moderator access public.** Never deploy `scripts/serve_news.mjs`, expose
port 8777 through a tunnel/reverse proxy, bind the moderator to a public interface,
or ship `.env.supabase` or management credentials in browser assets. A localhost
hostname check in browser JavaScript is not authorization: the private loopback
server checks Host and Origin and performs moderator writes using server-only
credentials. Public visitors cannot publish posts, delete comments, or block players. The
authenticated moderation API grants those actions only to explicitly invited account
UUIDs. GAMETESTER is an invited moderator; editing a name or browser storage never
grants this access.

Apply migrations and run the connected local creator preview:

```sh
npm run accounts:migrate
npm run preview
```

Visit http://localhost:8777/ and open **Microgame News**. The creator desk publishes
updates and lets you comment on news and suggestions as **Nate** without signing in.
Use **Comments** on a post or suggestion to join its discussion. Starting a new
suggestion still requires a player account. Updates are saved to the shared
backend. Suggestions have delete-for-everyone and block
controls, plus a blocked-player list for unblocking. Public hosting includes only
`dist`; configure its browser-safe backend URL and publishable key to use the same
feed. A plain static local server supports reading but cannot moderate.

News has one toggleable like per signed-in player and an unread badge. A post is
read after five uninterrupted seconds visible in the open News panel in a visible
browser tab. Read markers persist locally, and for signed-in players on the backend.
The feed shows the latest 100 posts and suggestions. Suggestions require an account,
are limited to 1,000 characters and one every 30 seconds, and show the current
account Cubie and top-three lifetime game standings (respecting ranking privacy).

The server rejects a maintained list of profanity/slurs, including simple spacing,
punctuation and leetspeak substitutions. Each rejected submission pauses commenting
for 10 minutes; the fifth and subsequent violations pause it for 24 hours. Attempts
during an active pause do not add strikes. Manual blocks last until unblocked.
Filtering is not comprehensive language understanding and can have false positives;
maintain the vocabulary and use the private moderation controls as needed.

### Creator, game tester, and private chat

Localhost posts are labeled **Nate, the creator**, with a violet galaxy theme.
The invited GAMETESTER account posts as **Aidan, the gametester**, with a fiery
orange theme. GAMETESTER has the TON618 Cubie unlocked and equipped in the cloud.
Moderator membership is stored in `news_private.team` by verified account UUID;
only a private operator can grant or revoke it. Moderator actions are audited.

**The Autumn Room** is a separate private chat tab, visible to the local creator
and the invited account. Its backend checks membership on every read and send;
chat messages are never included in the public news feed. It stores the latest
conversation on the backend and displays the most recent 100 messages. The purple
fall setting starts original synthesized lo-fi music when opened, pausing other
arcade music. A play/pause button and volume control remain available. Room music
stops when the room closes or the browser tab is hidden; arcade music can resume
when you close the room.

For a preview that survives terminal closure, run from this workspace:

```sh
systemd-run --user --unit=microgame-preview \
  --property=WorkingDirectory="$PWD" --property=Restart=on-failure \
  /usr/bin/env node --env-file=.env.supabase scripts/serve_news.mjs
```

If it is already installed for the current login, use
`systemctl --user restart microgame-preview`. This remains a loopback-only service;
do not expose it on the public site. Public News and invited-account moderation
are delivered through the static site and authenticated database API.

### Expanded game rewards and rankings

Geomayhem retains its existing achievement and Cubie rewards and now ranks total
points from completed expeditions across all 20 arenas. Coin Drop, Nano Lab,
Treasure Trove, and Tearesseract add 30 achievements and 28 permanent Cubies.

- Coin Drop: leaderboard scores track the highest unlocked world (1–1,000); banked-coin achievements and upgrade currencies stay separate.
- Nano Lab: one point per win. Closing a challenge or reading a lesson earns no points. The random button selects from all 300 nanogames.
- Treasure Trove: each correct treasure awards its round number; six rounds total 21 points. Achievements use the highest round won.
- Key Rush: completed rounds total 1 + 2 + … + n points in both modes; existing difficulty multipliers still apply to rankings and Cubie Cash.
- Tearesseract: cleared attacks total 1 + 2 + … + n points (465 for all 30) from full encounters that end in defeat or victory. Achievements count attacks, not points. Attack loading, ending previews, and any use of invincibility disqualify that encounter.

Round-sum scoring applies to new play. On November 24, retained Key Rush and
Tearesseract history was converted using `scripts/backfill_round_scores.mjs`;
the script keeps private backups and refuses a second conversion. Original
receipts remain unchanged for retry compatibility. Historical Treasure Trove
totals and Key Rush balances without reconstructable history remain unchanged.

All five games have temporary #1 Cubie, Turtle, and Trail packs. Crown ownership
is checked against the all-time combined leaderboard and expires when unverified
or when another player takes first place. Every crown Turtle uses turtle anatomy
and a game-specific shell emblem.

Cloud rollout requires migration `20261119000005_expanded_combined_leaderboards.sql`
and redeployment of the `accounts` function with the updated shared rules and
catalogs. Local profile rewards work without a configured leaderboard service.

Suggestions support one like per signed-in account, plus Nate’s private localhost like. Ten distinct suggestions liked by Nate or Aidan earn the Empyrorite Front-Page Thinker achievement and permanently unlock News Cubie. Both creators liking the same suggestion counts only once. Ordinary player likes do not count toward this reward. Approval counts follow current likes until the reward is earned; unliking or deleting a suggestion does not revoke an earned Cubie. The database protects this reward from imported saves. Never make moderator access public or expose the localhost moderator server.

### Billiards and Balloons (mmu1.5)

Balloon Pop and Penguin Pool ship from `web/balloon-pop` and `web/pool` in every
build, as games 16 and 17. Use `npm run accounts:build-preview` for the configured
local preview at http://localhost:8777/. Only game assets are packaged; tests,
moderator tooling, environment files and credentials are excluded.

Penguin Pool has four increasingly accurate opponents in ten-minute 8-ball matches. Each opponent offers 25 difficulties immediately. A win on any difficulty unlocks the next opponent on this browser. Matches use called balls and pockets, solids/stripes, fouls, and ball-in-hand. The break uses a stated house rule: illegal breaks give ball-in-hand and potted 8 balls are spotted. No pocket or combo bonuses apply. Direct mouse/touch dragging sets power; release shoots. Rolling friction, small physics steps and lossy collisions control motion. Untimed practice never ranks. Public leaderboard scoring counts match wins; the Golden Rack exclusive pack is granted only while holding verified first place and expires with the other live crowns.

### Device settings utility

The Settings button opens searchable categories and subsections for appearance,
main arcade audio, pointer/navigation preferences, community display, and settings
export/import. Preferences live in `microgame.settings.v1` on this browser; they
are not cloud account settings. Import accepts only known preference keys and
clamps numeric values. Restoring defaults affects these preferences only, never
progress, purchases, moderation, or account data. Separate game pages keep their
own audio controls. Ctrl/Command + comma opens the utility when enabled.

The mmu1.5 release includes a public Balloon Pop leaderboard (raw points weighted
once by difficulty: ×1, ×2, ×3, ×4). Its Diamond Sky Balloon #1 pack contains a
Cubie, Turtle and Trail. All 13 first-place packs use the same verified entitlement,
revocation, and once-per-ownership celebration flow. Nanoverse Luminary is the Nano
Lab pack. Rich SVG effects respect reduced motion.

Suggestion discussions are public to read and open to every signed-in player to
comment, reply and like. Per-account read receipts identify new replies to your
own suggestions. News and Suggestions have separate badges; creator likes show
both the count and names. Geomayhem arena progression and workshop purchases now
use the account operation journal and cloud sync, with a one-time adoption of the
current account's existing local campaign. Other accounts cannot overwrite it.
