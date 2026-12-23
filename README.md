# Flexibly

ACT-inspired self-help web app: interactive metaphors, anchor hub, learn path, and values on device.

## GitHub (`alison-luk`)

Source of truth in Grok Build is still **Origin**; mirror to GitHub with:

1. Create an empty repo (no README): [new repository **flexibly**](https://github.com/new?name=flexibly&owner=alison-luk&description=ACT-inspired+self-help+web+app&private=true) under **alison-luk** (private matches your other projects).
2. Clone or open this project, then push:

   ```bash
   git remote add github https://github.com/alison-luk/flexibly.git   # once
   git push -u github main
   ```

   Or run `./scripts/push-to-github.sh` from the repo root after `chmod +x scripts/push-to-github.sh`.

Clone from GitHub after the first push:

```bash
git clone https://github.com/alison-luk/flexibly.git
cd flexibly
npm install && npm run dev
```

## Review on your PC

**Hosted (signed in to Grok Build):** confirm the publish proposal for **flexibly** in this agent chat if you have not already. Default access is **private** (only you). Open the app from the **Publish** flow or the app pill in Grok Build.

**Run locally:**

1. Install [Node.js](https://nodejs.org/) **20+** and git.
2. Clone from GitHub (after push) or Origin:

   ```bash
   git clone https://github.com/alison-luk/flexibly.git flexibly
   cd flexibly
   ```

   Origin mirror: `git clone https://origin.cursor.com/alisonmango/tmp-41f761d6d48fe921.git flexibly`

3. Install and start the dev server:

   ```bash
   npm install
   npm run dev
   ```

4. Open [http://127.0.0.1:3847](http://127.0.0.1:3847) in your browser.

Production build on your machine: `npm run build` then `npm run start -- -H 127.0.0.1 -p 3847`.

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