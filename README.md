# Flexibly

ACT-inspired self-help web app: interactive metaphors, anchor hub, learn path, and values on device.

## GitHub (`alison-luk`)

Push to [github.com/alison-luk/flexibly](https://github.com/alison-luk/flexibly).

**If `git clone` from Origin fails on your PC** (`origin auth login` / token errors), use a **git bundle** (no Origin account on your machine):

1. Download `flexibly-main.bundle` from this Cloud Agent run (Artifacts on the agent page).
2. In Git Bash or PowerShell:

   ```bash
   cd C:\Users\...\Documents\Code
   git clone flexibly-main.bundle flexibly
   cd flexibly
   git remote add origin https://github.com/alison-luk/flexibly.git
   git push -u origin main
   ```

**If you use Origin on your PC:** run `origin auth login`, then clone `https://origin.cursor.com/alisonmango/tmp-41f761d6d48fe921.git`, add the GitHub remote, and `git push -u github main`. Or run `./scripts/push-to-github.sh`.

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
| Drop anchor (quick) | `/practice/anchor` |
| Troubleshooting | `/resources/troubleshooting` |
| Practice library | `/practice`, `/practice/[id]` |
| Body scan & spotlight | `/practice/body-scan`, `/practice/spotlight` |
| Learn path (6 lessons) + guided exercises | `/learn`, `/learn/[slug]` |
| Values, goals, actions | `/values`, `/goals`, `/actions` |
| Safety, backup import/export | `/resources` |

**Interactive scenes:** drop anchor, fish/stream, radio, TV, cars-at-window, body scan line, spotlight stage.

**Data:** values, goals, actions, and progress persist in `localStorage` in your browser only.

## Disclaimer

Not therapy or crisis care. See `/resources` for safety information.