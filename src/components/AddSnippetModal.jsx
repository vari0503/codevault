import { useState } from "react";

const LANGUAGES = [
  "javascript","python","java","c","cpp","typescript",
  "html","css","sql","bash","go","rust","other"
];

export default function AddSnippetModal({ onAdd, onClose }) {
  const [title, setTitle] = useState("");
  const [lang, setLang] = useState("javascript");
  const [tags, setTags] = useState("");
  const [code, setCode] = useState("");

  const handleSubmit = () => {
    const tagList = tags.split(",").map((t) => t.trim().toLowerCase()).filter(Boolean);
    onAdd({ title: title.trim() || "Untitled", lang, tags: tagList, code });
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <h2 className="modal-title">New snippet</h2>
        <input
          className="modal-input"
          type="text"
          placeholder="Title (e.g. Quick Sort)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          autoFocus
        />
        <select
          className="modal-select"
          value={lang}
          onChange={(e) => setLang(e.target.value)}
        >
          {LANGUAGES.map((l) => <option key={l} value={l}>{l}</option>)}
        </select>
        <input
          className="modal-input"
          type="text"
          placeholder="Tags (comma-separated, e.g. dsa, sorting)"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
        />
        <textarea
          className="modal-textarea"
          placeholder="Paste your code here..."
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />
        <div className="modal-actions">
          <button className="btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn-primary" onClick={handleSubmit}>Add snippet</button>
        </div>
      </div>
    </div>
  );
}
