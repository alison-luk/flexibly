# Flexibly

ACT-inspired self-help web app: interactive metaphors, anchor hub, learn path, and values on device.

## Run locally

```bash
npm install
npm run dev
```

Open [http://127.0.0.1:3847](http://127.0.0.1:3847).

### Automated smoke test (checks UI in a browser)

```bash
npm run build
npm run start -- -H 127.0.0.1 -p 3847   # in another terminal
npm run test:smoke:install               # once, downloads Chromium
npm run test:smoke
```

Or one shot (reuses a server already on port 3847):

```bash
PLAYWRIGHT_BASE_URL=http://127.0.0.1:3847 npm run test:smoke
```

## Features

| Area | Routes |
|------|--------|
| First-time welcome | `/welcome` |
| Home dashboard | `/` |
| Help now + anchor chooser | `/help`, `/help/anchor`, `/help/troubleshooting` |
| Practice library | `/practice`, `/practice/[id]` |
| Body scan & spotlight | `/practice/body-scan`, `/practice/spotlight` |
| Learn path (6 lessons) + guided exercises | `/learn`, `/learn/[slug]` |
| Values, goals, actions | `/values`, `/goals`, `/actions` |
| Safety, backup import/export | `/resources` |

**Interactive scenes:** drop anchor, fish/stream, radio, TV, cars-at-window, body scan line, spotlight stage.

**Data:** values, goals, actions, and progress persist in `localStorage` in your browser only.

## Disclaimer

Not therapy or crisis care. See `/resources` for safety information.