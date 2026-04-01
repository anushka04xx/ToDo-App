import { useState } from "react";

export default function AddTodo({ onAdd }) {
  const [text, setText] = useState("");
  const [focused, setFocused] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (text.trim() === "") return;
    onAdd(text.trim());
    setText("");
  }

  return (
    <form onSubmit={handleSubmit} style={{ display:"flex", gap:"8px", marginBottom:"18px" }}>
      <input
        type="text"
        value={text}
        onChange={e => setText(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder="add something cute..."
        style={{
          flex: 1,
          background: focused ? "rgba(253,242,248,0.9)" : "rgba(255,248,252,0.7)",
          border: focused ? "1.5px solid rgba(244,114,182,0.5)" : "1.5px solid rgba(249,168,212,0.3)",
          borderRadius: "14px",
          padding: "12px 16px",
          color: "#9d174d",
          fontSize: "0.875rem",
          outline: "none",
          transition: "all 0.2s",
          boxShadow: focused ? "0 0 0 4px rgba(249,168,212,0.15), 0 4px 16px rgba(244,114,182,0.08)" : "0 2px 8px rgba(249,168,212,0.1)",
          fontFamily: "'DM Sans', sans-serif",
        }}
      />
      <button
        type="submit"
        style={{
          background: "linear-gradient(135deg, #f472b6, #c084fc)",
          color: "#fff",
          fontWeight: 600,
          fontSize: "0.8rem",
          letterSpacing: "0.06em",
          padding: "12px 20px",
          borderRadius: "14px",
          border: "none",
          cursor: "pointer",
          transition: "transform 0.15s, box-shadow 0.2s, filter 0.2s",
          boxShadow: "0 4px 18px rgba(244,114,182,0.4), inset 0 1px 0 rgba(255,255,255,0.25)",
          fontFamily: "'DM Sans', sans-serif",
          whiteSpace: "nowrap",
        }}
        onMouseEnter={e => {
          e.currentTarget.style.transform = "translateY(-2px)";
          e.currentTarget.style.boxShadow = "0 8px 26px rgba(244,114,182,0.55), inset 0 1px 0 rgba(255,255,255,0.25)";
          e.currentTarget.style.filter = "brightness(1.06)";
        }}
        onMouseLeave={e => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "0 4px 18px rgba(244,114,182,0.4), inset 0 1px 0 rgba(255,255,255,0.25)";
          e.currentTarget.style.filter = "brightness(1)";
        }}
        onMouseDown={e => e.currentTarget.style.transform = "scale(0.97)"}
        onMouseUp={e => e.currentTarget.style.transform = "translateY(-2px)"}
      >
        add
      </button>
    </form>
  );
}