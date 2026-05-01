import express from "express";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
app.use(express.json({ limit: "256kb" }));

const projectRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  ".."
);

// Block sensitive files/folders from ever being served publicly.
const BLOCKED_PREFIXES = [
  "/server",
  "/node_modules",
  "/.env",
  "/.git",
  "/.replit",
  "/.upm",
  "/.cache",
  "/.local",
  "/.agents",
  "/.vscode",
  "/.replit_integration_files",
  "/package",
  "/tsconfig",
  "/vite.config",
  "/postcss.config",
  "/tailwind.config",
  "/replit.md",
  "/setup-local",
  "/.gitignore",
  "/.gitattributes",
  "/.env.example",
];

app.use((req, res, next) => {
  const p = req.path.toLowerCase();
  for (const b of BLOCKED_PREFIXES) {
    if (p === b || p.startsWith(b + "/") || p.startsWith(b + ".")) {
      return res.status(404).end();
    }
  }
  next();
});

// Serve every static file (HTML pages, CSS, JS, images) from the project
// root. `extensions: ['html']` lets URLs like /about resolve to about.html.
app.use(
  express.static(projectRoot, {
    index: "index.html",
    extensions: ["html"],
    dotfiles: "deny",
    setHeaders: (res, filePath) => {
      if (filePath.endsWith(".html")) {
        res.setHeader("Cache-Control", "no-cache, must-revalidate");
      } else if (
        /\.(png|jpe?g|webp|gif|svg|ico|woff2?|ttf|otf|eot)$/i.test(filePath)
      ) {
        res.setHeader("Cache-Control", "public, max-age=604800, immutable");
      } else if (/\.(css|js|mjs)$/i.test(filePath)) {
        res.setHeader("Cache-Control", "public, max-age=86400");
      }
    },
  })
);

// 404 fallback for unknown paths — serve the homepage so users still land
// somewhere useful instead of seeing "Cannot GET /typo".
app.use((req, res) => {
  if (req.method === "GET" && req.accepts("html")) {
    return res.status(404).sendFile(path.join(projectRoot, "index.html"));
  }
  res.status(404).end();
});

const PORT = process.env.PORT || 5000;
const HOST = "0.0.0.0";

app.listen(PORT, HOST, () => {
  console.log(`[server] Site running on http://${HOST}:${PORT}`);
});
