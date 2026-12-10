import React, { useEffect, useRef, useState } from "react";

/**
 * Lightweight, 60fps interactive vector/dot-matrix field that responds to cursor proximity.
 */
export default function CursorField() {
  const canvasRef = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const mouse = { x: -9999, y: -9999 };
    let rafId = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      setCoords({ x: Math.round(e.clientX), y: Math.round(e.clientY) });
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseleave", onLeave);

    const spacing = 44;
    const radius = 170;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let x = spacing / 2; x < canvas.width; x += spacing) {
        for (let y = spacing / 2; y < canvas.height; y += spacing) {
          const dx = mouse.x - x;
          const dy = mouse.y - y;
          const dist = Math.hypot(dx, dy);

          if (dist < radius) {
            const strength = 1 - dist / radius;
            const px = x - (dx / (dist || 1)) * strength * 10;
            const py = y - (dy / (dist || 1)) * strength * 10;

            ctx.strokeStyle = `rgba(255, 77, 0, ${0.15 + strength * 0.55})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(px - 4, py);
            ctx.lineTo(px + 4, py);
            ctx.moveTo(px, py - 4);
            ctx.lineTo(px, py + 4);
            ctx.stroke();

            if (dist < 110) {
              ctx.strokeStyle = `rgba(255, 77, 0, ${strength * 0.22})`;
              ctx.beginPath();
              ctx.moveTo(px, py);
              ctx.lineTo(mouse.x, mouse.y);
              ctx.stroke();
            }
          } else {
            ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
            ctx.fillRect(x - 0.75, y - 0.75, 1.5, 1.5);
          }
        }
      }
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="cursor-canvas" aria-hidden="true" />
      <div className="cursor-hud">
        NITK 13.01°N 74.79°E // X:{String(coords.x).padStart(4, "0")} Y:{String(coords.y).padStart(4, "0")}
      </div>
    </>
  );
}

