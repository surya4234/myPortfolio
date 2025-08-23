import { useEffect, useState } from "react";

export default function CursorGlow() {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-50"
      style={{
        transform: `translate(${pos.x - 150}px, ${pos.y - 150}px)`,
      }}
    >
      <div className="w-[300px] h-[300px] rounded-full bg-blue-400/30 dark:bg-purple-500/20 blur-3xl" />
    </div>
  );
}
