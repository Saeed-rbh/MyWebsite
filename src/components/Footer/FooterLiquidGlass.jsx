import React, { useEffect, useRef } from "react";
import { LiquidGlass } from "@ybouane/liquidglass";
import { applyControlContrast, createGlassSampler } from "./footerContrast";

const SAMPLE_PAD = 26;

function parseRgba(value) {
  if (!value || value === "transparent") return [0, 0, 0, 0];
  const match = value.match(/^rgba?\(([^)]+)\)$/i);
  if (!match) return [0, 0, 0, 0];
  const parts = match[1].split(/[\s,/]+/).filter(Boolean).map(Number);
  if (parts.length < 3 || parts.some(Number.isNaN)) return [0, 0, 0, 0];
  return [parts[0], parts[1], parts[2], parts[3] ?? 1];
}

function splitTopLevelCommas(input) {
  const parts = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (ch === "(") depth++;
    else if (ch === ")") depth = Math.max(0, depth - 1);
    else if (ch === "," && depth === 0) {
      parts.push(input.slice(start, i).trim());
      start = i + 1;
    }
  }
  const tail = input.slice(start).trim();
  if (tail) parts.push(tail);
  return parts;
}

function extractGradientLayers(bgImage) {
  if (!bgImage || bgImage === "none") return [];
  return splitTopLevelCommas(bgImage).filter(layer => /^(linear|radial)-gradient\(/i.test(layer));
}

function parseColorStops(tokens) {
  const stops = [];
  for (const token of tokens) {
    const colorMatch = token.match(/^(rgba?\([^)]+\)|#[0-9a-f]{3,8}|transparent)(?:\s+([\d.]+)%)?$/i);
    if (!colorMatch) continue;
    stops.push({
      color: colorMatch[1],
      pos: colorMatch[2] !== undefined ? Math.max(0, Math.min(1, Number(colorMatch[2]) / 100)) : null,
    });
  }
  if (stops.length < 2) return null;
  if (stops[0].pos === null) stops[0].pos = 0;
  if (stops[stops.length - 1].pos === null) stops[stops.length - 1].pos = 1;
  let lastKnown = 0;
  for (let i = 1; i < stops.length; i++) {
    if (stops[i].pos !== null) {
      const span = i - lastKnown;
      if (span > 1) {
        const startPos = stops[lastKnown].pos;
        const endPos = stops[i].pos;
        for (let k = 1; k < span; k++) {
          stops[lastKnown + k].pos = startPos + ((endPos - startPos) * k) / span;
        }
      }
      lastKnown = i;
    }
  }
  return stops;
}

function paintGradientLayer(ctx, layer, rect) {
  const linearMatch = layer.match(/^linear-gradient\((.*)\)$/i);
  if (linearMatch) {
    const args = splitTopLevelCommas(linearMatch[1]);
    if (!args.length) return;
    let angleDeg = 180;
    let stopStart = 0;
    const first = args[0];
    const degMatch = first.match(/^([-\d.]+)deg$/i);
    if (degMatch) {
      angleDeg = Number(degMatch[1]);
      stopStart = 1;
    } else if (/^to\s+/i.test(first)) {
      if (/right/i.test(first) && /bottom/i.test(first)) angleDeg = 135;
      else if (/right/i.test(first)) angleDeg = 90;
      else if (/left/i.test(first)) angleDeg = 270;
      else if (/top/i.test(first)) angleDeg = 0;
      else angleDeg = 180;
      stopStart = 1;
    }
    const stops = parseColorStops(args.slice(stopStart));
    if (!stops) return;
    const rad = (angleDeg * Math.PI) / 180;
    const dx = Math.sin(rad);
    const dy = -Math.cos(rad);
    const halfLen = (Math.abs(rect.width * dx) + Math.abs(rect.height * dy)) * 0.5;
    const cx = rect.left + rect.width * 0.5;
    const cy = rect.top + rect.height * 0.5;
    const grad = ctx.createLinearGradient(
      cx - dx * halfLen,
      cy - dy * halfLen,
      cx + dx * halfLen,
      cy + dy * halfLen
    );
    for (const s of stops) {
      try {
        grad.addColorStop(s.pos, s.color);
      } catch {
        // Ignore unsupported color syntax in an individual stop.
      }
    }
    ctx.fillStyle = grad;
    ctx.fill();
    return;
  }

  const radialMatch = layer.match(/^radial-gradient\((.*)\)$/i);
  if (radialMatch) {
    const args = splitTopLevelCommas(radialMatch[1]);
    if (!args.length) return;
    let cx = rect.left + rect.width * 0.5;
    let cy = rect.top + rect.height * 0.5;
    let stopStart = 0;
    if (!/^(rgba?\(|#|transparent)/i.test(args[0])) {
      const atMatch = args[0].match(/at\s+([\d.]+)%?\s+([\d.]+)%?/i);
      if (atMatch) {
        cx = rect.left + (Number(atMatch[1]) / 100) * rect.width;
        cy = rect.top + (Number(atMatch[2]) / 100) * rect.height;
      }
      stopStart = 1;
    }
    const stops = parseColorStops(args.slice(stopStart));
    if (!stops) return;
    const radius = Math.max(rect.width, rect.height) * 0.65;
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(1, radius));
    for (const s of stops) {
      try {
        grad.addColorStop(s.pos, s.color);
      } catch {
        // Ignore unsupported color syntax.
      }
    }
    ctx.fillStyle = grad;
    ctx.fill();
  }
}

function roundedRectPath(ctx, x, y, w, h, r) {
  const radius = Math.max(0, Math.min(r, w * 0.5, h * 0.5));
  ctx.beginPath();
  if (radius <= 0.5) {
    ctx.rect(x, y, w, h);
  } else if (typeof ctx.roundRect === "function") {
    ctx.roundRect(x, y, w, h, radius);
  } else {
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }
}

function rectsIntersect(a, b) {
  return (
    a.left < b.right &&
    a.right > b.left &&
    a.top < b.bottom &&
    a.bottom > b.top
  );
}

function intersectRects(a, b) {
  const left = Math.max(a.left, b.left);
  const top = Math.max(a.top, b.top);
  const right = Math.min(a.right, b.right);
  const bottom = Math.min(a.bottom, b.bottom);
  if (right <= left || bottom <= top) return null;
  return { left, top, right, bottom, width: right - left, height: bottom - top };
}

function drawFittedMedia(ctx, media, natW, natH, rect, fit) {
  if (!natW || !natH || rect.width <= 0 || rect.height <= 0) return;
  if (fit === "cover") {
    const scale = Math.max(rect.width / natW, rect.height / natH);
    const sw = rect.width / scale;
    const sh = rect.height / scale;
    const sx = (natW - sw) * 0.5;
    const sy = (natH - sh) * 0.5;
    ctx.drawImage(media, sx, sy, sw, sh, rect.left, rect.top, rect.width, rect.height);
  } else if (fit === "contain" || fit === "scale-down") {
    const scale = Math.min(rect.width / natW, rect.height / natH);
    const dw = natW * scale;
    const dh = natH * scale;
    const dx = rect.left + (rect.width - dw) * 0.5;
    const dy = rect.top + (rect.height - dh) * 0.5;
    ctx.drawImage(media, dx, dy, dw, dh);
  } else {
    ctx.drawImage(media, rect.left, rect.top, rect.width, rect.height);
  }
}

function buildSvgShapePath(shape) {
  const tag = shape.tagName.toLowerCase();
  if (tag === "path") {
    const d = shape.getAttribute("d");
    return d ? new Path2D(d) : null;
  }
  const p = new Path2D();
  if (tag === "line") {
    p.moveTo(Number(shape.getAttribute("x1") || 0), Number(shape.getAttribute("y1") || 0));
    p.lineTo(Number(shape.getAttribute("x2") || 0), Number(shape.getAttribute("y2") || 0));
    return p;
  }
  if (tag === "rect") {
    const x = Number(shape.getAttribute("x") || 0);
    const y = Number(shape.getAttribute("y") || 0);
    const w = Number(shape.getAttribute("width") || 0);
    const h = Number(shape.getAttribute("height") || 0);
    if (w <= 0 || h <= 0) return null;
    p.rect(x, y, w, h);
    return p;
  }
  if (tag === "circle") {
    const cx = Number(shape.getAttribute("cx") || 0);
    const cy = Number(shape.getAttribute("cy") || 0);
    const r = Number(shape.getAttribute("r") || 0);
    if (r <= 0) return null;
    p.arc(cx, cy, r, 0, Math.PI * 2);
    return p;
  }
  if (tag === "ellipse") {
    const cx = Number(shape.getAttribute("cx") || 0);
    const cy = Number(shape.getAttribute("cy") || 0);
    const rx = Number(shape.getAttribute("rx") || 0);
    const ry = Number(shape.getAttribute("ry") || 0);
    if (rx <= 0 || ry <= 0) return null;
    p.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    return p;
  }
  if (tag === "polyline" || tag === "polygon") {
    const raw = (shape.getAttribute("points") || "").trim();
    if (!raw) return null;
    const nums = raw.split(/[\s,]+/).map(Number);
    if (nums.length < 4) return null;
    p.moveTo(nums[0], nums[1]);
    for (let i = 2; i + 1 < nums.length; i += 2) {
      p.lineTo(nums[i], nums[i + 1]);
    }
    if (tag === "polygon") p.closePath();
    return p;
  }
  return null;
}

function paintSvgElement(ctx, svg, sampleBox, dpr) {
  const shapes = svg.querySelectorAll("path, line, rect, circle, ellipse, polyline, polygon");
  for (let i = 0; i < shapes.length && i < 180; i++) {
    const shape = shapes[i];
    const sr = shape.getBoundingClientRect();
    if (sr.width === 0 && sr.height === 0) continue;
    const padded = { left: sr.left - 2, top: sr.top - 2, right: sr.right + 2, bottom: sr.bottom + 2 };
    if (!rectsIntersect(padded, sampleBox)) continue;
    const style = getComputedStyle(shape);
    if (style.display === "none" || style.visibility === "hidden" || parseFloat(style.opacity) <= 0) continue;
    const ctm = typeof shape.getScreenCTM === "function" ? shape.getScreenCTM() : null;
    if (!ctm) continue;
    let path;
    try {
      path = buildSvgShapePath(shape);
    } catch {
      path = null;
    }
    if (!path) continue;
    ctx.save();
    ctx.globalAlpha *= parseFloat(style.opacity || "1");
    ctx.setTransform(ctm.a * dpr, ctm.b * dpr, ctm.c * dpr, ctm.d * dpr, ctm.e * dpr, ctm.f * dpr);
    const fill = style.fill;
    if (fill && fill !== "none" && !fill.startsWith("url(")) {
      ctx.fillStyle = fill;
      ctx.fill(path);
    }
    const stroke = style.stroke;
    if (stroke && stroke !== "none" && !stroke.startsWith("url(")) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = parseFloat(style.strokeWidth || "1") || 1;
      ctx.stroke(path);
    }
    ctx.restore();
  }
}

function paintDirectTextNodes(ctx, el, style, sampleBox, sharedRange) {
  let hasTextChild = false;
  for (let node = el.firstChild; node; node = node.nextSibling) {
    if (node.nodeType === 3 && node.nodeValue && node.nodeValue.trim()) {
      hasTextChild = true;
      break;
    }
  }
  if (!hasTextChild) return;

  const fontSize = parseFloat(style.fontSize) || 14;
  let fillColor = style.color || "#faf9f1";
  const webkitFill = style.webkitTextFillColor;
  if (webkitFill && webkitFill !== "transparent" && parseRgba(webkitFill)[3] > 0) {
    fillColor = webkitFill;
  } else if (parseRgba(fillColor)[3] === 0) {
    fillColor = "#edc7af";
  }

  ctx.save();
  ctx.font = `${style.fontStyle || "normal"} ${style.fontWeight || "400"} ${fontSize}px ${style.fontFamily || "sans-serif"}`;
  ctx.fillStyle = fillColor;
  ctx.textBaseline = "alphabetic";
  if ("letterSpacing" in ctx && style.letterSpacing && style.letterSpacing !== "normal") {
    ctx.letterSpacing = style.letterSpacing;
  }

  const transformText = (raw) => {
    const tt = style.textTransform;
    if (tt === "uppercase") return raw.toUpperCase();
    if (tt === "lowercase") return raw.toLowerCase();
    return raw;
  };

  for (let node = el.firstChild; node; node = node.nextSibling) {
    if (node.nodeType !== 3) continue;
    const text = node.nodeValue || "";
    if (!text.trim()) continue;

    sharedRange.selectNodeContents(node);
    const clientRects = sharedRange.getClientRects();
    if (!clientRects.length) continue;

    if (clientRects.length === 1) {
      const r = clientRects[0];
      if (rectsIntersect(r, sampleBox)) {
        const normalized = transformText(text.replace(/\s+/g, " "));
        ctx.fillText(normalized, r.left, r.top + fontSize * 0.8);
      }
      continue;
    }

    // Multi-line text node: group words per visual line intersecting sampleBox.
    const tokens = [...text.matchAll(/\S+\s*/g)];
    let lineText = "";
    let lineLeft = 0;
    let lineTop = null;
    const flushLine = () => {
      if (!lineText || lineTop === null) return;
      if (lineTop + fontSize >= sampleBox.top - 4 && lineTop <= sampleBox.bottom + 4) {
        ctx.fillText(transformText(lineText.replace(/\s+$/, "")), lineLeft, lineTop + fontSize * 0.8);
      }
      lineText = "";
      lineTop = null;
    };

    for (const token of tokens) {
      const start = token.index;
      const end = start + token[0].length;
      sharedRange.setStart(node, start);
      sharedRange.setEnd(node, end);
      const r = sharedRange.getBoundingClientRect();
      if (!r.width && !r.height) continue;
      if (lineTop === null) {
        lineTop = r.top;
        lineLeft = r.left;
        lineText = token[0];
      } else if (Math.abs(r.top - lineTop) <= 3.5) {
        lineText += token[0];
      } else {
        flushLine();
        lineTop = r.top;
        lineLeft = r.left;
        lineText = token[0];
      }
    }
    flushLine();
  }

  ctx.restore();
}

function buildGlassConfigs(theme, isMobile) {
  // Keep inner SDF corner radius slightly tighter than superellipse(1.5) so the WebGL
  // refraction fills 100% of the CSS squircle clip without any corner gap, while
  // zeroing all shader lighting/rim/shadow terms so the original CSS pill design stays intact.
  const sdfRadius = isMobile ? 15 : 16;
  const pillZ = isMobile ? 32 : 36;
  const pureRefractionBase = {
    cornerRadius: sdfRadius,
    zRadius: pillZ,
    blurAmount: 0.34,
    refraction: 0.85,
    chromAberration: 0.0,
    edgeHighlight: 0.0,
    specular: 0.0,
    fresnel: 0.0,
    distortion: 0.0,
    saturation: theme === "cfe" ? 0.35 : 0.25,
    tintStrength: 0.0,
    brightness: 0.0,
    shadowOpacity: 0.0,
    shadowSpread: 0,
    shadowOffsetY: 0,
  };

  return {
    main: pureRefractionBase,
    action: pureRefractionBase,
  };
}

export default function FooterLiquidGlass({
  glassRootRef,
  inkRootRef,
  theme = "dark",
  isMobile = false,
  hidden = false,
  pathname = "/",
  onReadyChange,
}) {
  const stageRef = useRef(null);
  const sceneCanvasRef = useRef(null);
  const mainPaneRef = useRef(null);
  const actionPaneRef = useRef(null);
  const stateRef = useRef({
    theme,
    isMobile,
    hidden,
    mainHover: false,
    actionHover: false,
    actionPressed: false,
  });

  stateRef.current.theme = theme;
  stateRef.current.isMobile = isMobile;
  stateRef.current.hidden = hidden;

  useEffect(() => {
    const stage = stageRef.current;
    const sceneCanvas = sceneCanvasRef.current;
    const mainPane = mainPaneRef.current;
    const actionPane = actionPaneRef.current;
    if (!stage || !sceneCanvas || !mainPane || !actionPane) return undefined;

    let cancelled = false;
    let lgInstance = null;
    let rafId = 0;
    let initHandle = null;
    let backdropDirty = true;
    let contrastDirty = true;
    let geoUntil = 0;
    let scrollUntil = 0;
    let lastBackdropTick = 0;
    let lastContrastProbe = 0;
    const sharedRange = document.createRange();
    const PROBE_W = 120;
    const PROBE_H = 36;
    const probeCanvas = document.createElement("canvas");
    probeCanvas.width = PROBE_W;
    probeCanvas.height = PROBE_H;
    const probeCtx = probeCanvas.getContext("2d", { willReadFrequently: true });

    const applyConfigs = () => {
      const { theme: curTheme, isMobile: curMobile, mainHover, actionHover, actionPressed } = stateRef.current;
      const cfgs = buildGlassConfigs(curTheme, curMobile, mainHover, actionHover, actionPressed);
      const nextMain = JSON.stringify(cfgs.main);
      const nextAction = JSON.stringify(cfgs.action);
      if (mainPane.dataset.config !== nextMain) mainPane.dataset.config = nextMain;
      if (actionPane.dataset.config !== nextAction) actionPane.dataset.config = nextAction;
    };

    const resizeSceneCanvas = () => {
      const vw = Math.max(1, window.innerWidth);
      const vh = Math.max(1, window.innerHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, stateRef.current.isMobile ? 1 : 1.25);
      const targetW = Math.round(vw * dpr);
      const targetH = Math.round(vh * dpr);
      if (sceneCanvas.width !== targetW || sceneCanvas.height !== targetH) {
        sceneCanvas.width = targetW;
        sceneCanvas.height = targetH;
        backdropDirty = true;
        contrastDirty = true;
      }
      return { vw, vh, dpr };
    };

    const syncPaneGeometry = (pane, targetEl, allowScale = false) => {
      const hidePane = () => {
        pane.style.opacity = "0";
        pane.style.visibility = "hidden";
        pane.style.left = "-9999px";
        pane.style.top = "-9999px";
        return null;
      };

      if (!targetEl) return hidePane();
      const style = getComputedStyle(targetEl);
      const opacity = parseFloat(style.opacity || "1");
      if (
        style.display === "none" ||
        style.visibility === "hidden" ||
        opacity <= 0.01
      ) {
        return hidePane();
      }

      const rect = targetEl.getBoundingClientRect();
      const baseW = Math.max(24, Math.round(targetEl.offsetWidth || rect.width));
      const baseH = Math.max(24, Math.round(targetEl.offsetHeight || rect.height));
      if (rect.width <= 2 || rect.height <= 2 || rect.top > window.innerHeight + 30 || rect.bottom < -30) {
        return hidePane();
      }

      const parentTransform = targetEl.parentElement ? getComputedStyle(targetEl.parentElement).transform : "none";
      let rootTy = 0;
      if (parentTransform && parentTransform !== "none") {
        try {
          rootTy = new DOMMatrix(parentTransform).m42 || 0;
        } catch {
          rootTy = 0;
        }
      }

      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.5 - rootTy;
      const left = Math.round((cx - baseW * 0.5) * 10) / 10;
      const top = Math.round((cy - baseH * 0.5) * 10) / 10;

      if (pane.style.width !== `${baseW}px`) pane.style.width = `${baseW}px`;
      if (pane.style.height !== `${baseH}px`) pane.style.height = `${baseH}px`;
      pane.style.left = `${left}px`;
      pane.style.top = `${top}px`;
      pane.style.opacity = String(Math.min(1, Math.max(0, opacity)));
      pane.style.visibility = "visible";

      if (allowScale) {
        const sx = baseW > 0 ? rect.width / baseW : 1;
        const sy = baseH > 0 ? rect.height / baseH : 1;
        if (Math.abs(sx - 1) > 0.01 || Math.abs(sy - 1) > 0.01) {
          pane.style.transform = `scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
        } else if (pane.style.transform) {
          pane.style.transform = "";
        }
      }

      const fullHalfW = Math.max(rect.width, baseW) * 0.5;
      const fullHalfH = Math.max(rect.height, baseH) * 0.5;
      return {
        left: Math.max(0, cx - fullHalfW - SAMPLE_PAD),
        top: Math.max(0, cy - fullHalfH - SAMPLE_PAD),
        right: Math.min(window.innerWidth, cx + fullHalfW + SAMPLE_PAD),
        bottom: Math.min(window.innerHeight, cy + fullHalfH + SAMPLE_PAD),
      };
    };

    const syncAllPanes = () => {
      const glassRoot = glassRootRef.current;
      const mainTarget = glassRoot?.querySelector(".HomeConsole:not(.footer-action-pill)") || null;
      const actionTarget = glassRoot?.querySelector(".footer-action-pill") || null;

      const boxes = [];
      const b1 = syncPaneGeometry(mainPane, mainTarget, false);
      const b2 = syncPaneGeometry(actionPane, actionTarget, true);
      if (b1) boxes.push(b1);
      if (b2) boxes.push(b2);
      return boxes;
    };

    const paintBackdrop = (boxes, allowContrast = true) => {
      if (!boxes.length) return;
      const { vw, vh, dpr } = resizeSceneCanvas();
      const ctx = sceneCanvas.getContext("2d");
      if (!ctx) return;

      const sampleBox = {
        left: Math.max(0, Math.floor(Math.min(...boxes.map(b => b.left)))),
        top: Math.max(0, Math.floor(Math.min(...boxes.map(b => b.top)))),
        right: Math.min(vw, Math.ceil(Math.max(...boxes.map(b => b.right)))),
        bottom: Math.min(vh, Math.ceil(Math.max(...boxes.map(b => b.bottom)))),
      };
      sampleBox.width = sampleBox.right - sampleBox.left;
      sampleBox.height = sampleBox.bottom - sampleBox.top;
      if (sampleBox.width <= 0 || sampleBox.height <= 0) return;

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.beginPath();
      ctx.rect(sampleBox.left, sampleBox.top, sampleBox.width, sampleBox.height);
      ctx.clip();

      // 1. Base page background
      const appEl = document.querySelector(".App");
      const appBg = appEl ? getComputedStyle(appEl).backgroundColor : "";
      const appRgba = parseRgba(appBg);
      ctx.fillStyle = appRgba[3] > 0
        ? appBg
        : stateRef.current.theme === "cfe" ? "#f6f8fc" : "#0f0d0b";
      ctx.fillRect(sampleBox.left, sampleBox.top, sampleBox.width, sampleBox.height);

      // 2. Live BackgroundLattice canvas (fast direct GPU/2D blit)
      const latticeCanvas = document.querySelector("canvas[data-lattice-theme]");
      if (latticeCanvas && latticeCanvas.width > 0 && latticeCanvas.height > 0) {
        const sx = (sampleBox.left / vw) * latticeCanvas.width;
        const sy = (sampleBox.top / vh) * latticeCanvas.height;
        const sw = (sampleBox.width / vw) * latticeCanvas.width;
        const sh = (sampleBox.height / vh) * latticeCanvas.height;
        ctx.drawImage(
          latticeCanvas,
          sx,
          sy,
          sw,
          sh,
          sampleBox.left,
          sampleBox.top,
          sampleBox.width,
          sampleBox.height
        );
      }

      // 3. Live scrolled route content inside [data-route-motion-root]
      const routeRoot = document.querySelector("[data-route-motion-root]");
      const transitionWrap = routeRoot?.closest(".PageTransitionContent");
      const routeOpacity = transitionWrap ? parseFloat(getComputedStyle(transitionWrap).opacity || "1") : 1;

      if (routeRoot && routeOpacity > 0.02) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, Math.max(0, routeOpacity));

        const paintSubtree = (el, clipBox, inheritedOpacity) => {
          if (!(el instanceof Element)) return;
          if (
            el.hasAttribute("data-liquid-glass-stage") ||
            el.classList.contains("HomeLandingFooter") ||
            el.tagName === "SCRIPT" ||
            el.tagName === "STYLE"
          ) {
            return;
          }

          const style = getComputedStyle(el);
          if (style.display === "none" || style.visibility === "hidden") return;
          const ownOpacity = parseFloat(style.opacity || "1");
          const alpha = inheritedOpacity * ownOpacity;
          if (alpha <= 0.01) return;

          const r = el.getBoundingClientRect();
          const hasRect = r.width > 0 && r.height > 0;
          const touches = hasRect && rectsIntersect(r, clipBox);
          const clipsChildren = /(hidden|clip|auto|scroll)/.test(`${style.overflowX} ${style.overflowY}`);

          if (!touches && clipsChildren) return;

          let nextClip = clipBox;
          if (hasRect && clipsChildren) {
            nextClip = intersectRects(clipBox, r);
            if (!nextClip) return;
          }

          if (touches) {
            ctx.save();
            ctx.beginPath();
            ctx.rect(clipBox.left, clipBox.top, clipBox.width, clipBox.height);
            ctx.clip();
            ctx.globalAlpha = alpha;

            const radius = parseFloat(style.borderTopLeftRadius) || 0;
            const bgRgba = parseRgba(style.backgroundColor);
            const gradLayers = extractGradientLayers(style.backgroundImage);

            if (bgRgba[3] > 0 || gradLayers.length > 0) {
              roundedRectPath(ctx, r.left, r.top, r.width, r.height, radius);
              if (bgRgba[3] > 0) {
                ctx.fillStyle = style.backgroundColor;
                ctx.fill();
              }
              if (gradLayers.length > 0) {
                ctx.save();
                ctx.clip();
                for (let g = gradLayers.length - 1; g >= 0; g--) {
                  roundedRectPath(ctx, r.left, r.top, r.width, r.height, radius);
                  paintGradientLayer(ctx, gradLayers[g], r);
                }
                ctx.restore();
              }
            }

            // Borders (horizontal rules, card outlines, table cells)
            const bt = parseFloat(style.borderTopWidth) || 0;
            const bb = parseFloat(style.borderBottomWidth) || 0;
            const bl = parseFloat(style.borderLeftWidth) || 0;
            const br = parseFloat(style.borderRightWidth) || 0;
            if (bt > 0 || bb > 0 || bl > 0 || br > 0) {
              if (radius > 1 && bt > 0 && bt === bb && bt === bl) {
                const bc = parseRgba(style.borderTopColor);
                if (bc[3] > 0) {
                  roundedRectPath(ctx, r.left + bt * 0.5, r.top + bt * 0.5, r.width - bt, r.height - bt, radius);
                  ctx.strokeStyle = style.borderTopColor;
                  ctx.lineWidth = bt;
                  ctx.stroke();
                }
              } else {
                if (bt > 0 && parseRgba(style.borderTopColor)[3] > 0) {
                  ctx.fillStyle = style.borderTopColor;
                  ctx.fillRect(r.left, r.top, r.width, bt);
                }
                if (bb > 0 && parseRgba(style.borderBottomColor)[3] > 0) {
                  ctx.fillStyle = style.borderBottomColor;
                  ctx.fillRect(r.left, r.bottom - bb, r.width, bb);
                }
                if (bl > 0 && parseRgba(style.borderLeftColor)[3] > 0) {
                  ctx.fillStyle = style.borderLeftColor;
                  ctx.fillRect(r.left, r.top, bl, r.height);
                }
                if (br > 0 && parseRgba(style.borderRightColor)[3] > 0) {
                  ctx.fillStyle = style.borderRightColor;
                  ctx.fillRect(r.right - br, r.top, br, r.height);
                }
              }
            }

            // Media & vector visuals
            const tag = el.tagName;
            if (tag === "IMG") {
              if (el.complete && el.naturalWidth > 0) {
                try {
                  ctx.save();
                  roundedRectPath(ctx, r.left, r.top, r.width, r.height, radius);
                  ctx.clip();
                  if (style.mixBlendMode === "multiply") ctx.globalCompositeOperation = "multiply";
                  drawFittedMedia(ctx, el, el.naturalWidth, el.naturalHeight, r, style.objectFit || "fill");
                  ctx.restore();
                } catch {
                  // Ignore cross-origin tainted image draws.
                }
              }
            } else if (tag === "CANVAS") {
              if (el.width > 0 && el.height > 0) {
                try {
                  ctx.drawImage(el, r.left, r.top, r.width, r.height);
                } catch {
                  // Ignore WebGL canvases without preserved drawing buffers.
                }
              }
            } else if (tag === "VIDEO") {
              if (el.readyState >= 2 && el.videoWidth > 0) {
                try {
                  drawFittedMedia(ctx, el, el.videoWidth, el.videoHeight, r, style.objectFit || "fill");
                } catch {
                  // Ignore unready video frames.
                }
              }
            } else if (tag === "SVG" || el instanceof SVGSVGElement) {
              paintSvgElement(ctx, el, nextClip, dpr);
              ctx.restore();
              return;
            }

            // Direct text children
            paintDirectTextNodes(ctx, el, style, nextClip, sharedRange);
            ctx.restore();
          }

          if (el instanceof SVGElement) return;
          const children = el.children;
          for (let i = 0; i < children.length; i++) {
            paintSubtree(children[i], nextClip, alpha);
          }
        };

        paintSubtree(routeRoot, sampleBox, routeOpacity);
        ctx.restore();
      }

      ctx.restore();
      lgInstance?.markChanged(sceneCanvas);

      // Update per-label text & active contrast directly from the rendered backdrop strip.
      const now = performance.now();
      if (allowContrast && probeCtx && (contrastDirty || now - lastContrastProbe >= 180)) {
        contrastDirty = false;
        lastContrastProbe = now;
        const inkRoot = inkRootRef.current;
        const glassRoot = glassRootRef.current;
        if (inkRoot && glassRoot) {
          try {
            probeCtx.clearRect(0, 0, PROBE_W, PROBE_H);
            probeCtx.drawImage(
              sceneCanvas,
              sampleBox.left * dpr,
              sampleBox.top * dpr,
              sampleBox.width * dpr,
              sampleBox.height * dpr,
              0,
              0,
              PROBE_W,
              PROBE_H
            );
            const imgData = probeCtx.getImageData(0, 0, PROBE_W, PROBE_H).data;
            const mainGlassEl = glassRoot.querySelector(".HomeConsole:not(.footer-action-pill)");
            const actionGlassEl = glassRoot.querySelector(".footer-action-pill");
            const mainSampler = createGlassSampler(mainGlassEl);
            const actionSampler = createGlassSampler(actionGlassEl);
            const curTheme = stateRef.current.theme;

            const xSteps = [0.12, 0.3, 0.5, 0.7, 0.88];
            const ySteps = [0.32, 0.68];
            const sampleControlRect = (r, sampler) => {
              const out = [];
              for (const yt of ySteps) {
                const sy = r.top + r.height * yt;
                const py = Math.max(0, Math.min(PROBE_H - 1, Math.round(((sy - sampleBox.top) / sampleBox.height) * (PROBE_H - 1))));
                for (const xt of xSteps) {
                  const sx = r.left + r.width * xt;
                  const px = Math.max(0, Math.min(PROBE_W - 1, Math.round(((sx - sampleBox.left) / sampleBox.width) * (PROBE_W - 1))));
                  const idx = (py * PROBE_W + px) * 4;
                  const rawRgb = [imgData[idx], imgData[idx + 1], imgData[idx + 2]];
                  out.push(sampler(rawRgb, sx, sy));
                }
              }
              return out;
            };

            inkRoot.querySelectorAll("a, button").forEach(control => {
              if (control.closest(".footer-articles-panel")) return;
              const labelEl = control.querySelector(".footer-page-label, p, span") || control;
              const r = labelEl.getBoundingClientRect();
              if (!r.width || !r.height) return;
              const isAction = Boolean(control.closest(".footer-action-pill"));
              const samples = sampleControlRect(r, isAction ? actionSampler : mainSampler);
              const cx = Math.max(0, Math.min(vw - 1, r.left + r.width * 0.5));
              const cy = Math.max(0, Math.min(vh - 1, r.top + r.height * 0.5));
              const hit = document
                .elementsFromPoint(cx, cy)
                .find(el => !el.closest(".HomeLandingFooter, [data-liquid-glass-stage]"));
              const surfaceHint = hit?.closest("[data-footer-surface]")?.dataset.footerSurface || null;
              applyControlContrast(control, samples, curTheme, surfaceHint);
            });

            const inkActionPill = inkRoot.querySelector(".footer-action-pill");
            if (inkActionPill) {
              const firstActionCtrl = inkActionPill.querySelector("button, a");
              const darkMode = firstActionCtrl?.dataset.footerInkMode === "dark";
              inkActionPill.style.setProperty(
                "--footer-divider-color",
                darkMode ? "rgba(16, 38, 72, 0.24)" : "rgba(255, 255, 255, 0.26)"
              );
            }
          } catch {
            // Keep prior contrast variables if canvas readback fails.
          }
        }
      }
    };

    const scheduleTick = () => {
      if (!cancelled && !rafId && lgInstance) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const tick = (now) => {
      rafId = 0;
      if (cancelled || !lgInstance || document.hidden || stateRef.current.hidden) return;

      const isGeoSettling = now < geoUntil;
      const isScrolling = now < scrollUntil;
      const scrollStepDue = isScrolling && now - lastBackdropTick >= 33;
      const needBackdrop = backdropDirty || scrollStepDue;

      if (isGeoSettling || needBackdrop) {
        const boxes = syncAllPanes();
        if (needBackdrop && boxes.length > 0) {
          paintBackdrop(boxes, true);
          lastBackdropTick = now;
        }
        backdropDirty = false;
      }

      if (now < geoUntil || now < scrollUntil || backdropDirty) {
        scheduleTick();
      }
    };

    applyConfigs();

    const startLiquidGlass = async () => {
      initHandle = null;
      if (cancelled) return;
      try {
        if (document.fonts?.ready) {
          await Promise.race([
            document.fonts.ready,
            new Promise(resolve => window.setTimeout(resolve, 300)),
          ]);
        }
        if (cancelled) return;
        mainPane.style.width = "680px";
        mainPane.style.height = "60px";
        actionPane.style.width = "230px";
        actionPane.style.height = "60px";
        resizeSceneCanvas();
        const instance = await LiquidGlass.init({
          root: stage,
          glassElements: [mainPane, actionPane],
        });
        if (cancelled) {
          instance.destroy();
          return;
        }
        lgInstance = instance;
        geoUntil = Math.max(geoUntil, performance.now() + 900);
        backdropDirty = true;
        contrastDirty = true;
        const readyBoxes = syncAllPanes();
        if (readyBoxes.length > 0) {
          paintBackdrop(readyBoxes, true);
          backdropDirty = false;
        }
        onReadyChange?.(true);
        scheduleTick();
      } catch (err) {
        console.warn("LiquidGlass unavailable, keeping CSS frosted fallback:", err);
        onReadyChange?.(false);
      }
    };

    if ("requestIdleCallback" in window) {
      initHandle = { kind: "idle", id: window.requestIdleCallback(startLiquidGlass, { timeout: 900 }) };
    } else {
      initHandle = { kind: "timeout", id: window.setTimeout(startLiquidGlass, 450) };
    }

    const onScroll = () => {
      if (!lgInstance || stateRef.current.hidden) return;
      const now = performance.now();
      scrollUntil = Math.max(scrollUntil, now + 220);
      geoUntil = Math.max(geoUntil, now + 260);
      scheduleTick();
    };
    const onRefresh = () => {
      applyConfigs();
      if (!lgInstance || stateRef.current.hidden) return;
      backdropDirty = true;
      contrastDirty = true;
      geoUntil = Math.max(geoUntil, performance.now() + 450);
      scheduleTick();
    };
    const onResize = () => {
      applyConfigs();
      if (!lgInstance || stateRef.current.hidden) return;
      resizeSceneCanvas();
      backdropDirty = true;
      contrastDirty = true;
      geoUntil = Math.max(geoUntil, performance.now() + 350);
      scheduleTick();
    };

    document.addEventListener("scroll", onScroll, { capture: true, passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("liquidglass-refresh", onRefresh);

    // Track hover & press states on the interactive ink-layer pills for tactile optical sheen.
    const inkRoot = inkRootRef.current;
    const onInkPointerOver = (e) => {
      const target = e.target instanceof Element ? e.target : null;
      if (!target) return;
      const inAction = Boolean(target.closest(".footer-action-pill"));
      const inMain = Boolean(target.closest(".HomeConsole:not(.footer-action-pill)"));
      if (
        inAction !== stateRef.current.actionHover ||
        inMain !== stateRef.current.mainHover
      ) {
        stateRef.current.actionHover = inAction;
        stateRef.current.mainHover = inMain;
        applyConfigs();
        geoUntil = Math.max(geoUntil, performance.now() + 250);
        scheduleTick();
      }
    };
    const onInkPointerOut = (e) => {
      if (inkRoot && !inkRoot.contains(e.relatedTarget)) {
        if (stateRef.current.mainHover || stateRef.current.actionHover || stateRef.current.actionPressed) {
          stateRef.current.mainHover = false;
          stateRef.current.actionHover = false;
          stateRef.current.actionPressed = false;
          applyConfigs();
          geoUntil = Math.max(geoUntil, performance.now() + 250);
          scheduleTick();
        }
      }
    };
    const onInkPointerDown = (e) => {
      const target = e.target instanceof Element ? e.target : null;
      if (target?.closest(".footer-action-pill")) {
        stateRef.current.actionPressed = true;
        applyConfigs();
        geoUntil = Math.max(geoUntil, performance.now() + 250);
        scheduleTick();
      }
    };
    const onWindowPointerUp = () => {
      if (stateRef.current.actionPressed) {
        stateRef.current.actionPressed = false;
        applyConfigs();
        geoUntil = Math.max(geoUntil, performance.now() + 250);
        scheduleTick();
      }
    };

    inkRoot?.addEventListener("pointerover", onInkPointerOver, { passive: true });
    inkRoot?.addEventListener("pointerout", onInkPointerOut, { passive: true });
    inkRoot?.addEventListener("pointerdown", onInkPointerDown, { passive: true });
    window.addEventListener("pointerup", onWindowPointerUp, { passive: true });

    return () => {
      cancelled = true;
      if (initHandle) {
        if (initHandle.kind === "idle" && "cancelIdleCallback" in window) {
          window.cancelIdleCallback(initHandle.id);
        } else {
          window.clearTimeout(initHandle.id);
        }
      }
      if (rafId) cancelAnimationFrame(rafId);
      document.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("liquidglass-refresh", onRefresh);
      inkRoot?.removeEventListener("pointerover", onInkPointerOver);
      inkRoot?.removeEventListener("pointerout", onInkPointerOut);
      inkRoot?.removeEventListener("pointerdown", onInkPointerDown);
      window.removeEventListener("pointerup", onWindowPointerUp);
      onReadyChange?.(false);
      lgInstance?.destroy();
      lgInstance = null;
    };
  }, [glassRootRef, inkRootRef, onReadyChange]);

  // Trigger config & backdrop refresh when theme, mobile breakpoint, visibility, or route changes.
  useEffect(() => {
    const mainPane = mainPaneRef.current;
    const actionPane = actionPaneRef.current;
    if (!mainPane || !actionPane) return undefined;
    const { mainHover, actionHover, actionPressed } = stateRef.current;
    const cfgs = buildGlassConfigs(theme, isMobile, mainHover, actionHover, actionPressed);
    mainPane.dataset.config = JSON.stringify(cfgs.main);
    actionPane.dataset.config = JSON.stringify(cfgs.action);
    if (hidden) return undefined;
    // Dispatch a synthetic scroll event on window resize/route transition to wake settle window
    const timers = [0, 500, 1000].map(ms =>
      window.setTimeout(() => {
        window.dispatchEvent(new Event("liquidglass-refresh"));
      }, ms)
    );
    return () => timers.forEach(window.clearTimeout);
  }, [theme, isMobile, hidden, pathname]);

  return (
    <div
      ref={stageRef}
      className={`footer-liquid-stage${hidden ? " footer-scroll-hidden" : ""}`}
      data-liquid-glass-stage="true"
      aria-hidden="true"
    >
      <canvas ref={sceneCanvasRef} className="footer-liquid-scene" />
      <div ref={mainPaneRef} className="footer-liquid-pane footer-liquid-main" />
      <div ref={actionPaneRef} className="footer-liquid-pane footer-liquid-action" />
    </div>
  );
}
