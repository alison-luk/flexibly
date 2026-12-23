# Flexibly

ACT-inspired self-help web app: interactive metaphors, anchor hub, learn path, and values on device.

## Run locally

```bash
npm install
npm run dev
```

Open [http://127.0.0.1:3847](http://127.0.0.1:3847).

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