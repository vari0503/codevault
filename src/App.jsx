import { useState, useMemo, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Editor from "./components/Editor";
import AddSnippetModal from "./components/AddSnippetModal";
import { defaultSnippets } from "./data/defaultSnippets";
import "./App.css";

export default function App() {
  const [snippets, setSnippets] = useState(() => {
    const saved = localStorage.getItem("codevault_snippets");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse saved snippets:", e);
      }
    }
    return defaultSnippets;
  });

  const [activeId, setActiveId] = useState(() => {
    const saved = localStorage.getItem("codevault_snippets");
    try {
      const parsed = saved ? JSON.parse(saved) : defaultSnippets;
      return parsed[0]?.id ?? null;
    } catch {
      return defaultSnippets[0]?.id ?? null;
    }
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [filterTag, setFilterTag] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    localStorage.setItem("codevault_snippets", JSON.stringify(snippets));
  }, [snippets]);

  const filtered = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return snippets.filter((s) => {
      const matchSearch =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.code.toLowerCase().includes(q) ||
        s.lang.includes(q) ||
        s.tags.some((t) => t.includes(q));
      const matchTag = !filterTag || s.tags.includes(filterTag);
      return matchSearch && matchTag;
    });
  }, [snippets, searchQuery, filterTag]);

  const allTags = useMemo(() => {
    const set = new Set();
    snippets.forEach((s) => s.tags.forEach((t) => set.add(t)));
    return [...set].sort();
  }, [snippets]);

  const activeSnippet = snippets.find((s) => s.id === activeId) ?? null;

  function updateSnippet(updated) {
    setSnippets((prev) => prev.map((s) => (s.id === updated.id ? updated : s)));
  }

  function deleteSnippet(id) {
    setSnippets((prev) => {
      const remaining = prev.filter((s) => s.id !== id);
      setActiveId(remaining.length ? remaining[0].id : null);
      return remaining;
    });
  }

  function addSnippet(data) {
    const maxId = snippets.length ? Math.max(...snippets.map((s) => s.id)) : 0;
    const snippet = { id: maxId + 1, ...data };
    setSnippets((prev) => [snippet, ...prev]);
    setActiveId(snippet.id);
    setShowModal(false);
  }

  return (
    <div className="app-layout">
      <Sidebar
        snippets={filtered}
        allTags={allTags}
        activeId={activeId}
        filterTag={filterTag}
        searchQuery={searchQuery}
        onSearch={setSearchQuery}
        onSelect={setActiveId}
        onFilterTag={(t) => setFilterTag((prev) => (prev === t ? null : t))}
        onAdd={() => setShowModal(true)}
      />
      <Editor
        snippet={activeSnippet}
        onChange={updateSnippet}
        onDelete={deleteSnippet}
      />
      {showModal && (
        <AddSnippetModal onAdd={addSnippet} onClose={() => setShowModal(false)} />
      )}
    </div>
  );
}
