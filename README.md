# Ramp: Airport

A baggage-hall game by YAZ Games. Bags come off the check-in desks; flip the switches so each one reaches its flight's cart before it leaves. 50 airports, from Sinop to Cairo.

Play: https://ramp-airport.yazgames.app

## Fair leaderboard

Players pick a username and climb a career leaderboard (best score per airport, summed). The browser never reports a score:

1. `POST /api/start` gives a one-time random seed for the shift.
2. The game is deterministic: the seed decides every bag, and the simulation runs in fixed 1/60 s steps. The browser records only the player's taps (and screen-layout changes) with the step they happened on.
3. `POST /api/finish` sends that tap log. The server replays the whole shift with the same code (`parts/sim.js`) and stores the score it gets itself.

A seed works once, a log with taps on switches that don't exist is refused, and a shift can't finish faster than real time. What this can't stop is a bot that actually plays.

Challenges (`POST /api/challenge`) work the same way on a shared seed: anyone with the link plays the challenger's shift, sees their score run live from their recorded taps, and lands on that challenge's own board. A challenge seed is public by design, so its board is for fun, not for the career.

## Layout

- `parts/` source: `sim.js` is the shared simulation (browser and server), the rest is the page.
- `index.html`, `game.js` built by `python3 build.py`. Commit them after changing `parts/`.
- `api/` Vercel functions. They need `POSTGRES_URL` (Supabase sets it); tables are created on first use.
- `tools/` tests and a local server.

## Run locally

```
npm install
POSTGRES_URL=postgres://user:pass@localhost/ramp npm run dev    # http://localhost:3000
npm test    # API against that database, then browser-vs-server replay checks (needs Playwright)
```

© 2026 YAZ Games. All rights reserved. The code is public to read; it is not open-source licensed.
