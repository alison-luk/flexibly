# Flexibly

ACT-inspired self-help web app: interactive metaphors, anchor hub, learn path, and values on device.

## Review on your PC

**Hosted (signed in to Grok Build):** confirm the publish proposal for **flexibly** in this agent chat if you have not already. Default access is **private** (only you). Open the app from the **Publish** flow or the app pill in Grok Build.

**Run locally:**

1. Install [Node.js](https://nodejs.org/) **20+** and git.
2. Clone the repo (replace with your remote if you linked a repository):

   ```bash
   git clone https://origin.cursor.com/alisonmango/tmp-41f761d6d48fe921.git flexibly
   cd flexibly
   ```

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