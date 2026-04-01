import { useState } from "react";

export default function TodoItem({ todo, onDelete, onToggle, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [hovered, setHovered] = useState(false);

  function handleEditSubmit(e) {
    e.preventDefault();
    if (editText.trim() === "") return;
    onEdit(todo.id, editText.trim());
    setIsEditing(false);
  }
  function handleKeyDown(e) {
    if (e.key === "Escape") { setEditText(todo.text); setIsEditing(false); }
  }

  return (
    <li
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex", alignItems: "center", gap: "10px",
        padding: "11px 14px",
        borderRadius: "14px",
        border: todo.done
          ? "1.5px solid rgba(249,168,212,0.15)"
          : hovered
          ? "1.5px solid rgba(244,114,182,0.35)"
          : "1.5px solid rgba(249,168,212,0.25)",
        background: todo.done
          ? "rgba(255,248,252,0.4)"
          : hovered
          ? "rgba(253,242,248,0.85)"
          : "rgba(255,250,254,0.7)",
        transition: "all 0.22s ease",
        boxShadow: hovered && !todo.done
          ? "0 6px 24px rgba(244,114,182,0.13), 0 2px 8px rgba(216,180,254,0.1)"
          : "0 2px 6px rgba(249,168,212,0.07)",
        opacity: todo.done ? 0.65 : 1,
        transform: hovered && !todo.done ? "translateY(-1px)" : "translateY(0)",
        listStyle: "none",
      }}
    >
      {/* Round checkbox */}
      <button
        onClick={() => onToggle(todo.id)}
        style={{
          flexShrink: 0, width: "20px", height: "20px",
          borderRadius: "50%",
          border: todo.done ? "none" : "1.5px solid rgba(244,114,182,0.45)",
          background: todo.done
            ? "linear-gradient(135deg, #f472b6, #c084fc)"
            : "rgba(255,248,252,0.8)",
          cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
          transition: "all 0.2s",
          boxShadow: todo.done ? "0 2px 12px rgba(244,114,182,0.4)" : "none",
          padding: 0,
        }}
        onMouseEnter={e => { if (!todo.done) { e.currentTarget.style.borderColor = "rgba(244,114,182,0.8)"; e.currentTarget.style.background = "rgba(253,242,248,0.95)"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(249,168,212,0.15)"; } }}
        onMouseLeave={e => { if (!todo.done) { e.currentTarget.style.borderColor = "rgba(244,114,182,0.45)"; e.currentTarget.style.background = "rgba(255,248,252,0.8)"; e.currentTarget.style.boxShadow = "none"; } }}
      >
        {todo.done && (
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M1.5 5l2.5 2.5 4.5-4.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </button>

      {/* Text / Edit */}
      {isEditing ? (
        <form onSubmit={handleEditSubmit} style={{ flex:1, display:"flex", gap:"7px" }}>
          <input autoFocus value={editText}
            onChange={e => setEditText(e.target.value)}
            onKeyDown={handleKeyDown}
            style={{
              flex:1, background:"rgba(253,242,248,0.9)",
              border:"1.5px solid rgba(244,114,182,0.45)", borderRadius:"9px",
              padding:"5px 10px", color:"#9d174d", fontSize:"0.85rem",
              outline:"none", fontFamily:"'DM Sans', sans-serif",
              boxShadow:"0 0 0 3px rgba(249,168,212,0.15)",
            }} />
          <button type="submit" style={{ fontSize:"0.75rem", color:"#f472b6", background:"none", border:"none", cursor:"pointer", fontWeight:600, fontFamily:"'DM Sans', sans-serif" }}>save</button>
          <button type="button" onClick={() => { setEditText(todo.text); setIsEditing(false); }}
            style={{ fontSize:"0.75rem", color:"rgba(190,100,140,0.4)", background:"none", border:"none", cursor:"pointer", fontFamily:"'DM Sans', sans-serif" }}>✕</button>
        </form>
      ) : (
        <span style={{
          flex: 1, fontSize: "0.875rem",
          color: todo.done ? "rgba(190,100,140,0.4)" : "#831843",
          textDecoration: todo.done ? "line-through" : "none",
          fontFamily: "'DM Sans', sans-serif",
          transition: "color 0.3s",
          letterSpacing: "0.005em",
        }}>
          {todo.text}
        </span>
      )}

      {/* Done pill */}
      {todo.done && !isEditing && (
        <span style={{
          fontSize:"0.68rem", background:"rgba(253,242,248,0.9)",
          color:"#f472b6", border:"1px solid rgba(249,168,212,0.4)",
          borderRadius:"99px", padding:"1px 8px", whiteSpace:"nowrap",
          fontFamily:"'DM Sans', sans-serif",
        }}>done</span>
      )}

      {/* Action buttons */}
      {!isEditing && !todo.done && (
        <div style={{ display:"flex", gap:"4px", opacity: hovered ? 1 : 0, transition:"opacity 0.15s" }}>
          <button onClick={() => setIsEditing(true)} title="Edit"
            style={{ background:"rgba(253,242,248,0.8)", border:"1px solid rgba(249,168,212,0.3)", cursor:"pointer",
              color:"#f472b6", padding:"4px", borderRadius:"7px", display:"flex", alignItems:"center", justifyContent:"center",
              transition:"all 0.15s" }}
            onMouseEnter={e => { e.currentTarget.style.background="rgba(244,114,182,0.12)"; e.currentTarget.style.borderColor="rgba(244,114,182,0.5)"; }}
            onMouseLeave={e => { e.currentTarget.style.background="rgba(253,242,248,0.8)"; e.currentTarget.style.borderColor="rgba(249,168,212,0.3)"; }}>
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
              <path d="M11.5 2.5l2 2L5 13H3v-2L11.5 2.5z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
            </svg>
          </button>
          <button onClick={() => onDelete(todo.id)} title="Delete"
            style={{ background:"rgba(253,242,248,0.8)", border:"1px solid rgba(249,168,212,0.3)", cursor:"pointer",
              color:"rgba(190,100,140,0.5)", padding:"4px", borderRadius:"7px", display:"flex", alignItems:"center", justifyContent:"center",
              transition:"all 0.15s" }}
            onMouseEnter={e => { e.currentTarget.style.background="rgba(244,63,94,0.08)"; e.currentTarget.style.borderColor="rgba(244,63,94,0.3)"; e.currentTarget.style.color="#f43f5e"; }}
            onMouseLeave={e => { e.currentTarget.style.background="rgba(253,242,248,0.8)"; e.currentTarget.style.borderColor="rgba(249,168,212,0.3)"; e.currentTarget.style.color="rgba(190,100,140,0.5)"; }}>
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
              <path d="M3 4h10M6 4V2h4v2M5 4l.5 9h5L11 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      )}

      {/* Delete button for done items */}
      {!isEditing && todo.done && (
        <button onClick={() => onDelete(todo.id)} title="Delete"
          style={{ background:"none", border:"none", cursor:"pointer", color:"rgba(190,100,140,0.3)",
            padding:"4px", display:"flex", alignItems:"center", opacity: hovered ? 1 : 0, transition:"opacity 0.15s" }}
          onMouseEnter={e => e.currentTarget.style.color="#f43f5e"}
          onMouseLeave={e => e.currentTarget.style.color="rgba(190,100,140,0.3)"}>
          <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
            <path d="M3 4h10M6 4V2h4v2M5 4l.5 9h5L11 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      )}
    </li>
  );
}