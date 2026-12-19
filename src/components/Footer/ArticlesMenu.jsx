import React, { useCallback, useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { animated, useSpring } from "react-spring";
import { opticalSensor } from "../../data/opticalSensor.mjs";

const articles = [
  { path: "/Graphene", title: "Graphene" },
  { path: "/nanofluids", title: "Nanofluids" },
  { path: "/metrology", title: "Metrology of 2D materials" },
  { path: "/simulate-atoms", title: "Atomistic simulation" },
  { path: opticalSensor.path, title: opticalSensor.menuLabel },
];

export default function ArticlesMenu({ onNavigate, reducedMotion = false }) {
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const pinnedRef = useRef(false);
  const root = useRef(null);
  const trigger = useRef(null);
  const panelRef = useRef(null);
  const closeTimerRef = useRef(null);
  const lastPointerYRef = useRef(null);
  const { pathname } = useLocation();
  const active = articles.some(article => article.path.toLowerCase().replace(/\/$/, "") === pathname.toLowerCase().replace(/\/$/, ""));
  const pillMotion = useSpring({
    opacity: open ? 1 : 0,
    y: open ? 0 : 12,
    scaleX: open ? 1 : .92,
    scaleY: open ? 1 : .88,
    config: open
      ? { mass: .65, tension: 380, friction: 28 }
      : { mass: .6, tension: 400, friction: 32, clamp: true },
    immediate: reducedMotion,
  });

  const updatePinned = useCallback(next => {
    pinnedRef.current = next;
    setPinned(next);
  }, []);

  const cancelClose = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const closeMenu = useCallback(() => {
    cancelClose();
    updatePinned(false);
    setOpen(false);
  }, [cancelClose, updatePinned]);

  const scheduleClose = useCallback((delay = 260) => {
    cancelClose();
    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null;
      if (!pinnedRef.current && !panelRef.current?.contains(document.activeElement)) {
        setOpen(false);
      }
    }, delay);
  }, [cancelClose]);

  useEffect(() => () => cancelClose(), [cancelClose]);

  useEffect(() => { closeMenu(); }, [pathname, closeMenu]);

  useEffect(() => {
    if (!open) return undefined;
    const dismiss = event => {
      if (!root.current?.contains(event.target)) closeMenu();
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open, closeMenu]);

  useEffect(() => {
    if (!open || pinned) return undefined;

    const handlePointerMove = event => {
      if (event.pointerType !== "mouse") return;
      const prevY = lastPointerYRef.current;
      lastPointerYRef.current = event.clientY;

      if (closeTimerRef.current === null) return;
      if (event.target instanceof Node && root.current?.contains(event.target)) return;

      const panelEl = panelRef.current;
      const triggerEl = trigger.current;
      if (!panelEl || !triggerEl) return;

      const panelRect = panelEl.getBoundingClientRect();
      const triggerRect = triggerEl.getBoundingClientRect();
      const centerX = panelRect.left + panelRect.width * 0.5;
      const halfW = Math.max(panelRect.width, panelEl.offsetWidth || 0) * 0.5;
      const minX = centerX - halfW - 16;
      const maxX = centerX + halfW + 16;
      const minY = Math.min(panelRect.top, triggerRect.top - (panelEl.offsetHeight || panelRect.height) - 20) - 8;
      const maxY = triggerRect.bottom + 8;

      const inCorridorX = event.clientX >= minX && event.clientX <= maxX;
      const inCorridorY = event.clientY >= minY && event.clientY <= maxY;
      const inGap = event.clientY >= panelRect.bottom - 2 && event.clientY <= triggerRect.top + 2;
      const movingUp = prevY !== null && event.clientY < prevY;

      if (inCorridorX && inCorridorY && (movingUp || inGap)) {
        scheduleClose(260);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [open, pinned, scheduleClose]);

  return (
    <div
      ref={root}
      className="footer-articles"
      data-open={open ? "true" : "false"}
      onPointerEnter={event => {
        if (event.pointerType === "mouse") {
          lastPointerYRef.current = event.clientY;
          cancelClose();
          setOpen(true);
        }
      }}
      onPointerLeave={event => {
        // Touch pointers leave after lifting a finger, before the link's click.
        // Only mouse hover should dismiss the panel here.
        if (event.pointerType === "mouse") {
          lastPointerYRef.current = event.clientY;
          if (!pinnedRef.current && !panelRef.current?.contains(document.activeElement)) {
            scheduleClose(260);
          }
        }
      }}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) closeMenu(); }}
      onKeyDown={event => {
        if (event.key === "Escape") {
          event.preventDefault();
          closeMenu();
          trigger.current?.focus();
        }
      }}
    >
      <button
        ref={trigger}
        type="button"
        className="footer-articles-trigger"
        aria-expanded={open}
        aria-controls="footer-article-links"
        aria-current={active ? "true" : undefined}
        data-active={active || undefined}
        onClick={() => {
          if (!open) {
            cancelClose();
            updatePinned(true);
            setOpen(true);
          } else if (!pinnedRef.current) {
            cancelClose();
            updatePinned(true);
          } else {
            closeMenu();
          }
        }}
        onKeyDown={event => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            cancelClose();
            setOpen(true);
            const destination = event.key === "ArrowUp" ? "a:last-child" : "a:first-child";
            requestAnimationFrame(() => panelRef.current?.querySelector(destination)?.focus());
          }
        }}
      >
        <span className="footer-page-label">ARTICLES</span>
      </button>
      <animated.div
        ref={panelRef}
        id="footer-article-links"
        role="region"
        className="footer-articles-panel"
        aria-label="Articles"
        aria-hidden={!open}
        inert={!open ? true : undefined}
        data-open={open ? "true" : "false"}
        style={{
          opacity: pillMotion.opacity,
          "--articles-y": pillMotion.y.to(value => `${value}px`),
          "--articles-scale-x": pillMotion.scaleX,
          "--articles-scale-y": pillMotion.scaleY,
        }}
      >
        {articles.map(article => (
          <NavLink
            key={article.path}
            to={article.path}
            onClick={() => { closeMenu(); onNavigate(article.path); }}
          >
            <span>{article.title}</span>
          </NavLink>
        ))}
      </animated.div>
    </div>
  );
}
