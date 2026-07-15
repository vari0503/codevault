# ⟨/⟩ CodeVault — Personal Code Snippet Manager

> A clean, fast snippet manager for developers — with AI-powered explanations via Groq.

![CodeVault Screenshot](https://placehold.co/900x500/534AB7/ffffff?text=CodeVault+Preview)

## 🚀 Features

- **Save & organize snippets** — store code in 12+ languages with tags
- **Instant search** — filter by title, code content, language, or tags
- **Tag system** — categorize snippets (dsa, utility, hooks, interview, etc.)
- **AI explanation** — press "✦ Explain" to get a plain-English breakdown via Groq (Llama 3.1)
- **Dark mode** — respects your OS preference automatically
- **Fully offline** — snippets live in React state (no backend needed)
- **Responsive** — works on mobile too

## 🛠️ Tech Stack

| Layer | Tech |
|---|---|
| Framework | React 18 + Vite |
| Language | JavaScript (JSX) |
| Styling | Pure CSS (no UI library) |
| AI | Groq API (`llama-3.1-8b-instant`) |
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

### 3. Add your Groq API key

```bash
cp .env.example .env
```

Open `.env` and paste your key from [console.groq.com](https://console.groq.com):

```env
VITE_GROQ_API_KEY=gsk_...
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

When you click **✦ Explain** on any snippet, it calls the Groq Chat Completions API:

```js
const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${import.meta.env.VITE_GROQ_API_KEY}`
  },
  body: JSON.stringify({
    model: "llama-3.1-8b-instant",
    messages: [{ role: "user", content: `Explain this ${lang} code in 3-5 sentences: ${code}` }],
    max_tokens: 400
  })
});
```

Groq returns a plain-English explanation covering:
- What the code does
- Key algorithms or patterns used
- Time/space complexity (where relevant)

## 🌐 Deploy to Vercel

```bash
npm run build
```

Then push to GitHub and import the repo on [vercel.com](https://vercel.com). Set `VITE_GROQ_API_KEY` in Vercel's environment variables.

> ⚠️ **Security note:** This project calls the Anthropic API directly from the browser (fine for personal/portfolio use). For a production app with multiple users, route API calls through a backend server to protect your key.

## 🤝 Contributing

PRs welcome! Some ideas for extension:

- [x] Persistent storage with `localStorage` or IndexedDB
- [ ] Export snippets as JSON / Markdown
- [ ] Syntax highlighting with Prism.js or Shiki
- [ ] Snippet sharing via URL
- [ ] Folder/collection grouping
- [ ] VS Code extension

## 📄 License

MIT — use freely for personal and commercial projects.

---

Made with React + Groq API · Built for CSE students 🎓
