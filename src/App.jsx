import { useState, useEffect, useRef } from "react";
import { getTodos, addTodo, deleteTodo, toggleTodo, editTodo, deleteAllTodos } from "./data";
import AddTodo from "./components/AddTodo";
import TodoList from "./components/TodoList";

function FloatingPetals() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animId;
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);

    const petals = Array.from({ length: 18 }, (_, i) => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: Math.random() * 10 + 6,
      opacity: Math.random() * 0.35 + 0.1,
      speed: Math.random() * 0.4 + 0.15,
      drift: Math.random() * 0.6 - 0.3,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.02,
      sway: Math.random() * 2,
      swaySpeed: Math.random() * 0.01 + 0.005,
      swayOffset: Math.random() * Math.PI * 2,
    }));

    const drawPetal = (ctx, x, y, size, rotation, opacity) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.globalAlpha = opacity;
      ctx.beginPath();
      ctx.moveTo(0, -size);
      ctx.bezierCurveTo(size * 0.6, -size * 0.5, size * 0.6, size * 0.5, 0, size * 0.3);
      ctx.bezierCurveTo(-size * 0.6, size * 0.5, -size * 0.6, -size * 0.5, 0, -size);
      const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, size);
      grad.addColorStop(0, "#fda4af");
      grad.addColorStop(1, "#f9a8d4");
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.restore();
    };

    let t = 0;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      t += 0.016;
      petals.forEach((p) => {
        p.y += p.speed;
        p.x += p.drift + Math.sin(t * p.swaySpeed * 60 + p.swayOffset) * p.sway * 0.05;
        p.rotation += p.rotSpeed;
        if (p.y > canvas.height + 30) {
          p.y = -30;
          p.x = Math.random() * canvas.width;
        }
        drawPetal(ctx, p.x, p.y, p.size, p.rotation, p.opacity);
      });
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={canvasRef} style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" }} />;
}

export default function App() {
  const [todos, setTodos] = useState([]);
  useEffect(() => { setTodos(getTodos()); }, []);

  const handleAdd = (t) => { addTodo({ id: Date.now(), text: t, done: false }); setTodos(getTodos()); };
  const handleDelete = (id) => { deleteTodo(id); setTodos(getTodos()); };
  const handleToggle = (id) => { toggleTodo(id); setTodos(getTodos()); };
  const handleEdit = (id, t) => { editTodo(id, t); setTodos(getTodos()); };
  const handleDeleteAll = () => { deleteAllTodos(); setTodos(getTodos()); };

  const doneCount = todos.filter((t) => t.done).length;
  const totalCount = todos.length;
  const progress = totalCount > 0 ? (doneCount / totalCount) * 100 : 0;

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(160deg, #fff0f6 0%, #fce7f3 30%, #f3e8ff 65%, #fdf2fb 100%)",
      display: "flex", alignItems: "flex-start", justifyContent: "center",
      padding: "56px 16px 80px", position: "relative", overflow: "hidden",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;700&family=DM+Sans:wght@400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::placeholder { color: rgba(190,100,140,0.35) !important; }
        @keyframes floatIn { from { opacity:0; transform: translateY(24px) scale(0.97); } to { opacity:1; transform: translateY(0) scale(1); } }
        @keyframes blobA { 0%,100%{transform:scale(1) translate(0,0)} 50%{transform:scale(1.1) translate(16px,12px)} }
        @keyframes blobB { 0%,100%{transform:scale(1) translate(0,0)} 50%{transform:scale(1.08) translate(-14px,18px)} }
        @keyframes blobC { 0%,100%{transform:scale(1) translate(0,0)} 50%{transform:scale(1.12) translate(10px,-16px)} }
        @keyframes shimmer { 0%{background-position:200% center} 100%{background-position:-200% center} }
      `}</style>

      <FloatingPetals />

      {/* Background blobs */}
      <div style={{ position:"fixed", top:"-100px", left:"-80px", width:"480px", height:"480px",
        background:"radial-gradient(circle, rgba(249,168,212,0.35) 0%, transparent 60%)",
        borderRadius:"50%", pointerEvents:"none", zIndex:0, animation:"blobA 10s ease-in-out infinite" }} />
      <div style={{ position:"fixed", bottom:"-80px", right:"-60px", width:"400px", height:"400px",
        background:"radial-gradient(circle, rgba(216,180,254,0.3) 0%, transparent 60%)",
        borderRadius:"50%", pointerEvents:"none", zIndex:0, animation:"blobB 13s ease-in-out infinite" }} />
      <div style={{ position:"fixed", top:"40%", right:"5%", width:"280px", height:"280px",
        background:"radial-gradient(circle, rgba(253,164,175,0.22) 0%, transparent 60%)",
        borderRadius:"50%", pointerEvents:"none", zIndex:0, animation:"blobC 8s ease-in-out infinite" }} />
      <div style={{ position:"fixed", top:"20%", left:"5%", width:"220px", height:"220px",
        background:"radial-gradient(circle, rgba(251,207,232,0.25) 0%, transparent 60%)",
        borderRadius:"50%", pointerEvents:"none", zIndex:0 }} />

      {/* Card */}
      <div style={{ width:"100%", maxWidth:"460px", position:"relative", zIndex:1, animation:"floatIn 0.7s cubic-bezier(0.16,1,0.3,1) both" }}>
        {/* Outer glow ring */}
        <div style={{
          position:"absolute", inset:"-3px", borderRadius:"30px",
          background:"linear-gradient(135deg, rgba(249,168,212,0.6), rgba(216,180,254,0.5), rgba(253,164,175,0.4))",
          filter:"blur(14px)", zIndex:-1, opacity:0.8,
        }} />

        <div style={{
          background:"rgba(255,248,252,0.82)",
          backdropFilter:"blur(40px)", WebkitBackdropFilter:"blur(40px)",
          border:"1px solid rgba(249,168,212,0.35)",
          borderRadius:"28px",
          padding:"36px 32px 32px",
          boxShadow:"0 32px 80px rgba(236,72,153,0.1), 0 8px 32px rgba(216,180,254,0.15), inset 0 1px 0 rgba(255,255,255,0.9)",
          position:"relative", overflow:"hidden",
        }}>
          {/* Top shimmer stripe */}
          <div style={{
            position:"absolute", top:0, left:"12%", right:"12%", height:"1px",
            background:"linear-gradient(90deg, transparent, rgba(249,168,212,0.8), rgba(216,180,254,0.6), transparent)",
          }} />
          {/* Inner corner accent */}
          <div style={{
            position:"absolute", top:0, right:0, width:"160px", height:"160px",
            background:"radial-gradient(circle at 80% 10%, rgba(216,180,254,0.2) 0%, transparent 60%)",
            pointerEvents:"none",
          }} />

          {/* Header */}
          <div style={{ marginBottom:"24px" }}>
            <div style={{ display:"flex", alignItems:"center", gap:"10px", marginBottom:"6px" }}>
              {/* Flower icon */}
              <div style={{
                width:"34px", height:"34px", flexShrink:0,
                background:"linear-gradient(135deg, #f472b6, #c084fc)",
                borderRadius:"10px",
                display:"flex", alignItems:"center", justifyContent:"center",
                boxShadow:"0 4px 14px rgba(244,114,182,0.35)",
              }}>
                <svg width="17" height="17" viewBox="0 0 20 20" fill="none">
                  <circle cx="10" cy="10" r="2.5" fill="white" opacity="0.95"/>
                  <ellipse cx="10" cy="5" rx="2" ry="3" fill="white" opacity="0.75"/>
                  <ellipse cx="10" cy="15" rx="2" ry="3" fill="white" opacity="0.75"/>
                  <ellipse cx="5" cy="10" rx="3" ry="2" fill="white" opacity="0.75"/>
                  <ellipse cx="15" cy="10" rx="3" ry="2" fill="white" opacity="0.75"/>
                  <ellipse cx="6.5" cy="6.5" rx="2" ry="2.8" fill="white" opacity="0.6" transform="rotate(-45 6.5 6.5)"/>
                  <ellipse cx="13.5" cy="6.5" rx="2" ry="2.8" fill="white" opacity="0.6" transform="rotate(45 13.5 6.5)"/>
                  <ellipse cx="6.5" cy="13.5" rx="2" ry="2.8" fill="white" opacity="0.6" transform="rotate(45 6.5 13.5)"/>
                  <ellipse cx="13.5" cy="13.5" rx="2" ry="2.8" fill="white" opacity="0.6" transform="rotate(-45 13.5 13.5)"/>
                </svg>
              </div>
              <div>
                <h1 style={{
                  fontFamily:"'Playfair Display', Georgia, serif",
                  fontSize:"1.65rem", fontWeight:700,
                  background:"linear-gradient(135deg, #be185d 0%, #7c3aed 100%)",
                  WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text",
                  lineHeight:1.1, letterSpacing:"-0.01em",
                }}>my tasks ♡</h1>
              </div>
            </div>
            {totalCount > 0 && (
              <p style={{ fontSize:"0.75rem", color:"rgba(190,100,140,0.65)", letterSpacing:"0.05em", paddingLeft:"2px" }}>
                {doneCount} of {totalCount} completed
              </p>
            )}
          </div>

          {/* Progress bar */}
          {totalCount > 0 && (
            <div style={{ marginBottom:"22px" }}>
              <div style={{ width:"100%", height:"5px", background:"rgba(249,168,212,0.2)", borderRadius:"99px", overflow:"hidden" }}>
                <div style={{
                  height:"100%", width:`${progress}%`,
                  background:"linear-gradient(90deg, #f472b6, #c084fc, #a78bfa)",
                  borderRadius:"99px",
                  transition:"width 0.7s cubic-bezier(0.4,0,0.2,1)",
                  boxShadow:"0 0 10px rgba(244,114,182,0.5)",
                }} />
              </div>
            </div>
          )}

          <AddTodo onAdd={handleAdd} />
          <TodoList todos={todos} onDelete={handleDelete} onToggle={handleToggle} onEdit={handleEdit} />

          {totalCount > 0 && (
            <div style={{ marginTop:"20px", display:"flex", justifyContent:"flex-end" }}>
              <button onClick={handleDeleteAll}
                style={{ fontSize:"0.68rem", color:"rgba(190,100,140,0.4)", letterSpacing:"0.12em",
                  textTransform:"uppercase", background:"none", border:"none", cursor:"pointer",
                  transition:"color 0.2s", fontFamily:"'DM Sans', sans-serif" }}
                onMouseEnter={e => e.target.style.color = "#f43f5e"}
                onMouseLeave={e => e.target.style.color = "rgba(190,100,140,0.4)"}>
                clear all
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}