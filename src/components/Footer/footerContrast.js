const NAVY = [16, 38, 72];
const DEEP_INK = [8, 18, 36];
const WHITE = [255, 255, 255];
const BLACK = [0, 0, 0];

// Theme-aware active-page accent candidates (ordered from richest brand accent to safest high-contrast fallback)
const ACTIVE_ON_DARK = {
  cfe: [
    [168, 206, 255],
    [224, 238, 255],
    WHITE,
  ],
  default: [
    [238, 194, 167],
    [252, 232, 218],
    WHITE,
  ],
};

const ACTIVE_ON_LIGHT = {
  cfe: [
    [6, 69, 238],
    [8, 34, 112],
    BLACK,
  ],
  default: [
    [128, 48, 18],
    [64, 22, 8],
    BLACK,
  ],
};

export function composite(foreground, background) {
  const alpha = foreground[3] ?? 1;
  return foreground.slice(0, 3).map((channel, i) => channel * alpha + background[i] * (1 - alpha));
}

export function relativeLuminance(rgb) {
  return rgb.reduce((sum, value, i) => {
    const channel = Math.max(0, Math.min(255, value)) / 255;
    return sum + (channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4) * [0.2126, 0.7152, 0.0722][i];
  }, 0);
}

export function contrastRatio(a, b) {
  const lumA = relativeLuminance(a);
  const lumB = relativeLuminance(b);
  return (Math.max(lumA, lumB) + 0.05) / (Math.min(lumA, lumB) + 0.05);
}

function pickReadableCandidate(candidates, sampleRgbs, minRatio = 4.5) {
  let best = candidates[candidates.length - 1];
  let bestWorst = -1;
  for (const candidate of candidates) {
    // Evaluate worst-case contrast across representative background samples
    const ratios = sampleRgbs.map(bg => contrastRatio(candidate, bg));
    const minSampleRatio = Math.min(...ratios);
    const avgRatio = ratios.reduce((s, v) => s + v, 0) / ratios.length;
    const score = minSampleRatio * 0.65 + avgRatio * 0.35;
    if (minSampleRatio >= minRatio) {
      return { rgb: candidate, contrast: minSampleRatio, avgContrast: avgRatio };
    }
    if (score > bestWorst) {
      bestWorst = score;
      best = candidate;
    }
  }
  const avgBg = sampleRgbs.reduce(
    (acc, bg) => [acc[0] + bg[0] / sampleRgbs.length, acc[1] + bg[1] / sampleRgbs.length, acc[2] + bg[2] / sampleRgbs.length],
    [0, 0, 0]
  );
  return { rgb: best, contrast: contrastRatio(best, avgBg), avgContrast: contrastRatio(best, avgBg) };
}

export function readableText(background) {
  const samples = Array.isArray(background[0]) ? background : [background];
  const avgBg = samples.reduce(
    (acc, bg) => [acc[0] + bg[0] / samples.length, acc[1] + bg[1] / samples.length, acc[2] + bg[2] / samples.length],
    [0, 0, 0]
  );
  const navy = contrastRatio(NAVY, avgBg);
  const deepInk = contrastRatio(DEEP_INK, avgBg);
  const white = contrastRatio(WHITE, avgBg);
  let color;
  if (navy >= white && navy >= 4.5) color = NAVY;
  else if (deepInk >= white && deepInk >= 4.5) color = DEEP_INK;
  else if (white >= 4.5) color = WHITE;
  else color = contrastRatio(WHITE, avgBg) >= contrastRatio(BLACK, avgBg) ? WHITE : BLACK;
  return { color: `rgb(${color.join(", ")})`, contrast: contrastRatio(color, avgBg) };
}

/**
 * Resolve adaptive text, active-page accent, dot, and protective halo for a footer control
 * from an array of composited RGB background samples behind its label.
 */
export function applyControlContrast(control, samplesInput, theme = "dark", surfaceHint = null) {
  const samples = samplesInput && samplesInput.length ? samplesInput : [theme === "cfe" ? WHITE : BLACK];
  const lums = samples.map(relativeLuminance).sort((a, b) => a - b);
  const avgLum = lums.reduce((s, v) => s + v, 0) / lums.length;
  const p15 = lums[Math.floor((lums.length - 1) * 0.15)];
  const p85 = lums[Math.ceil((lums.length - 1) * 0.85)];
  const spread = p85 - p15;

  const avgBg = samples.reduce(
    (acc, bg) => [acc[0] + bg[0] / samples.length, acc[1] + bg[1] / samples.length, acc[2] + bg[2] / samples.length],
    [0, 0, 0]
  );

  // Human vision & Apple HIG favor crisp white ink up to ~0.28 relative luminance
  // (covering royal blue #1247cf + glass sheen, slate, crimson, and dark cards),
  // switching to dark navy only once NAVY (#102648) exceeds 4.7:1 contrast (L > 0.28).
  const prevMode = control.dataset.footerInkMode;
  let useDarkInk;
  if (theme === "dark") {
    // Dark glass floating docks must always keep high-contrast white ink.
    useDarkInk = false;
  } else if (surfaceHint === "dark" && avgLum < 0.42) {
    useDarkInk = false;
  } else if (prevMode === "dark") {
    useDarkInk = avgLum > 0.255;
  } else if (prevMode === "light") {
    useDarkInk = avgLum > 0.305;
  } else {
    useDarkInk = avgLum > 0.28;
  }
  control.dataset.footerInkMode = useDarkInk ? "dark" : "light";

  const repSamples = samples.length >= 3 ? [avgBg, samples[0], samples[samples.length - 1]] : [avgBg];

  const primaryPick = useDarkInk
    ? pickReadableCandidate([NAVY, DEEP_INK, BLACK], repSamples, 4.5)
    : pickReadableCandidate([WHITE], repSamples, 4.5);

  const paletteKey = theme === "cfe" ? "cfe" : "default";
  const activePool = useDarkInk ? ACTIVE_ON_LIGHT[paletteKey] : ACTIVE_ON_DARK[paletteKey];
  const activePick = pickReadableCandidate(activePool, [avgBg], 4.5);

  const textColor = `rgb(${primaryPick.rgb.join(", ")})`;
  const activeColor = `rgb(${activePick.rgb.join(", ")})`;

  // Add a subtle protective opposite-polarity optical halo when the background is mid-tone or split/textured.
  const needsHalo = spread > 0.15 || primaryPick.avgContrast < 6.4;
  let halo = "none";
  if (needsHalo) {
    halo = useDarkInk
      ? "0 0 8px rgba(255, 255, 255, 0.84), 0 1px 2px rgba(255, 255, 255, 0.92)"
      : "0 0 10px rgba(6, 12, 26, 0.58), 0 1px 2.5px rgba(0, 0, 0, 0.75)";
  }

  control.style.setProperty("--footer-text", textColor);
  control.style.setProperty("--footer-active-text", activeColor);
  control.style.setProperty("--footer-active-dot", activeColor);
  control.style.setProperty("--footer-text-halo", halo);
  control.dataset.footerContrastRatio = primaryPick.avgContrast.toFixed(2);
}

const parse = value => {
  const channels = value.match(/^rgba?\(([^)]+)\)$/)?.[1].split(/[\s,/]+/).filter(Boolean).map(Number);
  return channels?.length >= 3 ? channels : [0, 0, 0, 0];
};

function splitGradientLayers(bgImage) {
  if (!bgImage || bgImage === "none") return [];
  const layers = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < bgImage.length; i++) {
    if (bgImage[i] === "(") depth++;
    else if (bgImage[i] === ")") depth = Math.max(0, depth - 1);
    else if (bgImage[i] === "," && depth === 0) {
      layers.push(bgImage.slice(start, i).trim());
      start = i + 1;
    }
  }
  const tail = bgImage.slice(start).trim();
  if (tail) layers.push(tail);
  return layers;
}

export function backgroundBehind(x, y) {
  const clampedX = Math.max(0, Math.min(window.innerWidth - 1, x));
  const clampedY = Math.max(0, Math.min(window.innerHeight - 1, y));
  const hit = document.elementsFromPoint(clampedX, clampedY).find(
    element => !element.closest(".HomeLandingFooter, [data-liquid-glass-stage]")
  );
  const ancestors = [];
  for (let node = hit; node; node = node.parentElement) ancestors.unshift(node);
  return ancestors.reduce((color, element) => {
    const style = getComputedStyle(element);
    let next = composite(parse(style.backgroundColor), color);
    const layers = splitGradientLayers(style.backgroundImage);
    if (layers.length) {
      const rect = element.getBoundingClientRect();
      for (let i = layers.length - 1; i >= 0; i--) {
        next = composite(gradientAt(layers[i], rect, clampedX, clampedY), next);
      }
    }
    return next;
  }, WHITE);
}

function parseGradientLayer(image) {
  const stops = [...image.matchAll(/(rgba?\([^)]+\)|transparent)(?:\s+([\d.]+)%)?/g)].map(match => ({
    color: parse(match[1]),
    position: match[2] === undefined ? undefined : Number(match[2]) / 100,
  }));
  if (stops.length < 2) return null;
  stops[0].position ??= 0;
  stops[stops.length - 1].position ??= 1;
  for (let i = 1; i < stops.length - 1; i++) {
    if (stops[i].position === undefined) stops[i].position = i / (stops.length - 1);
  }
  if (/^radial-gradient\(/i.test(image)) {
    const atMatch = image.match(/at\s+([\d.]+)%?\s+([\d.]+)%?/i);
    return {
      radial: true,
      stops,
      cxFrac: atMatch ? Number(atMatch[1]) / 100 : 0.5,
      cyFrac: atMatch ? Number(atMatch[2]) / 100 : 0.5,
    };
  }
  const angle = (Number(image.match(/linear-gradient\(([-\d.]+)deg/)?.[1] ?? 180) * Math.PI) / 180;
  return {
    radial: false,
    stops,
    dx: Math.sin(angle),
    dy: -Math.cos(angle),
  };
}

function evalParsedGradient(parsed, rect, x, y) {
  if (!parsed) return [0, 0, 0, 0];
  const { stops } = parsed;
  let position;
  if (parsed.radial) {
    const cx = rect.left + parsed.cxFrac * rect.width;
    const cy = rect.top + parsed.cyFrac * rect.height;
    const radius = Math.max(1, Math.max(rect.width, rect.height) * 0.65);
    position = Math.min(1, Math.hypot(x - cx, y - cy) / radius);
  } else {
    const { dx, dy } = parsed;
    const length = Math.abs(rect.width * dx) + Math.abs(rect.height * dy);
    position = 0.5 + ((x - rect.left - rect.width / 2) * dx + (y - rect.top - rect.height / 2) * dy) / Math.max(1, length);
  }

  const end = stops.findIndex(stop => stop.position >= position);
  if (end <= 0) return stops[end === 0 ? 0 : stops.length - 1].color;
  const a = stops[end - 1];
  const b = stops[end];
  const span = Math.max(0.0001, b.position - a.position);
  const t = Math.max(0, Math.min(1, (position - a.position) / span));
  const aa = a.color[3] ?? 1;
  const ba = b.color[3] ?? 1;
  const alpha = aa * (1 - t) + ba * t;
  return [
    ...a.color.slice(0, 3).map((channel, i) => (alpha ? (channel * aa * (1 - t) + b.color[i] * ba * t) / alpha : 0)),
    alpha,
  ];
}

function gradientAt(image, rect, x, y) {
  return evalParsedGradient(parseGradientLayer(image), rect, x, y);
}

/**
 * Pre-reads a glass element's computed styles, geometry, and gradient layers once
 * so repeated pixel-sample evaluations avoid DOM reads and regex parsing.
 */
export function createGlassSampler(glass) {
  if (!glass) return background => background;
  const style = getComputedStyle(glass);
  const beforeStyle = getComputedStyle(glass, "::before");
  const rect = glass.getBoundingClientRect();
  const bgColor = parse(style.backgroundColor);
  const parsedLayers = [];
  for (const image of [style.backgroundImage, beforeStyle.backgroundImage]) {
    const layers = splitGradientLayers(image);
    for (let i = layers.length - 1; i >= 0; i--) {
      const parsed = parseGradientLayer(layers[i]);
      if (parsed) parsedLayers.push(parsed);
    }
  }
  return (background, x, y) => {
    let color = composite(bgColor, background);
    for (let i = 0; i < parsedLayers.length; i++) {
      color = composite(evalParsedGradient(parsedLayers[i], rect, x, y), color);
    }
    return color;
  };
}

export function throughGlass(background, glass, x, y) {
  return createGlassSampler(glass)(background, x, y);
}
