# Texas Master Plumber LLC — Local & Hosting Setup

This project is **fully self-contained**. Once you have Node.js installed and a Gemini
API key in a `.env` file, **one command** (`npm start`) runs the entire website *and*
the chatbot on a single port. It works the same way on:

- Your local computer (Windows / Mac / Linux)
- A GitHub-hosted deploy (Render, Railway, Fly.io, Heroku, AWS, Vercel, DigitalOcean, etc.)
- A self-managed VPS / dedicated server
- Any custom domain you attach

No build step. No Vite required at runtime. No Replit lock-in.

---

## One-time setup (5 minutes)

### 1. Install Node.js 18+
Download the LTS version from <https://nodejs.org>. Verify with:
```
node --version
```

### 2. Get a free Gemini API key
- Go to <https://aistudio.google.com/app/apikey>
- Sign in with any Google account
- Click **Create API key** and copy it (starts with `AIzaSy...`)

### 3. Create your `.env` file
In the project folder:
1. Make a copy of **`.env.example`**
2. Rename the copy to **`.env`** (just `.env`, no name in front of the dot)
3. Open it in any editor, replace `PASTE_YOUR_GEMINI_KEY_HERE` with your key
4. Save

> **Windows tip:** if Notepad saves it as `.env.txt`, switch "Save as type" to **All Files**.

### 4. Install packages (one time only)
Open a terminal in the project folder and run:
```
npm install
```

---

## Running it

### Option A — Always-on production mode (recommended)
```
npm start
```
This runs the **entire site and the chatbot on one port** (default 5000).
Open <http://localhost:5000> — it just works. The same command runs on any host.

### Option B — Developer mode (only if you're editing code)
```
npm run dev
```
This boots Vite with hot-reload on port 5000 plus the chat backend on port 3001.
Use this only when you're actively editing files and want live reload.

---

## Pushing to GitHub & deploying

The project is ready to push as-is.

### Pushing
```
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```
> The `.env` file is already in `.gitignore`, so your API key will **not** be uploaded. Each deployment environment gets its own key (see below).

### Deploying to Render / Railway / Fly.io / Heroku / DigitalOcean App Platform
1. Connect your GitHub repo to the host.
2. Choose a Node.js service. Most hosts auto-detect from `package.json`.
3. **Build command:** leave empty, or `npm install`
4. **Start command:** `npm start`
5. **Environment variables:** add `GEMINI_API_KEY` with your key value.
6. Done — the host gives you a public URL.

### Deploying to a VPS (Ubuntu, etc.)
```
git clone YOUR_REPO
cd YOUR_REPO
npm install
echo "GEMINI_API_KEY=your_key_here" > .env
npm start
```
For an always-running process on a VPS, use `pm2` or a systemd unit:
```
npm install -g pm2
pm2 start npm --name "tmp-website" -- start
pm2 save
pm2 startup
```

### Adding a custom domain
1. In your hosting provider's dashboard, add the domain (e.g. `texasmasterplumberllc.com`).
2. The host gives you DNS records (usually an `A` record or `CNAME`).
3. Add those records at your domain registrar (GoDaddy, Namecheap, Cloudflare, etc.).
4. The host automatically provisions an SSL certificate.

---

## How it works under the hood

- A single Node script (`server/chat.mjs`) serves:
  - **All HTML pages** from the project root (`index.html`, `about.html`, `contact.html`, plus everything under `services/`, `vlog/`, `specials/`)
  - **All assets** from `/css`, `/js`, `/images`
  - **The chat API** at `/api/chat` (talks to Google Gemini)
- Sensitive files (`.env`, `server/`, `node_modules`, config files) are blocked from public access.
- Static assets get long cache headers; HTML pages don't, so updates appear immediately.
- The server respects `process.env.PORT` — every major host sets this automatically.

---

## Troubleshooting

### Chat says "I'm having trouble connecting"
- Make sure `.env` is in the **project root** (next to `package.json`)
- File must be named exactly `.env` (not `.env.txt`)
- Key starts with `AIzaSy` and has no quotes or spaces
- On a deployed host, set `GEMINI_API_KEY` in the host's environment-variables panel
- Free Gemini keys have a daily quota; if you hit it, wait or generate a second key

### Port already in use
Set a different port before starting:
- Mac/Linux: `PORT=8080 npm start`
- Windows (CMD): `set PORT=8080 && npm start`
- Windows (PowerShell): `$env:PORT=8080; npm start`

### `npm install` fails
You probably have an older Node.js. Update to Node 18+ from <https://nodejs.org>.

---

## File structure

```
.env                      ← your API key (never committed)
.env.example              ← template for new copies
.gitignore                ← keeps .env, node_modules, etc. out of git
.nvmrc                    ← tells Node-aware hosts to use Node 20
package.json              ← scripts and dependencies
server/chat.mjs           ← the only server you need to run
index.html, about.html, contact.html, vlog.html
services/*.html           ← service pages
vlog/*.html               ← blog/video posts
specials/*.html           ← promotion pages
css/, js/, images/        ← assets
SETUP-LOCAL.md            ← this file
```

That's the whole project.
