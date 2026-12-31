# Ramp: Airport: rules for Claude Code sessions

Game by YAZ Games (Necati Furkan Koçak). Live at https://ramp-airport.yazgames.app. Every push to `main` deploys on Vercel.

Read these first:
- `docs/yol-haritasi.md`: the plan, the decisions already made, and what each phase must do.
- `docs/dersler.md`: lessons learned and the traps already hit.
- `docs/kimlik.md`: the series look (colours, type, codes, icons). Any new screen, code or icon follows it.
- `docs/ios.md`: the iOS app, the flight pack (offline ranking) and what every feature does offline.

## How Furkan works
- **Language:** Reply in Turkish. Game texts are always in both Turkish and English (the `TX` table in `parts/a.js`).
- **Coding style:** Write code with the **ponytail** skill at full level. Make the smallest complete change: no features nobody asked for, no "for later" code. Any non-trivial logic gets a small test. End each reply with a line or two on what was skipped and any risks.
- **Decisions:** Make the decisions yourself, then report back with a list of decisions and any questions. Ask first only when something can't be undone.
- **User-facing texts:** Short, and they should read as if a person wrote them. No semicolon chains and no "X: Y" constructions.
- **Name:** The name is "Ramp: Airport" everywhere. Where a colon can't be used, write `ramp-airport`.
- **How to play:** Any change a player can notice (a rule, an item, a mode, a number like the surprise interval) also updates the "Nasıl oynanır" list (`RULES` in `parts/a.js`), in Turkish and English, in the same commit. Keep each line one short sentence.
- **Releases:** When a release goes live, say the time in Turkey time (TSİ, UTC+3). Update `docs/yol-haritasi.md` (tick finished items) and `docs/dersler.md` (new lessons).

## Web and iOS app
- **Every feature works on both the web and the iOS app, and has defined offline behaviour.** Add a row for it to the offline table in `docs/ios.md`.
- One build serves both. App-only things (the API address, safe-area padding) live in `parts/` behind a small check (`location.protocol==='capacitor:'`). Never edit `www/` or `ios/App/App/public`; they are copies.
- A new table that keeps a player's data also goes into `api/delete.js` (account deletion) and the privacy page (`gizlilik/index.html`).

## Code layout
- `parts/sim.js`: **the shift simulation, shared by the browser and the server.** Every rule that affects a score goes here and nowhere else.
  - Chute kinds are `F` (flight), `X` (security), `O` (oversize), `N` (Santa's sleigh, for gift boxes; added in the Winter Patch), and `A` (live animals, for pet carriers; added in Faz 3).
  - Optional level columns after the tips: `fast` (belt speed-up cycle) and `storm` (blizzard cycle), in seconds, then `quick`: tree paths (`'0'` left, `'1'` right, `'01'` ...) whose belts always run `QUICK` times faster (`edge.q`, drawn with purple rails). Anything that asks which bag gets somewhere first counts belt length as `len/q`.
  - Market items are `ITEMS` (id, price, pack size) and `use()`. A use is logged as `[tick,-2,id]`, the smart switch as `[tick,-2,'smart',switch]`.
  - `bare` (in `setup()` and `replay()`): no items and no surprise packs. Meydan Okuma and Co-op Yerel play bare shifts (`true`), the rooms `'race'` and `'coop'`.
  - A race log also takes `[tick,-3]`, a fault the rival sent. Co-op Bulut moves are `[tick,switch,player]`, taking turns, the host (0) first.
- `parts/heart.js`: the career's hearts (Can) and the iOS notices for them. The same file in every Ramp game, so change it in all of them.
- `parts/gift.js`: Günlük giriş hediyesi: which items each day in a row gives, shared with `api/daily.js`. The streak grows by opening the game, not by the daily shift. Its card is in `parts/daily.js`.
- `parts/shop.js` (prices, achievements, rewards; shared with `api/shop.js`) and `parts/market.js` (Market and Başarılar cards, the wallet, the strip for a new star; the same file in Airport and Port, so change it in both).
- `parts/daily.js`: Günün vardiyası (one shift a day, its board, the streak and badges) and the hearts card. `api/daily.js` is its server side.
- `parts/a.js` (texts, saves), `geo.js` (screen fit), `b.js` (screens, menus, network), `net.js` (flight pack, send queue, deleting and moving a name), `room.js` (rooms: the Supabase Realtime socket, the lobby, Gerçek Zamanlı Yarış, Co-op Bulut), `c.js` (drawing, main loop), `head.html` (CSS and markup).
- `python3 build.py` builds `index.html` and `game.js` from `parts/`, then runs `node --check` on the result. Commit the built files too; Vercel does not build anything.
- `api/*.js`: Vercel functions (`claim`, `start`, `finish`, `top`, `shop`, `challenge`, `pack`, `delete`, `move`, `room`, `daily`). `challenge`, `room` and `daily` never touch the career tables. CORS is open only to the app's origin, `capacitor://localhost`. `api/_db.js` holds the connection and creates the tables on the first request (`create table if not exists`), except the daily shift's, the gifts' and the achievements', which Furkan makes by running `docs/gunluk.sql` once. Schema changes must only add things, never drop or rename, because preview and production share one database.
- `tools/`: tests and a local server (`node tools/dev.js`).
- `ios/`: the Xcode project (Capacitor 9). `npm run ios` builds and copies the game into it. The Capacitor CLI needs Node 24. The Xcode build runs on Furkan's Mac, not in a cloud session.

## Fair-score invariant (do not break it)
- The server hands out a one-time seed for each shift. The browser sends only the log of taps and layout changes. The server replays the shift with `parts/sim.js` and computes the score itself.
- **Determinism:**
  - Inside the simulation, use only `rand()` (seeded mulberry32). Never `Math.random()`.
  - Use fixed `DT=1/60` steps.
  - No float functions that can differ between engines (e.g. `Math.hypot`).
- **Things that don't step the simulation must not affect the result:** the countdown, slow motion, pausing.
- **Any new gameplay input** (a market item, sabotage from an opponent, …) goes into the log as an event, and `replay()` applies it at the same tick.

## Tests (run them all before pushing)
- `python3 tools/test_replay.py`: plays 5 shifts in a real browser and checks the server's replay matches. It also refreshes `tools/fixture_run.json`. Needs Playwright.
- `node tools/test_heart.js`: hearts and their notices on a fake clock.
- `node tools/test_levels.js`: the autopilot. Every airport must finish without a wrong bag in both layouts on 20 seeds, faults included. Runs in Node in about 12 s.
- `node tools/test_api.js`: the API against a local Postgres. Set `POSTGRES_URL` or use the default `postgres://postgres:pw@localhost/ramp`.
- `python3 tools/test_modes.py`: Meydan Okuma (make, share, join, ghost, name after), Gerçek Zamanlı Yarış, Co-op Bulut and Co-op Yerel in a real browser against `tools/dev.js` and the same Postgres. The rooms use the real Supabase Realtime; in a cloud session the browser goes through `HTTPS_PROXY`, and the environment must allow `fbiclnctzehljwutfpnf.supabase.co`.
- `node tools/test_app.js`: the app's files are the web game, byte for byte, and load nothing remote.
- `python3 tools/test_offline.py`: airplane mode in a real browser (flight pack seed, waiting record with ✈, ✈ gone once sent, no double count), bad seeds, CORS, deleting and moving a name.
- `npm test` runs the build and all of these.
- When you change the UI: take screenshots on desktop, at 390×844 and 360×640, and with a landscape phone. Check that nothing overflows the screen.

## Don't
- Don't touch the Reddit version (Devvit). It is frozen until 12 Jan 2027 (Furkan, 12 Dec 2026).
- Don't put a `//` comment in the middle of a line. It swallows the rest of the line; this once broke the whole page.
- Don't commit secrets. The secrets are `POSTGRES_URL` and `RATE_LIMIT_SALT` (the key of the IP digests for the limits; the API refuses to start without it). Both live only in Vercel.
