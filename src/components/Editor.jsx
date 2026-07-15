import { useState } from "react";
import { LANG_COLORS } from "../utils/langColors";
import { explainSnippet } from "../utils/aiExplain";

const LANGUAGES = [
  "javascript","python","java","c","cpp","typescript",
  "html","css","sql","bash","go","rust","other"
];

export default function Editor({ snippet, onChange, onDelete }) {
  const [aiText, setAiText] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [tagInput, setTagInput] = useState("");
  const [copied, setCopied] = useState(false);

  if (!snippet) {
    return (
      <main className="main-panel empty">
        <div className="empty-state">
          <div className="empty-icon">⟨/⟩</div>
          <p>Select a snippet or create a new one</p>
        </div>
      </main>
    );
  }

  const update = (field, value) => onChange({ ...snippet, [field]: value });

  const addTag = () => {
    const tag = tagInput.trim().toLowerCase().replace(/,/g, "");
    if (tag && !snippet.tags.includes(tag)) {
      update("tags", [...snippet.tags, tag]);
    }
    setTagInput("");
  };

  const removeTag = (t) => update("tags", snippet.tags.filter((x) => x !== t));

  const copyCode = () => {
    navigator.clipboard.writeText(snippet.code).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExplain = async () => {
    if (!aiOpen) setAiOpen(true);
    setAiLoading(true);
    setAiText("");
    try {
      const result = await explainSnippet(snippet);
      setAiText(result);
    } catch (err) {
      setAiText(`Failed to connect to Groq API. Check your API key. Error: ${err.message}`);
    }
    setAiLoading(false);
  };

  const lines = snippet.code.split("\n").length;

  return (
    <main className="main-panel">
      <div className="editor-toolbar">
        <input
          className="title-input"
          value={snippet.title}
          onChange={(e) => update("title", e.target.value)}
          placeholder="Snippet title"
        />
        <div className="toolbar-actions">
          <button className="icon-btn" onClick={copyCode} title="Copy code">
            {copied ? "✓ Copied" : "⧉ Copy"}
          </button>
          <button className="icon-btn ai" onClick={handleExplain} title="Explain with AI">
            ✦ Explain
          </button>
          <button
            className="icon-btn danger"
            onClick={() => onDelete(snippet.id)}
            title="Delete"
          >
            🗑
          </button>
        </div>
      </div>

      <div className="meta-row">
        <span className="lang-dot" style={{ background: LANG_COLORS[snippet.lang] || "#888", width: 10, height: 10, borderRadius: "50%", display: "inline-block", marginRight: 6 }} />
        <select
          className="lang-select"
          value={snippet.lang}
          onChange={(e) => update("lang", e.target.value)}
        >
          {LANGUAGES.map((l) => (
            <option key={l} value={l}>{l}</option>
          ))}
        </select>
        <div className="tag-input-wrap">
          {snippet.tags.map((t) => (
            <span key={t} className="snippet-tag">
              {t}
              <button className="tag-remove" onClick={() => removeTag(t)}>×</button>
            </span>
          ))}
          <input
            className="tag-text-input"
            placeholder="+ tag"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === ",") { e.preventDefault(); addTag(); }
            }}
          />
        </div>
      </div>

      <textarea
        className="code-editor"
        value={snippet.code}
        onChange={(e) => update("code", e.target.value)}
        placeholder="Paste your code here..."
        spellCheck={false}
      />

      <div className="char-count">
        {snippet.code.length} chars · {lines} line{lines !== 1 ? "s" : ""}
      </div>

      {aiOpen && (
        <div className="ai-panel">
          <div className="ai-panel-header" onClick={() => setAiOpen(false)}>
            <span>✦ AI Explanation <span className="ai-badge">Groq</span></span>
            <span style={{ fontSize: 12, opacity: 0.5 }}>click to close</span>
          </div>
          <div className="ai-panel-body">
            {aiLoading ? (
              <span className="ai-loading">AI is reading your code...</span>
            ) : (
              <p style={{ whiteSpace: "pre-line" }}>{aiText}</p>
            )}
            {!aiLoading && (
              <button className="ai-regen-btn" onClick={handleExplain}>↻ Regenerate</button>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
