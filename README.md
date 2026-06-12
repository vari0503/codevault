# ⟨/⟩ CodeVault — Personal Code Snippet Manager

> A clean, fast snippet manager for developers — with AI-powered explanations via Claude.

![CodeVault Screenshot](https://placehold.co/900x500/534AB7/ffffff?text=CodeVault+Preview)

## 🚀 Features

- **Save & organize snippets** — store code in 12+ languages with tags
- **Instant search** — filter by title, code content, language, or tags
- **Tag system** — categorize snippets (dsa, utility, hooks, interview, etc.)
- **AI explanation** — press "✦ Explain" to get a plain-English breakdown via Claude
- **Dark mode** — respects your OS preference automatically
- **Fully offline** — snippets live in React state (no backend needed)
- **Responsive** — works on mobile too

## 🛠️ Tech Stack

| Layer | Tech |
|---|---|
| Framework | React 18 + Vite |
| Language | JavaScript (JSX) |
| Styling | Pure CSS (no UI library) |
| AI | Anthropic Claude API (`claude-sonnet-4-6`) |
| State | React `useState` + `useMemo` |

## 📦 Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/YOUR_USERNAME/codevault.git
cd codevault
```

### 2. Install dependencies

```bash
npm install
```

### 3. Add your Claude API key

```bash
cp .env.example .env
```

Open `.env` and paste your key from [console.anthropic.com](https://console.anthropic.com):

```env
VITE_ANTHROPIC_API_KEY=sk-ant-...
```

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you're good to go!

## 🗂️ Project Structure

```
codevault/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx        # Snippet list, search, tag filters
│   │   ├── Editor.jsx         # Code editor + AI explanation panel
│   │   └── AddSnippetModal.jsx
│   ├── data/
│   │   └── defaultSnippets.js # Sample snippets (DSA, hooks, SQL, etc.)
│   ├── utils/
│   │   ├── aiExplain.js       # Claude API integration
│   │   └── langColors.js      # Language color map
│   ├── App.jsx                # Root component + state
│   ├── App.css                # All styles (light + dark)
│   └── main.jsx               # Entry point
├── index.html
├── vite.config.js
├── package.json
└── .env.example
```

## 🧠 How the AI Works

When you click **✦ Explain** on any snippet, it calls the Anthropic Messages API:

```js
const response = await fetch("https://api.anthropic.com/v1/messages", {
  method: "POST",
  headers: { "x-api-key": import.meta.env.VITE_ANTHROPIC_API_KEY, ... },
  body: JSON.stringify({
    model: "claude-sonnet-4-6",
    messages: [{ role: "user", content: `Language: ${lang}\n\nCode:\n${code}` }],
    system: "You are a CS tutor. Explain this snippet clearly in 3-5 sentences..."
  })
});
```

Claude returns a plain-English explanation covering:
- What the code does
- Key algorithms or patterns used
- Time/space complexity (where relevant)

## 🌐 Deploy to Vercel

```bash
npm run build
```

Then push to GitHub and import the repo on [vercel.com](https://vercel.com). Set `VITE_ANTHROPIC_API_KEY` in Vercel's environment variables.

> ⚠️ **Security note:** This project calls the Anthropic API directly from the browser (fine for personal/portfolio use). For a production app with multiple users, route API calls through a backend server to protect your key.

## 🤝 Contributing

PRs welcome! Some ideas for extension:

- [ ] Persistent storage with `localStorage` or IndexedDB
- [ ] Export snippets as JSON / Markdown
- [ ] Syntax highlighting with Prism.js or Shiki
- [ ] Snippet sharing via URL
- [ ] Folder/collection grouping
- [ ] VS Code extension

## 📄 License

MIT — use freely for personal and commercial projects.

---

Made with React + Claude API · Built for CSE students 🎓
