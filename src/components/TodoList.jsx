import TodoItem from "./TodoItem";

export default function TodoList({ todos, onDelete, onToggle, onEdit }) {
  const sorted = [...todos].sort((a, b) => {
    if (a.done === b.done) return 0;
    return a.done ? 1 : -1;
  });

  if (sorted.length === 0) {
    return (
      <div style={{ textAlign:"center", padding:"32px 0 24px" }}>
        <div style={{ fontSize:"1.6rem", marginBottom:"8px", opacity:0.5 }}>🌸</div>
        <p style={{ fontSize:"0.75rem", color:"rgba(190,100,140,0.45)", letterSpacing:"0.12em",
          textTransform:"uppercase", fontFamily:"'DM Sans', sans-serif" }}>
          no tasks yet
        </p>
      </div>
    );
  }

  return (
    <ul style={{ display:"flex", flexDirection:"column", gap:"7px", padding:0, margin:0 }}>
      {sorted.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onDelete={onDelete} onToggle={onToggle} onEdit={onEdit} />
      ))}
    </ul>
  );
}