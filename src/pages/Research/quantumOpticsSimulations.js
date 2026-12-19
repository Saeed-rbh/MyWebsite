import { PHYSICS, CAD_GEOMS, SCORECARD, MEDIA, PLATES } from '../../data/quantumOpticsModels.mjs';

export default function mountSimulations(root) {
  const controller = new AbortController();
  const { signal } = controller;
  const listen = (target, name, handler) => target.addEventListener(name, handler, { signal });
  const byId = id => root.querySelector('#' + id);

  function setupRetina(canvas, cssW, cssH) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    canvas.style.width = '100%';
    canvas.style.height = 'auto';
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, W: cssW, H: cssH };
  }

  // ------------------------------------------------------------------
  // Lightbox & Unified Stage Switchers
  // ------------------------------------------------------------------
  const lightbox = byId('lightbox');
  const lightboxBody = byId('lightboxBody');
  const lightboxImg = byId('lightboxImg');
  const lightboxSvgWrap = byId('lightboxSvgWrap');
  const lightboxTitle = byId('lightboxTitle');
  const lightboxTabs = byId('lightboxPlateTabs');
  const lightboxThemeBtn = byId('lightboxThemeBtn');
  const lightboxCloseBtn = byId('lightboxCloseBtn');

  function setLightboxTheme(isOrig) {
    lightboxBody.classList.toggle('is-original', isOrig);
    lightboxBody.classList.toggle('is-dark', !isOrig);
    lightboxThemeBtn.textContent = isOrig ? 'Dark Invert' : 'Original Colors';
  }
  function showLightboxModal() {
    lightbox.showModal();
    lightboxCloseBtn.focus();
  }
  function closeLightboxModal() {
    lightbox.close();
  }
  function loadLightboxPlate(key) {
    const item = PLATES[key];
    if (!item) return;
    lightboxSvgWrap.classList.add('is-hidden');
    lightboxSvgWrap.innerHTML = '';
    lightboxImg.classList.remove('is-hidden');
    lightboxBody.classList.toggle('plot', /^p\d+$/.test(key));
    lightboxImg.src = item.uri;
    lightboxImg.alt = item.title;
    lightboxTitle.textContent = item.title;
    setLightboxTheme(Boolean(item.defaultOriginal));
    lightboxThemeBtn.classList.toggle('is-hidden', !item.allowThemeToggle);
    Array.from(lightboxTabs.children).forEach(b => {
      const active = b.dataset.pkey === key;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  }
  function openLightboxKeys(keys) {
    lightboxTabs.innerHTML = '';
    if (keys.length > 1) {
      keys.forEach((k, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.role = 'tab';
        b.className = 'utab' + (idx === 0 ? ' active' : '');
        b.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
        b.dataset.pkey = k;
        b.textContent = k === 'clamp_cad' ? 'Clamp CAD' : ('Plate ' + (idx + 1));
        b.onclick = () => loadLightboxPlate(k);
        lightboxTabs.appendChild(b);
      });
    }
    loadLightboxPlate(keys[0]);
    showLightboxModal();
  }

  root.querySelectorAll('[data-open-plates]').forEach(btn => {
    listen(btn, 'click', () => {
      openLightboxKeys(btn.dataset.openPlates.split(',').filter(Boolean));
    });
  });
  listen(lightboxThemeBtn, 'click', () => {
    setLightboxTheme(!lightboxBody.classList.contains('is-original'));
  });
  listen(lightboxCloseBtn, 'click', closeLightboxModal);
  listen(lightbox, 'click', e => { if (e.target === lightbox) closeLightboxModal(); });

  // ------------------------------------------------------------------
  // Interactive Sandboxes (declared before stage switchers so callbacks bind cleanly)
  // ------------------------------------------------------------------
  const tiltSlider = byId('tiltSlider');
  const tiltVal = byId('tiltVal');
  const outBeamAngle = byId('outBeamAngle');
  const outFiberShift = byId('outFiberShift');
  const outCoupling = byId('outCoupling');
  const outBenchShift = byId('outBenchShift');
  const canvasOptics = byId('canvasOptics');
  const presetBtns = Array.from(root.querySelectorAll('[data-tilt-preset]'));

  function smfCoupling(errMrad) {
    const dxUm = PHYSICS.F_LENS_SMF_MM * 2.0 * errMrad;
    return Math.exp(-Math.pow(dxUm / PHYSICS.W0_SMF28_UM, 2));
  }

  // Shared with the temperature experiment. This is an illustrated trajectory,
  // separate from the multi-run predictions reported in the overview.
  function tiltAt(t, feedback, boost, airChange) {
    const lag = 0.50 * Math.exp(-t / (boost ? 1.93 : feedback ? 8.5 : PHYSICS.TAU_TH_S));
    if (t <= 5) return lag;
    const dark = t - 5;
    const drift = Math.abs(PHYSICS.K_THETA_RELAXED * airChange) * dark / 55;
    if (!feedback) {
      const creep = 0.338 * Math.expm1(-dark / PHYSICS.TAU_CREEP_S) / Math.expm1(-55 / PHYSICS.TAU_CREEP_S);
      return lag + creep + drift;
    }
    const compensationError = 0.024 * (1 - Math.exp(-dark / 22));
    const noise = 0.004 * Math.sin(t * 0.9) + 0.003 * Math.cos(t * 2.1);
    return Math.abs(lag * (boost ? 1 : 0.65) + compensationError + 0.014 * drift + noise);
  }

  function setupAlignment() {
    const figure = byId('alignment');
    const button = byId('cyclePlay');
    const scrub = byId('cycleTime');
    const elapsed = byId('elapsed');
    const phase = byId('phase');
    const status = byId('cycleStatus');
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const targets = Array.from(figure.querySelectorAll('svg'), (svg, i) => {
      // 7 SVG units per micrometre. Gaussian intensity falls to exp(-2) at w0.
      const color = i ? '#83e6c4' : '#ffa873';
      svg.innerHTML = `
        <defs><radialGradient id="spot${i}">
          <stop stop-color="#fffdf4"/><stop offset=".18" stop-color="${color}" stop-opacity=".77"/>
          <stop offset=".35" stop-color="${color}" stop-opacity=".375"/>
          <stop offset=".5" stop-color="${color}" stop-opacity=".135"/>
          <stop offset=".75" stop-color="${color}" stop-opacity=".011"/>
          <stop offset="1" stop-color="${color}" stop-opacity="0"/>
        </radialGradient></defs>
        <circle r="61" fill="#110f0e" stroke="#44372e"/>
        <circle r="50" fill="none" stroke="#544436" stroke-dasharray="1 4"/>
        <path d="M-70 0H70 M0 -70V70" stroke="#8d7461" opacity=".46" stroke-width=".65"/>
        <circle class="spot" r="${14 * PHYSICS.W0_SMF28_UM}" fill="url(#spot${i})"/>
        <circle r="31.5" fill="none" stroke="#fce7d0" stroke-width="1.1"/>
        <circle r="1.5" fill="#fff"/> `;
      return { spot: svg.querySelector('.spot'), value: svg.nextElementSibling };
    });
    let t = motion.matches ? 60 : 0;
    let running = !motion.matches, visible = false, frame = null, last = 0;
    function paint() {
      scrub.value = t;
      elapsed.textContent = t.toFixed(1) + ' / 60 s';
      const label = t < 5 ? 'Beacon on' : 'Beacon off';
      const values = targets.map(({spot, value}, i) => {
        const angle = tiltAt(t, i === 1, true, 0);
        spot.setAttribute('cx', 7 * 2 * PHYSICS.F_LENS_SMF_MM * angle);
        value.textContent = (100 * smfCoupling(angle)).toFixed(1) + '%';
        return value.textContent;
      });
      const description = t.toFixed(1) + ' seconds. ' + label + '. Fixed power ' + values[0] + ', self-sensing ' + values[1];
      scrub.setAttribute('aria-valuetext', description);
      if (label !== phase.textContent || !running) status.textContent = description;
      phase.textContent = label;
      button.textContent = running ? 'Pause' : t >= 60 ? 'Replay' : 'Play';
    }
    function tick(now) {
      if (last) t = Math.min(60, t + Math.min(100, now - last) * 0.005);
      last = now;
      if (t >= 60) running = false;
      paint();
      frame = running ? requestAnimationFrame(tick) : null;
    }
    function sync() {
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
      last = 0;
      paint();
      if (running && visible && !document.hidden) frame = requestAnimationFrame(tick);
    }
    listen(button, 'click', () => {
      if (t >= 60) t = 0;
      running = !running;
      sync();
    });
    listen(scrub, 'input', () => { running = false; t = Number(scrub.value); sync(); });
    listen(motion, 'change', () => { if (motion.matches) { running = false; sync(); } });
    listen(document, 'visibilitychange', sync);
    const observer = new IntersectionObserver(([entry]) => {
      if (signal.aborted) return;
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(figure);
    signal.addEventListener('abort', () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    });
    sync();
  }
  setupAlignment();

  function drawOptics() {
    const theta = parseFloat(tiltSlider.value);
    const beamMrad = 2.0 * theta;
    const dxUm = PHYSICS.F_LENS_SMF_MM * beamMrad;
    const etaPct = smfCoupling(theta) * 100.0;
    const benchMm = 2.0 * PHYSICS.L_LEVER_M * theta;

    tiltVal.textContent = theta.toFixed(3) + ' mrad';
    outBeamAngle.textContent = beamMrad.toFixed(3) + ' mrad';
    outFiberShift.textContent = dxUm.toFixed(2) + ' µm';
    outCoupling.textContent = etaPct.toFixed(1) + '%';
    outCoupling.className = 'metric-item-v ' + (etaPct >= 95 ? 'good' : (etaPct >= 75 ? 'warn' : 'bad'));
    outBenchShift.textContent = benchMm.toFixed(3) + ' mm';

    const { ctx, W, H } = setupRetina(canvasOptics, 680, 224);
    ctx.clearRect(0, 0, W, H);

    ctx.strokeStyle = 'rgba(212,157,129,0.16)';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(W * 0.57, 16); ctx.lineTo(W * 0.57, H - 16); ctx.stroke();

    ctx.fillStyle = '#93887f';
    ctx.font = '500 9.5px Rubik, sans-serif';
    ctx.fillText('MIRROR TILT θ → REFLECTED 2θ', 16, 22);
    ctx.fillText('SMF-28 CORE (Ø 9 µm)', W * 0.60, 22);

    const mx = 104, my = 124;
    ctx.strokeStyle = 'rgba(212,157,129,0.25)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(22, my); ctx.lineTo(356, my); ctx.stroke();
    ctx.setLineDash([]);

    const visRad = theta * 1.15;
    ctx.save();
    ctx.translate(mx, my);
    ctx.rotate(-visRad);
    ctx.fillStyle = '#d49d81';
    ctx.fillRect(-3.5, -30, 7, 60);
    ctx.fillStyle = '#faf9f1';
    ctx.fillRect(2.5, -28, 2.5, 56);
    ctx.restore();

    ctx.strokeStyle = '#edc7af';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(28, my - 48); ctx.lineTo(mx, my); ctx.stroke();

    const lensX = 246, fibX = 354;
    const lensY = Math.max(46, Math.min(196, my - Math.tan(2 * visRad) * (lensX - mx)));
    ctx.strokeStyle = etaPct >= 90 ? '#d49d81' : '#d96b52';
    ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(lensX, lensY); ctx.stroke();

    ctx.strokeStyle = 'rgba(250,249,241,0.5)';
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.ellipse(lensX, my, 6, 48, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#93887f';
    ctx.font = '400 10px Poppins, sans-serif';
    ctx.fillText('11 mm lens', lensX - 24, my + 64);

    const fibSpotY = my - (dxUm / 10.0) * 28;
    ctx.strokeStyle = etaPct >= 90 ? '#edc7af' : '#d96b52';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(lensX, lensY); ctx.lineTo(fibX, fibSpotY); ctx.stroke();

    ctx.fillStyle = '#181411';
    ctx.strokeStyle = 'rgba(212,157,129,0.5)';
    ctx.fillRect(fibX, my - 22, 16, 44);
    ctx.strokeRect(fibX, my - 22, 16, 44);
    ctx.fillStyle = '#7cb69d';
    ctx.fillRect(fibX, my - 8, 16, 16);

    const cx = W * 0.79, cy = 122, pxUm = 7.4;
    ctx.strokeStyle = 'rgba(255,255,255,0.1)';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(cx, cy, 74, 0, Math.PI * 2); ctx.stroke();

    ctx.fillStyle = 'rgba(124,182,157,0.10)';
    ctx.strokeStyle = '#7cb69d';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(cx, cy, 4.5 * pxUm, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    const sy = cy - dxUm * pxUm;
    const g = ctx.createRadialGradient(cx, sy, 1, cx, sy, 5.2 * pxUm);
    const col = etaPct >= 90 ? '237,199,175' : '217,107,82';
    g.addColorStop(0, `rgba(${col},0.92)`);
    g.addColorStop(0.55, `rgba(${col},0.32)`);
    g.addColorStop(1, `rgba(${col},0)`);
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(cx, sy, 5.2 * pxUm, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = etaPct >= 90 ? '#7cb69d' : '#f29d8b';
    ctx.font = '500 11px Rubik, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(etaPct.toFixed(1) + '% coupled', cx, H - 14);
    ctx.textAlign = 'left';
  }

  listen(tiltSlider, 'input', () => {
    presetBtns.forEach(b => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    drawOptics();
  });
  presetBtns.forEach(b => listen(b, 'click', () => {
    presetBtns.forEach(x => {
      const act = x === b;
      x.classList.toggle('active', act);
      x.setAttribute('aria-selected', act ? 'true' : 'false');
    });
    tiltSlider.value = b.dataset.tiltPreset;
    drawOptics();
  }));
  drawOptics();

  // Bimorph Sandbox (Q1)
  const pdmsSlider = byId('pdmsSlider');
  const pdmsVal = byId('pdmsVal');
  const btnModeSingle = byId('btnModeSingle');
  const btnModeSplit = byId('btnModeSplit');
  const outKappa = byId('outKappa');
  const outStroke = byId('outStroke');
  const outYna = byId('outYna');
  const outWalkoff = byId('outWalkoff');
  const canvasBimorph = byId('canvasBimorph');
  let bimorphMode = 'Split';

  function calcBimorph(tUm) {
    const tPi = PHYSICS.T_PI, tPd = tUm * 1e-6;
    const m = (PHYSICS.E_PDMS_0 / (1 - PHYSICS.NU_PDMS)) / (PHYSICS.E_PI / (1 - PHYSICS.NU_PI));
    const n = tPd / tPi, h = tPi + tPd;
    const denom = 3 * Math.pow(1 + n, 2) + (1 + m * n) * (n * n + 1 / (m * n));
    const kappa = (6 * (PHYSICS.ALPHA_PDMS - PHYSICS.ALPHA_PI) * Math.pow(1 + n, 2)) / (h * denom);

    const e1 = (PHYSICS.E_PI / (1 - PHYSICS.NU_PI * PHYSICS.NU_PI)) * tPi;
    const e2 = (PHYSICS.E_PDMS_0 / (1 - PHYSICS.NU_PDMS * PHYSICS.NU_PDMS)) * tPd;
    const yNaUm = ((e1 * 0.5 * tPi + e2 * (tPi + 0.5 * tPd)) / (e1 + e2)) * 1e6;
    return { kappa, yNaUm };
  }

  function drawBimorph() {
    const tUm = parseFloat(pdmsSlider.value);
    const res = calcBimorph(tUm);
    const stroke10K = res.kappa * 10.0 * PHYSICS.L_ACTIVE_MM;
    pdmsVal.textContent = tUm + ' µm';
    outKappa.textContent = res.kappa.toFixed(3) + ' /m/K';
    outStroke.textContent = stroke10K.toFixed(1) + ' mrad';
    outYna.textContent = res.yNaUm.toFixed(1) + ' µm';
    outWalkoff.textContent = bimorphMode === 'Single' ? '~290 µm slip' : '0.0 µm (dual-zone)';
    outWalkoff.className = 'metric-item-v ' + (bimorphMode === 'Single' ? 'bad' : 'good');

    const { ctx, W, H } = setupRetina(canvasBimorph, 680, 224);
    ctx.clearRect(0, 0, W, H);

    const px0 = 42, px1 = 330, py0 = 36, py1 = 186;
    ctx.fillStyle = '#93887f';
    ctx.font = '500 9.5px Rubik, sans-serif';
    ctx.fillText('STROKE vs. PDMS THICKNESS', 34, 22);
    ctx.fillText(bimorphMode === 'Single' ? 'SINGLE HEATER · SIDEWAYS SLIP' : 'TWO HEATERS · ZERO SLIP', 385, 22);

    const xGL = px0 + ((260 - 50) / 550) * (px1 - px0);
    const xGR = px0 + ((340 - 50) / 550) * (px1 - px0);
    ctx.fillStyle = 'rgba(124,182,157,0.10)';
    ctx.fillRect(xGL, py0, xGR - xGL, py1 - py0);

    ctx.strokeStyle = 'rgba(212,157,129,0.22)';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(px0, py0); ctx.lineTo(px0, py1); ctx.lineTo(px1, py1); ctx.stroke();

    ctx.strokeStyle = '#d49d81';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (let um = 50; um <= 600; um += 10) {
      const c = calcBimorph(um).kappa;
      const x = px0 + ((um - 50) / 550) * (px1 - px0);
      const y = py1 - (c / 0.52) * (py1 - py0);
      if (um === 50) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    const curX = px0 + ((tUm - 50) / 550) * (px1 - px0);
    const curY = py1 - (res.kappa / 0.52) * (py1 - py0);
    ctx.fillStyle = '#edc7af';
    ctx.beginPath(); ctx.arc(curX, curY, 5.5, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = '#93887f';
    ctx.font = '400 10px Poppins, sans-serif';
    ctx.fillText('300 µm target', xGL - 6, py0 + 13);
    ctx.fillText('50 µm', px0 - 6, py1 + 16);
    ctx.fillText('300 µm', xGL + 4, py1 + 16);
    ctx.fillText('600 µm', px1 - 24, py1 + 16);

    const sx0 = 395, sy0 = 132, len = 240;
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(sx0, sy0); ctx.lineTo(sx0 + len + 20, sy0); ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#181411';
    ctx.strokeStyle = 'rgba(212,157,129,0.45)';
    ctx.fillRect(sx0 - 14, sy0 - 16, 26, 32);
    ctx.strokeRect(sx0 - 14, sy0 - 16, 26, 32);

    const amp = Math.min(48, (res.kappa / 0.35) * 32);
    const nSeg = 48;
    if (bimorphMode === 'Split') {
      const baseAmp = 0.45 * amp;
      ctx.strokeStyle = 'rgba(212,157,129,0.52)';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      for (let i = 0; i <= nSeg; i++) {
        const u = i / nSeg;
        const x = sx0 + u * len;
        const y = sy0 - 0.5 * baseAmp * u * u;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.setLineDash([]);
    }

    ctx.lineWidth = 3.5;
    ctx.strokeStyle = bimorphMode === 'Single' ? '#d96b52' : '#7cb69d';
    ctx.beginPath();
    let tipX = sx0, tipY = sy0, prevX = sx0, prevY = sy0;
    for (let i = 0; i <= nSeg; i++) {
      const u = i / nSeg;
      const x = sx0 + u * len;
      let dy = 0;
      if (bimorphMode === 'Single') {
        dy = -0.5 * amp * u * u;
      } else {
        const baseAmp = 0.45 * amp;
        const c1 = 0.72 * amp;
        const c2 = -3.0 * c1;
        const dw = u <= 0.5
          ? -0.5 * c1 * u * u
          : (-0.125 * c1 - 0.5 * c1 * (u - 0.5) - 0.5 * c2 * Math.pow(u - 0.5, 2));
        dy = -0.5 * baseAmp * u * u + dw;
      }
      const y = sy0 + dy;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      if (i === nSeg - 1) { prevX = x; prevY = y; }
      tipX = x; tipY = y;
    }
    ctx.stroke();

    const tipAngle = Math.atan2(tipY - prevY, tipX - prevX);
    ctx.save();
    ctx.translate(tipX, tipY);
    ctx.rotate(tipAngle);
    ctx.fillStyle = '#faf9f1';
    ctx.fillRect(-2.5, -12, 5, 24);
    ctx.restore();

    ctx.fillStyle = bimorphMode === 'Single' ? '#f29d8b' : '#7cb69d';
    ctx.font = '400 10.5px Poppins, sans-serif';
    ctx.fillText(bimorphMode === 'Single' ? 'Tip shifts off fiber axis' : 'Differential trim: zero tip slip', sx0 + 34, 192);
  }

  listen(pdmsSlider, 'input', drawBimorph);
  listen(btnModeSingle, 'click', () => {
    bimorphMode = 'Single';
    btnModeSingle.classList.add('active'); btnModeSingle.setAttribute('aria-selected', 'true');
    btnModeSplit.classList.remove('active'); btnModeSplit.setAttribute('aria-selected', 'false');
    drawBimorph();
  });
  listen(btnModeSplit, 'click', () => {
    bimorphMode = 'Split';
    btnModeSplit.classList.add('active'); btnModeSplit.setAttribute('aria-selected', 'true');
    btnModeSingle.classList.remove('active'); btnModeSingle.setAttribute('aria-selected', 'false');
    drawBimorph();
  });

  // Plume Sandbox (Q3)
  const canvasPlume = byId('canvasPlume');
  const outSag = byId('outSag');
  const outBleed = byId('outBleed');
  const outCond = byId('outCond');
  const outOrientSmf = byId('outOrientSmf');
  const orientBtns = Array.from(root.querySelectorAll('#orientBtns .utab'));
  let currentOrient = 'knife';

  const orientData = {
    flat:  { sag: '410 µm', sagCls: 'bad', bleed: '0.00%', bleedCls: 'good', cond: '0.18%', smf: '< 5% (sags)', smfCls: 'bad' },
    vert:  { sag: '< 1.0 µm', sagCls: 'good', bleed: '13.74% (+1.15 °C)', bleedCls: 'bad', cond: '0.18%', smf: '38.97%', smfCls: 'bad' },
    knife: { sag: '< 0.3 µm', sagCls: 'good', bleed: '0.00%', bleedCls: 'good', cond: '0.18%', smf: '99.1%', smfCls: 'good' }
  };
  const particles = Array.from({ length: 24 }, (_, i) => ({
    xOff: ((i * 37) % 100) / 100,
    phase: ((i * 53) % 100) / 100
  }));

  let plumeT = 0;
  let plumeRaf = null;
  let plumeVisible = false;
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function drawPlumeFrame() {
    const { ctx, W, H } = setupRetina(canvasPlume, 680, 210);
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#93887f';
    ctx.font = '500 9.5px Rubik, sans-serif';
    const labels = {
      flat: 'FLAT HORIZONTAL · GRAVITY DROOPS BLADE 410 µm',
      vert: 'VERTICAL HANG · WARM PLUME RISES OVER Rref (+1.15 °C)',
      knife: 'HORIZONTAL KNIFE-EDGE · PLUME RISES CLEAR · 17,700× STIFFER'
    };
    ctx.fillText(labels[currentOrient], 16, 22);

    if (currentOrient === 'vert') {
      const cx = 340, topY = 42;
      ctx.fillStyle = '#181411'; ctx.strokeStyle = 'rgba(212,157,129,0.45)';
      ctx.fillRect(cx - 44, topY, 88, 30); ctx.strokeRect(cx - 44, topY, 88, 30);
      ctx.fillStyle = '#d96b52'; ctx.fillRect(cx - 22, topY + 8, 44, 14);
      ctx.fillStyle = '#faf9f1'; ctx.font = '500 9.5px Rubik, sans-serif'; ctx.fillText('Rref', cx - 11, topY + 18);
      ctx.fillStyle = '#d49d81'; ctx.fillRect(cx - 8, topY + 30, 16, 102);
      ctx.fillStyle = '#faf9f1'; ctx.fillRect(cx - 10, topY + 132, 20, 5);
      particles.forEach(pt => {
        const pr = (plumeT * 0.7 + pt.phase) % 1;
        ctx.fillStyle = `rgba(217,107,82,${0.78 * (1 - pr)})`;
        ctx.beginPath(); ctx.arc(cx + (pt.xOff - 0.5) * 38, (topY + 124) - pr * 96, 2.8, 0, Math.PI * 2); ctx.fill();
      });
    } else if (currentOrient === 'flat') {
      const lx = 135, cy = 98;
      ctx.fillStyle = '#181411'; ctx.strokeStyle = 'rgba(212,157,129,0.45)';
      ctx.fillRect(lx, cy - 14, 62, 28); ctx.strokeRect(lx, cy - 14, 62, 28);
      ctx.fillStyle = '#7cb69d'; ctx.fillRect(lx + 12, cy - 7, 32, 14);
      ctx.strokeStyle = '#d96b52'; ctx.lineWidth = 3.5;
      ctx.beginPath();
      for (let i = 0; i <= 30; i++) {
        const u = i / 30;
        const x = lx + 62 + u * 280, y = cy + Math.pow(u, 2.2) * 68;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      particles.forEach(pt => {
        const pr = (plumeT * 0.7 + pt.phase) % 1;
        ctx.fillStyle = `rgba(212,157,129,${0.62 * (1 - pr)})`;
        ctx.beginPath(); ctx.arc(lx + 100 + pt.xOff * 200, (cy + 12) - pr * 70, 2.5, 0, Math.PI * 2); ctx.fill();
      });
    } else {
      const lx = 135, cy = 128;
      ctx.fillStyle = '#181411'; ctx.strokeStyle = 'rgba(124,182,157,0.5)';
      ctx.fillRect(lx, cy - 22, 68, 44); ctx.strokeRect(lx, cy - 22, 68, 44);
      ctx.fillStyle = '#7cb69d'; ctx.fillRect(lx + 14, cy - 12, 34, 24);
      ctx.fillStyle = '#0b0908'; ctx.font = '500 9.5px Rubik, sans-serif'; ctx.fillText('Rref', lx + 20, cy + 3);
      ctx.fillStyle = 'rgba(212,157,129,0.22)'; ctx.strokeStyle = '#d49d81'; ctx.lineWidth = 1.8;
      ctx.fillRect(lx + 68, cy - 18, 285, 36); ctx.strokeRect(lx + 68, cy - 18, 285, 36);
      ctx.fillStyle = '#faf9f1'; ctx.fillRect(lx + 353, cy - 10, 7, 20);
      particles.forEach(pt => {
        const pr = (plumeT * 0.75 + pt.phase) % 1;
        ctx.fillStyle = `rgba(124,182,157,${0.72 * (1 - pr)})`;
        ctx.beginPath(); ctx.arc(lx + 102 + pt.xOff * 210, (cy - 20) - pr * 68, 2.6, 0, Math.PI * 2); ctx.fill();
      });
    }
  }

  function ensurePlumeLoop() {
    if (signal.aborted || canvasPlume.offsetParent === null) return;
    if (reducedMotion || !plumeVisible) {
      drawPlumeFrame();
      return;
    }
    if (plumeRaf === null) {
      const step = () => {
        if (!plumeVisible || canvasPlume.offsetParent === null || reducedMotion) {
          plumeRaf = null;
          return;
        }
        plumeT += 0.016;
        drawPlumeFrame();
        plumeRaf = requestAnimationFrame(step);
      };
      plumeRaf = requestAnimationFrame(step);
    }
  }

  if ('IntersectionObserver' in window) {
    const pObs = new IntersectionObserver(entries => {
      plumeVisible = entries[0].isIntersecting;
      if (plumeVisible) ensurePlumeLoop();
    }, { threshold: 0.05 });
    pObs.observe(canvasPlume);
    signal.addEventListener('abort', () => pObs.disconnect());
  } else {
    plumeVisible = true;
  }

  orientBtns.forEach(btn => listen(btn, 'click', () => {
    orientBtns.forEach(b => {
      const act = b === btn;
      b.classList.toggle('active', act);
      b.setAttribute('aria-selected', act ? 'true' : 'false');
    });
    currentOrient = btn.dataset.orient;
    const d = orientData[currentOrient];
    outSag.textContent = d.sag; outSag.className = 'metric-item-v ' + d.sagCls;
    outBleed.textContent = d.bleed; outBleed.className = 'metric-item-v ' + d.bleedCls;
    outCond.textContent = d.cond;
    outOrientSmf.textContent = d.smf; outOrientSmf.className = 'metric-item-v ' + d.smfCls;
    drawPlumeFrame();
  }));

  // Unified Stage Switchers (Hero 3D, Q1, Q3, Q4, Q7, Q8, Build)
  root.querySelectorAll('[data-stage-widget]').forEach(block => {
    let activeKey = block.dataset.default;
    const viewport = block.querySelector('[data-viewport]');
    const sim = block.querySelector('[data-sim]');
    const img = block.querySelector('[data-img]');
    const capEl = block.querySelector('[data-cap]');
    const expandBtn = block.querySelector('[data-expand]');
    const tabs = Array.from(block.querySelectorAll('.stage-bar [data-tab]'));

    function applyTone(tone) {
      viewport.classList.remove('tone-stone-mul', 'tone-stone');
      if (tone === 'stone-mul') viewport.classList.add('tone-stone-mul');
      else if (tone === 'stone') viewport.classList.add('tone-stone');
    }

    tabs.forEach(tab => listen(tab, 'click', () => {
      tabs.forEach(t => {
        const act = t === tab;
        t.classList.toggle('active', act);
        t.setAttribute('aria-selected', act ? 'true' : 'false');
      });
      const key = tab.dataset.tab;
      if (key === '__sim__' && sim) {
        viewport.classList.add('is-hidden');
        sim.classList.remove('is-hidden');
        if (expandBtn) expandBtn.classList.add('is-hidden');
        if (capEl) capEl.textContent = block.dataset.simCap || 'Summary comparison using the final model parameters.';
        if (block.dataset.callback === 'drawBimorph') drawBimorph();
        if (block.id === 'q3-plume' || sim.querySelector('#canvasPlume')) {
          plumeVisible = true;
          ensurePlumeLoop();
        }
      } else {
        const m = MEDIA[key];
        if (!m) return;
        activeKey = key;
        if (sim) sim.classList.add('is-hidden');
        viewport.classList.remove('is-hidden');
        applyTone(m.tone);
        img.src = m.uri;
        img.alt = m.title;
        if (capEl) capEl.textContent = m.caption;
        if (expandBtn) expandBtn.classList.remove('is-hidden');
      }
    }));

    if (expandBtn) {
      listen(expandBtn, 'click', () => {
        if (activeKey && PLATES[activeKey]) openLightboxKeys([activeKey]);
      });
    }
  });

  // Creep Sandbox (Q5: Real TAU_TH_S, TAU_CREEP_S, K_THETA_RELAXED)
  const btnLoopOpen = byId('btnLoopOpen');
  const btnLoopClosed = byId('btnLoopClosed');
  const btnPreemph = byId('btnPreemph');
  const driftSlider = byId('driftSlider');
  const driftVal = byId('driftVal');
  const outSettle = byId('outSettle');
  const outEndErr = byId('outEndErr');
  const outMinSmf = byId('outMinSmf');
  const outDriftRej = byId('outDriftRej');
  const canvasCreep = byId('canvasCreep');
  let loopMode = 'closed';
  let preemphOn = true;

  function drawCreep() {
    const dT = parseFloat(driftSlider.value);
    driftVal.textContent = (dT >= 0 ? '+' : '') + dT.toFixed(2) + ' K';

    const dt = 0.25, N = 241, errArr = [], smfArr = [];
    let minDarkSmf = 100.0, settleT = null, darkSqSum = 0.0, darkCount = 0;
    for (let i = 0; i < N; i++) {
      const t = i * dt;
      const err = tiltAt(t, loopMode === 'closed', preemphOn, dT);
      const smf = smfCoupling(err) * 100.0;
      errArr.push(err); smfArr.push(smf);
      if (settleT === null && err <= 0.057) settleT = t;
      if (t >= 5.0) {
        darkSqSum += err * err;
        darkCount += 1;
        if (smf < minDarkSmf) minDarkSmf = smf;
      }
    }

    const darkRms = Math.sqrt(darkSqSum / Math.max(1, darkCount));
    outSettle.textContent = settleT === null ? '> 60 s' : (settleT.toFixed(2) + (settleT <= 5.0 ? ' s (< 5 s)' : ' s (> 5 s)'));
    outSettle.className = 'metric-item-v ' + (settleT !== null && settleT <= 5.0 ? 'good' : 'bad');
    outEndErr.textContent = darkRms.toFixed(3) + ' mrad';
    outEndErr.className = 'metric-item-v ' + (darkRms <= 0.057 ? 'good' : 'bad');
    outMinSmf.textContent = minDarkSmf.toFixed(1) + '%';
    outMinSmf.className = 'metric-item-v ' + (minDarkSmf >= 94 ? 'good' : (minDarkSmf >= 75 ? 'warn' : 'bad'));
    outDriftRej.innerHTML = loopMode === 'closed' ? '98.6% via R<sub>ref</sub>' : '0% (drifts free)';

    const { ctx, W, H } = setupRetina(canvasCreep, 680, 246);
    ctx.clearRect(0, 0, W, H);

    const maxErrPeak = Math.max(...errArr);
    const yErrMax = maxErrPeak <= 0.65 ? 0.65 : Math.ceil(maxErrPeak * 1.12 * 2) / 2;
    const x0 = 54, x1 = W - 20, tY0 = 22, tY1 = 108, bY0 = 134, bY1 = 220;
    const xGate = x0 + (5 / 60) * (x1 - x0);

    ctx.fillStyle = 'rgba(237,199,175,0.08)';
    ctx.fillRect(x0, tY0, xGate - x0, tY1 - tY0);
    ctx.fillRect(x0, bY0, xGate - x0, bY1 - bY0);

    ctx.fillStyle = '#93887f';
    ctx.font = '500 9px Rubik, sans-serif';
    ctx.fillText('5s', x0 + 5, tY0 + 12);
    ctx.fillText('55-SECOND BLIND DARK WINDOW · SCALE 0–' + yErrMax.toFixed(2) + ' mrad', xGate + 12, tY0 + 12);

    ctx.strokeStyle = 'rgba(212,157,129,0.18)';
    ctx.lineWidth = 1;
    ctx.strokeRect(x0, tY0, x1 - x0, tY1 - tY0);
    ctx.strokeRect(x0, bY0, x1 - x0, bY1 - bY0);

    ctx.strokeStyle = 'rgba(124,182,157,0.55)';
    ctx.setLineDash([4, 4]);
    const yLimErr = tY1 - (0.057 / yErrMax) * (tY1 - tY0);
    ctx.beginPath(); ctx.moveTo(x0, yLimErr); ctx.lineTo(x1, yLimErr); ctx.stroke();
    const yLimSmf = bY1 - 0.95 * (bY1 - bY0);
    ctx.beginPath(); ctx.moveTo(x0, yLimSmf); ctx.lineTo(x1, yLimSmf); ctx.stroke();
    ctx.setLineDash([]);

    ctx.strokeStyle = loopMode === 'closed' ? '#d49d81' : '#d96b52';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    errArr.forEach((v, idx) => {
      const x = x0 + (idx / (N - 1)) * (x1 - x0);
      const y = Math.max(tY0, tY1 - Math.min(yErrMax, v) / yErrMax * (tY1 - tY0));
      if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();

    ctx.strokeStyle = minDarkSmf >= 90 ? '#7cb69d' : '#d96b52';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    smfArr.forEach((v, idx) => {
      const x = x0 + (idx / (N - 1)) * (x1 - x0);
      const y = bY1 - (v / 100) * (bY1 - bY0);
      if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();

    ctx.fillStyle = '#93887f';
    ctx.font = '400 10px Poppins, sans-serif';
    ctx.fillText('Error', 6, tY0 + 16);
    ctx.fillText('SMF %', 6, bY0 + 16);
    ctx.fillText('0 s', x0 - 4, bY1 + 15);
    ctx.fillText('30 s', x0 + 0.5 * (x1 - x0) - 8, bY1 + 15);
    ctx.fillText('60 s', x1 - 16, bY1 + 15);
  }

  listen(btnLoopOpen, 'click', () => {
    loopMode = 'open';
    btnLoopOpen.classList.add('active'); btnLoopOpen.setAttribute('aria-selected', 'true');
    btnLoopClosed.classList.remove('active'); btnLoopClosed.setAttribute('aria-selected', 'false');
    drawCreep();
  });
  listen(btnLoopClosed, 'click', () => {
    loopMode = 'closed';
    btnLoopClosed.classList.add('active'); btnLoopClosed.setAttribute('aria-selected', 'true');
    btnLoopOpen.classList.remove('active'); btnLoopOpen.setAttribute('aria-selected', 'false');
    drawCreep();
  });
  listen(btnPreemph, 'click', () => {
    preemphOn = !preemphOn;
    btnPreemph.classList.toggle('active', preemphOn);
    btnPreemph.setAttribute('aria-pressed', preemphOn ? 'true' : 'false');
    btnPreemph.textContent = '4.3 s Boost: ' + (preemphOn ? 'ON' : 'OFF');
    drawCreep();
  });
  listen(driftSlider, 'input', drawCreep);
  drawCreep();

  // CAD Vector Comparator (Q6)
  const cadStage = byId('cadSvgStage');
  const cadReadouts = byId('cadReadouts');
  const cadBtns = Array.from(root.querySelectorAll('#cadTabs .utab'));
  const cadExpandBtn = byId('cadExpandBtn');
  const cadFaultLegend = byId('cadFaultLegend');
  let currentCadKey = 'Symmetric';
  const cadMeta = {
    Split: { gap: '0.45 mm', volt: '5.33 V (FAIL)', vCls: 'bad', crowd: '3.30×', yaw: '2.15 mrad', status: 'FAILS 5V', sCls: 'bad' },
    Wide: { gap: '0.45 mm', volt: '5.04 V (EDGE)', vCls: 'warn', crowd: '2.05×', yaw: '1.94 mrad', status: 'HIGH YAW', sCls: 'warn' },
    Overlap: { gap: '0.00 mm SHORT', volt: '4.79 V*', vCls: 'bad', crowd: '5.54×', yaw: '0.182 mrad', status: 'REJECTED', sCls: 'bad' },
    Symmetric: { gap: '0.500 mm', volt: '4.72 V (<5 V)', vCls: 'good', crowd: '1.05×–1.33×', yaw: '0.00027 mrad', status: 'MODEL ONLY', sCls: 'good' }
  };

  function buildCadSvg(key) {
    const paths = CAD_GEOMS[key] || [];
    let svg = '<svg viewBox="-9 -1 51 12" xmlns="http://www.w3.org/2000/svg">';
    svg += '<rect x="-8" y="0" width="48" height="10" rx="0.2" fill="#13100d" stroke="rgba(212,157,129,0.4)" stroke-width="0.1"/>';
    svg += '<rect x="-8" y="0" width="15.5" height="10" fill="rgba(255,255,255,0.03)"/>';
    svg += '<line x1="7.5" y1="-0.3" x2="7.5" y2="10.3" stroke="rgba(250,249,241,0.4)" stroke-width="0.1" stroke-dasharray="0.4,0.3"/>';

    paths.forEach(pt => {
      let color = '#d49d81';
      const pid = pt.id.toLowerCase();
      if (pid.includes('ref')) color = '#7cb69d';
      else if (pid.includes('h2')) color = '#edc7af';
      else if (pid.includes('tick')) color = 'rgba(250,249,241,0.4)';
      if (key === 'Overlap' && (pid.includes('h1') || pid.includes('h2'))) color = pid.includes('h1') ? '#d96b52' : '#edc7af';
      svg += `<path d="${pt.d}" fill="${color}" fill-rule="${pt.fillRule}" opacity="0.92"/>`;
    });
    svg += '<rect x="34" y="3.5" width="3" height="3" fill="none" stroke="rgba(250,249,241,0.4)" stroke-width="0.1"/>';
    svg += '<rect x="35" y="4.5" width="1" height="1" fill="#faf9f1"/>';
    if (key === 'Overlap') {
      svg += '<rect x="7.8" y="7.6" width="10.2" height="1.4" fill="none" stroke="#ff5c40" stroke-width="0.25" stroke-dasharray="0.4,0.2"/>';
      svg += '<text x="12.9" y="10.8" fill="#ff846e" font-size="0.9" font-family="Rubik, sans-serif" text-anchor="middle">SHORT: H1/H2 OVERLAP (g_min = 0.00 mm)</text>';
    }
    svg += '</svg>';
    return svg;
  }

  function renderCad(key) {
    currentCadKey = key;
    const m = cadMeta[key];
    cadStage.innerHTML = buildCadSvg(key);
    if (cadFaultLegend) cadFaultLegend.classList.toggle('is-hidden', key !== 'Overlap');
    cadReadouts.innerHTML = `
      <div><div class="metric-item-k">Min Gap</div><div class="metric-item-v ${key === 'Overlap' ? 'bad' : ''}">${m.gap}</div></div>
      <div><div class="metric-item-k">Voltage</div><div class="metric-item-v ${m.vCls}">${m.volt}</div></div>
      <div><div class="metric-item-k">Crowding</div><div class="metric-item-v">${m.crowd}</div></div>
      <div><div class="metric-item-k">3D Yaw</div><div class="metric-item-v">${m.yaw}</div></div>
      <div><div class="metric-item-k">Audit</div><div class="metric-item-v ${m.sCls}">${m.status}</div></div>
    `;
  }
  cadBtns.forEach(b => listen(b, 'click', () => {
    cadBtns.forEach(x => {
      const act = x === b;
      x.classList.toggle('active', act);
      x.setAttribute('aria-selected', act ? 'true' : 'false');
    });
    renderCad(b.dataset.cad);
  }));
  if (cadExpandBtn) {
    listen(cadExpandBtn, 'click', () => {
      lightboxTabs.innerHTML = '';
      lightboxImg.classList.add('is-hidden');
      lightboxSvgWrap.innerHTML = buildCadSvg(currentCadKey);
      lightboxSvgWrap.classList.remove('is-hidden');
      lightboxBody.classList.remove('is-original', 'is-dark', 'plot');
      lightboxThemeBtn.classList.add('is-hidden');
      lightboxTitle.textContent = 'Laser pattern · ' + cadBtns.find(b => b.dataset.cad === currentCadKey).textContent;
      showLightboxModal();
    });
  }
  renderCad('Symmetric');

  const designCopy = {
    first: 'The first strip bent in one arc and pulled the mirror sideways. The model required 8.46 V, and bonding the whole mirror face transferred 14.91 nm of distortion to the glass.',
    final: 'Two heating zones let me change tilt while cancelling sideways motion. A small central bond isolates the glass. The model predicts 4.72 V at the tip heater and 1.13 nm of mirror distortion.',
  };
  const designs = root.querySelectorAll('[data-design]');
  function selectDesign(key) {
    designs.forEach(b => {
      const active = b.dataset.design === key;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', active);
    });
    byId('firstStrip').style.display = key === 'first' ? '' : 'none';
    byId('finalStrip').style.display = key === 'final' ? '' : 'none';
    byId('designStory').textContent = designCopy[key];
  }
  designs.forEach(b => listen(b, 'click', () => selectDesign(b.dataset.design)));
  selectDesign('final');

  const scoreBtns = root.querySelectorAll('#scoreTabs button');
  function drawScorecard(metricKey) {
    const m = SCORECARD.metrics[metricKey];
    const scale = Math.max(m.limit, ...m.values) * 1.05;
    const chart = byId('chart');
    chart.style.setProperty('--limit', (100 * m.limit / scale) + '%');
    byId('chartLimit').textContent = 'White mark · ' + m.limitLabel;
    byId('scorecardNote').textContent = m.note;
    scoreBtns.forEach(b => {
      const active = b.dataset.metric === metricKey;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', active);
      if (active) chart.setAttribute('aria-label', b.textContent);
    });
    chart.replaceChildren(...m.values.map((v, i) => {
      const item = document.createElement('li');
      const design = SCORECARD.gens[i];
      const fault = design === 'Overlap';
      if (fault) item.className = 'rejected';
      const value = fault && metricKey === 'coupling' ? 'Short' : v + (m.unit === '%' ? '' : ' ') + m.unit;
      item.style.setProperty('--value', (100 * v / scale) + '%');
      item.style.setProperty('--bar', fault ? 'var(--danger)' : (m.goodBelow ? v <= m.limit : v >= m.limit) ? 'var(--pass)' : 'var(--accent)');
      item.innerHTML = `<span>${design}</span><div class="track" aria-hidden="true"></div><strong>${value}</strong>`;
      return item;
    }));
  }
  scoreBtns.forEach(b => listen(b, 'click', () => drawScorecard(b.dataset.metric)));
  drawScorecard('coupling');

  return () => {
    controller.abort();
    cancelAnimationFrame(plumeRaf);
    if (lightbox.open) lightbox.close();
  };
}
