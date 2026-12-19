import { opening, alignment, chapters as opticalChapters } from "../src/data/quantumOpticsArticle.mjs";
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { opticalSensor } from "../src/data/opticalSensor.mjs";
import { atomsArticle } from "../src/data/atomsArticle.mjs";
import {
  cvResearch,
  depositionExample,
  processExample,
  profileHeading,
  profileIntro,
  profileToolGroups,
  selectedPapers,
  surfaceExample,
} from "../src/data/cvResearch.mjs";
import { grapheneArticle } from "../src/data/grapheneArticle.mjs";
import { homeResume, researchProfile } from "../src/data/homeResume.mjs";
import { metrologyArticle } from "../src/data/metrologyArticle.mjs";
import { nanofluidsArticle } from "../src/data/nanofluidsArticle.mjs";
import {
  buildAtomsSchema,
  buildGrapheneSchema,
  buildJournalCollectionSchema,
  buildJournalPaperSchema,
  buildMetrologySchema,
  buildNanofluidsSchema,
  commercializationSeo,
  defaultSocialAlt,
  defaultSocialImage,
  journalSeoBySlug,
  routeSeo,
  schemaFor,
} from "../src/data/siteSeo.mjs";
import { renderCommercialization } from "./render-commercialization.mjs";

// Give each public SPA route useful HTML before JavaScript runs. React replaces
// this snapshot on mount; the content is drawn from the same editorial data.
const site = "https://www.saeedarabha.com";
const rootDir = fileURLToPath(new URL("../", import.meta.url));
const publicDir = join(rootDir, "public");
const dist = process.env.SEO_DIST_DIR
  ? resolve(process.env.SEO_DIST_DIR)
  : join(rootDir, "dist");

// The generator can run again against an existing build. Remove the previous
// snapshot and its owned metadata before adding current route-specific content.
const template = readFileSync(join(dist, "index.html"), "utf8")
  .replace(/<(title|script)\b[^>]*data-seo-snapshot="true"[^>]*>[\s\S]*?<\/\1>/g, "")
  .replace(/<(?:meta|link)\b[^>]*data-seo-snapshot="true"[^>]*>/g, "")
  .replace(/<style id="seo-snapshot-style">[\s\S]*?<\/style>/g, "")
  .replace(/<div id="root">[\s\S]*<\/div>(?=\s*(?:<script\b|<\/body>))/g, '<div id="root"></div>');

const papers = JSON.parse(readFileSync(new URL("../src/data/journalPapers.json", import.meta.url), "utf8"));
const cv = JSON.parse(readFileSync(new URL("../src/data/cvData.json", import.meta.url), "utf8"));

const sanitizeCopy = (value) =>
  String(value ?? "")
    .replaceAll("Fluid Mechanics \u0406", "Fluid Mechanics I")
    .replaceAll("Alumni\u201d,", "Alumni,")
    .replaceAll("Nano technology", "Nanotechnology")
    .replaceAll("Sharif university of Technology", "Sharif University of Technology")
    .replaceAll("The Journal of chemical physics", "The Journal of Chemical Physics");

const escape = (value) =>
  sanitizeCopy(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

const paragraph = (value) => `<p>${escape(value)}</p>`;
const link = (href, label, attrs = "") =>
  `<a href="${escape(href)}"${attrs ? ` ${attrs}` : ""}>${escape(label)}</a>`;

const dimCache = new Map();
function readRasterDimensions(filePath) {
  const data = readFileSync(filePath);
  if (data.length >= 24 && data[0] === 0x89 && data[1] === 0x50 && data[2] === 0x4e && data[3] === 0x47) {
    return { width: data.readUInt32BE(16), height: data.readUInt32BE(20) };
  }
  if (data.length >= 30 && data.toString("ascii", 0, 4) === "RIFF" && data.toString("ascii", 8, 12) === "WEBP") {
    const chunk = data.toString("ascii", 12, 16);
    if (chunk === "VP8 " && data.length >= 30) {
      return { width: data.readUInt16LE(26) & 0x3fff, height: data.readUInt16LE(28) & 0x3fff };
    }
    if (chunk === "VP8L" && data.length >= 25) {
      const b0 = data[21], b1 = data[22], b2 = data[23], b3 = data[24];
      return {
        width: 1 + (((b1 & 0x3f) << 8) | b0),
        height: 1 + (((b3 & 0x0f) << 10) | (b2 << 2) | ((b1 & 0xc0) >> 6)),
      };
    }
    if (chunk === "VP8X" && data.length >= 30) {
      return {
        width: 1 + data.readUIntLE(24, 3),
        height: 1 + data.readUIntLE(27, 3),
      };
    }
  }
  if (data.length >= 4 && data[0] === 0xff && data[1] === 0xd8) {
    let i = 2;
    while (i + 9 < data.length) {
      if (data[i] !== 0xff) {
        i++;
        continue;
      }
      while (i < data.length && data[i] === 0xff) i++;
      if (i >= data.length) break;
      const marker = data[i++];
      if (marker === 0xd8 || marker === 0xd9) continue;
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        if (i + 7 <= data.length) {
          return { height: data.readUInt16BE(i + 3), width: data.readUInt16BE(i + 5) };
        }
        break;
      }
      if (i + 2 > data.length) break;
      const segLen = data.readUInt16BE(i);
      i += segLen;
    }
  }
  if (filePath.endsWith(".svg")) {
    const svg = data.toString("utf8", 0, Math.min(data.length, 4096));
    const viewBox = svg.match(/viewBox=["'][\d.\s-]+[\s,]+[\d.\s-]+[\s,]+([\d.]+)[\s,]+([\d.]+)["']/i);
    if (viewBox) return { width: Math.round(Number(viewBox[1])), height: Math.round(Number(viewBox[2])) };
    const wMatch = svg.match(/\bwidth=["']([\d.]+)(?:px)?["']/i);
    const hMatch = svg.match(/\bheight=["']([\d.]+)(?:px)?["']/i);
    if (wMatch && hMatch) return { width: Math.round(Number(wMatch[1])), height: Math.round(Number(hMatch[1])) };
  }
  return null;
}

function getImageDimensions(publicSrc) {
  if (!publicSrc || !publicSrc.startsWith("/")) return null;
  if (dimCache.has(publicSrc)) return dimCache.get(publicSrc);
  const cleanPath = publicSrc.split(/[?#]/)[0];
  const candidates = [join(publicDir, cleanPath.slice(1)), join(dist, cleanPath.slice(1))];
  for (const candidate of candidates) {
    if (existsSync(candidate)) {
      const dims = readRasterDimensions(candidate);
      if (dims && dims.width > 0 && dims.height > 0) {
        dimCache.set(publicSrc, dims);
        return dims;
      }
    }
  }
  dimCache.set(publicSrc, null);
  return null;
}

const snapshotImage = (image, priority = 'loading="lazy"') => {
  const src = image.inlineSrc ?? image.src;
  const natural = getImageDimensions(src);
  const width = natural?.width ?? image.width;
  const height = natural?.height ?? image.height;
  const dimensions = width && height ? ` width="${width}" height="${height}"` : "";
  const srcSetVal = image.inlineSrcSet ?? image.srcSet;
  const sizesVal = image.sizes || "(max-width: 972px) calc(100vw - 152px), 820px";
  const responsive = srcSetVal ? ` srcset="${escape(srcSetVal)}" sizes="${escape(sizesVal)}"` : "";
  return `<img src="${escape(src)}"${responsive}${dimensions} alt="${escape(image.alt || "")}" ${priority}>`;
};

const grapheneFigureImage = (image, priority = 'loading="lazy"') =>
  `<a href="${escape(image.src)}">${snapshotImage(image, priority)}</a>`;

const json = (value) => JSON.stringify(value).replaceAll("<", "\\u003c");

const navLinks = [
  ["/", "Home"],
  ["/R&D-Portfolio", "R&D Portfolio"],
  [researchProfile.href, researchProfile.label],
  ["/venture", "Venture"],
  ["/Graphene", "Graphene"],
  ["/metrology", "Metrology"],
  ["/nanofluids", "Nanofluids"],
  ["/simulate-atoms", "Atomic Simulation"],
  [opticalSensor.path, opticalSensor.menuLabel],
  ["/journal/", "Journal"],
];

const nav = `<nav aria-label="Main navigation">${navLinks
  .map(([url, label]) => link(url, label))
  .join(" · ")}</nav>`;

const footer = `<footer class="seo-snapshot-footer"><p><strong>Saeed Arabha</strong> — Materials Scientist &amp; Process Engineer (PhD in Mechanical Engineering, York University, 2021–2026).</p><p>Contact: <a href="mailto:Arabha@Yorku.ca">Arabha@Yorku.ca</a> · ${link("/privacy", "Privacy Policy")} · ${link("/materials-rd-resume.pdf", "Résumé (PDF)")}</p><p>Profiles: ${link("https://scholar.google.com/citations?user=mroBfIwAAAAJ&hl=en", "Google Scholar", 'rel="me noopener noreferrer"')} · ${link("https://orcid.org/0000-0002-6183-5066", "ORCID", 'rel="me noopener noreferrer"')} · ${link("https://www.linkedin.com/in/saeedarabha/", "LinkedIn", 'rel="me noopener noreferrer"')} · ${link("https://www.researchgate.net/profile/Saeed-Arabha", "ResearchGate", 'rel="me noopener noreferrer"')} · ${link("https://github.com/Saeed-rbh", "GitHub", 'rel="me noopener noreferrer"')} · ${link("https://hdl.handle.net/10315/44338", "PhD Dissertation (YorkSpace)", 'rel="noopener noreferrer"')}</p></footer>`;

const cvItems = (section) => cv.find((item) => item.name === section).list;
const cvList = (items) => `<ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;

const metrologyThesisFigures = [
  ["graphene-tem", "TEM and HRTEM micrographs of compressible-flow-exfoliated graphene sheets showing folds and local lattice fringes."],
  ["hbn-tem", "TEM and HRTEM micrographs of elongated exfoliated h-BN sheets showing preserved local atomic planes."],
  ["mos2-tem", "TEM and HRTEM micrographs of compact plate-like exfoliated MoS2 flakes with crystalline fringes."],
  ["uv-vis-calibration", "Gravimetric UV-Vis Beer-Lambert calibration curves for h-BN (300 nm), graphene (600 nm), and MoS2 (672 nm)."],
  ["mos2-xps", "Fitted Mo 3d and S 2s XPS spectra for reference, helium-processed, and air-processed MoS2 showing 2H bonding."],
  ["graphene-raman", "Raman spectra of exfoliated graphene showing retained G and 2D bands and edge-associated D band."],
  ["hbn-raman", "Raman spectra of exfoliated hexagonal boron nitride showing the characteristic E2g peak near 1367 cm-1."],
  ["mos2-raman", "Raman spectra of centrifuged MoS2 fractions showing A1g minus E2g1 peak narrowing from 26.21 to 23.51 cm-1."],
];

const siblingTopics = new Map([
  ["Graphene production", ["/R&D-Portfolio", "/Graphene", "/metrology"]],
  ["Computational materials", ["/simulate-atoms", "/Graphene", "/R&D-Portfolio"]],
  ["Thermal interfaces", ["/nanofluids", "/simulate-atoms", "/R&D-Portfolio"]],
  ["Thermal physics", ["/simulate-atoms", "/Graphene", "/nanofluids"]],
  ["Nanomaterial mechanics", ["/simulate-atoms", "/Graphene", "/R&D-Portfolio"]],
]);

const clusterGuideLinks = {
  "Graphene production": [
    ["/R&D-Portfolio", "R&D Portfolio: Compressible flow exfoliation apparatus & yields"],
    ["/Graphene", "Meet Graphene: Properties, production comparison & 2D materials"],
    ["/metrology", "2D Materials Metrology: UV-Vis, TEM, XPS & Raman thesis data"],
  ],
  "Computational materials": [
    ["/simulate-atoms", "Atomic Simulation: MD & MLIP comparison guide"],
    ["/Graphene", "Meet Graphene: C2N, thermal transport & exfoliation mechanics"],
  ],
  "Thermal interfaces": [
    ["/nanofluids", "Nanofluids & Interfacial Heat Transfer: Hydration shells & conductance"],
    ["/simulate-atoms", "Atomic Simulation: Silver-water shells & molecular trajectories"],
  ],
  "Thermal physics": [
    ["/simulate-atoms", "Atomic Simulation: Wrinkled 2D sheets & thermal transport"],
    ["/Graphene", "Meet Graphene: Phonons, defects & thermal conductivity"],
  ],
  "Nanomaterial mechanics": [
    ["/simulate-atoms", "Atomic Simulation: Nanowire & porous 2D sheet mechanics"],
    ["/Graphene", "Meet Graphene: In-plane stiffness & breaking strength"],
  ],
};

function getJournalSiblings(currentPaper) {
  const sameTopic = papers.filter((p) => p.slug !== currentPaper.slug && p.topic === currentPaper.topic);
  if (sameTopic.length >= 2) return sameTopic.slice(0, 2);
  const rest = papers.filter((p) => p.slug !== currentPaper.slug && !sameTopic.includes(p));
  return [...sameTopic, ...rest].slice(0, 2);
}

const renderTable = (table, captionFallback = "") => {
  if (!table) return "";
  const caption = table.caption || captionFallback || table.title;
  const rows = (table.rows || []).map((row) =>
    Array.isArray(row) ? row : [row.heading, ...(row.cells || [])]
  );
  return `<table>${caption ? `<caption>${escape(caption)}</caption>` : ""}<thead><tr>${table.columns.map((c) => `<th>${escape(c)}</th>`).join("")}</tr></thead><tbody>${rows
    .map((r) => `<tr>${r.map((cell, idx) => (idx === 0 ? `<th>${escape(cell)}</th>` : `<td>${escape(cell)}</td>`)).join("")}</tr>`)
    .join("")}</tbody></table>`;
};

const renderMethodsTable = () => {
  if (grapheneArticle.productionComparison) {
    return renderTable(grapheneArticle.productionComparison);
  }
  const rows = [
    ["Mechanical exfoliation", "Scotch-tape cleavage", "Research monolayers", "Very low throughput; manual placement"],
    ["Liquid-phase exfoliation (LPE)", "Ultrasonication in solvent", "Inks & dispersions", "Solvent/surfactant residue; broad thickness"],
    ["Oxidation–reduction (GO / rGO)", "Strong oxidizers + reduction", "Coatings & composites", "Residual oxygen & lattice defects persist"],
    ["Chemical vapour deposition (CVD)", "Gas-phase growth on metal", "Continuous films", "Substrate transfer damage; high thermal budget"],
    ["Compressible-flow exfoliation (CFE)", "High-speed dry gas shear", "Bulk 2D powders (graphene, h-BN, MoS2)", "Throughput & quality depend on nozzle & gas conditions"],
  ];
  return renderTable({
    caption: "Comparison of graphene production routes",
    columns: ["Route", "Mechanism", "Primary output", "Key trade-off"],
    rows,
  });
};

const renderFamilyTable = () =>
  grapheneArticle.familyComparison ? renderTable(grapheneArticle.familyComparison) : "";

const renderMetrologyMatrix = () => {
  if (metrologyArticle.instrumentSelectionMatrix) {
    return renderTable(metrologyArticle.instrumentSelectionMatrix);
  }
  const rows = [
    ["UV–Vis spectroscopy", "Optical attenuation / concentration", "Batch concentration (300 nm h-BN, 600 nm graphene, 672 nm MoS2)", "Apparent absorbance mixes absorption and scattering; requires dry-mass calibration"],
    ["TEM / STEM / HRTEM", "Transmitted electrons", "Flake area (0.404 µm² graphene, 0.234 µm² MoS2), aspect ratio (2.84 h-BN), local lattice fringes", "Small grid sample size; brightness alone does not count layers"],
    ["Atomic force microscopy (AFM)", "Cantilever tip deflection", "Single-flake step height and topography", "Trapped solvent or tip convolution can inflate apparent thickness (complementary scope)"],
    ["Scanning electron microscopy (SEM)", "Secondary & backscattered electrons", "Micron-scale powder dispersion and clumping", "Insulating h-BN charges under beam; does not count layers directly (complementary scope)"],
    ["X-ray photoelectron spectroscopy (XPS)", "Photoelectron binding energy", "Surface elements & bonding (graphitic C, B–N, 2H Mo–S via Python Shirley fitting)", "Overlapping peaks need constrained fitting; sensitive to post-process air exposure"],
    ["Raman spectroscopy", "Inelastic phonon scattering", "Graphene D/G/2D (73–79 cm⁻¹), h-BN E2g (1366–1368 cm⁻¹), MoS2 Δ (26.21 → 23.51 cm⁻¹)", "Strain, doping, edges, and temperature also shift bands; sub-diffraction TERS/PL outside standard setup"],
  ];
  return renderTable({
    caption: "2D materials characterization instrument selection matrix",
    columns: ["Instrument", "Measured signal", "Primary insight & thesis role", "Boundary / limitation"],
    rows,
  });
};

const pages = [
  {
    path: "/",
    ...routeSeo["/"],
    sourceFiles: ["src/pages/Home/Home.jsx", "src/pages/Home/MainText.jsx", "src/data/homePopupsData.jsx", "src/data/homeResume.mjs"],
    schema: schemaFor("/"),
    body: `<h1>Saeed Arabha — Materials Scientist &amp; Process &amp; Metrology Engineer</h1>
      <p class="lead">I develop 2D materials, engineer scalable compressible flow exfoliation processes, and verify flake quality using experimental metrology and molecular dynamics.</p>
      <p>My doctoral work (PhD in Mechanical Engineering, York University, 2021 – 2026, Toronto, Canada) investigates compressible flow exfoliation (CFE) of graphene, hexagonal boron nitride (h-BN), and molybdenum disulfide (MoS2). In a three-pass compressed-air experiment reprocessing sediment between passes, I recovered 316 mg of graphene from 1 g of graphite (31.6% cumulative yield).</p>
      <nav aria-label="Résumés">${homeResume.links.map((item) => link(item.href, item.label)).join(" · ")}</nav>
      <section><h2>Core R&amp;D Capabilities &amp; Evidence</h2><ul>
        <li><strong>Materials science &amp; 2D nanomaterials:</strong> Connecting how layered feedstocks (graphene, h-BN, MoS2) are exfoliated with resulting flake morphology, structure, and defect density, including a Mitacs Globalink visiting research placement at the University of Kassel (2025).</li>
        <li><strong>Process development &amp; Compressible Flow Exfoliation (CFE):</strong> Rebuilding and operating a high-pressure gas-driven exfoliation apparatus across subsonic and shock-tube regimes (1.4 MPa nitrogen and helium nozzle studies), nitrogen preheating (raising h-BN dispersion yield from 0.003 to 0.155 g/L), and automated liquid–liquid wafer deposition.</li>
        <li><strong>Experimental metrology &amp; characterization:</strong> Quantitative workflows across UV–Vis spectroscopy (calibrated at 300 nm h-BN, 600 nm graphene, 672 nm MoS2), TEM/STEM/HRTEM (0.404 µm² graphene, 0.234 µm² MoS2, 2.84 h-BN aspect ratio), Raman spectroscopy (certified mIRage-Raman Main Operator; MoS2 thinning 26.21 to 23.51 cm⁻¹), XPS (Python Shirley-background peak fitting), AFM, and SEM.</li>
        <li><strong>Computational modeling &amp; heat transfer:</strong> Classical and machine-learning interatomic potential (MLIP) molecular dynamics, steered MD potential-of-mean-force exfoliation mapping, COMSOL/CFD modeling, phonon thermal transport, and solid–liquid interfacial thermal conductance in Ag-water and TiO2-water nanofluids.</li>
        <li><strong>Commercialization:</strong> Lab2Market Validate and Inventor to Founder fellowship spanning 40+ customer discovery interviews across graphite/mining process licensing and concrete/composite additives, culminating in a six-month pilot validation plan.</li>
      </ul></section>
      <section><h2>Interactive Technical Guides &amp; Research Archive</h2><ul>
        <li>${link("/R&D-Portfolio", "R&D Portfolio")} — End-to-end engineering narrative connecting compressible flow exfoliation apparatus design, multi-instrument metrology, and multiscale modeling.</li>
        <li>${link("/Graphene", "Meet Graphene")} — Interactive 3D lattice explorer, measured constants (97.7% transmission, 340 N/m stiffness, 42 N/m strength), production route comparison, and 2D material uses.</li>
        <li>${link("/metrology", "Metrology of 2D Materials")} — Six characterization instruments (UV–Vis, TEM, AFM, SEM, XPS, Raman) with original thesis spectra and calibration curves.</li>
        <li>${link("/nanofluids", "Nanofluids & Interfacial Heat Transfer")} — How structured water nanolayers govern density, viscosity (+28% at 2.5% Ag), and Kapitza thermal conductance (1,620 vs. 17 MW m⁻² K⁻¹).</li>
        <li>${link("/simulate-atoms", "Atomic Simulation")} — Interactive water and Lennard-Jones molecular dynamics simulator linked to published thermal transport and graphene exfoliation studies.</li>
        <li>${link("/journal/", "The Journal (2018–2026)")} — Plain-language stories, figures, and quantitative evidence for 13 peer-reviewed publications.</li>
        <li>${link("/venture", "Venture Case Study")} — Commercialization analysis, customer discovery findings, and pilot roadmap.</li>
      </ul></section>
      <section><h2>Selected Peer-Reviewed Highlights</h2><ul>
        ${papers.slice(0, 4).map((p) => `<li>${link(`/journal/${p.slug}/`, p.title)} (${escape(p.journal)}, ${escape(p.year)}) — ${escape(p.summary)}</li>`).join("")}
      </ul></section>
      <section><h2>Credentials &amp; Profiles</h2><ul>
        <li>${link("/AcademicCV", "Full Research Profile & Academic CV")} · ${link("/materials-rd-resume.pdf", "Materials R&D Résumé (PDF)")}</li>
        <li>${link("https://scholar.google.com/citations?user=mroBfIwAAAAJ&hl=en", "Google Scholar", 'rel="me noopener noreferrer"')} · ${link("https://orcid.org/0000-0002-6183-5066", "ORCID", 'rel="me noopener noreferrer"')} · ${link("https://www.linkedin.com/in/saeedarabha/", "LinkedIn", 'rel="me noopener noreferrer"')} · ${link("https://www.researchgate.net/profile/Saeed-Arabha", "ResearchGate", 'rel="me noopener noreferrer"')} · ${link("https://github.com/Saeed-rbh", "GitHub", 'rel="me noopener noreferrer"')} · ${link("https://hdl.handle.net/10315/44338", "PhD Dissertation (YorkSpace)", 'rel="noopener noreferrer"')}</li>
        <li>Contact: <a href="mailto:Arabha@Yorku.ca">Arabha@Yorku.ca</a></li>
      </ul></section>`,
  },
  {
    path: "/R&D-Portfolio",
    ...routeSeo["/R&D-Portfolio"],
    sourceFiles: ["src/pages/WorkStory/WorkStory.jsx", "src/pages/WorkStory/WorkStory.module.css"],
    schema: schemaFor("/R&D-Portfolio"),
    body: `<h1>Materials, Process &amp; Metrology R&amp;D Portfolio</h1>
      <p class="lead">Connecting compressible flow exfoliation apparatus engineering, multi-instrument 2D materials metrology, and multiscale modeling across graphene, h-BN, and MoS2.</p>
      <p>The gap between laboratory nanosheet synthesis and industrial adoption requires making processing, metrology, and modeling work as a single closed feedback loop. Saeed Arabha connects five linked capabilities: 2D Nanomaterials, Process Scale-Up, Metrology &amp; Characterization, Nanoscale Thermal Transport, and Computational Modeling.</p>
      <section id="process"><h2>1. Compressible Flow Exfoliation &amp; Process Control</h2>
        <p>Compressible flow exfoliation (CFE) is a dry, gas-driven process that converts layered powders into scalable 2D material populations without strong oxidizing acids. The six-stage engineering sequence tracks each parameter change from feedstock to verified output:</p>
        <ol>
          <li><strong>Precursor:</strong> Layered feedstock enters as a powder, preserving basal-plane chemistry while preparing for mechanical separation.</li>
          <li><strong>Pressurization:</strong> Compressed air, nitrogen, argon, or helium serves as the process medium, replacing solvent-heavy exfoliation routes.</li>
          <li><strong>Heating:</strong> Thermal conditioning sets gas density, viscosity, and momentum transfer before the powder reaches the nozzle.</li>
          <li><strong>Acceleration:</strong> The gas–powder stream accelerates through a converging–diverging nozzle restriction where velocity and pressure gradients rise sharply.</li>
          <li><strong>Exfoliation:</strong> Aerodynamic shear, throat thrust, and rapid expansion separate stacked crystals into usable nanosheet populations.</li>
          <li><strong>Metrology:</strong> Multi-instrument verification closes the loop by quantifying layer thickness, lateral size, morphology, chemistry, and defect density.</li>
        </ol>
        <p><strong>Eight controlled operating variables:</strong> Pressure ratio, gas identity, thermal state, nozzle geometry, flow regime, feedstock characteristics, recovery path, and target quality window.</p>
        <figure>${snapshotImage({ src: "/images/work-story/cfe-process-cutout.webp", alt: "Compressible flow exfoliation apparatus conceptual cutaway showing high-pressure gas separation of layered powders." })}<figcaption>Dry, gas-driven CFE workflow connecting processing parameters to exfoliated flake populations.</figcaption></figure>
        <ul>
          <li><strong>Three-pass graphene recovery:</strong> Reprocessing settled graphite sediment across three compressed-air passes recovered 316 mg of exfoliated graphene from 1 g of starting graphite (31.6% cumulative yield).</li>
          <li><strong>Centrifugation size &amp; concentration tuning (MoS2):</strong> Stepping centrifugation speed from 1,500 to 4,500 rpm shifted dispersion concentration from 1.65 g/L down to 0.49 g/L while reducing mean lateral flake size from 286 nm to 132 nm.</li>
          <li><strong>Gas dynamics &amp; preheating (h-BN):</strong> Nitrogen preheating and operating adjustments raised hexagonal boron nitride dispersion concentration from 0.003 g/L to 0.155 g/L. In 1.4 MPa shock-tube experiments, open-end runs produced nearly 4× higher UV–Vis absorbance at 350 nm than closed-tube conditions, while helium at 1.4 MPa outperformed nitrogen at 5.6 MPa at 300 nm UV–Vis because gas acceleration and particle thrust (~30 µN threshold) govern layer peeling more than shock waves alone.</li>
        </ul>
        <p>Explore the CFE publications: ${link("/journal/free-energy-mapping-of-gas-assisted-exfoliation-pathways-for-graphene-under-compressible-flow-im/", "Free-Energy Mapping of Graphene Exfoliation (2026)")} · ${link("/journal/compressible-flow-exfoliation-of-two-dimensional-nanomaterials-insights-into-layer-separation-in/", "Gas Dynamics in Compressible Flow Exfoliation (2026)")} · ${link("/journal/interactions-of-gas-particles-with-graphene-during-high-throughput-compressible-flow-exfoliation/", "Gas–Graphene Collisions in Flow Exfoliation (2022)")}</p>
      </section>
      <section id="evidence"><h2>2. Quantitative 2D Materials Metrology</h2>
        <p>A material is only useful when its structure, chemistry, and morphology are verified. Every CFE operating condition is evaluated across six characterization instruments (${link("/metrology", "2D Materials Metrology guide")}):</p>
        <ul>
          <li><strong>UV–Vis spectroscopy (Optical response):</strong> Gravimetrically calibrated Beer–Lambert batch concentration curves at 300 nm (h-BN, ε = 1,804 L g⁻¹ m⁻¹), 600 nm (graphene, ε = 1,282 L g⁻¹ m⁻¹), and 672 nm (MoS2, ε = 1,541 L g⁻¹ m⁻¹).</li>
          <li><strong>TEM / STEM / HRTEM (Lattice structure):</strong> Projected single-flake areas of approximately 0.404 µm² for graphene (~717 nm equivalent diameter) and 0.234 µm² for MoS2, elongated h-BN sheets (mean aspect ratio 2.84), and local hexagonal lattice fringes.</li>
          <li><strong>Raman spectroscopy (Structural signature):</strong> Graphene G and 2D bands (2D width 73–79 cm⁻¹, few/multilayer signature) with edge-sensitive D band, h-BN E2g band near 1366–1368 cm⁻¹, and MoS2 A1g − E2g1 peak separation narrowing from 26.21 cm⁻¹ (bulk) to 23.51 cm⁻¹ (4,500 rpm fraction).</li>
          <li><strong>X-ray photoelectron spectroscopy (XPS, Chemical composition):</strong> Custom Python Shirley-background peak fitting constraining overlapping Mo 3d and S 2s doublets, confirming retention of graphitic C–C, B–N, and 2H Mo–S surface bonding across helium and air processing.</li>
          <li><strong>AFM &amp; SEM (Topography &amp; Surface morphology):</strong> Complementary step-height thickness checks and wide-area agglomeration screening alongside a motorized liquid–liquid wafer deposition setup.</li>
        </ul>
      </section>
      <section id="materials"><h2>3. Product Quality Window &amp; Exfoliated Dispersions</h2>
        <p>Product readiness is defined by four measurable targets: <strong>15–20 layers</strong> (layer thickness balancing performance and processability), <strong>&lt;5% defect</strong> fraction, <strong>400–600 nm</strong> lateral flake size for composite and coating usability, and <strong>&lt;10% oxidation</strong> for chemical stability.</p>
        <p>Representative exfoliated dispersion concentrations include <strong>0.21 g/L</strong> (h-BN), <strong>0.15 g/L</strong> (graphene), and <strong>0.18 g/L</strong> (MoS2):</p>
        <figure>${snapshotImage({ src: "/rnd-materials/exfoliated-materials-reference.webp", alt: "Reference scale showing exfoliated 2D nanomaterial dispersion vials." })}<figcaption>Exfoliated 2D nanomaterial dispersions.</figcaption></figure>
        <figure>${snapshotImage({ src: "/rnd-materials/hbn-vial.webp", alt: "Pale h-BN dispersion vial with pink laser scattering (0.21 g/L)." })}<figcaption>h-BN dispersion (0.21 g/L)</figcaption></figure>
        <figure>${snapshotImage({ src: "/rnd-materials/graphene-vial.webp", alt: "Dark graphene dispersion vial with red laser scattering (0.15 g/L)." })}<figcaption>Graphene dispersion (0.15 g/L)</figcaption></figure>
        <figure>${snapshotImage({ src: "/rnd-materials/mos2-vial.webp", alt: "Deep olive MoS2 dispersion vial with red laser scattering (0.18 g/L)." })}<figcaption>MoS2 dispersion (0.18 g/L)</figcaption></figure>
        <p>Read the educational materials guide: ${link("/Graphene", "What is graphene, and why does it matter?")}</p>
      </section>
      <section id="modeling"><h2>4. Atomistic Modeling &amp; ML Interatomic Potentials</h2>
        <p>Three integrated pillars—Materials &amp; Processes, Measurement &amp; Metrology, and Modeling &amp; Insights—use steered MD potential-of-mean-force pathways, equilibrium MD, Moment Tensor machine-learning potentials (MLIPs), and continuum models to explain mechanisms experiments alone cannot isolate. Published benchmarks span nitrogenated holey graphene C2N (85.5 ± 3 W/m·K MLIP vs. 63.3 W/m·K Tersoff; 2% vacancy failure), XN4 (Be, Mg, Pt), porous borophene, silicon nanowires, twisted 2D sheets, and Ag/TiO2–water nanofluids where Coulomb electrostatics raise interfacial thermal conductance ~95× (1,620 vs. 17 MW m⁻² K⁻¹).</p>
        <p>${link("/simulate-atoms", "Atomic Simulation & MD Guide")} · ${link("/nanofluids", "Nanofluids & Interfacial Heat Transfer")} · ${link("/journal/recent-advances-in-lattice-thermal-conductivity-calculation-using-machine-learning-interatomic-p/", "MLIP Thermal Conductivity Perspective (2021)")} · ${link("/journal/thermo-mechanical-properties-of-nitrogenated-holey-graphene-c2n-a-comparison-of-machine-learning/", "C2N MLIP vs. Tersoff (2021)")}</p>
      </section>
      <section id="industry"><h2>5. From Research to Value: Commercialization &amp; Recognition</h2>
        <p>Translating laboratory production into industrial supply shifts the core question from <em>“Can the material be produced and measured?”</em> to <em>“Can the process deliver consistent material at usable scale?”</em> Supported by Mitacs Globalink ($6K, Universität Kassel, Germany), Lab2Market Validate ($10K / Mitacs $1,000), Lab2Market Launch ($10K), and Inventor 2 Founder ($10K), 40+ customer discovery interviews identified graphite/mining process licensing and concrete/composite additives as candidate entry markets leading to a six-month pilot plan.</p>
        <p>${link("/venture", "Explore the Venture & CFE commercialization case study")} · ${link("/AcademicCV", "Academic CV & Research Profile")} · ${link("/journal/", "Full Journal Archive (13 papers)")} · ${link("https://hdl.handle.net/10315/44338", "PhD Dissertation (YorkSpace)", 'rel="noopener noreferrer"')}</p>
      </section>`,
  },
  {
    path: researchProfile.href,
    ...routeSeo["/AcademicCV"],
    sourceFiles: ["src/pages/Resume/Resume.jsx", "src/data/cvData.json", "src/data/cvResearch.mjs"],
    schema: schemaFor("/AcademicCV"),
    body: `<h1>Saeed Arabha | Academic CV &amp; Research Profile</h1><p class="lead">Materials R&amp;D · Process Development · Experimental Metrology</p>
      ${snapshotImage({ src: "/images/saeed-arabha.webp", alt: "Portrait of Saeed Arabha, materials scientist and mechanical engineer." })}
      ${paragraph("PhD in Mechanical Engineering, York University (2021 – 2026) · Toronto, ON")}
      <p>${link("/materials-rd-resume.pdf", "Download Résumé (PDF)")} · ${link("/academic-cv.pdf", "Academic CV (PDF)")} · <a href="mailto:Arabha@Yorku.ca">Arabha@Yorku.ca</a></p>
      <p>${link("https://scholar.google.com/citations?user=mroBfIwAAAAJ&hl=en", "Google Scholar", 'rel="me noopener noreferrer"')} · ${link("https://orcid.org/0000-0002-6183-5066", "ORCID", 'rel="me noopener noreferrer"')} · ${link("https://www.linkedin.com/in/saeedarabha/", "LinkedIn", 'rel="me noopener noreferrer"')} · ${link("https://www.researchgate.net/profile/Saeed-Arabha", "ResearchGate", 'rel="me noopener noreferrer"')} · ${link("https://github.com/Saeed-rbh", "GitHub", 'rel="me noopener noreferrer"')} · ${link("https://hdl.handle.net/10315/44338", "PhD Dissertation (YorkSpace)", 'rel="noopener noreferrer"')}</p>
      <h2>${escape(profileHeading)}</h2>${paragraph(profileIntro)}
      <section id="process-development"><h2>${escape(processExample.title)}</h2>${paragraph(processExample.summary)}${paragraph(processExample.recovery + "% cumulative recovery")}${snapshotImage({ src: "/rnd-materials/graphene-vial-84.webp", alt: "Graphene dispersion illuminated by a red laser" })}<p>${link("/R&D-Portfolio", "See the exfoliation apparatus and R&D portfolio")}</p></section>
      <section id="surface-characterization"><h2>${escape(surfaceExample.title)}</h2>${paragraph(surfaceExample.summary)}<figure>${snapshotImage({ src: surfaceExample.figure, alt: "Fitted MoS2 XPS spectra for reference, helium-processed, and air-processed samples" })}<figcaption>${escape(surfaceExample.caption)}</figcaption></figure><p>${link("/metrology#check-the-chemistry", "See the MoS2 XPS analysis")}</p></section>
      <section id="automated-deposition"><h2>${escape(depositionExample.title)}</h2>${paragraph(depositionExample.summary)}</section>
      <section><h2>Methods in practice</h2>${cvResearch.map((item) => `<h3>${escape(item.title)}</h3>${paragraph(item.text)}${item.url ? `<p>${link(item.url, item.source)}</p>` : ""}`).join("")}</section>
      <section><h2>Research interests</h2>${paragraph(cvItems("ResearchInterests").map((item) => item.label).join(", "))}</section>
      <section id="education"><h2>Education</h2>${cvItems("Qualifications").map((q) => `<h3>${escape(q.title)}</h3>${paragraph([q.Location, q.Date].filter(Boolean).join(" · "))}${/^PhD\b/i.test(q.title) ? paragraph(`Thesis: ${q.Thesis}`) : ""}`).join("")}</section>
      <section><h2>Tools and techniques</h2>${profileToolGroups(cvItems("Skills")).map((group) => `<h3>${escape(group.title)}</h3>${paragraph(group.tools.join(" · "))}${group.certification ? paragraph(group.certification) : ""}`).join("")}</section>
      <section><h2>Related portfolio &amp; guides</h2><ul><li>${link("/R&D-Portfolio", "Materials, process development, and metrology portfolio")}</li><li>${link("/metrology", "Measurements and original thesis results")}</li><li>${link("/Graphene", "Meet Graphene: interactive lattice and production guide")}</li><li>${link("/venture", "Research commercialization and customer discovery")}</li></ul></section>
      <section><h2>Teaching experience</h2>${cvList(cvItems("Teaching").map((item) => escape(item.Teaching)))}</section>
      <section><h2>Awards</h2>${cvList(cvItems("Awards").map((item) => escape(item.Award)))}</section>
      <section><h2>Conference presentations</h2>${cvList(cvItems("Conference").map((item) => escape([item.Title, item.Type, item.Location, item.Year].filter(Boolean).join(" · "))))}</section>
      <section id="publications"><h2>Publications</h2>
      <h3 id="selected-papers">Selected papers</h3>${cvList(selectedPapers.map((paper) => {
        const citation = papers.find((item) => item.slug === paper.slug);
        return `${link(`/journal/${paper.slug}/`, paper.title)}${citation ? ` — ${escape(citation.journal)} (${escape(citation.year)})` : ""}<p>${escape(paper.contribution)}</p>`;
      }))}
      <h3>Full publication list</h3>${cvList(papers.map((paper) => `${link(`/journal/${paper.slug}/`, paper.title)} · ${escape(paper.authors.join(", "))} · ${escape(paper.journal)} · ${escape(paper.year)} · ${link(paper.url, `DOI: ${paper.url.replace(/^https?:\/\/doi\.org\//i, "")}`)}`))}
      <p>${link("/journal/", "Browse the complete Journal archive")}</p></section>`,
  },
  {
    path: "/venture",
    ...commercializationSeo,
    sourceFiles: ["src/pages/Commercialization/Commercialization.jsx", "src/pages/Commercialization/InterviewCards.jsx"],
    schema: schemaFor("/venture"),
    body: await renderCommercialization(),
    isFullPage: true,
  },
  {
    path: "/Graphene",
    ...routeSeo["/Graphene"],
    sourceFiles: ["src/pages/Research/Research.jsx", "src/data/grapheneArticle.mjs"],
    schema: buildGrapheneSchema(grapheneArticle),
    body: `<h1>${escape(grapheneArticle.title)}</h1>${paragraph(grapheneArticle.intro)}
      <section><h2>Explore the carbon lattice in 3D</h2><p>Rotate the model, separate its layers, and isolate one graphene sheet. The illustration uses exaggerated atom sizes and spacing for clarity.</p></section>
      <section><h2>See the bigger picture</h2>${grapheneArticle.gallery.map((item, idx) => `<figure>${grapheneFigureImage(item, idx === 0 ? 'fetchpriority="high"' : 'loading="lazy"')}<figcaption>${escape(item.title)}. ${escape(item.caption)}</figcaption></figure>`).join("")}</section>
      <section><h2>Measured properties</h2>${grapheneArticle.measurements.map((item) => `<h3>${escape(item.value)}: ${escape(item.label)}</h3>${paragraph(item.detail)}`).join("")}</section>
      <section><h2>Production routes compared</h2>${renderMethodsTable()}${grapheneArticle.methods.map((row) => `<h3>${escape(row[0])}</h3>${paragraph(row[1] + " " + row[2])}`).join("")}</section>
      <section><h2>Graphene, graphite &amp; graphene oxide compared</h2>${renderFamilyTable()}</section>
      ${grapheneArticle.sections.map((section) => `<section id="${section.id}"><h2>${escape(section.title)}</h2>${section.paragraphs.map((text, i) => {
        const srcIdx = section.paragraphSources?.[i] ?? section.source;
        const srcObj = grapheneArticle.sources[srcIdx];
        const showSrc = section.paragraphSources || i === section.paragraphs.length - 1;
        return paragraph(text) + (showSrc && srcObj ? `<p>${link(srcObj.url, srcObj.label)}</p>` : "");
      }).join("")}${grapheneArticle.diagrams.filter((item) => item.chapter === section.id).map((item) => `<figure><h3>${escape(item.title)}</h3>${item.generated ? `${grapheneFigureImage(item)}${paragraph("Conceptual teaching illustration; atomic sizes and spacing are illustrative.")}` : ""}${item.steps.map((step) => `${step.src ? snapshotImage({ ...step, alt: step.alt || step.title }) : ""}<h4>${escape(step.title)}</h4>${paragraph(step.text)}${step.generated ? paragraph("Conceptual illustration; not to scale.") : ""}${step.stages ? paragraph(step.stages.join(" → ")) : ""}${step.result ? paragraph(step.result) : ""}`).join("")}<figcaption>${escape(item.takeaway)}</figcaption></figure>`).join("")}${grapheneArticle.literatureFigures.filter((item) => item.chapter === section.id).map((item) => `<figure><h3>${escape(item.title)}</h3>${paragraph(item.takeaway)}${paragraph(item.startHere)}${snapshotImage(item)}<figcaption>${paragraph(item.caption)}${paragraph(item.reading)}${paragraph(item.credit)}<p>${link(item.url, item.credit.split(".")[0])} · ${link(item.figureUrl, `Published figure (${item.title})`)} · ${link(item.licenseUrl, item.license)}</p>${paragraph(item.changes)}</figcaption></figure>`).join("")}</section>`).join("")}
      <section><h2>Graphene applications</h2>${grapheneArticle.applications.map((item) => {
        const srcObj = grapheneArticle.sources[item.source];
        return `<section id="${item.id}"><h3>${escape(item.title)}</h3>${paragraph(item.text)}<figure>${snapshotImage(item.figure)}<figcaption>${paragraph(item.figure.caption)}${item.figure.credit ? paragraph(item.figure.credit) : ""}<p>${link(item.figure.url, srcObj?.label || item.title)}</p></figcaption></figure><h4>Where does it go?</h4>${paragraph(item.form)}<h4>How can it help?</h4>${paragraph(item.contribution)}<h4>What must work?</h4>${paragraph(item.challenge)}${srcObj ? `<p>${link(srcObj.url, srcObj.label)}</p>` : ""}</section>`;
      }).join("")}</section>
      <section><h2>Key takeaways</h2>${grapheneArticle.takeaways.map(paragraph).join("")}</section>
      <section><h2>Common questions about graphene</h2>${grapheneArticle.faq.map((item) => `<h3>${escape(item.question)}</h3>${paragraph(item.answer)}`).join("")}</section>
      <section id="beyond-graphene"><h2>Beyond graphene</h2>${grapheneArticle.beyondGraphene.map((item) => {
        const srcObj = grapheneArticle.sources[item.source];
        return `<section><h3>${escape(item.name)}</h3><figure>${snapshotImage(item)}<figcaption>${escape(item.legend)}</figcaption></figure>${paragraph(item.text)}${srcObj ? `<p>${link(srcObj.url, srcObj.label)}</p>` : ""}</section>`;
      }).join("")}</section>
      <section><h2>Continue exploring</h2><ul><li>${link("/R&D-Portfolio", "R&D Portfolio: CFE apparatus & graphene yield")}</li><li>${link("/metrology", "2D Materials Metrology: Raman, XPS, TEM & UV-Vis")}</li><li>${link("/simulate-atoms", "Atomic Simulation: Graphene exfoliation & thermal transport MD")}</li><li>${link("/venture", "Venture: Graphene commercialization case study")}</li><li>${link("/journal/", "Read the peer-reviewed research stories")}</li></ul></section>
      <section><h2>Sources and further reading</h2><ul>${grapheneArticle.sources.map((source) => `<li>${link(source.url, source.label)}</li>`).join("")}</ul></section>`,
  },
  {
    path: "/metrology",
    ...routeSeo["/metrology"],
    sourceFiles: ["src/pages/Research/Metrology.jsx", "src/data/metrologyArticle.mjs"],
    schema: buildMetrologySchema(metrologyArticle),
    body: `<h1>${escape(metrologyArticle.title)}</h1>${paragraph(metrologyArticle.intro)}
      <section id="instrument-matrix"><h2>Instrument selection matrix</h2>${renderMetrologyMatrix()}${metrologyArticle.scopeBoundaries ? `<h3>${escape(metrologyArticle.scopeBoundaries.title)}</h3>${paragraph(metrologyArticle.scopeBoundaries.text)}` : "<p>Scope note: Optical photoluminescence (PL), tip-enhanced Raman spectroscopy (TERS), and 4D-STEM mapping offer additional sub-diffraction or band-structure views beyond the six-instrument workflow documented here.</p>"}</section>
      ${metrologyArticle.sections.map((s) => `<section id="${s.id}"><h2>${escape(s.title)}</h2>${s.paragraphs.map(paragraph).join("")}${s.resultParagraphs?.length ? "<h3>My thesis results</h3>" + s.resultParagraphs.map(paragraph).join("") + (s.technicalDetails?.length ? "<details><summary>Go deeper: measurements and scientific details</summary>" + s.technicalDetails.map(paragraph).join("") + "</details>" : "") : s.method ? paragraph("No original thesis result is presented here for this method.") : ""}</section>`).join("")}
      <section><h2>The instruments</h2>${metrologyArticle.instruments.map((i, idx) => `<h3>${escape(i.name)}</h3>${i.illustration ? `<figure>${snapshotImage(i.illustration, idx === 0 ? 'fetchpriority="high"' : 'loading="lazy"')}<figcaption>${escape(i.illustration.caption)}</figcaption></figure>` : ""}${paragraph(i.question)}${paragraph(i.howItWorks)}${paragraph(i.output)}${paragraph(i.limitation)}${paragraph(i.thesisRole)}`).join("")}</section>
      <section><h2>Measured MoS₂ Raman peak separation</h2><table><thead><tr><th>Sample</th><th>Δ (cm⁻¹)</th></tr></thead><tbody>${metrologyArticle.results[0].data.map((d) => `<tr><th>${escape(d.sample)}</th><td>${d.value}</td></tr>`).join("")}</tbody></table>${paragraph(metrologyArticle.results[0].interpretation)}</section>
      <section><h2>Original thesis figures</h2>${Object.entries(metrologyArticle.figureAlts || {}).length ? Object.entries(metrologyArticle.figureAlts).map(([name, alt]) => `<figure>${snapshotImage({ src: `/images/metrology/${name}.webp`, alt })}<figcaption>${escape(alt)}</figcaption></figure>`).join("") : metrologyThesisFigures.map(([name, alt]) => `<figure>${snapshotImage({ src: `/images/metrology/${name}.webp`, alt })}<figcaption>${escape(alt)}</figcaption></figure>`).join("")}</section>
      <section><h2>Key takeaways</h2>${paragraph(metrologyArticle.conclusion)}${metrologyArticle.takeaways.map(paragraph).join("")}</section>
      <section><h2>Sources</h2><ul>${metrologyArticle.sources.slice(1).map((s) => `<li>${s.url ? link(s.url, s.title) : escape(s.title + ". " + s.detail)}</li>`).join("")}</ul></section>
      <p>${link("/Graphene", "Meet Graphene: production & properties")} · ${link("/R&D-Portfolio", "R&D Portfolio: CFE process & recovery")} · ${link("/journal/compressible-flow-exfoliation-of-two-dimensional-nanomaterials-insights-into-layer-separation-in/", "h-BN CFE Gas Dynamics story")}</p>`,
  },
  {
    path: "/nanofluids",
    ...routeSeo["/nanofluids"],
    sourceFiles: ["src/pages/Research/Nanofluids.jsx", "src/data/nanofluidsArticle.mjs"],
    schema: buildNanofluidsSchema(nanofluidsArticle),
    body: `<h1>${escape(nanofluidsArticle.title)}</h1>${paragraph(nanofluidsArticle.intro)}
      <figure>${snapshotImage(nanofluidsArticle.solarImage, 'fetchpriority="high"')}<figcaption>${escape(nanofluidsArticle.solarImage.caption)}</figcaption></figure>
      <figure>${snapshotImage(nanofluidsArticle.interfaceImage)}</figure>
      <figure>${snapshotImage(nanofluidsArticle.densityMap)}<figcaption>${escape(nanofluidsArticle.densityMap.caption)} ${link(nanofluidsArticle.densityMap.url, nanofluidsArticle.densityMap.source)}</figcaption></figure>
      ${nanofluidsArticle.sections.map((s) => {
        const images = [s.illustration, s.mechanism, s.figure]
          .filter(Boolean)
          .map((f) => `<figure>${snapshotImage(f)}<figcaption>${escape(f.caption || f.reading)} ${escape(f.source || "")}</figcaption></figure>`)
          .join("");
        const links = [
          s.journalLink ? link(s.journalLink[1], s.journalLink[0]) : "",
          s.link ? link(s.link[1], s.link[0]) : "",
        ].filter(Boolean).join(" · ");
        return `<section id="${s.id}"><h2>${escape(s.title)}</h2>${s.paragraphs.map(paragraph).join("")}${images}${links ? `<p>${links}</p>` : ""}</section>`;
      }).join("")}
      <section id="synthesis"><h2>Put all three studies together</h2><ul>${(nanofluidsArticle.studiesSummary || []).map((st) => `<li><strong>${escape(st.title)} (${escape(st.year)}):</strong> ${escape(st.headline)} — ${escape(st.summary)} ${link(st.journalHref, `Read the ${st.year} research story`)} · ${link(st.paperUrl, `DOI / Preprint (${st.system})`)}</li>`).join("")}</ul></section>
      <section><h2>Back to the water at the surface.</h2>${paragraph(nanofluidsArticle.conclusion)}</section>
      <section><h2>Continue exploring</h2><p>${link("/simulate-atoms", "Atomic Simulation & MD Guide")} · ${link("/R&D-Portfolio", "R&D Portfolio")} · ${link("/journal/", "All Journal Publications")}</p></section>`,
  },
  {
    path: "/simulate-atoms",
    ...routeSeo["/simulate-atoms"],
    sourceFiles: ["src/pages/Research/Atoms.jsx", "src/data/atomsArticle.mjs"],
    schema: buildAtomsSchema(atomsArticle),
    body: `<h1>${escape(atomsArticle.title)}</h1>${paragraph(atomsArticle.intro)}
      <section id="atoms-explorer"><h2>Explore water molecules in motion</h2><p>Three interactive teaching models connect atomic structure, interactions and motion.</p>${atomsArticle.simulationExamples.map((e) => `<h3>${escape(e.label)}: ${escape(e.subtitle)}</h3>${paragraph(e.explanation)}${paragraph(e.measure)}`).join("")}</section>
      ${atomsArticle.sections.map((s) => {
        const srcObj = atomsArticle.sources[s.source];
        return `<section id="${s.id}"><h2>${escape(s.title)}</h2>${s.paragraphs.map(paragraph).join("")}${srcObj ? `<p>${link(srcObj.url, srcObj.label)}</p>` : ""}${atomsArticle.diagrams.filter((d) => d.chapter === s.id).map((d) => `<figure>${snapshotImage(d)}<figcaption>${escape(d.title)} ${escape(d.caption)}</figcaption></figure>`).join("")}</section>`;
      }).join("")}
      <section id="water-research"><h2>${escape(atomsArticle.waterStudy.title)}</h2>${paragraph(atomsArticle.waterStudy.intro)}${paragraph(atomsArticle.waterStudy.result)}${paragraph(atomsArticle.waterStudy.check)}<figure>${snapshotImage(atomsArticle.waterStudy.figure)}<figcaption>${escape(atomsArticle.waterStudy.figure.caption)}</figcaption></figure><p>${link(`/journal/${atomsArticle.waterStudy.slug}/`, "Read the Ag–water heat-transfer journal story")} · ${link(atomsArticle.waterStudy.url, "Rajabpour et al. (2019), J. Chem. Phys. (DOI)")} · ${link("/nanofluids", "Nanofluids & Interfacial Heat Transfer guide")}</p></section>
      <section id="simulation-papers"><h2>What can the same method tell us about graphene?</h2>${paragraph(atomsArticle.grapheneBridge)}${atomsArticle.research.map((r) => `<h3>${escape(r.title)}</h3>${paragraph(r.problem)}${paragraph(r.text)}${paragraph(r.implication)}<figure>${snapshotImage(r.figure)}<figcaption>${escape(r.figure.source)}. ${escape(r.paperTitle)}</figcaption></figure><p>${r.slug ? link(`/journal/${r.slug}/`, `Read the story: ${r.paperTitle}`) + " · " : ""}${link(r.url, `Published paper: ${r.paperTitle}`)}</p>`).join("")}</section>
      <section id="simulation-methods-comparison"><h2>MLIP vs. Classical Force Fields &amp; Thermal Transport Methods</h2>
        ${atomsArticle.potentialComparison ? renderTable(atomsArticle.potentialComparison) : `<table><caption>Comparison of interatomic force models and MD thermal transport methods</caption><thead><tr><th>Approach</th><th>Strengths</th><th>Limitations &amp; validation</th></tr></thead><tbody>
          <tr><th>Classical force fields (LJ, Tersoff)</th><td>Fast scaling to large systems and long trajectories</td><td>Empirical parameters may miss bond breaking or defect failure (e.g., C2N 2% vacancies)</td></tr>
          <tr><th>Machine-learning potentials (MLIP / MTP)</th><td>Near-DFT accuracy on phonons and stress–strain at MD speed</td><td>Limited by AIMD training-set coverage; requires extrapolation checks</td></tr>
        </tbody></table>`}
        ${atomsArticle.thermalMethods ? `<h3>${escape(atomsArticle.thermalMethods.title)}</h3>${atomsArticle.thermalMethods.cards.map((c) => `<h4>${escape(c.title)} (${escape(c.kicker)})</h4>${paragraph(c.text)}`).join("")}<p>${atomsArticle.thermalMethods.links.map((l) => link(l.to, l.label)).join(" · ")}</p>` : ""}
      </section>
      <section id="simulation-software"><h2>Which software does what?</h2>${atomsArticle.software.map((t) => `<h3>${escape(t.name)}: ${escape(t.role)}</h3>${paragraph(t.text)}${paragraph(t.detail)}<p>${link(t.url, `${t.name} documentation`)}</p>`).join("")}</section>
      <section><h2>Key takeaways</h2>${atomsArticle.takeaways.map(paragraph).join("")}</section>
      <section><h2>Common questions</h2>${atomsArticle.faq.map((s) => `<h3>${escape(s.question)}</h3>${paragraph(s.answer)}`).join("")}</section>
      <section><h2>Sources and further reading</h2><ul>${atomsArticle.sources.map((s) => `<li>${link(s.url, s.label)}</li>`).join("")}</ul></section>
      <p>${link("/Graphene", "Meet Graphene")} · ${link("/nanofluids", "Nanofluids & Interfacial Heat Transfer")} · ${link("/R&D-Portfolio", "R&D Portfolio")} · ${link("/journal/", "Read all journal stories")}</p>`,
  },
  {
    path: opticalSensor.path,
    ...routeSeo[opticalSensor.path],
    schema: schemaFor(opticalSensor.path),
    sourceFiles: ["src/pages/Research/QuantumOptics.jsx", "src/data/opticalSensor.mjs", "src/data/quantumOpticsArticle.mjs", "src/data/quantumOpticsModels.mjs", "src/pages/Research/quantumOpticsSimulations.js"],
    body: `<article><h1>${escape(opticalSensor.title)}</h1>${opening.map(text => paragraph(text)).join("")}
      ${alignment}
      ${opticalChapters.map(chapter => `<section id="${chapter.id}"><p>${escape(chapter.kicker)}</p><h2>${escape(chapter.title)}</h2>
        ${chapter.paragraphs.map(text => `<p>${text}</p>`).join("")}${chapter.blocks.join("")}</section>`).join("")}
      </article>`,
  },
  {
    path: "/journal/",
    ...routeSeo["/journal/"],
    sourceFiles: ["src/pages/Journal/Journal.jsx", "src/data/journalPapers.json", "src/data/opticalSensor.mjs"],
    schema: buildJournalCollectionSchema(papers),
    body: `<h1>Research Journal</h1><p class="lead">Plain-language stories, figures, and quantitative evidence behind ${papers.length} peer-reviewed publications on graphene exfoliation, 2D materials, thermal transport, and molecular dynamics.</p>
      <section><h2>${link(opticalSensor.path, opticalSensor.title)}</h2><p>${escape(opticalSensor.label)}</p>${paragraph(opticalSensor.summary)}</section>
      <section><h2>Publication archive</h2>${papers.map((paper) => `<article><h3>${link(`/journal/${paper.slug}/`, paper.title)}</h3><p>${escape(paper.journal)} · <time datetime="${escape(paper.publishedDate || paper.year)}">${escape(paper.publishedDate || paper.year)}</time> · ${escape(paper.authors.join(", "))}</p>${paragraph(paper.summary)}<p>${link(paper.url, `DOI: ${paper.url.replace(/^https?:\/\/doi\.org\//i, "")}`)}</p></article>`).join("")}</section>
      <section><h2>Related Guides</h2><p>${link("/R&D-Portfolio", "R&D Portfolio")} · ${link("/Graphene", "Meet Graphene")} · ${link("/metrology", "2D Materials Metrology")} · ${link("/nanofluids", "Nanofluids")} · ${link("/simulate-atoms", "Atomic Simulation")}</p></section>`,
  },
  {
    path: "/privacy",
    ...routeSeo["/privacy"],
    sourceFiles: ["src/pages/Privacy/Privacy.jsx", "scripts/generate-seo-pages.mjs"],
    schema: schemaFor("/privacy"),
    body: `<h1>Privacy Policy &amp; Analytics Notice</h1>
      <p class="lead">How saeedarabha.com handles aggregated analytics, performance telemetry, and direct contact inquiries.</p>
      <section><h2>Overview</h2><p>This website is the personal academic, research, and R&amp;D portfolio of Saeed Arabha (https://www.saeedarabha.com). It does not run user accounts, login forms, advertising networks, or third-party data resale.</p></section>
      <section><h2>Google Analytics 4 (G-F5P7NKYSF4)</h2><p>Public pages load Google Analytics 4 (measurement ID G-F5P7NKYSF4) to measure aggregated page views, referral paths, and regional traffic patterns. Analytics cookies and browser telemetry may be processed by Google according to Google Analytics privacy terms. Visitors can block or limit analytics cookies via browser privacy settings or the Google Analytics Opt-out Browser Add-on.</p></section>
      <section><h2>Vercel Speed Insights</h2><p>The site uses Vercel Speed Insights (@vercel/speed-insights) to record anonymous Core Web Vitals performance metrics (such as Largest Contentful Paint, Interaction to Next Paint, and Cumulative Layout Shift) so loading and rendering regressions can be diagnosed without tracking individual identities across sites.</p></section>
      <section><h2>External Links &amp; Direct Correspondence</h2><p>Links to external repositories and academic platforms—including Google Scholar, ORCID, LinkedIn, ResearchGate, GitHub, YorkSpace, publisher DOIs, and optional scheduling links—are governed by those third-party services. Messages sent directly to <a href="mailto:Arabha@Yorku.ca">Arabha@Yorku.ca</a> are used solely to respond to research, engineering, or collaboration inquiries.</p></section>
      <section><h2>Contact</h2><p>Questions about this privacy notice can be directed to <a href="mailto:Arabha@Yorku.ca">Arabha@Yorku.ca</a>.</p></section>`,
  },
];

for (const paper of papers) {
  const path = `/journal/${paper.slug}/`;
  const seo = journalSeoBySlug[paper.slug] || {
    title: paper.seoTitle || `${paper.title} | Journal | Saeed Arabha`,
    description: paper.seoDescription || paper.summary,
  };
  const pubDate = String(paper.publishedDate || paper.year);
  const pubLabel = String(paper.publishedDateLabel || pubDate);
  const doi = paper.doi || paper.url.replace(/^https?:\/\/(?:doi\.org|arxiv\.org\/abs)\//i, "");
  const fallbackGuides = clusterGuideLinks[paper.topic] || clusterGuideLinks["Computational materials"];
  const pillarLinks = [paper.parentPillar, paper.secondaryPillar]
    .filter(Boolean)
    .map((p) => [p.to, p.label]);
  const guides = pillarLinks.length > 0 ? pillarLinks : fallbackGuides;
  const siblings = Array.isArray(paper.relatedSlugs) && paper.relatedSlugs.length > 0
    ? paper.relatedSlugs.map((slug) => papers.find((p) => p.slug === slug)).filter(Boolean)
    : getJournalSiblings(paper);

  const figuresHtml = (paper.figures || []).length > 0
    ? `<section><h2>Published figures</h2>${paper.figures
        .map(
          (f) =>
            `<figure>${snapshotImage(f)}<figcaption>${escape(f.source)}: ${escape(f.caption)} ${escape(f.reading || "")}</figcaption></figure>`
        )
        .join("")}</section>`
    : "";

  const tablesHtml = (paper.tables || []).length > 0
    ? `<section><h2>Quantitative summary tables</h2>${paper.tables
        .map(
          (t) =>
            `<h3>${escape(t.title)}</h3><table><thead><tr>${t.columns.map((c) => `<th>${escape(c)}</th>`).join("")}</tr></thead><tbody>${t.rows
              .map((r) => `<tr>${r.map((cell, idx) => (idx === 0 ? `<th>${escape(cell)}</th>` : `<td>${escape(cell)}</td>`)).join("")}</tr>`)
              .join("")}</tbody></table>${paragraph(t.note || "")}`
        )
        .join("")}</section>`
    : "";

  const previewHtml = !paper.pdf && (paper.editorial.publisherPreview || []).length > 0
    ? `<section><h2>Publisher abstract preview</h2>${paper.editorial.publisherPreview.map(paragraph).join("")}</section>`
    : "";

  pages.push({
    path,
    title: seo.title,
    description: seo.description,
    type: "article",
    sourceFiles: [
      "src/pages/Journal/JournalPaper.jsx",
      "scripts/journal-stories.mjs",
      "scripts/journal-evidence.mjs",
      "src/data/journalPapers.json",
    ],
    schema: buildJournalPaperSchema(paper),
    body: `<article><p>${link("/journal/", "← All journal papers")}</p>
      <h1>${escape(paper.editorial.headline)}</h1>
      <p class="lead">${escape(paper.editorial.standfirst)}</p>
      <p><strong>Paper:</strong> ${escape(paper.title)}</p>
      <p><strong>Authors:</strong> ${escape(paper.authors.join(", "))} · <strong>Venue:</strong> ${escape(paper.journal)} · <strong>Published:</strong> <time datetime="${escape(pubDate)}">${escape(pubLabel)}</time>${paper.volumeYearNote ? ` (${escape(paper.volumeYearNote)})` : ""} · ${link(paper.url, `DOI: ${doi} (${paper.journal})`)}</p>
      <section><h2>${escape(paper.editorial.openingTitle || "Research context")}</h2>${paragraph(paper.story.context)}${paragraph(paper.story.question)}${paper.editorial.bridge ? paragraph(paper.editorial.bridge) : ""}</section>
      <section><h2>${escape(paper.editorial.methodsTitle || "Approach")}</h2>${paragraph(paper.story.approach)}${paragraph(paper.editorial.methodNote)}</section>
      ${previewHtml}
      <section><h2>Key findings</h2>${paper.story.results.map((result) => `<h3>${escape(result.label)}${result.value ? `: ${escape(result.value)}` : ""}</h3>${paragraph(result.detail)}`).join("")}</section>
      ${figuresHtml}
      ${tablesHtml}
      <section><h2>${escape(paper.editorial.endingTitle || "What this means")}</h2>${paragraph(paper.story.takeaway)}${paragraph(paper.editorial.endingNote)}</section>
      <section><h2>Related Guide &amp; Companion Studies</h2><ul>
        ${guides.map(([href, label]) => `<li>${link(href, label)}</li>`).join("")}
        ${siblings.map((sib) => `<li>Companion study: ${link(`/journal/${sib.slug}/`, `${sib.title} (${sib.year})`)}</li>`).join("")}
        ${papers.slice(0, 2).some((item) => item.slug === paper.slug) ? `<li>${link("/venture", "From this research to customer discovery: the CFE commercialization case")}</li>` : ""}
      </ul></section></article>`,
  });
}

// The same article sources contribute to many pages. Query each file at most
// once and use its modification date for local edits and builds without Git.
function collectSourceDates() {
  const dates = new Map();
  for (const rel of new Set(pages.flatMap(page => page.sourceFiles || []))) {
    const path = join(rootDir, rel);
    if (existsSync(path)) dates.set(rel, statSync(path).mtime.toISOString().slice(0, 10));
  }
  const git = args => execFileSync("git", ["--no-optional-locks", ...args], {
    cwd: rootDir, encoding: "utf8", stdio: "pipe",
  });
  try {
    const status = git(["status", "--porcelain", "--no-renames", "-z", "--", ...dates.keys()]);
    const changed = new Set(status.split("\0").map(line => line.slice(3)));
    for (const rel of dates.keys()) {
      if (changed.has(rel)) continue;
      const date = git(["log", "-1", "--format=%cs", "--", rel]).trim();
      if (/^\d{4}-\d{2}-\d{2}$/.test(date)) dates.set(rel, date);
    }
  } catch {
    // Exported source trees and some hosting builds have no Git metadata.
  }
  return dates;
}

const sourceDates = collectSourceDates();
function getLastMod(files = []) {
  return files.map(rel => sourceDates.get(rel)).filter(Boolean).sort().at(-1)
    || new Date().toISOString().slice(0, 10);
}

const snapshotStyle = `<style id="seo-snapshot-style">#root>.seo-snapshot{box-sizing:border-box;min-height:100vh;background:#020201;color:#f5f1e9;padding:36px max(24px,calc((100vw - 900px)/2));font:400 17px/1.7 Arial,sans-serif}#root>.seo-snapshot img{max-width:100%;height:auto}#root>.seo-snapshot svg{max-width:100%;height:auto}#root>.seo-snapshot section{margin:48px 0}#root>.seo-snapshot table{width:100%;border-collapse:collapse;margin:24px 0}#root>.seo-snapshot th,#root>.seo-snapshot td{border:1px solid #4a4038;padding:10px 12px;text-align:left;vertical-align:top}#root>.seo-snapshot button{padding:10px;margin:5px}#root>.seo-snapshot details{margin:18px 0}#root>.seo-snapshot a{color:#edbd9d}#root>.seo-snapshot nav{display:flex;flex-wrap:wrap;gap:12px 22px;margin-bottom:48px}#root>.seo-snapshot footer{margin-top:64px;padding-top:24px;border-top:1px solid #3a312b;font-size:15px}#root>.seo-snapshot h1{font:400 clamp(42px,7vw,76px)/1.1 Georgia,serif}#root>.seo-snapshot h2{font:400 34px/1.2 Georgia,serif;margin-top:64px}#root>.seo-snapshot h3{font-size:21px}#root>.seo-snapshot article{margin:32px 0}#root>.seo-snapshot .lead{font-size:21px;color:#dccbbd}</style>`;

for (const page of pages) {
  const canonical = `${site}${page.path}`;
  const resolvedImage = page.image || defaultSocialImage;
  const resolvedAlt = page.image ? page.imageAlt || defaultSocialAlt : defaultSocialAlt;
  const imageUrl = new URL(resolvedImage, site).href;
  const meta = `<title>${escape(page.title)}</title><meta name="description" content="${escape(page.description)}"><link rel="canonical" href="${escape(canonical)}"><meta property="og:type" content="${page.type || "website"}"><meta property="og:site_name" content="Saeed Arabha"><meta property="og:url" content="${escape(canonical)}"><meta property="og:title" content="${escape(page.title)}"><meta property="og:description" content="${escape(page.description)}"><meta property="og:locale" content="en_US"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escape(page.title)}"><meta name="twitter:description" content="${escape(page.description)}"><meta property="og:image" content="${escape(imageUrl)}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${escape(resolvedAlt)}"><meta name="twitter:image" content="${escape(imageUrl)}"><meta name="twitter:image:alt" content="${escape(resolvedAlt)}">${page.schema ? `<script id="site-structured-data" type="application/ld+json">${json(page.schema)}</script>` : ""}`;
  const html = template
    .replace(/<meta name="description"[\s\S]*?>/, "")
    .replace(/<title>[\s\S]*?<\/title>/, "")
    .replace("</head>", `${meta.replace(/<(title|meta|link|script)\b/g, '<$1 data-rh="true" data-seo-snapshot="true"')}${snapshotStyle}</head>`)
    .replace('<div id="root"></div>', `<div id="root"><div class="seo-snapshot">${nav}${page.isFullPage ? page.body : `<main>${page.body}</main>`}${footer}</div></div>`)
    .replace(/^[ \t]+$/gm, "");
  const output = page.path === "/" ? join(dist, "index.html") : join(dist, page.path.slice(1), "index.html");
  mkdirSync(join(output, ".."), { recursive: true });
  writeFileSync(output, html);
}

// Emit real static 404.html for unknown routes (served with HTTP 404 by Vercel)
const notFoundMeta = `<title>Page not found | Saeed Arabha</title><meta name="description" content="The requested page could not be found on Saeed Arabha's website."><meta name="robots" content="noindex">`;
const notFoundBody = `<main><h1>Page not found.</h1><p class="lead">The address you followed does not match a published page.</p><p>Continue exploring: ${link("/", "Home")} · ${link("/R&D-Portfolio", "R&D Portfolio")} · ${link("/AcademicCV", "Research Profile")} · ${link("/venture", "Venture")} · ${link("/journal/", "The Journal")}</p></main>`;
const notFoundHtml = template
  .replace(/<meta name="description"[\s\S]*?>/, "")
  .replace(/<title>[\s\S]*?<\/title>/, "")
  .replace("</head>", `${notFoundMeta.replace(/<(title|meta)\b/g, '<$1 data-rh="true" data-seo-snapshot="true"')}${snapshotStyle}</head>`)
  .replace('<div id="root"></div>', `<div id="root"><div class="seo-snapshot">${nav}${notFoundBody}${footer}</div></div>`)
  .replace(/^[ \t]+$/gm, "");
writeFileSync(join(dist, "404.html"), notFoundHtml);

// Emit unlisted static shell for /Mafia so it resolves without a catch-all SPA fallback
const mafiaMeta = `<title>Mafia | Saeed Arabha</title><meta name="description" content="Mafia role dealer."><meta name="robots" content="noindex">`;
const mafiaHtml = template
  .replace(/<meta name="description"[\s\S]*?>/, "")
  .replace(/<title>[\s\S]*?<\/title>/, "")
  .replace("</head>", `${mafiaMeta.replace(/<(title|meta)\b/g, '<$1 data-rh="true" data-seo-snapshot="true"')}</head>`)
  .replace(/^[ \t]+$/gm, "");
mkdirSync(join(dist, "Mafia"), { recursive: true });
writeFileSync(join(dist, "Mafia", "index.html"), mafiaHtml);

// Vite builds the standalone interactive study directly, outside the React shell.
const sitemapEntries = pages.map((page) => {
  const lastmod = getLastMod(page.sourceFiles);
  return `  <url><loc>${escape(`${site}${page.path}`)}</loc><lastmod>${lastmod}</lastmod></url>`;
});

writeFileSync(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries.join("\n")}\n</urlset>\n`
);

console.log(`Generated ${sitemapEntries.length} crawlable public pages, 404.html, Mafia shell, and sitemap.xml`);
