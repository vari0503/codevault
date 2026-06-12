import { LANG_COLORS } from "../utils/langColors";

export default function Sidebar({
  snippets,
  allTags,
  activeId,
  filterTag,
  searchQuery,
  onSearch,
  onSelect,
  onFilterTag,
  onAdd,
}) {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo">
          <span className="logo-icon">⟨/⟩</span>
          CodeVault
        </div>
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search snippets..."
            value={searchQuery}
            onChange={(e) => onSearch(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      {allTags.length > 0 && (
        <div className="tag-filter">
          <div className="tag-filter-label">Filter by tag</div>
          <div className="tags-row">
            {allTags.map((tag) => (
              <button
                key={tag}
                className={`tag-chip ${filterTag === tag ? "active" : ""}`}
                onClick={() => onFilterTag(tag)}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="snippet-list">
        {snippets.length === 0 ? (
          <div className="no-results">No snippets found</div>
        ) : (
          snippets.map((s) => (
            <div
              key={s.id}
              className={`snippet-item ${activeId === s.id ? "active" : ""}`}
              onClick={() => onSelect(s.id)}
            >
              <div className="snippet-item-title">{s.title}</div>
              <div className="snippet-item-lang">
                <span
                  className="lang-dot"
                  style={{ background: LANG_COLORS[s.lang] || "#888" }}
                />
                {s.lang}
              </div>
            </div>
          ))
        )}
      </div>

      <button className="add-btn" onClick={onAdd}>
        + New snippet
      </button>
    </aside>
  );
}
