import React, { useEffect, useRef } from "react";

// A connected honeycomb lattice with low-overhead ambient motion on desktop
// and a single static draw on mobile or when prefers-reduced-motion is set.
const BackgroundLattice = ({ theme = "dark" }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx) return undefined;

    const light = theme === "light";
    const bondColor = light ? "6,69,238" : "212,157,129";
    const atomColor = light ? "44,95,204" : "225,174,144";
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarsePointer = window.matchMedia("(pointer: coarse)");

    let width = 0;
    let height = 0;
    let frameId = 0;
    let lastFrame = 0;
    let activeTime = 0;
    let isScrolling = false;
    let scrollTimer = 0;
    let pointer = { x: 0, y: 0 };
    let targetPointer = { x: 0, y: 0 };

    let bonds = [];
    let atoms = [];

    const shouldAnimate = () =>
      !motionPreference.matches &&
      !coarsePointer.matches &&
      !document.hidden &&
      width >= 768;

    const buildLattice = () => {
      const radius = width < 640 ? 34 : 46;
      const rowHeight = Math.sqrt(3) * radius;
      const uniqueBonds = new Map();
      const uniqueAtoms = new Map();
      const pointKey = (p) => `${Math.round(p.x * 100)},${Math.round(p.y * 100)}`;
      for (let column = -3; column < width / (radius * 1.5) + 3; column++) {
        for (let row = -3; row < height / rowHeight + 3; row++) {
          const cx = column * radius * 1.5;
          const cy = (row + (column % 2) / 2) * rowHeight;
          const vertices = Array.from({ length: 6 }, (_, i) => ({
            x: cx + Math.cos((i * Math.PI) / 3) * radius,
            y: cy + Math.sin((i * Math.PI) / 3) * radius,
          }));
          vertices.forEach((start, i) => {
            const end = vertices[(i + 1) % 6];
            const key = [start, end].map(pointKey).sort().join("|");
            if (!uniqueAtoms.has(pointKey(start))) uniqueAtoms.set(pointKey(start), start);
            if (!uniqueBonds.has(key)) uniqueBonds.set(key, { start, end });
          });
        }
      }
      bonds = [...uniqueBonds.values()];
      atoms = [...uniqueAtoms.values()];
    };

    const membranePoint = (point, time) => {
      const phase = point.x * 0.005 + point.y * 0.006;
      return {
        x: point.x + Math.sin(phase - time * 0.22) * 2 + pointer.x,
        y: point.y + Math.sin(phase - time * 0.3) * 5 + pointer.y,
      };
    };

    const draw = (time) => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);
      const atmosphere = ctx.createRadialGradient(
        width * 0.85,
        height * 0.12,
        0,
        width * 0.6,
        height * 0.4,
        Math.max(width, height)
      );
      atmosphere.addColorStop(0, light ? "#eef3fc" : "#19130f");
      atmosphere.addColorStop(0.45, light ? "#f7f9fd" : "#100e0c");
      atmosphere.addColorStop(1, light ? "#f7f9fd" : "#100e0c");
      ctx.fillStyle = atmosphere;
      ctx.fillRect(0, 0, width, height);
      ctx.lineWidth = light ? 0.5 : 0.65;

      const patches = [
        { x: 0.86 + Math.sin(time * 0.09) * 0.06, y: 0.18 + Math.cos(time * 0.11) * 0.09, phase: 0 },
        { x: 0.1 + Math.cos(time * 0.08) * 0.05, y: 0.62 + Math.sin(time * 0.1) * 0.12, phase: 2.1 },
        { x: 0.72 + Math.sin(time * 0.07 + 1) * 0.12, y: 0.88 + Math.cos(time * 0.09) * 0.05, phase: 4.2 },
      ];
      const visibilityAt = (point) => {
        const x = point.x / width;
        const y = point.y / height;
        const distance = Math.hypot((x - 0.5) / 0.55, (y - 0.48) / 0.62);
        const quietCenter = 0.12 + 0.88 * Math.min(1, Math.max(0, (distance - 0.28) / 0.65));
        const reveal = patches.reduce((sum, patch) => {
          const field = Math.exp(-2 * (((x - patch.x) / 0.23) ** 2 + ((y - patch.y) / 0.28) ** 2));
          const fade = ((Math.cos(time * 0.28 + patch.phase) + 1) * 0.5) ** 2;
          return sum + field * fade;
        }, 0);
        return { reveal: Math.min(1, reveal), quietCenter };
      };

      bonds.forEach(({ start, end }) => {
        const a = membranePoint(start, time);
        const b = membranePoint(end, time);
        const { reveal, quietCenter } = visibilityAt({ x: (start.x + end.x) * 0.5, y: (start.y + end.y) * 0.5 });
        ctx.strokeStyle = `rgba(${bondColor},${(0.006 + 0.22 * reveal) * quietCenter * (light ? 0.45 : 1)})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      });

      const dotRadius = width < 640 ? 1.15 : 1.4;
      atoms.forEach((atom) => {
        const point = membranePoint(atom, time);
        const { reveal, quietCenter } = visibilityAt(atom);
        const opacity = (0.008 + 0.42 * reveal) * quietCenter * (light ? 0.5 : 1);
        ctx.fillStyle = `rgba(${atomColor},${opacity})`;
        ctx.beginPath();
        ctx.arc(point.x, point.y, dotRadius, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    const tick = (now) => {
      if (!shouldAnimate()) {
        frameId = 0;
        return;
      }
      frameId = requestAnimationFrame(tick);
      if (isScrolling || now - lastFrame < 100) return;
      const elapsed = lastFrame ? Math.min((now - lastFrame) / 1000, 0.15) : 0;
      lastFrame = now;
      activeTime += elapsed;
      pointer.x += (targetPointer.x - pointer.x) * 0.08;
      pointer.y += (targetPointer.y - pointer.y) * 0.08;
      draw(activeTime);
    };

    const syncAnimation = () => {
      cancelAnimationFrame(frameId);
      frameId = 0;
      lastFrame = 0;
      if (!shouldAnimate()) {
        pointer = { x: 0, y: 0 };
        draw(0);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildLattice();
      draw(shouldAnimate() ? activeTime : 0);
      syncAnimation();
    };

    const movePointer = (event) => {
      if (!shouldAnimate() || event.pointerType === "touch") return;
      targetPointer = { x: (event.clientX / width - 0.5) * 6, y: (event.clientY / height - 0.5) * 6 };
    };
    const resetPointer = () => {
      targetPointer = { x: 0, y: 0 };
    };
    const onScroll = () => {
      isScrolling = true;
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => {
        isScrolling = false;
      }, 140);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", movePointer, { passive: true });
    document.addEventListener("pointerleave", resetPointer);
    document.addEventListener("scroll", onScroll, { capture: true, passive: true });
    document.addEventListener("visibilitychange", syncAnimation);
    motionPreference.addEventListener("change", syncAnimation);
    coarsePointer.addEventListener("change", syncAnimation);

    return () => {
      cancelAnimationFrame(frameId);
      window.clearTimeout(scrollTimer);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", movePointer);
      document.removeEventListener("pointerleave", resetPointer);
      document.removeEventListener("scroll", onScroll, { capture: true });
      document.removeEventListener("visibilitychange", syncAnimation);
      motionPreference.removeEventListener("change", syncAnimation);
      coarsePointer.removeEventListener("change", syncAnimation);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-lattice-theme={theme}
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100dvh",
        zIndex: -90,
        pointerEvents: "none",
      }}
    />
  );
};

export default BackgroundLattice;
