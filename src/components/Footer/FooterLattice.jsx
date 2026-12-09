import React, { useEffect, useRef, useState } from "react";

/**
 * FooterLattice — renders a subtle graphene benzene-ring composition
 * clipped into the left end of the footer pill. Keeps mobile/reduced-motion static
 * and throttles desktop animation to avoid continuous 60fps main-thread work.
 */
const FooterLattice = ({ accent = "#d49d81" }) => {
  const canvasRef = useRef(null);
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth <= 640 : false
  );

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 640);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    let animId = 0;
    let lastTick = 0;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

    const W = isMobile ? 40 : 72;
    const H = isMobile ? 50 : 56;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const rings = [
      { x: W * 0.42, y: H * 0.5, radius: isMobile ? 10 : 17, opacity: 0.55, angle: 0, vAngle: 0.004 },
      { x: W * 0.82, y: H * 0.22, radius: isMobile ? 5 : 9, opacity: 0.2, angle: 1.0, vAngle: 0.006 },
      { x: W * 0.08, y: H * 0.78, radius: isMobile ? 4.5 : 8, opacity: 0.15, angle: 2.5, vAngle: 0.005 },
    ];

    const drawRing = (r) => {
      const sides = 6;
      const color = accent;
      ctx.globalAlpha = r.opacity;

      ctx.beginPath();
      for (let i = 0; i <= sides; i++) {
        const theta = r.angle + (i * 2 * Math.PI) / sides;
        const px = r.x + r.radius * Math.cos(theta);
        const py = r.y + r.radius * Math.sin(theta);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      for (let i = 0; i < sides; i++) {
        const theta = r.angle + (i * 2 * Math.PI) / sides;
        const px = r.x + r.radius * Math.cos(theta);
        const py = r.y + r.radius * Math.sin(theta);
        ctx.beginPath();
        ctx.arc(px, py, r.radius * 0.13, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
      }
    };

    const drawFrame = (advance) => {
      ctx.clearRect(0, 0, W, H);
      rings.forEach((r) => {
        if (advance) r.angle += r.vAngle * 3;
        drawRing(r);
      });
    };

    const shouldAnimate = () => !motionPreference.matches && !isMobile && !document.hidden;

    const render = (now = 0) => {
      if (!shouldAnimate()) {
        animId = 0;
        return;
      }
      animId = requestAnimationFrame(render);
      if (now - lastTick < 66) return;
      lastTick = now;
      drawFrame(true);
    };

    const handleMotionChange = () => {
      cancelAnimationFrame(animId);
      animId = 0;
      lastTick = 0;
      drawFrame(false);
      if (shouldAnimate()) animId = requestAnimationFrame(render);
    };

    drawFrame(false);
    if (shouldAnimate()) animId = requestAnimationFrame(render);
    motionPreference.addEventListener("change", handleMotionChange);
    document.addEventListener("visibilitychange", handleMotionChange);
    return () => {
      cancelAnimationFrame(animId);
      motionPreference.removeEventListener("change", handleMotionChange);
      document.removeEventListener("visibilitychange", handleMotionChange);
    };
  }, [isMobile, accent]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: isMobile ? "40px" : "72px",
        height: isMobile ? "50px" : "56px",
        pointerEvents: "none",
        borderRadius: "100px 0 0 100px",
        cornerShape: "var(--apple-pill-corner, round)",
      }}
    />
  );
};

export default FooterLattice;
