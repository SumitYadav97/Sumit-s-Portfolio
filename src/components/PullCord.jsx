import { useEffect, useRef } from "react";

export function PullCord({ isDark, onToggle }) {
  const canvasRef = useRef(null);
  const hitRef = useRef(null);
  const toggleRef = useRef(onToggle);
  toggleRef.current = onToggle;

  useEffect(() => {
    const canvas = canvasRef.current;
    const hit = hitRef.current;
    if (!canvas || !hit) return;

    const ctx = canvas.getContext("2d");
    const anchorX = 32;
    const restLen = 104;
    let width = 64;
    let height = 156;
    let x = anchorX;
    let y = restLen;
    let vx = 0;
    let vy = 0;
    let dragging = false;
    let pulledEnough = false;
    let startY = 0;
    let rafId = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width || 64;
      height = rect.height || 156;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const onPointerDown = (e) => {
      dragging = true;
      pulledEnough = false;
      startY = e.clientY;
      hit.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e) => {
      if (!dragging) return;
      const rect = canvas.getBoundingClientRect();
      x = Math.max(12, Math.min(width - 12, e.clientX - rect.left));
      const pull = Math.max(0, e.clientY - startY);
      y = Math.min(height - 20, restLen + pull * 0.55);
      if (pull > 28) pulledEnough = true;
    };

    const release = () => {
      if (!dragging) return;
      dragging = false;
      if (pulledEnough) {
        toggleRef.current();
        vy = -5;
      }
    };

    const onClick = (e) => {
      if (e.detail === 0 || !pulledEnough) {
        vy = 9;
        vx = (Math.random() - 0.5) * 4;
        toggleRef.current();
      }
      pulledEnough = false;
    };

    hit.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
    hit.addEventListener("click", onClick);

    const animate = () => {
      if (!dragging) {
        const ax = (anchorX - x) * 0.14;
        const ay = (restLen - y) * 0.18;
        vx = (vx + ax) * 0.86;
        vy = (vy + ay) * 0.84;
        x += vx;
        y += vy;
      }

      ctx.clearRect(0, 0, width, height);
      const style = getComputedStyle(document.documentElement);
      const cordColor = style.getPropertyValue("--cord-col").trim() || "#4F4545";
      const knobColor = style.getPropertyValue("--cord-knob").trim() || "#1A1818";

      ctx.strokeStyle = cordColor;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(width / 2, 0);
      ctx.quadraticCurveTo((width / 2 + x) / 2, y * 0.55, x, y);
      ctx.stroke();

      ctx.fillStyle = knobColor;
      ctx.beginPath();
      ctx.arc(x, y + 6, 7, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#D6B26E";
      ctx.beginPath();
      ctx.arc(x, y + 6, 2.3, 0, Math.PI * 2);
      ctx.fill();

      hit.style.left = `${x}px`;
      hit.style.top = `${Math.max(12, y - 18)}px`;

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      hit.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
      hit.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <div className="cord" id="cord">
      <canvas ref={canvasRef} className="cord__cv" aria-hidden="true" />
      <button
        ref={hitRef}
        type="button"
        className="cord__hit"
        role="switch"
        aria-checked={isDark}
        aria-label="Toggle dark mode by pulling the cord"
        title="Pull cord to switch light / dark mode"
      />
    </div>
  );
}
