// Static article copy and experiment templates, shared by the route and the HTML snapshot.
export const opening = ["A camera has five seconds to line up the beam. Then the guide light goes out. Can a mirror keep the signal aimed at a fibre core just 9 µm across for the next 55 seconds?",
  "My idea is to use the heater as a sensor. A graphene trace heats the strip to tilt the mirror. As the strip bends, the trace changes resistance, giving a clue to the mirror’s angle."];
export const alignment = `<figure id="alignment" aria-labelledby="beamTitle">
  <div class="beam-head"><span id="beamTitle">Simulated light entering the fibre</span><span id="phase"></span></div>
  <div class="targets">
    <div>Fixed power<svg viewBox="-102 -75 204 150" aria-hidden="true"></svg><strong></strong></div>
    <div>Self-sensing mirror<svg viewBox="-102 -75 204 150" aria-hidden="true"></svg><strong></strong></div>
  </div>
  <div class="playback">
    <button class="top-pill" type="button" id="cyclePlay">Play</button>
    <input type="range" class="copper-range" min="0" max="60" step="0.1" value="0" id="cycleTime" aria-label="Seconds into the alignment cycle">
    <span id="elapsed"></span>
  </div>
  <figcaption>The spot shows the beam. The ring marks the fibre core. Watch what happens after 5 s with the beacon off. This simplified model runs at five times real speed with room temperature held constant. <a href="#q5-creep">Change the temperature ↓</a></figcaption>
  <span class="sr-only" role="status" id="cycleStatus"></span>
</figure>`;
export const viewer = `<div class="lightbox-panel" id="lightboxPanel">
    <div class="lightbox-bar">
      <span class="lightbox-title" id="lightboxTitle">Simulation Plate</span>
      <div class="lightbox-actions">
        <div id="lightboxPlateTabs" class="utabs" role="group" aria-label="Source plots"></div>
        <button type="button" class="text-action" id="lightboxThemeBtn" style="padding:0">Dark Invert</button>
        <button type="button" class="text-action" id="lightboxCloseBtn" style="padding:0">Close &times;</button>
      </div>
    </div>
    <div class="lightbox-body is-original" id="lightboxBody">
      <div class="plot-window"><img id="lightboxImg" alt=""></div>
      <div id="lightboxSvgWrap" class="is-hidden"></div>
    </div>
  </div>`;

export const chapters = [
  {
    id: "overview", nav: "Two-minute overview",
    kicker: "Two-minute overview · 29 simulations",
    title: "A mirror that can sense its own tilt",
    paragraphs: [
      `In the quantum link I modelled, a bright guide beam helps align the optics, but stray light can overwhelm the faint signal. Once the guide switches off, even a tiny change in mirror angle can send light past the fibre.`,
      `I designed a flexible support with two graphene heaters. A short pulse warms the strip. Silicone expands more than the film beneath it, bending the strip and turning the mirror. Between pulses, a circuit reads the graphene’s resistance.`,
      `Heat changes resistance too. A second trace on the rigid clamp gives a temperature reference. By comparing the two readings, the controller can estimate how much the strip has bent and adjust the next pulse.`,
    ],
    blocks: [
      `<div class="hero-stats">
         <div class="hero-stat"><div class="hero-stat-num">96.71%</div><div class="hero-stat-lbl">Predicted coupling · thermal effects only</div></div>
         <div class="hero-stat"><div class="hero-stat-num">94.59%</div><div class="hero-stat-lbl">Including vibration, airflow and humidity</div></div>
         <div class="hero-stat"><div class="hero-stat-num">&lt; $5</div><div class="hero-stat-lbl">Estimated materials per channel</div></div>
       </div>`,
      `<p class="takeaway">Coupling is the fraction of light that enters the fibre. The thermal model clears the 95% target. Adding room disturbances brings the estimate just below it. Both figures are predictions across the 55-second interval. The moving spots above show individual moments in a simpler model.</p>`,
      `<p class="takeaway">The first bench test will compare the angle inferred from resistance with the angle a camera sees. The camera will record the experiment without guiding the mirror.</p>`,
      `<div class="bench-title"><span class="diamond"></span>Explore the proposed optical bench</div>`,
      `<div class="stage-block hero-stage" data-stage-widget data-default="pbr_qpu">
         <div class="stage-bar">
           <div class="utabs" role="group" aria-label="Optical bench views">
             <button type="button" class="utab active" aria-pressed="true" data-tab="pbr_qpu">Optical bench</button>
             <button type="button" class="utab" aria-pressed="false" data-tab="pbr_macro">Strip &amp; wiring</button>
             <button type="button" class="utab" aria-pressed="false" data-tab="pbr_glow">Heater pattern</button>
           </div>
           <button type="button" class="text-action" data-expand>Expand &#8599;</button>
         </div>
         <div class="stage-viewport" data-viewport>
           <img data-img src="/journal/steering-light-in-the-dark/pbr_qpu.webp" alt="Model of the quantum optical bench">
         </div>
         <p class="stage-cap" data-cap>1550 nm signal beam (cyan) and 650 nm alignment beam (red) reflecting off the enclosed sideways mirror into the 11 mm coupler.</p>
       </div>`,
    ],
  },
  {
    id: "problem", nav: "When the light goes out",
    kicker: "The problem",
    title: "What happens when the guide light goes out?",
    paragraphs: [
      `Imagine trying to aim at the end of an optical fibre. The target is just 9 µm across. With a bright beam, a camera can sample a small fraction of the light, say 1%, and tell you which way to move. In the single-photon link I’m studying, that bright light could drown out the signal.`,
      `So I gave the camera five seconds to line up the beam. For the next 55 seconds the mirror has to hold that angle without seeing the spot. Try moving the slider below. A tilt of just 0.046 milliradians moves the focus by about a micrometre.`,
      `Voice coils would bring magnetic fields close to the optics, and high-voltage piezo stages would add cost at every channel. I wanted to see how far I could get with a strip of plastic and a pattern of carbon.`,
    ],
    blocks: [
      `<div class="stage-block">
         <div class="stage-bar">
           <div class="utabs" role="group" aria-label="Mirror tilt presets">
             <button type="button" class="utab active" aria-pressed="true" data-tilt-preset="0.046">With feedback (0.046 mrad)</button>
             <button type="button" class="utab" aria-pressed="false" data-tilt-preset="0.057">Target (0.057 mrad)</button>
             <button type="button" class="utab" aria-pressed="false" data-tilt-preset="0.338">Uncontrolled (0.338)</button>
           </div>
           <span class="stage-title-only">2&theta; OPTICAL LEVER</span>
         </div>
         <div class="stage-viewport sim-pad">
           <div class="sim-controls">
             <div class="slider-wrap">
               <div class="slider-meta"><span>Mirror Tilt Error &theta;</span><strong id="tiltVal">0.046 mrad</strong></div>
               <input type="range" class="copper-range" id="tiltSlider" min="0" max="0.45" step="0.001" value="0.046" aria-label="Mirror tilt error in milliradians">
             </div>
           </div>
           <canvas id="canvasOptics"></canvas>
           <div class="metrics-strip">
             <div><div class="metric-item-k">Beam (2&theta;)</div><div class="metric-item-v warn" id="outBeamAngle">0.092 mrad</div></div>
             <div><div class="metric-item-k">Focus Shift</div><div class="metric-item-v" id="outFiberShift">1.01 &mu;m</div></div>
             <div><div class="metric-item-k">Coupling</div><div class="metric-item-v good" id="outCoupling">96.3%</div></div>
             <div><div class="metric-item-k">Screen @ 0.75 m</div><div class="metric-item-v" id="outBenchShift">0.069 mm</div></div>
           </div>
         </div>
       </div>`,
      `<details class="deep-dive">
         <summary>Optical lever and coupling math</summary>
         <div class="deep-body">
           A mirror tilt of <code>&theta;</code> rotates the reflected beam by <code>2&theta;</code>. Through an <code>11.0 mm</code> lens, the focused spot shifts by <code>&Delta;x = f &middot; 2&theta;</code>. Assuming a matched Gaussian beam waist and negligible lens aberration (<code>Strehl &asymp; 1</code>) for an SMF-28 mode with <code>w0 = 5.2 &mu;m</code>, coupling follows <code>&eta; = exp(&minus;(&Delta;x / w0)&sup2;)</code>. Keeping coupling loss under 0.20 dB requires strip temperature stability within <code>6.48 mK</code>.
         </div>
       </details>`,
    ],
  },
  {
    id: "q1-bimorph", nav: "A strip that bends",
    kicker: "The idea",
    title: "Could the heater also sense the bend?",
    paragraphs: [
      `I started with a thin polyimide film called Kapton. A laser turns a pattern on its surface into conductive graphene. Current heats that pattern. A layer of silicone expands more than the film, so the two layers bend together and tilt a mirror at the free end.`,
      `My first model put 100 µm of silicone on top of a single heater. The coating could fill the graphene pores, and the strip bent in an arc that carried the mirror sideways. Moving 300 µm of silicone to the back increased the simulated range of tilt by 5.2 times. Thickness alone accounted for a factor of 4.9.`,
      `I split the heating between the base (H1) and tip (H2). Starting from a warm strip, I could shift power between them to turn the mirror while keeping its centre in place. The final model allows 37.5 mW per zone at 4.15 V and 4.72 V.`,
      `Bending changes the resistance of the graphene. Comparing the active trace with a reference resistor on the clamp (R<sub>ref</sub>) gives the controller a way to estimate the bend. First I had to make the heaters work on a five-volt supply.`,
    ],
    blocks: [
      `<div class="stage-block" data-stage-widget data-default="cut_lig" data-callback="drawBimorph" data-sim-cap="Interactive Timoshenko thickness sweep and dual-zone walk-off cancellation around a pre-warmed bias.">
         <div class="stage-bar">
           <div class="utabs" role="group" aria-label="Bimorph views">
             <button type="button" class="utab active" aria-pressed="true" data-tab="cut_lig">3D Bimorph Stack</button>
             <button type="button" class="utab" aria-pressed="false" data-tab="__sim__">Interactive Thickness &amp; Tilt</button>
           </div>
           <button type="button" class="text-action" data-expand>Expand &#8599;</button>
         </div>
         <div class="stage-viewport tone-stone-mul" data-viewport>
           <img data-img src="/journal/steering-light-in-the-dark/cut_lig.webp" alt="3D Laser-Induced Graphene Bimorph">
         </div>
         <div class="stage-viewport sim-pad is-hidden" data-sim>
           <div class="sim-controls">
             <div class="slider-wrap">
               <div class="slider-meta"><span>Silicone Thickness t_PDMS</span><strong id="pdmsVal">300 &mu;m</strong></div>
               <input type="range" class="copper-range" id="pdmsSlider" min="50" max="600" step="10" value="300" aria-label="Silicone thickness in micrometers">
             </div>
             <div class="utabs" role="group" aria-label="Heater arrangement" style="border-bottom:1px solid var(--line);">
               <button type="button" class="utab" aria-pressed="false" id="btnModeSingle">Single heater</button>
               <button type="button" class="utab active" aria-pressed="true" id="btnModeSplit">Two heaters</button>
             </div>
           </div>
           <canvas id="canvasBimorph"></canvas>
           <div class="metrics-strip">
             <div><div class="metric-item-k">Curvature &kappa;</div><div class="metric-item-v warn" id="outKappa">0.324 /m/K</div></div>
             <div><div class="metric-item-k">Stroke @ +10 K</div><div class="metric-item-v" id="outStroke">76.2 mrad</div></div>
             <div><div class="metric-item-k">Neutral Axis</div><div class="metric-item-v" id="outYna">38.1 &mu;m</div></div>
             <div><div class="metric-item-k">Lateral Slip</div><div class="metric-item-v good" id="outWalkoff">0.0 &mu;m (dual-zone)</div></div>
           </div>
         </div>
         <p class="stage-cap" data-cap>CO2 laser writing porous graphene onto 75 µm Kapton over 300 µm backside Sylgard 184 silicone.</p>
       </div>`,
      `<div class="outcome">
         <div class="outcome-top">
           <span class="outcome-tag">MODEL PREDICTION</span>
           <button type="button" class="text-action" data-open-plates="p01">Source plots &#8599;</button>
         </div>
         <dl class="outcome-grid">
           <div><dt>BEFORE</dt><dd>100 &mu;m top coat, 8.46 V, lateral slip</dd></div>
           <div><dt>CHANGE</dt><dd>300 &mu;m back PDMS + split H1/H2 + R<sub>ref</sub></dd></div>
           <div class="outcome-res"><dt>RESULT</dt><dd>5.2&times; stroke &amp; zero slip</dd></div>
         </dl>
       </div>`,
    ],
  },
  {
    id: "q2-power", nav: "The voltage limit",
    kicker: "The power supply",
    title: "A narrow turn costs too much voltage",
    paragraphs: [
      `The tip heater needed 5.33 V. The electrical model traced the problem to a narrow return path just 0.90 mm wide. At 10 Ω per square of graphene, the loop had a resistance of 757 Ω. Current also crowded into sharp corners, reaching 3.3 times the typical density.`,
      `I widened the tracks by a factor of 1.35 and rounded the turns. Solving Laplace’s equation across the new layout gave 591 Ω and 676 Ω for the two heaters. The higher one still needed 5.04 V, just above the limit. And even a perfect heater would put heat where I didn’t want it.`,
    ],
    blocks: [
      `<div class="stage-block">
         <div class="stage-bar">
           <span class="stage-title-only">2D LAPLACE CURRENT CROWDING &amp; RAIL LIMIT</span>
         </div>
         <div class="stage-viewport sim-pad">
           <svg viewBox="0 0 760 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sharp 5.33 V corners versus widened curved turns">
             <rect x="14" y="12" width="352" height="160" rx="10" fill="#13100d" stroke="rgba(217,107,82,0.30)"/>
             <text x="32" y="36" fill="#f29d8b" font-family="Rubik, sans-serif" font-size="10" letter-spacing="1.4">BEFORE · NARROW 0.90 mm LEG</text>
             <path d="M44 72 H255 V120 H44" fill="none" stroke="#d96b52" stroke-width="11" stroke-linejoin="miter"/>
             <circle cx="255" cy="72" r="14" fill="rgba(217,107,82,0.28)" stroke="#f29d8b" stroke-width="1.2" stroke-dasharray="3,2"/>
             <circle cx="255" cy="120" r="14" fill="rgba(217,107,82,0.28)" stroke="#f29d8b" stroke-width="1.2" stroke-dasharray="3,2"/>
             <text x="278" y="100" fill="#f29d8b" font-family="Poppins, sans-serif" font-size="11">3.3&times; corner heat</text>
             <text x="32" y="155" fill="#ded3ca" font-family="DM Serif Display, serif" font-size="16.5">757 &Omega; &rarr; 5.33 V (Exceeds 5 V)</text>

             <rect x="394" y="12" width="352" height="160" rx="10" fill="#13100d" stroke="rgba(124,182,157,0.30)"/>
             <text x="412" y="36" fill="#7cb69d" font-family="Rubik, sans-serif" font-size="10" letter-spacing="1.4">WIDER · 1.35&times; ARC</text>
             <path d="M422 70 H618 A26 26 0 0 1 618 122 H422" fill="none" stroke="#d49d81" stroke-width="17"/>
             <text x="662" y="100" fill="#7cb69d" font-family="Poppins, sans-serif" font-size="11">Smooth</text>
             <text x="412" y="155" fill="#faf9f1" font-family="DM Serif Display, serif" font-size="16.5">591 / 676 &Omega; &rarr; 5 V Boundary</text>
           </svg>
         </div>
       </div>`,
      `<div class="outcome">
         <div class="outcome-top">
           <span class="outcome-tag">MODEL PREDICTION</span>
           <button type="button" class="text-action" data-open-plates="p02">Source plots &#8599;</button>
         </div>
         <dl class="outcome-grid">
           <div><dt>BEFORE</dt><dd>0.90 mm tracks, 5.33 V (&gt; 5 V)</dd></div>
           <div><dt>CHANGE</dt><dd>1.35&times; wider tracks + smooth turns</dd></div>
           <div class="outcome-res"><dt>RESULT</dt><dd>591 / 676 &Omega; at 5 V edge</dd></div>
         </dl>
       </div>`,
    ],
  },
  {
    id: "q3-plume", nav: "Rising air",
    kicker: "The reference resistor",
    title: "The warm air fooled the thermometer",
    paragraphs: [
      `The strip sagged by 410 µm when I modelled it lying flat. Hanging it upright solved that problem but placed the reference resistor directly above the heaters. Warm air rose over it. The controller would read a change in room temperature even in a steady room.`,
      `In the airflow simulation the reference warmed by 1.15 °C, picking up 13.74% of the heater temperature rise. Predicted coupling fell to 38.97% from this effect alone.`,
      `I turned the strip onto its long edge. Air could now rise past the clamp, and the strip was 17,700 times stiffer against gravity. The model put heating of the reference by moving air at 0.00% to two decimal places. Conduction through the support still contributed 0.18%.`,
    ],
    blocks: [
      `<div class="stage-block" data-stage-widget data-default="cut_knife" data-sim-cap="Interactive convection visualizer comparing gravity sag and warm plume bleed across three orientations.">
         <div class="stage-bar">
           <div class="utabs" role="group" aria-label="Mounting and airflow views">
             <button type="button" class="utab active" aria-pressed="true" data-tab="cut_knife">3D Knife-Edge</button>
             <button type="button" class="utab" aria-pressed="false" data-tab="r3_vert">3D Vertical Hang</button>
             <button type="button" class="utab" aria-pressed="false" data-tab="__sim__">Live Plume Sim</button>
           </div>
           <button type="button" class="text-action" data-expand>Expand &#8599;</button>
         </div>
         <div class="stage-viewport tone-stone-mul" data-viewport>
           <img data-img src="/journal/steering-light-in-the-dark/cut_knife.webp" alt="3D Horizontal Knife-Edge Cutaway">
         </div>
         <div class="stage-viewport sim-pad is-hidden" data-sim>
           <div class="sim-controls">
             <div class="utabs" role="group" aria-label="Mirror orientation" id="orientBtns" style="border-bottom:1px solid var(--line);">
               <button type="button" class="utab" aria-pressed="false" data-orient="flat">Flat</button>
               <button type="button" class="utab" aria-pressed="false" data-orient="vert">Vertical Hang</button>
               <button type="button" class="utab active" aria-pressed="true" data-orient="knife">On edge</button>
             </div>
           </div>
           <canvas id="canvasPlume"></canvas>
           <div class="metrics-strip">
             <div><div class="metric-item-k">Gravity Sag</div><div class="metric-item-v good" id="outSag">&lt; 0.3 &mu;m</div></div>
             <div><div class="metric-item-k">Plume Bleed</div><div class="metric-item-v good" id="outBleed">0.00%</div></div>
             <div><div class="metric-item-k">Conduction</div><div class="metric-item-v" id="outCond">0.18%</div></div>
             <div><div class="metric-item-k">Plume-Only SMF</div><div class="metric-item-v good" id="outOrientSmf">99.1%</div></div>
           </div>
         </div>
         <p class="stage-cap" data-cap>Standing on edge resists gravity while warm air escapes upward away from the collar and tapered silicone fillet.</p>
       </div>`,
      `<div class="outcome">
         <div class="outcome-top">
           <span class="outcome-tag">MODEL PREDICTION</span>
           <button type="button" class="text-action" data-open-plates="p03">Source plots &#8599;</button>
         </div>
         <dl class="outcome-grid">
           <div><dt>BEFORE</dt><dd>Vertical hang: 13.74% plume bleed</dd></div>
           <div><dt>CHANGE</dt><dd>Roll 90&deg; onto horizontal knife-edge</dd></div>
           <div class="outcome-res"><dt>RESULT</dt><dd>0.00% convective bleed &amp; 17,700&times; stiffer</dd></div>
         </dl>
       </div>`,
    ],
  },
  {
    id: "q4-warp", nav: "A dot of glue",
    kicker: "The mirror mount",
    title: "A smaller bond keeps the glass flatter",
    paragraphs: [
      `Once the strip stood on edge, I could look at the glass itself. Gluing the entire 3 × 3 mm mirror to its support let the silicone pull on it as the strip warmed. The three-dimensional finite-element model predicted a saddle-shaped distortion of 14.91 nm.`,
      `A single 1 × 1 mm dot on the bare polyimide let the edges move freely. Predicted distortion fell to 1.13 nm, about 1/560 of a wavelength at 635 nm or 1/1370 at 1550 nm.`,
      `The 42.5 mm unsupported strip still resonated at 6.03 Hz, inside the band of building vibrations below 8 Hz. Extending the fibreglass (FR4) collar by 7.5 mm raised the first resonance to 11.73 Hz and kept bending strain away from the reference resistor.`,
    ],
    blocks: [
      `<div class="stage-block" data-stage-widget data-default="pbr_dot" data-sim-cap="Wavefront flattening from 14.91 nm to 1.13 nm (1x1 mm dot) and FR4 collar resonance lift out of sub-8 Hz floor sway.">
         <div class="stage-bar">
           <div class="utabs" role="group" aria-label="Mirror surface views">
             <button type="button" class="utab active" aria-pressed="true" data-tab="pbr_dot">3D Micro-Dot Zoom</button>
             <button type="button" class="utab" aria-pressed="false" data-tab="__sim__">Wavefront &amp; Resonance</button>
           </div>
           <button type="button" class="text-action" data-expand>Expand &#8599;</button>
         </div>
         <div class="stage-viewport" data-viewport>
           <img data-img src="/journal/steering-light-in-the-dark/pbr_dot.webp" alt="3D Mirror Micro-Dot on Bare Kapton">
         </div>
         <div class="stage-viewport sim-pad is-hidden" data-sim>
           <svg viewBox="0 0 760 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="1x1 mm micro-dot mirror isolation and +7.5 mm FR4 collar resonance lift">
             <rect x="14" y="12" width="352" height="176" rx="10" fill="#13100d" stroke="rgba(212,157,129,0.20)"/>
             <text x="32" y="36" fill="#d49d81" font-family="Rubik, sans-serif" font-size="10" letter-spacing="1.4">WAVEFRONT · 13&times; FLATTER OPTICS</text>
             <path d="M40 80 Q95 70 150 80" fill="none" stroke="#d96b52" stroke-width="5"/>
             <rect x="44" y="62" width="102" height="10" rx="2" fill="rgba(217,107,82,0.35)" stroke="#d96b52"/>
             <text x="40" y="104" fill="#f29d8b" font-family="Poppins, sans-serif" font-size="11.5">Full 3&times;3 glue &rarr; 14.91 nm saddle</text>
             <line x1="40" y1="143" x2="150" y2="143" stroke="#7cb69d" stroke-width="4"/>
             <rect x="85" y="133" width="20" height="8" fill="#edc7af"/>
             <rect x="44" y="126" width="102" height="7" rx="1.5" fill="#faf9f1"/>
             <text x="40" y="170" fill="#7cb69d" font-family="Poppins, sans-serif" font-size="11.5">1&times;1 mm dot &rarr; 1.13 nm (&lambda;/560 @ 635 nm)</text>

             <rect x="394" y="12" width="352" height="176" rx="10" fill="#13100d" stroke="rgba(124,182,157,0.24)"/>
             <text x="412" y="36" fill="#7cb69d" font-family="Rubik, sans-serif" font-size="10" letter-spacing="1.4">MODAL · ESCAPES &lt;8 HZ FLOOR SWAY</text>
             <rect x="416" y="56" width="90" height="24" rx="3" fill="rgba(217,107,82,0.18)" stroke="rgba(217,107,82,0.45)"/>
             <text x="516" y="72" fill="#f29d8b" font-family="Poppins, sans-serif" font-size="11">6.03 Hz (42.5 mm)</text>
             <rect x="416" y="94" width="175" height="28" rx="4" fill="rgba(212,157,129,0.16)" stroke="#d49d81"/>
             <text x="426" y="112" fill="#edc7af" font-family="Poppins, sans-serif" font-size="11">11.73 Hz (+7.5 mm Collar)</text>
             <rect x="416" y="136" width="306" height="28" rx="4" fill="rgba(124,182,157,0.16)" stroke="#7cb69d"/>
             <text x="426" y="154" fill="#faf9f1" font-family="Poppins, sans-serif" font-size="11.5">22.94 Hz (Heated @ 75 mW)</text>
           </svg>
         </div>
         <p class="stage-cap" data-cap>A 3 × 3 mm mirror sits on a 1 × 1 mm center standoff on the bare wing, clear of the silicone layer.</p>
       </div>`,
      `<div class="outcome">
         <div class="outcome-top">
           <span class="outcome-tag">MODEL PREDICTION</span>
           <button type="button" class="text-action" data-open-plates="p04">Source plots &#8599;</button>
         </div>
         <dl class="outcome-grid">
           <div><dt>BEFORE</dt><dd>3&times;3 glue (14.9 nm) + 6.03 Hz sway</dd></div>
           <div><dt>CHANGE</dt><dd>1&times;1 mm bare dot + +7.5 mm collar</dd></div>
           <div class="outcome-res"><dt>RESULT</dt><dd>1.13 nm PV &amp; 11.73 Hz</dd></div>
         </dl>
       </div>`,
    ],
  },
  {
    id: "q5-creep", nav: "The mirror drifts",
    kicker: "Holding the angle",
    title: "Even at constant power, the mirror drifts",
    paragraphs: [
      `I could now point the mirror. Could I leave the power alone for 55 seconds? The silicone slowly relaxes under load. In the model the relaxation time was 38 seconds. That effect alone moved the simulated mirror by 0.338 mrad. A change of one degree in room temperature could add another 6.62 mrad.`,
      `The heater also takes about 18 seconds to respond. A brief extra push at the start helps a small adjustment settle inside the five seconds of light. Engineers call this lead–lag pre-emphasis.`,
      `Once the light goes out, the controller compares the two resistance readings and estimates how much the silicone has relaxed. The algorithm that estimates this change is called a Prony observer. The controller uses its estimate to adjust the heat. The early simulation gave a typical angular error of about 0.046 mrad, expressed as a root mean square (RMS).`,
      `Switch between fixed power and feedback below, then change the room temperature. This simplified example uses the same equations as the opening animation. The scorecard reports the separate multi-run study.`,
    ],
    blocks: [
      `<div class="stage-block">
         <div class="stage-bar">
           <div class="utabs" role="group" aria-label="Mirror drift controls">
             <button type="button" class="utab" aria-pressed="false" id="btnLoopOpen">Fixed power</button>
             <button type="button" class="utab active" aria-pressed="true" id="btnLoopClosed">With feedback</button>
             <button type="button" class="utab active" aria-pressed="true" id="btnPreemph">4.3 s Boost: ON</button>
           </div>
           <span class="stage-title-only">60 S TIME-SHARE</span>
         </div>
         <div class="stage-viewport sim-pad">
           <div class="sim-controls">
             <div class="slider-wrap">
               <div class="slider-meta"><span>Room Air Temp Drift</span><strong id="driftVal">+0.25 K</strong></div>
               <input type="range" class="copper-range" id="driftSlider" min="-0.5" max="0.5" step="0.05" value="0.25" aria-label="Room air temperature drift in kelvin">
             </div>
           </div>
           <canvas id="canvasCreep"></canvas>
           <div class="metrics-strip">
             <div><div class="metric-item-k">Bright Settle</div><div class="metric-item-v good" id="outSettle">4.25 s (&lt; 5 s)</div></div>
             <div><div class="metric-item-k">Dark RMS Error</div><div class="metric-item-v good" id="outEndErr">0.032 mrad</div></div>
             <div><div class="metric-item-k">Min Coupling</div><div class="metric-item-v good" id="outMinSmf">96.2%</div></div>
             <div><div class="metric-item-k">Drift Rejected</div><div class="metric-item-v" id="outDriftRej">98.6% via R<sub>ref</sub></div></div>
           </div>
         </div>
       </div>`,
      `<details class="deep-dive">
         <summary>Why relaxation reduces bend curvature</summary>
         <div class="deep-body">
           As Sylgard 184 relaxes from <code>1.80 MPa</code> to <code>1.45 MPa</code>, it loses stiffness relative to the 75 &mu;m Kapton backbone. With less elastic push against the polyimide, Timoshenko curvature drops by <code>15.2%</code>. Reading <code>H1</code> against <code>R<sub>ref</sub></code> through a 3-term Prony filter predicts that drop during the blind window.
         </div>
       </details>`,
      `<div class="outcome">
         <div class="outcome-top">
           <span class="outcome-tag">MODEL PREDICTION</span>
           <button type="button" class="text-action" data-open-plates="p05">Source plots &#8599;</button>
         </div>
         <dl class="outcome-grid">
           <div><dt>BEFORE</dt><dd>Open-loop: 18 s lag, 0.338 mrad creep</dd></div>
           <div><dt>CHANGE</dt><dd>Lead-Lag boost + twin-bridge Prony</dd></div>
           <div class="outcome-res"><dt>RESULT</dt><dd>4.2 s lock &amp; 0.046 mrad RMS</dd></div>
         </dl>
       </div>`,
    ],
  },
  {
    id: "q6-dead-end", nav: "A hidden short",
    kicker: "A setback",
    title: "The two heaters touched",
    paragraphs: [
      `There was still a sideways twist of 1.94 mrad. I adjusted the width of the tracks, the point where the heater split and the curves at each turn. Each change looked promising on its own.`,
      `When I put them together, the two tracks overlapped along the bottom edge. The gap had shrunk to zero. Current density reached 5.54 times the typical value. The layout would short the heaters together. I discarded it before cutting any film.`,
      `That failure changed how I searched. I compared 293 complete layouts under the same electrical, thermal and mechanical checks. A symmetric four-pass pattern left a 0.50 mm gap and cut the predicted twist to 0.00027 mrad. The peak current density ratio was 1.05, rising to 1.33 after I separated the voltage-sensing contacts.`,
      `Choose “Overlap” to find the short, then switch to “Symmetric” to see the gap reopen.`,
    ],
    blocks: [
      `<div class="stage-block">
         <div class="stage-bar">
           <div class="utabs" role="group" aria-label="Laser pattern" id="cadTabs">
             <button type="button" class="utab" aria-pressed="false" data-cad="Split">Narrow tracks</button>
             <button type="button" class="utab" aria-pressed="false" data-cad="Wide">Wider turns</button>
             <button type="button" class="utab is-reject" aria-pressed="false" data-cad="Overlap">Overlap</button>
             <button type="button" class="utab active" aria-pressed="true" data-cad="Symmetric">Symmetric</button>
           </div>
           <div style="display:flex;align-items:baseline;gap:16px">
             <span class="stage-title-only">LASER PATTERN</span>
             <button type="button" class="text-action" id="cadExpandBtn">Expand &#8599;</button>
           </div>
         </div>
         <div class="stage-viewport sim-pad">
           <div id="cadSvgStage"></div>
           <div class="cad-legend">
             <span><i class="cad-swatch" style="background:#7cb69d"></i>R<sub>ref</sub> Thermometer</span>
             <span><i class="cad-swatch" style="background:#d49d81"></i>H1 Root Heater</span>
             <span><i class="cad-swatch" style="background:#edc7af"></i>H2 Tip Loop</span>
             <span id="cadFaultLegend" class="is-hidden"><i class="cad-swatch" style="background:#d96b52"></i>Overlap Fault</span>
           </div>
           <div class="metrics-strip" id="cadReadouts"></div>
         </div>
       </div>`,
      `<div class="outcome outcome-reject">
         <div class="outcome-top">
           <span class="outcome-tag">MODEL PREDICTION</span>
           <button type="button" class="text-action" data-open-plates="p06,p07">Source plots &amp; CAD &#8599;</button>
         </div>
         <dl class="outcome-grid">
           <div><dt>BEFORE</dt><dd>0.00 mm short, 5.54&times; hotspot</dd></div>
           <div><dt>CHANGE</dt><dd>Compare 293 complete layouts</dd></div>
           <div class="outcome-res"><dt>DECISION</dt><dd>0.50 mm gap &amp; 0.27 &mu;rad yaw</dd></div>
         </dl>
       </div>`,
    ],
  },
  {
    id: "q7-lab-noise", nav: "Reading the signal",
    kicker: "Separating heat from motion",
    title: "How much of the signal is really bending?",
    paragraphs: [
      `The heater was also my sensor. That made the design compact, but a change in resistance could mean the strip had warmed up, bent or both. Trying to infer both effects from one heating sweep produced a 41.5% calibration error in the model.`,
      `My plan is to warm the strip while it lies flat, then bend it with a micrometer while it is cold. The first test isolates temperature. The second isolates strain. That gives me two independent ways to interpret the same electrical signal.`,
      `The models also predicted 9.65 kPa of shear at an abrupt silicone edge and 0.49 mrad of jitter in open air. I added a 0.80 mm taper, a draft cover and a rule that rejects readings during shocks in the 8–28 Hz band.`,
      `A simulated cracked copper oxide and graphene sensor retained too much of its previous response. With 8.1% hysteresis and a 54.5° water contact angle, predicted coupling fell to 5.6%. I kept undoped graphene with a 129° contact angle to reduce sensitivity to humidity.`,
    ],
    blocks: [
      `<div class="stage-block" data-stage-widget data-default="pbr_gate4b" data-sim-cap="Three changes to reduce environmental effects: tapered silicone fillet, hydrophobic carbon, and cold bend calibration.">
         <div class="stage-bar">
           <div class="utabs" role="group" aria-label="Cold bend test views">
             <button type="button" class="utab active" aria-pressed="true" data-tab="pbr_gate4b">Cold bend test</button>
             <button type="button" class="utab" aria-pressed="false" data-tab="__sim__">Three Defenses</button>
           </div>
           <button type="button" class="text-action" data-expand>Expand &#8599;</button>
         </div>
         <div class="stage-viewport" data-viewport>
           <img data-img src="/journal/steering-light-in-the-dark/pbr_gate4b.webp" alt="Micrometer fixture for the cold bend test">
         </div>
         <div class="stage-viewport sim-pad is-hidden" data-sim>
           <svg viewBox="0 0 760 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three upgrades: tapered fillet, 129 degree undoped carbon, and independent strain calibration">
             <rect x="14" y="12" width="234" height="160" rx="10" fill="#13100d" stroke="rgba(212,157,129,0.20)"/>
             <text x="30" y="36" fill="#d49d81" font-family="Rubik, sans-serif" font-size="10" letter-spacing="1.2">0.80 mm FILLET + BOX</text>
             <polygon points="36,116 118,116 118,88 36,110" fill="rgba(212,157,129,0.28)" stroke="#d49d81" stroke-width="1.2"/>
             <line x1="36" y1="118" x2="224" y2="118" stroke="#7cb69d" stroke-width="3"/>
             <text x="30" y="146" fill="#faf9f1" font-family="DM Serif Display, serif" font-size="16.5">3.82 kPa Peel Shear</text>
             <text x="30" y="163" fill="#93887f" font-family="Poppins, sans-serif" font-size="10.5">&minus;60% stress · draft lid kills 0.49 mrad</text>

             <rect x="263" y="12" width="234" height="160" rx="10" fill="#13100d" stroke="rgba(124,182,157,0.24)"/>
             <text x="279" y="36" fill="#7cb69d" font-family="Rubik, sans-serif" font-size="10" letter-spacing="1.2">UNDOPED 129&deg; LIG</text>
             <line x1="295" y1="116" x2="465" y2="116" stroke="rgba(255,255,255,0.25)" stroke-width="1.5"/>
             <path d="M352 116 C340 80, 420 80, 408 116 Z" fill="rgba(124,182,157,0.3)" stroke="#7cb69d" stroke-width="1.6"/>
             <text x="279" y="146" fill="#faf9f1" font-family="DM Serif Display, serif" font-size="16.5">18&times; lower humidity drift</text>
             <text x="279" y="163" fill="#93887f" font-family="Poppins, sans-serif" font-size="10.5">0.25% hysteresis vs 8.1% CuO/LIG</text>

             <rect x="512" y="12" width="234" height="160" rx="10" fill="#13100d" stroke="rgba(212,157,129,0.20)"/>
             <text x="528" y="36" fill="#edc7af" font-family="Rubik, sans-serif" font-size="10" letter-spacing="1.2">8–28 HZ VETO + COLD PUSH</text>
             <path d="M534 112 L564 112 L576 72 L630 72 L642 112 L720 112" fill="none" stroke="#edc7af" stroke-width="2.2"/>
             <text x="528" y="146" fill="#faf9f1" font-family="DM Serif Display, serif" font-size="16.5">0.10% GF Error</text>
             <text x="528" y="163" fill="#93887f" font-family="Poppins, sans-serif" font-size="10.5">18.9 &mu;rad NEP · 98.5% 2&theta; coupling</text>
           </svg>
         </div>
         <p class="stage-cap" data-cap>Keyed Delrin spindle pushing cold at x = 32.5 mm to separate strain sensitivity from heating.</p>
       </div>`,
      `<div class="outcome">
         <div class="outcome-top">
           <span class="outcome-tag">MODEL PREDICTION</span>
           <button type="button" class="text-action" data-open-plates="p08,p09">Source plots &amp; CAD &#8599;</button>
         </div>
         <dl class="outcome-grid">
           <div><dt>BEFORE</dt><dd>9.65 kPa shear, 41.5% calibration error</dd></div>
           <div><dt>CHANGE</dt><dd>0.8 mm fillet, 129&deg; LIG, 8–28 Hz, cold bending</dd></div>
           <div class="outcome-res"><dt>RESULT</dt><dd>3.82 kPa shear, 98.5% coupling (calibration only)</dd></div>
         </dl>
       </div>`,
    ],
  },
  {
    id: "q8-bench", nav: "Heat, wires and timing",
    kicker: "Building the readout",
    title: "A half-millisecond to listen",
    paragraphs: [
      `Heating and measuring through the same trace at the same time would overwhelm the readout. I divided each five-millisecond cycle into 4.5 ms of heating and 0.5 ms to switch over and sample resistance. That gives 200 readings per second.`,
      `The electrical model predicts 0.0002% crosstalk with seven pads and separate current and voltage contacts at pad C. With an INA849 amplifier at a gain of 100, the model predicts an RMS angle error of about 0.046 mrad using a 16-bit converter.`,
      `Even the cure temperature mattered. A 65 °C cure produced a simulated curl of −17.2° after cooling. Casting at 25 °C and then annealing at 52 °C reduced it to −1.47°, with at most 0.2% drift. Slack S-shaped 38 AWG wires limited the predicted twist to 58.8 µrad.`,
      `Starting at 50 mW, the model settled a small 6.25 mW adjustment in about three seconds. A larger 25 mW change took 11.45–16.15 seconds. The five-second window only works for fine corrections.`,
    ],
    blocks: [
      `<div class="stage-block" data-stage-widget data-default="pbr_macro" data-sim-cap="Five hardware bench fixes spanning 25 C casting, 200 Hz switching, INA849 amplification, 50 mW pre-bias, and 38 AWG S-leads.">
         <div class="stage-bar">
           <div class="utabs" role="group" aria-label="Wiring and fabrication views">
             <button type="button" class="utab active" aria-pressed="true" data-tab="pbr_macro">3D Wired Strip &amp; PCB</button>
             <button type="button" class="utab" aria-pressed="false" data-tab="__sim__">5 Hardware Closures</button>
           </div>
           <button type="button" class="text-action" data-expand>Expand &#8599;</button>
         </div>
         <div class="stage-viewport" data-viewport>
           <img data-img src="/journal/steering-light-in-the-dark/pbr_macro.webp" alt="3D Strip S-Leads and INA849 Preamp Macro">
         </div>
         <div class="stage-viewport sim-pad is-hidden" data-sim>
           <svg viewBox="0 0 760 218" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Five issues to check before fabrication">
             <g font-family="Poppins, sans-serif" font-size="11.5">
               <text x="20" y="24" fill="#93887f" font-family="Rubik, sans-serif" font-size="9.5" letter-spacing="1.4">STAGE</text>
               <text x="205" y="24" fill="#f29d8b" font-family="Rubik, sans-serif" font-size="9.5" letter-spacing="1.4">PREDICTED ISSUE</text>
               <text x="485" y="24" fill="#7cb69d" font-family="Rubik, sans-serif" font-size="9.5" letter-spacing="1.4">PROPOSED CHANGE</text>
               <line x1="16" y1="34" x2="744" y2="34" stroke="rgba(212,157,129,0.2)"/>

               <text x="20" y="62" fill="#faf9f1">Sim 25 &middot; Cure</text>
               <text x="205" y="62" fill="#c8c0b7">65 &deg;C oven &rarr; &minus;17.2&deg; curl</text>
               <text x="485" y="62" fill="#7cb69d">25 &deg;C + 52 &deg;C anneal (&minus;1.47&deg;, &le;0.2%)</text>
               <line x1="16" y1="74" x2="744" y2="74" stroke="rgba(212,157,129,0.1)"/>

               <text x="20" y="100" fill="#faf9f1">Sim 27 &middot; TDM</text>
               <text x="205" y="100" fill="#c8c0b7">Drive &amp; bridge collide</text>
               <text x="485" y="100" fill="#7cb69d">200 Hz TDM + 7-pad (0.0002% xtalk)</text>
               <line x1="16" y1="112" x2="744" y2="112" stroke="rgba(212,157,129,0.1)"/>

               <text x="20" y="138" fill="#faf9f1">Sim 28 &middot; ADC</text>
               <text x="205" y="138" fill="#c8c0b7">Bare 16-bit &rarr; 3.41 mrad</text>
               <text x="485" y="138" fill="#7cb69d">INA849 G=100 (0.046 mrad RMS)</text>
               <line x1="16" y1="150" x2="744" y2="150" stroke="rgba(212,157,129,0.1)"/>

               <text x="20" y="176" fill="#faf9f1">Step Slew</text>
               <text x="205" y="176" fill="#c8c0b7">+25 mW &gt; 11.5 s under 5 V</text>
               <text x="485" y="176" fill="#7cb69d">+6.25 mW around 50 mW (&lt;3.0 s)</text>
               <line x1="16" y1="188" x2="744" y2="188" stroke="rgba(212,157,129,0.1)"/>

               <text x="20" y="210" fill="#faf9f1">Sim 29 &middot; Leads</text>
               <text x="205" y="210" fill="#c8c0b7">30 AWG taut &rarr; 35.6 mrad yaw</text>
               <text x="485" y="210" fill="#7cb69d">38 AWG S-bend loop (58.8 &mu;rad yaw)</text>
             </g>
           </svg>
         </div>
         <p class="stage-cap" data-cap>Seven 38 AWG S-bend wires bridge the INA849 preamp board without twisting the 48 × 10 mm strip.</p>
       </div>`,
      `<div class="outcome">
         <div class="outcome-top">
           <span class="outcome-tag">MODEL PREDICTION</span>
           <button type="button" class="text-action" data-open-plates="p10,clamp_cad">Source plots &amp; CAD &#8599;</button>
         </div>
         <dl class="outcome-grid">
           <div><dt>BEFORE</dt><dd>&minus;17.2&deg; curl, 3.41 mrad ADC, 35.6 mrad yaw</dd></div>
           <div><dt>CHANGE</dt><dd>25/52&deg;C cure, 200 Hz TDM, INA849, 38 AWG</dd></div>
           <div class="outcome-res"><dt>RESULT</dt><dd>96.71% thermal coupling</dd></div>
         </dl>
       </div>`,
    ],
  },
  {
    id: "scorecard", nav: "Compare designs",
    kicker: "The design choices",
    title: "What changed between the first sketch and the bench design?",
    paragraphs: [
      `Compare the two supports below, then follow the eight design stages in the chart. The drawings exaggerate layer thickness so you can see where the silicone, heater and mirror sit.`,
    ],
    blocks: [
      `<div class="story-compare">
         <div class="stage-bar" role="group" aria-label="Compare the mirror supports">
           <button class="utab" type="button" aria-pressed="false" data-design="first">First idea</button>
           <button class="utab active" type="button" aria-pressed="true" data-design="final">Self-sensing design</button>
         </div>
         <svg viewBox="0 0 380 160" role="img" aria-label="Side view of the mirror support, with layers enlarged for clarity">
           <g fill="#edc7af" font-family="var(--ui)" font-size="11">
             <g id="firstStrip" style="display:none">
               <path d="M27 92H350" stroke="#d3a15e" stroke-width="8"/>
               <path d="M46 84H297" stroke="#ff9167" stroke-width="6"/>
               <path d="M46 74H297" stroke="#82b5aa" stroke-width="13"/>
               <path d="M301 78H350" stroke="#968c89" stroke-width="20"/>
               <path d="M301 65H350" stroke="#f3ece2" stroke-width="6"/>
               <path d="M140 63V40 M170 88V119 M325 57V40" stroke="#bba593"/>
               <text x="59" y="32">100 µm silicone on top</text><text x="290" y="32">Full bond</text>
               <text x="105" y="136">One continuous heater</text>
             </g>
             <g id="finalStrip">
               <path d="M27 92H350" stroke="#d3a15e" stroke-width="8"/>
               <path d="M29 84H82" stroke="#7cb69d" stroke-width="6"/>
               <path d="M95 84H181 M191 84H282" stroke="#ff9167" stroke-width="6"/>
               <path d="M92 96H282V122H103Z" fill="#82b5aa"/>
               <path d="M318 78H332" stroke="#968c89" stroke-width="20"/>
               <path d="M301 65H350" stroke="#f3ece2" stroke-width="6"/>
               <path d="M55 77V40 M133 77V40H230V77 M325 57V40 M186 124V138" fill="none" stroke="#bba593"/>
               <text x="23" y="32">Reference</text><text x="124" y="32">Two heating zones</text><text x="286" y="32">Centre dot</text>
               <text x="103" y="152">300 µm silicone underneath</text>
             </g>
             <rect x="22" y="96" width="63" height="26" fill="#544337"/>
             <text x="36" y="113">Clamp</text>
           </g>
         </svg>
         <p id="designStory" aria-live="polite"></p>
       </div>`,
      `<div class="prose">
         <p>Of the eight layouts, one would have shorted. The chart shows how the other designs performed in simulation. Green bars meet the selected target. Copper bars fall short. Red marks the rejected layout.</p>
         <p>Across 25 paired simulations, the predicted RMS tilt error was 0.0441 mrad for thermal effects alone. That corresponds to 96.71% coupling. Combining vibration (19.4 µrad), airflow (18.3 µrad) and humidity (25 µrad) by root sum of squares raises the estimate to 0.0573 mrad and lowers coupling to 94.59%.</p>
         <p>Other runs isolated just one source of error. The airflow model gave 99.1% and the calibration model gave 98.5%. Neither includes all the disturbances the mirror will face on the bench.</p>
       </div>`,
      `<div class="stage-block">
         <div class="stage-bar">
           <div class="utabs" role="group" id="scoreTabs" aria-label="Modelled performance">
             <button type="button" class="utab active" data-metric="coupling">Light coupled</button>
             <button type="button" class="utab" data-metric="voltage">Voltage</button>
             <button type="button" class="utab" data-metric="warp">Mirror warp</button>
             <button type="button" class="utab" data-metric="freq">Resonance</button>
             <button type="button" class="utab" data-metric="stress">Root stress</button>
             <button type="button" class="utab" data-metric="yield">Yield</button>
           </div>
         </div>
         <div id="chartLimit"></div>
         <ol id="chart"></ol>
         <p class="study-note" id="scorecardNote" role="status"></p>
       </div>`,
      `<p class="study-note">The stages follow the single heater, split heater, wider turns, overlapping tracks, symmetric pattern, tapered support, separate calibration and complete bench design. The red row shows calculations for the rejected pattern. A short prevents it from operating.</p>`,
      `<a href="#next">What would count as a successful test? ↓</a>`,
    ],
  },
  {
    id: "build-recipe", nav: "The bench plan",
    kicker: "The proposed experiment",
    title: "From a sheet of Kapton to a red laser",
    paragraphs: [
    ],
    blocks: [
      `<div class="stage-block" data-stage-widget data-default="pbr_bench">
         <div class="stage-bar">
           <div class="utabs" role="group" aria-label="Experimental setup views">
             <button type="button" class="utab active" aria-pressed="true" data-tab="pbr_bench">3D Tabletop Rig (650 nm)</button>
             <button type="button" class="utab" aria-pressed="false" data-tab="sch_system">System Schematic (Bench &rarr; quantum processor)</button>
           </div>
           <button type="button" class="text-action" data-expand>Expand &#8599;</button>
         </div>
         <div class="stage-viewport" data-viewport>
           <img data-img src="/journal/steering-light-in-the-dark/pbr_bench.webp" alt="3D Tabletop 650 nm Validation Rig">
         </div>
         <p class="stage-cap" data-cap>Optical breadboard layout with 650 nm alignment laser, acrylic draft cover, target screen, and USB3 camera.</p>
       </div>`,
      `<div class="journal-rows">
         <div class="journal-row">
           <div class="journal-idx">01</div>
           <div class="journal-row-body">
             <div class="journal-row-title">Scrap Laser Test</div>
             <div class="journal-row-desc">Run an 8–12% CO2 laser power sweep on scrap Kapton until matte graphene measures 10 &Omega;/sq with clear D, G, and 2D Raman bands.</div>
           </div>
         </div>
         <div class="journal-row">
           <div class="journal-idx">02</div>
           <div class="journal-row-body">
             <div class="journal-row-title">FR4 Collar and 7 Silver Pads</div>
             <div class="journal-row-desc">Bond a pre-machined fiberglass collar at +7.5 mm (never laser-cut FR4) and attach seven slack 38 AWG leads with room-temperature silver epoxy.</div>
           </div>
         </div>
         <div class="journal-row">
           <div class="journal-idx">03</div>
           <div class="journal-row-body">
             <div class="journal-row-title">Flat Hotplate Calibration at 50 &mu;A</div>
             <div class="journal-row-desc">Warm the bare flat strip on a hotplate at 50 &mu;A (~1 &mu;W self-heating) to check the predicted &minus;750 ppm/&deg;C slope before casting silicone.</div>
           </div>
         </div>
         <div class="journal-row">
           <div class="journal-idx">04</div>
           <div class="journal-row-body">
             <div class="journal-row-title">25 &deg;C Mold, Anneal, and Mirror Dot</div>
             <div class="journal-row-desc">Cast 300 &mu;m degassed silicone with the 0.80 mm taper stencil, gel flat for 48 h at 25 &deg;C, anneal for 2 h at 52 &deg;C, and bond the 1&times;1 mm mirror dot.</div>
           </div>
         </div>
         <div class="journal-row">
           <div class="journal-idx">05</div>
           <div class="journal-row-body">
             <div class="journal-row-title">Knife-Edge Box and 650 nm Lever</div>
             <div class="journal-row-desc">Mount the strip on edge inside the printed clamp and acrylic draft cover facing a 0.75 m red-laser lever and camera.</div>
           </div>
         </div>
         <div class="journal-row">
           <div class="journal-idx">06</div>
           <div class="journal-row-body">
             <div class="journal-row-title">Hardware Limits and Three Checks</div>
             <div class="journal-row-desc">Set 5.0 V and 22 mA hardware limits, run cold push calibration, and verify bridge linearity, 55 s blind drift (&lt;0.06 mrad), and 0.07 mrad bump veto.</div>
           </div>
         </div>
       </div>`,
      `<details class="deep-dive">
         <summary>What did the simulations cover?</summary>
         <div class="deep-body">The study included three-dimensional airflow, a 734-element quadratic hexahedral model of thermal deformation, and vibration modes at 11.73 and 14.57 Hz for the two collar lengths. The search across 293 layouts yielded heater resistances of 459.4 and 595.0 Ω. I also modelled silicone relaxation, the shock filter and variation across 500 virtual strips. None of these runs measured a physical mirror.</div>
       </details>`,
      `<div style="margin-top: 26px;">
         <details class="deep-dive">
           <summary>Why does 200 Hz switching not make the mirror vibrate?</summary>
           <div class="deep-body">
             A 200 Hz switching cycle is 3,600&times; faster than the 18.02 s thermal lag and 17&times; faster than the 11.73 Hz mechanical mode. Simulated temperature ripple stays near <code>0.17 mK</code>.
           </div>
         </details>
         <details class="deep-dive">
           <summary>Why not use cracked CuO/LIG sensors with a higher gauge factor?</summary>
           <div class="deep-body">
             Cracked sensors showed <code>8.1%</code> hysteresis and <code>54.5&deg;</code> surface wetting in our audit. Undoped hydrophobic carbon (<code>129&deg;</code>) stays at <code>0.25%</code> hysteresis with <code>18&times;</code> lower humidity drift.
           </div>
         </details>
         <details class="deep-dive">
           <summary>Can these warm strips run inside a 4 K cryostat?</summary>
           <div class="deep-body">
             No. They belong outside the cryostat at room temperature, steering fiber couplers ahead of cold feedthroughs without a magnetic actuator.
           </div>
         </details>
         <details class="deep-dive">
           <summary>What does the $5 estimate include?</summary>
           <div class="deep-body">
             Kapton film, silicone, mirror chips, 38 AWG wire, and FR4 collars are estimated to cost under $5 per strip. Pairing an <code>INA849</code> preamp with multiplexed ADCs keeps multi-channel electronics well below 100 V piezo controllers.
           </div>
         </details>
       </div>`,
    ],
  },
  {
    id: "next", nav: "What’s next?",
    kicker: "From simulation to measurement",
    title: "What’s next?",
    paragraphs: [
      `First I’ll make the strip and calibrate its resistance. I’ll use four-wire measurements to check its response to temperature, then bend the cold strip by a known amount to find how strongly its resistance responds to strain.`,
      `Then I’ll aim a 650 nm red laser at a screen 75 cm away. Once the mirror is aligned, I’ll cut the camera feed to the controller for 55 seconds but keep recording the spot. I’ll repeat the test at fixed power and with electrical feedback. Does feedback reduce drift, and does the measured error stay below 0.06 mrad?`,
      `If the spot moves while the electrical estimate stays steady, I’ll revisit the calibration. If both agree, I’ll test how much 1550 nm light actually enters a single-mode fibre over several hours and check whether neighbouring channels disturb one another.`,
      `When the camera comes back into the loop, will it find the beam where the mirror thinks it is?`,
    ],
    blocks: [
    ],
  },
].map((chapter, i) => ({ ...chapter, number: String(i + 1).padStart(2, "0") }));
