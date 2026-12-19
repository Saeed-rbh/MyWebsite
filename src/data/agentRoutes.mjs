import { readFileSync } from 'node:fs';
import { opticalSensor } from './opticalSensor.mjs';
import { atomsArticle } from './atomsArticle.mjs';
import {
  cvResearch,
  depositionExample,
  processExample,
  profileHeading,
  profileIntro,
  profileToolGroups,
  selectedPapers,
  surfaceExample,
} from './cvResearch.mjs';
import { grapheneArticle } from './grapheneArticle.mjs';
import { homeResume, researchProfile } from './homeResume.mjs';
import { metrologyArticle } from './metrologyArticle.mjs';
import { nanofluidsArticle } from './nanofluidsArticle.mjs';
import { journalSeoBySlug, routeSeo, siteUrl } from './siteSeo.mjs';

export const siteOrigin = siteUrl;

const papers = JSON.parse(readFileSync(new URL('./journalPapers.json', import.meta.url), 'utf8'));
const cv = JSON.parse(readFileSync(new URL('./cvData.json', import.meta.url), 'utf8'));

const sanitize = (value) =>
  String(value ?? '')
    .replaceAll('Fluid Mechanics \u0406', 'Fluid Mechanics I')
    .replaceAll('Alumni\u201d,', 'Alumni,')
    .replaceAll('Nano technology', 'Nanotechnology')
    .replaceAll('Sharif university of Technology', 'Sharif University of Technology')
    .replaceAll('The Journal of chemical physics', 'The Journal of Chemical Physics');

const cvItems = (section) => cv.find((item) => item.name === section)?.list ?? [];

function mdTable(columns, rows) {
  const header = `| ${columns.map((c) => sanitize(c).replaceAll('|', '\\|')).join(' | ')} |`;
  const sep = `| ${columns.map(() => '---').join(' | ')} |`;
  const body = rows.map(
    (row) => `| ${row.map((cell) => sanitize(cell).replaceAll('|', '\\|')).join(' | ')} |`
  );
  return [header, sep, ...body].join('\n');
}

function mdObjectTable(table) {
  const rows = (table.rows || []).map((row) =>
    Array.isArray(row) ? row : [row.heading, ...(row.cells || [])]
  );
  return mdTable(table.columns, rows);
}

const clusterGuideLinks = {
  'Graphene production': [
    [`[R&D Portfolio](${siteOrigin}/R&D-Portfolio)`, 'Compressible flow exfoliation apparatus & yields'],
    [`[Meet Graphene](${siteOrigin}/Graphene)`, 'Properties, production comparison & 2D materials'],
    [`[2D Materials Metrology](${siteOrigin}/metrology)`, 'UV-Vis, TEM, XPS & Raman thesis data'],
  ],
  'Computational materials': [
    [`[Atomic Simulation](${siteOrigin}/simulate-atoms)`, 'MD & MLIP comparison guide'],
    [`[Meet Graphene](${siteOrigin}/Graphene)`, 'C2N, thermal transport & exfoliation mechanics'],
  ],
  'Thermal interfaces': [
    [`[Nanofluids & Interfacial Heat Transfer](${siteOrigin}/nanofluids)`, 'Hydration shells & conductance'],
    [`[Atomic Simulation](${siteOrigin}/simulate-atoms)`, 'Silver-water shells & molecular trajectories'],
  ],
  'Thermal physics': [
    [`[Atomic Simulation](${siteOrigin}/simulate-atoms)`, 'Wrinkled 2D sheets & thermal transport'],
    [`[Meet Graphene](${siteOrigin}/Graphene)`, 'Phonons, defects & thermal conductivity'],
  ],
  'Nanomaterial mechanics': [
    [`[Atomic Simulation](${siteOrigin}/simulate-atoms)`, 'Nanowire & porous 2D sheet mechanics'],
    [`[Meet Graphene](${siteOrigin}/Graphene)`, 'In-plane stiffness & breaking strength'],
  ],
};

function getSiblingPapers(currentPaper) {
  const sameTopic = papers.filter((p) => p.slug !== currentPaper.slug && p.topic === currentPaper.topic);
  if (sameTopic.length >= 2) return sameTopic.slice(0, 2);
  const rest = papers.filter((p) => p.slug !== currentPaper.slug && !sameTopic.includes(p));
  return [...sameTopic, ...rest].slice(0, 2);
}

function buildHomeSections() {
  return [
    '## Overview',
    'I develop 2D materials, engineer scalable compressible flow exfoliation (CFE) processes, and verify flake quality using experimental metrology and molecular dynamics. My doctoral work (PhD in Mechanical Engineering, York University, 2021 – 2026, Toronto, Canada) focuses on CFE of graphene, hexagonal boron nitride (h-BN), and molybdenum disulfide (MoS2). In a three-pass compressed-air experiment reprocessing sediment between passes, I recovered 316 mg of graphene from 1 g of graphite (31.6% cumulative yield).',
    '',
    '## Core R&D Capabilities & Evidence',
    '- **Materials science & 2D nanomaterials:** Connecting how layered feedstocks (graphene, h-BN, MoS2) are exfoliated with resulting morphology, structure, and defect density, including a Mitacs Globalink visiting placement at the University of Kassel (2025).',
    '- **Process development & Compressible Flow Exfoliation:** High-pressure gas-driven exfoliation across subsonic and shock-tube regimes (1.4 MPa nitrogen and helium studies), nitrogen preheating (raising h-BN dispersion yield from 0.003 to 0.155 g/L), and automated liquid–liquid wafer deposition.',
    '- **Experimental metrology & characterization:** Quantitative characterization via UV–Vis spectroscopy (calibrated at 300 nm h-BN, 600 nm graphene, 672 nm MoS2), TEM/STEM/HRTEM (0.404 µm² graphene, 0.234 µm² MoS2, 2.84 h-BN aspect ratio), Raman spectroscopy (certified mIRage-Raman Main Operator; MoS2 Δ narrowing from 26.21 to 23.51 cm⁻¹), XPS (Python Shirley-background peak fitting), AFM, and SEM.',
    '- **Computational modeling & heat transfer:** Classical and machine-learning interatomic potential (MLIP) molecular dynamics, steered MD free-energy mapping, COMSOL/CFD simulations, phonon thermal transport, and solid–liquid interfacial thermal conductance in Ag-water and TiO2-water nanofluids.',
    '- **Commercialization:** Lab2Market Validate and Inventor to Founder case study spanning 40+ customer interviews across graphite/mining licensing and concrete/composite additives, with a six-month pilot validation roadmap.',
    '',
    '## Interactive Technical Guides & Portfolio',
    `- [R&D Portfolio](${siteOrigin}/R&D-Portfolio): End-to-end narrative connecting CFE apparatus engineering, metrology feedback, and multiscale modeling.`,
    `- [Academic CV & Research Profile](${siteOrigin}/AcademicCV): Full experience, PhD research, methods in practice, toolset, awards, and 13 publications.`,
    `- [Materials R&D Résumé (PDF)](${siteOrigin}/materials-rd-resume.pdf): Printable résumé.`,
    `- [Meet Graphene](${siteOrigin}/Graphene): Interactive 3D lattice explorer, measured constants (97.7% transmission, 340 N/m stiffness, 42 N/m strength), production comparison, and 2D applications.`,
    `- [Metrology of 2D Materials](${siteOrigin}/metrology): Six characterization instruments (UV–Vis, TEM, AFM, SEM, XPS, Raman) with original dissertation spectra and calibration curves.`,
    `- [Nanofluids & Interfacial Heat Transfer](${siteOrigin}/nanofluids): How structured hydration nanolayers alter density, viscosity (+28% at 2.5% Ag), and Kapitza thermal conductance (1,620 vs. 17 MW m⁻² K⁻¹).`,
    `- [Atomic Simulation](${siteOrigin}/simulate-atoms): Interactive water and Lennard-Jones MD explorer connected to published thermal transport and exfoliation models.`,
    `- [Venture — Commercialization Case Study](${siteOrigin}/venture): Customer discovery findings (40+ interviews), entry markets, and pilot validation roadmap.`,
    `- [The Journal (2018–2026)](${siteOrigin}/journal/): Plain-language research stories and figures for 13 peer-reviewed papers.`,
    '',
    '## Selected Peer-Reviewed Papers',
    ...papers.slice(0, 4).map((p) => `- [${sanitize(p.title)}](${siteOrigin}/journal/${p.slug}/) (${sanitize(p.journal)}, ${p.year}): ${sanitize(p.summary)}`),
    '',
    '## Credentials, Profiles & Contact',
    '- Email: Arabha@Yorku.ca',
    '- Google Scholar: https://scholar.google.com/citations?user=mroBfIwAAAAJ&hl=en',
    '- ORCID: https://orcid.org/0000-0002-6183-5066',
    '- LinkedIn: https://www.linkedin.com/in/saeedarabha/',
    '- ResearchGate: https://www.researchgate.net/profile/Saeed-Arabha',
    '- GitHub: https://github.com/Saeed-rbh',
    '- PhD Dissertation (YorkSpace): https://hdl.handle.net/10315/44338',
    `- [Privacy Policy](${siteOrigin}/privacy)`,
  ];
}

function buildPortfolioSections() {
  return [
    '## Overview',
    'The gap between laboratory nanosheet synthesis and industrial adoption requires making processing, metrology, and modeling work as a single closed feedback loop across five linked disciplines: 2D Nanomaterials, Process Scale-Up, Metrology & Characterization, Nanoscale Thermal Transport, and Computational Modeling.',
    '',
    '## 1. Compressible Flow Exfoliation & Process Control',
    'Compressible flow exfoliation (CFE) is a dry, gas-driven process that converts layered powders into scalable 2D material populations without strong oxidizing acids.',
    '- **01 · Precursor:** Layered feedstock enters as a powder, preserving chemistry while preparing for mechanical separation.',
    '- **02 · Pressurization:** Compressed air, nitrogen, argon, or helium becomes the process medium, replacing solvent-heavy exfoliation routes.',
    '- **03 · Heating:** Temperature sets gas density, viscosity, and momentum transfer before the powder reaches the nozzle.',
    '- **04 · Acceleration:** The gas–powder stream is driven through a controlled nozzle restriction where velocity and pressure gradients rise sharply.',
    '- **05 · Exfoliation:** Shear, throat thrust (~30 µN initiation threshold), impact, and rapid expansion separate stacked crystals into usable nanosheet populations.',
    '- **06 · Metrology:** Multi-instrument characterization closes the loop by checking layer count, lateral size, morphology, and defect density.',
    '- **Eight controlled operating variables:** Pressure ratio, gas identity, thermal state, nozzle geometry, flow regime, feedstock, recovery path, and quality window.',
    '- **Three-pass graphene recovery:** Reprocessing settled graphite sediment across three compressed-air passes recovered 316 mg of graphene from 1 g of starting graphite (31.6% cumulative yield).',
    '- **Centrifugation tuning (MoS2):** Stepping centrifugation speed from 1,500 to 4,500 rpm shifted dispersion concentration from 1.65 g/L down to 0.49 g/L while narrowing mean lateral flake size from 286 nm to 132 nm.',
    '- **Gas dynamics & preheating (h-BN):** Nitrogen preheating and operating adjustments raised h-BN dispersion concentration from 0.003 to 0.155 g/L. In 1.4 MPa shock-tube experiments, open-end runs produced nearly 4× higher 350 nm UV–Vis absorbance than closed-end runs; helium at 1.4 MPa outperformed nitrogen at 5.6 MPa at 300 nm UV–Vis because gas acceleration and particle thrust initiate peeling more strongly than shock fronts alone.',
    `- **CFE publications:** [Free-Energy Mapping of Graphene Exfoliation (2026)](${siteOrigin}/journal/free-energy-mapping-of-gas-assisted-exfoliation-pathways-for-graphene-under-compressible-flow-im/) · [Gas Dynamics in CFE (2026)](${siteOrigin}/journal/compressible-flow-exfoliation-of-two-dimensional-nanomaterials-insights-into-layer-separation-in/) · [Gas–Graphene Collisions (2022)](${siteOrigin}/journal/interactions-of-gas-particles-with-graphene-during-high-throughput-compressible-flow-exfoliation/)`,
    '',
    '## 2. Quantitative 2D Materials Metrology',
    `A material is only useful when structure, chemistry, and morphology are verified ([Metrology guide](${siteOrigin}/metrology)):`,
    '- **UV–Vis spectroscopy (Optical response):** Gravimetric Beer–Lambert calibrations at 300 nm (h-BN, ε = 1,804 L g⁻¹ m⁻¹), 600 nm (graphene, ε = 1,282 L g⁻¹ m⁻¹), and 672 nm (MoS2, ε = 1,541 L g⁻¹ m⁻¹).',
    '- **TEM / STEM / HRTEM (Lattice structure):** Projected single-flake areas of ~0.404 µm² for graphene (~717 nm eq. diameter) and ~0.234 µm² for MoS2, plus elongated h-BN sheets (mean aspect ratio 2.84) with preserved local hexagonal lattice order.',
    '- **Raman spectroscopy (Structural signature):** Graphene G/2D bands (2D width ~73–79 cm⁻¹, few/multilayer signature) with edge-sensitive D band, h-BN E2g band (1366–1368 cm⁻¹), and MoS2 mode separation Δ = A1g − E2g1 narrowing from 26.21 cm⁻¹ (bulk) to 23.51 cm⁻¹ (4,500 rpm fraction).',
    '- **X-ray photoelectron spectroscopy (XPS, Chemical composition):** Custom Python Shirley-background peak fitting across C 1s, B–N, and Mo 3d / S 2s doublets confirming dominant 2H Mo–S and non-oxidative processing.',
    '- **AFM & SEM (Topography & Surface morphology) + automated deposition:** Sub-3 nm height verification, dispersion/agglomeration screening, and motorized liquid–liquid wafer deposition.',
    '',
    '## 3. Target Product Quality Window & Exfoliated Dispersions',
    '- **Quality window:** 15–20 layers (balancing performance and processability), <5% defect fraction, 400–600 nm lateral flake size, <10% oxidation.',
    '- **Representative dispersions:** h-BN (0.21 g/L), Graphene (0.15 g/L), MoS2 (0.18 g/L).',
    `- Read more: [What is graphene, and why does it matter?](${siteOrigin}/Graphene)`,
    '',
    '## 4. Atomistic Modeling & ML Interatomic Potentials',
    `- **Three integrated pillars:** 01 Materials & Processes, 02 Measurement & Metrology, and 03 Modeling & Insights. Steered MD potential-of-mean-force pathways, equilibrium MD, and Moment Tensor machine-learning potentials (MLIPs) span graphene, C2N (85.5 ± 3 W/m·K MLIP vs. 63.3 W/m·K Tersoff; 2% vacancy failure), XN4 (Be, Mg, Pt), porous borophene, silicon nanowires, and Ag/TiO2–water nanofluids where Coulomb electrostatics raise interfacial conductance ~95× (1,620 vs. 17 MW m⁻² K⁻¹) ([Atomic Simulation](${siteOrigin}/simulate-atoms) | [Nanofluids](${siteOrigin}/nanofluids)).`,
    '',
    '## 5. From Research to Value: Commercialization & Recognition',
    '- **Academic-to-industrial transition:** Moves from *"Can the material be produced and measured?"* to *"Can the process deliver consistent material at usable scale?"*',
    `- **Scholarships & fellowships:** Mitacs Globalink ($6K, Universität Kassel, Germany), Lab2Market Validate ($10K / Mitacs $1,000), Lab2Market Launch ($10K), and Inventor 2 Founder ($10K), translating 40+ customer interviews into graphite/mining licensing and concrete/composite additive tracks ([Venture case study](${siteOrigin}/venture) | [Academic CV](${siteOrigin}/AcademicCV) | [PhD Dissertation](https://hdl.handle.net/10315/44338)).`,
  ];
}

function buildAcademicCvSections() {
  const quals = cvItems('Qualifications');
  const interests = cvItems('ResearchInterests');
  const skills = cvItems('Skills');
  const teaching = cvItems('Teaching');
  const awards = cvItems('Awards');
  const conf = cvItems('Conference');

  return [
    '## Identity & Profile Links',
    '- **Name:** Saeed Arabha',
    '- **Title:** Materials Scientist and Process & Metrology Engineer',
    '- **Degree:** PhD in Mechanical Engineering, York University (2021 – 2026), Toronto, ON, Canada',
    '- **Contact:** Arabha@Yorku.ca',
    `- **Résumé (PDF):** ${siteOrigin}/materials-rd-resume.pdf`,
    `- **Academic CV (PDF):** ${siteOrigin}/academic-cv.pdf`,
    '- **Google Scholar:** https://scholar.google.com/citations?user=mroBfIwAAAAJ&hl=en',
    '- **ORCID:** https://orcid.org/0000-0002-6183-5066',
    '- **LinkedIn:** https://www.linkedin.com/in/saeedarabha/',
    '- **ResearchGate:** https://www.researchgate.net/profile/Saeed-Arabha',
    '- **GitHub:** https://github.com/Saeed-rbh',
    '- **PhD Dissertation (YorkSpace):** https://hdl.handle.net/10315/44338',
    '',
    `## ${profileHeading}`,
    profileIntro,
    '',
    `### ${processExample.title}`,
    `${processExample.summary} (${processExample.recovery}% cumulative recovery). See [R&D Portfolio](${siteOrigin}/R&D-Portfolio).`,
    '',
    `### ${surfaceExample.title}`,
    `${surfaceExample.summary} ${surfaceExample.caption} See [XPS analysis](${siteOrigin}/metrology#check-the-chemistry).`,
    '',
    `### ${depositionExample.title}`,
    depositionExample.summary,
    '',
    '## Research & Engineering Experience',
    '- **Sep 2021 – Sep 2026 · Doctoral Researcher, York University:** Rebuilt and tested the compressible flow exfoliation apparatus, varied gas and feed conditions, measured nanosheet recovery and quality, and led molecular simulation of graphene layer separation.',
    '- **Summer 2025 · Visiting Researcher, University of Kassel:** Compared protocols for characterizing exfoliated materials during a three-month Mitacs Globalink placement with Claudia Backes’ group.',
    `- **2025 – 2026 · Lab2Market Fellow, Validate and Launch:** Drew on 40+ customer interviews to identify graphite processing and concrete additives as candidate markets ([Venture](${siteOrigin}/venture)).`,
    '- **PICSSL Equipment:** Contributed code to a laboratory web app for instrument reservations, training, and access checks.',
    '',
    '## Methods in Practice',
    ...cvResearch.flatMap((item) => [
      `### ${sanitize(item.title)}`,
      sanitize(item.text),
      item.url ? `Reference: [${sanitize(item.source)}](${item.url.startsWith('/') ? siteOrigin + item.url : item.url})` : '',
      '',
    ]).filter((line, i, arr) => !(line === '' && arr[i - 1] === '')),
    '## Research Interests',
    interests.map((item) => item.label).join(' · '),
    '',
    '## Education',
    ...quals.flatMap((q) => [
      `### ${sanitize(q.title)}`,
      `- **Location & Dates:** ${[sanitize(q.Location), q.Date].filter(Boolean).join(' · ')}`,
      q.Thesis ? `- **Thesis:** ${sanitize(q.Thesis)}` : '',
      q.Supervisor ? `- **Supervisor:** ${sanitize(q.Supervisor)}` : '',
      '',
    ]).filter(Boolean),
    '## Tools and Techniques',
    ...profileToolGroups(skills).map((g) => `- **${g.title}:** ${g.tools.join(', ')}${g.certification ? ` (${g.certification})` : ''}`),
    '',
    '## Honors & Awards',
    ...awards.map((a) => `- ${sanitize(a.Award)}`),
    '',
    '## Teaching & Earlier Work Experience',
    ...teaching.map((t) => `- ${sanitize(t.Teaching)}`),
    '',
    '## Conferences & Workshops',
    ...conf.map((c) => `- ${sanitize([c.Title, c.Type, c.Location, c.Year].filter(Boolean).join(' · '))}`),
    '',
    '## Selected Papers',
    ...selectedPapers.map((sp) => {
      const citation = papers.find((p) => p.slug === sp.slug);
      return `- [${sanitize(sp.title)}](${siteOrigin}/journal/${sp.slug}/)${citation ? ` (${sanitize(citation.journal)}, ${citation.year})` : ''}: ${sanitize(sp.contribution)}`;
    }),
    '',
    '## Full Publication Record (13 Peer-Reviewed Papers)',
    ...papers.map((p, idx) => `${idx + 1}. [${sanitize(p.title)}](${siteOrigin}/journal/${p.slug}/) — ${sanitize(p.authors.join(', '))}, *${sanitize(p.journal)}* (${p.year}). DOI: ${p.url}`),
  ];
}

function buildVentureSections() {
  return [
    '## Case Overview',
    '- **Title:** Research. Meet the market. (Lab2Market / Inventor to Founder)',
    '- **Entrepreneurial Lead:** Saeed Arabha (turns customer discovery into market choices and pilot plan)',
    '- **Technical Lead:** Reza Rizvi (leads technical development)',
    '- **At a glance:** 40+ customer interviews · 2 candidate markets (graphite/mining & concrete additives) · Proposed six-month pilot validation plan',
    '',
    '## My Role as Entrepreneurial Lead',
    '1. **Listen — Define adoption requirements:** Customers require scale, affordability, consistent quality, and industrial supply volume. Frame the opportunity around usable product specifications and benchmark samples.',
    '2. **Choose — Match the business model:** Producers and additive buyers occupy different places in the value chain. Explore process licensing/advisory for graphite/mining producers and direct 2D additive sales for concrete/composites.',
    '3. **Advance — Build a validation plan:** Sequence partner selection, sample delivery, specification benchmarking, and IP planning over a six-month validation gate.',
    '',
    '## The Production Bottleneck',
    'Why isn’t graphene everywhere? Production constraints become customer performance risks across four barriers:',
    '1. Batch-based production',
    '2. Production cost',
    '3. Variable quality',
    '4. Scale-up uncertainty',
    '',
    '## Customer Discovery (40+ Interviews)',
    'Four recurring requirements emerged across 40+ customer discovery interviews (summaries, not direct quotations):',
    '1. **Scalable production:** Customers need a process that grows with demand while preserving useful material performance.',
    '2. **Affordable cost:** Production economics must fit the target application so buyers can adopt at price parity or value gain.',
    '3. **Consistent quality:** Dependable material specifications and application-level benchmarks are central to qualification.',
    '4. **Industrial volume:** Promising lab results must translate into reliable supply volume for production lines.',
    '**Commercial insight:** Material performance creates interest; reliable production gives a customer a reason to adopt.',
    '',
    '## Technology Response: Compressible Flow Exfoliation (CFE)',
    '- **01 / Input (Bulk layered material):** Start with layered feedstock such as graphite.',
    '- **02 / Process (High-pressure flow):** Compressed gas generates intense shear and aerodynamic drag without heavy chemical oxidation.',
    '- **03 / Output (Exfoliated 2D material):** Thinner sheets for application testing and specification qualification.',
    '',
    '### Batch Exfoliation vs. Continuous CFE Scale-Up Pathway',
    mdTable(
      ['Dimension', 'Conventional batch routes', 'Lab-scale CFE baseline', 'Continuous CFE scale-up target'],
      [
        ['Processing mode', 'Batch wet-chemical or mechanical runs', 'Dry gas-driven nozzle passes with sediment reprocessing', 'Automated platform targeting 24/7 continuous operation'],
        ['Process medium', 'Liquid solvents, surfactants, or oxidizing acids', 'Pressurized gas (compressed air, nitrogen, or helium)', 'Controlled, scalable compressed-gas flow'],
        ['Measured benchmark', 'Requires multi-step washing, drying, and effluent handling', '316 mg graphene from 1 g graphite across 3 passes (31.6% yield); <5% defect target', 'Application-qualified specifications at industrial supply volume'],
        ['Primary adoption risk', 'Batch-to-batch variability and solvent handling cost', 'Manual feeding and throughput ceiling', 'Continuous feed stability, capital cost, and partner qualification'],
      ]
    ),
    '',
    '## Entry-Market Choices & Business Models',
    mdTable(
      ['Market route', 'Target customer', 'Candidate business model', 'Specification focus', 'Key validation gate'],
      [
        ['Graphite & mining', 'Primary graphite and mineral producers', 'Process licensing and technical advisory', 'Higher-value 2D flakes from layered feedstock', 'Feedstock compatibility, process economics, throughput, and integration'],
        ['Concrete & industrial additives', 'Concrete and composite additive buyers', 'Direct sales of qualified 2D materials', 'Consistent dispersion and dosage (monolayer perfection not required)', 'Customer specs, dispersion, dosage performance, and supply price'],
        ['Polymer thermal management', 'Thermal-management component makers', 'Application-qualified material supply', 'Controlled layer thickness, lateral size, and low oxidation', 'Technical and supplier qualification against user thermal targets'],
      ]
    ),
    '',
    '## Pitch Market Scope Estimates (Planning Estimates)',
    '- **TAM ($5.6B+ by 2030):** Wider 2D materials opportunity across energy storage, electronics, aerospace, automotive, and construction.',
    '- **SAM ($2.1B+ by 2030):** High-performance 2D materials in advanced composites, coatings, thermal management, and batteries.',
    '- **SOM ($50M+ by 2027):** Initial entry-market target focused on composites, industrial additives, graphite/mining, and concrete.',
    '*(Note: Planning estimates from the pitch, not realized revenue.)*',
    '',
    '## Industry Validation & Six-Month Pilot Plan',
    'Early partnership work with a public advanced-materials company explores a pilot using industry-relevant graphite. Proposed six-month validation plan:',
    '1. **Confirm the need:** Follow-up interviews to verify performance, pricing, volume, and adoption assumptions.',
    '2. **Choose a pilot partner:** Identify a lead concrete or composites partner with a measurable qualification test.',
    '3. **Deliver material samples:** Supply CFE output for customer evaluation under agreed conditions.',
    '4. **Define and benchmark:** Establish product specifications and compare against commercial alternatives.',
    '5. **Plan IP and the pilot:** Formalize intellectual property protection and a structured industrial pilot.',
    '',
    '## Longer-Term Scale-Up Roadmap',
    '- **Baseline in pitch:** Lab-scale + manual operation -> **Next step:** Automated platform -> **Long-term goal:** 24/7 continuous production.',
    '- **Proposed I2F scale-up ask:** $2.5M tied to automation, capacity expansion, and industrial pilot milestones.',
    '',
    '## Underlying Research & Contact',
    `- [R&D Portfolio: CFE apparatus & recovery metrics](${siteOrigin}/R&D-Portfolio)`,
    `- [Academic CV & Research Profile](${siteOrigin}/AcademicCV)`,
    `- [Meet Graphene: Production routes & 2D materials](${siteOrigin}/Graphene)`,
    `- [2D Materials Metrology: Raman, XPS & UV–Vis](${siteOrigin}/metrology)`,
    `- [${sanitize(papers[0].title)}](${siteOrigin}/journal/${papers[0].slug}/)`,
    `- [${sanitize(papers[1].title)}](${siteOrigin}/journal/${papers[1].slug}/)`,
    '- Contact: Arabha@Yorku.ca',
  ];
}

function buildGrapheneSections() {
  const sections = [];
  sections.push('## Overview', grapheneArticle.intro, '');
  sections.push('## Measured Properties (Monolayer Graphene)');
  for (const m of grapheneArticle.measurements) {
    sections.push(`- **${m.value} — ${m.label}:** ${m.detail}`);
  }
  sections.push('');
  sections.push('## Production Routes Compared');
  if (grapheneArticle.productionComparison) {
    sections.push(mdObjectTable(grapheneArticle.productionComparison), '');
  } else {
    const tableRows = [
      ['Mechanical exfoliation', 'Adhesive tape cleavage', 'Research monolayers', 'Very low throughput'],
      ['Liquid-phase exfoliation (LPE)', 'Ultrasonic cavitation in solvent', 'Dispersed inks & coatings', 'Solvent residue; broad flake distribution'],
      ['Oxidation–reduction (GO / rGO)', 'Chemical oxidation & reduction', 'Composites & barrier films', 'Residual oxygen & lattice defects'],
      ['Chemical vapour deposition (CVD)', 'Gas-phase surface growth on catalyst', 'Continuous electronic films', 'Transfer defects & substrate cost'],
      ['Compressible-flow exfoliation (CFE)', 'High-speed dry gas shear in nozzle', 'Bulk 2D powders (graphene, h-BN, MoS2)', 'Quality depends on nozzle & gas conditions'],
    ];
    sections.push(mdTable(['Route', 'Mechanism', 'Primary output', 'Key trade-off'], tableRows), '');
  }
  if (grapheneArticle.familyComparison) {
    sections.push(`## ${grapheneArticle.familyComparison.title}`, grapheneArticle.familyComparison.intro, mdObjectTable(grapheneArticle.familyComparison), '');
  }
  for (const row of grapheneArticle.methods) {
    sections.push(`### ${row[0]}`, `${row[1]} ${row[2]}`, '');
  }
  for (const s of grapheneArticle.sections) {
    sections.push(`## ${s.number ? `${s.number}. ` : ''}${s.title}`, ...s.paragraphs, '');
    const diags = grapheneArticle.diagrams.filter((d) => d.chapter === s.id);
    for (const d of diags) {
      sections.push(`### Diagram: ${d.title}`, d.caption);
      for (const st of d.steps || []) {
        sections.push(`- **${st.title}:** ${st.text}${st.result ? ` (${st.result})` : ''}`);
      }
      sections.push(d.takeaway, '');
    }
    const figs = grapheneArticle.literatureFigures.filter((f) => f.chapter === s.id);
    for (const f of figs) {
      sections.push(`### Published Figure: ${f.title}`, f.caption, f.reading, `Credit: ${f.credit} (${f.url})`, '');
    }
  }
  sections.push('## Graphene Applications');
  for (const app of grapheneArticle.applications) {
    sections.push(
      `### ${app.title}`,
      app.text,
      `- **Form:** ${app.form}`,
      `- **Contribution:** ${app.contribution}`,
      `- **Challenge:** ${app.challenge}`,
      ''
    );
  }
  sections.push('## Beyond Graphene (Related 2D Materials)');
  for (const b of grapheneArticle.beyondGraphene) {
    sections.push(`- **${b.name} (${b.formula}):** ${b.text} (${b.legend})`);
  }
  sections.push('');
  sections.push('## Key Takeaways', ...grapheneArticle.takeaways.map((t) => `- ${t}`), '');
  sections.push('## Common Questions');
  for (const q of grapheneArticle.faq) {
    sections.push(`### ${q.question}`, q.answer, '');
  }
  sections.push('## Sources & Related Site Guides');
  for (const src of grapheneArticle.sources) {
    sections.push(`- [${src.label}](${src.url})`);
  }
  sections.push(
    `- [R&D Portfolio: Compressible Flow Exfoliation](${siteOrigin}/R&D-Portfolio)`,
    `- [2D Materials Metrology Guide](${siteOrigin}/metrology)`,
    `- [Atomic Simulation & MD Guide](${siteOrigin}/simulate-atoms)`,
    `- [Venture Commercialization Case](${siteOrigin}/venture)`,
    `- [The Journal](${siteOrigin}/journal/)`
  );
  return sections;
}

function buildMetrologySections() {
  const sections = [];
  sections.push('## Overview', metrologyArticle.intro, '');
  sections.push(
    '## Instrument Selection Matrix',
    metrologyArticle.instrumentSelectionMatrix
      ? mdObjectTable(metrologyArticle.instrumentSelectionMatrix)
      : mdTable(
          ['Instrument', 'Measured Signal', 'Thesis Role & Metrics', 'Boundary / Limitation'],
          [
            ['UV–Vis', 'Optical attenuation', '300 nm h-BN (ε=1804), 600 nm graphene (ε=1282), 672 nm MoS2 (ε=1541)', 'Mixes absorption & scattering; dry-mass calibration required'],
            ['TEM / HRTEM', 'Transmitted electrons', 'Graphene 0.404 µm², MoS2 0.234 µm², h-BN 2.84 aspect ratio', 'Small grid area; brightness does not count exact layers'],
            ['AFM', 'Cantilever tip height', 'Single-flake thickness step height (complementary scope)', 'Solvent residue & tip convolution inflate apparent height'],
            ['SEM', 'Secondary electrons', 'Micron-scale dispersion & clumping (complementary scope)', 'Surface charging on insulating h-BN; no layer count'],
            ['XPS', 'Photoelectron binding energy', 'Python Shirley fitting: C 1s, B–N, 2H Mo–S preserved', 'Overlapping peaks; sensitive to post-processing air exposure'],
            ['Raman', 'Inelastic phonon shifts', 'Graphene 2D 73–79 cm⁻¹, h-BN E2g ~1367 cm⁻¹, MoS2 Δ 26.21→23.51 cm⁻¹', 'Strain, doping, edges shift peaks; TERS/PL outside standard setup'],
          ]
        ),
    metrologyArticle.scopeBoundaries
      ? `*${metrologyArticle.scopeBoundaries.title}:* ${metrologyArticle.scopeBoundaries.text}`
      : '*Scope note: Optical photoluminescence (PL), tip-enhanced Raman spectroscopy (TERS), and 4D-STEM mapping provide additional sub-diffraction or band-structure views beyond this six-instrument thesis workflow.*',
    ''
  );
  for (const s of metrologyArticle.sections) {
    sections.push(`## ${s.number ? `${s.number}. ` : ''}${s.title}`, ...s.paragraphs);
    if (s.resultParagraphs?.length) {
      sections.push('### Thesis Results', ...s.resultParagraphs);
    }
    if (s.technicalDetails?.length) {
      sections.push('### Technical Details', ...s.technicalDetails);
    }
    if (s.spatialNote) sections.push(s.spatialNote);
    sections.push('');
  }
  sections.push('## Measured MoS₂ Raman Peak Separation (Table 7.13)');
  sections.push(
    mdTable(
      ['Sample', 'A₁g − E₂g¹ Separation (cm⁻¹)'],
      metrologyArticle.results[0].data.map((d) => [d.sample, String(d.value)])
    ),
    metrologyArticle.results[0].interpretation,
    ''
  );
  sections.push('## UV–Vis Calibration Curves (Beer–Lambert)');
  sections.push(
    mdTable(
      ['Material', 'Wavelength (nm)', 'Extinction Coefficient ε (L g⁻¹ m⁻¹)', 'Linear Max Absorbance'],
      metrologyArticle.calibrationCurves.map((c) => [c.label, String(c.wavelength), String(c.epsilon), String(c.linearMax)])
    ),
    ''
  );
  sections.push('## Multi-Material Evidence Matrix');
  sections.push(
    mdTable(
      ['Material', 'Yield / UV–Vis', 'TEM Morphology', 'XPS Chemistry', 'Raman Vibrations', 'Open Questions'],
      metrologyArticle.evidenceMatrix.map((row) => [
        row.material,
        row.yield,
        row.morphology,
        row.chemistry,
        row.vibrations,
        row.openQuestions,
      ])
    ),
    ''
  );
  sections.push('## Conclusion & Key Takeaways', metrologyArticle.conclusion, ...metrologyArticle.takeaways.map((t) => `- ${t}`), '');
  sections.push('## Sources & Related Guides');
  for (const src of metrologyArticle.sources) {
    sections.push(src.url ? `- [${src.title}](${src.url})` : `- ${src.title} — ${src.detail}`);
  }
  sections.push(
    `- [R&D Portfolio](${siteOrigin}/R&D-Portfolio)`,
    `- [Meet Graphene](${siteOrigin}/Graphene)`,
    `- [Gas Dynamics in CFE (2026)](${siteOrigin}/journal/compressible-flow-exfoliation-of-two-dimensional-nanomaterials-insights-into-layer-separation-in/)`
  );
  return sections;
}

function buildNanofluidsSections() {
  const sections = [];
  sections.push('## Overview', nanofluidsArticle.intro, '');
  for (const s of nanofluidsArticle.sections) {
    sections.push(`## ${s.title}`, ...s.paragraphs);
    if (s.figure) sections.push(`*Figure (${s.figure.source}):* ${s.figure.title} — ${s.figure.reading}`);
    if (s.journalLink) sections.push(`- Related story: [${s.journalLink[0]}](${siteOrigin}${s.journalLink[1]})`);
    if (s.link) sections.push(`- Reference: [${s.link[0]}](${s.link[1]})`);
    sections.push('');
  }
  sections.push('## Viscosity Model Comparison (2.5% Ag–Water)');
  sections.push(
    mdTable(
      ['Model', 'Basis', 'Relative Viscosity', 'Increase'],
      nanofluidsArticle.viscosityContrast.map((v) => [v.label, v.sublabel, String(v.ratio), v.increase])
    ),
    ''
  );
  sections.push('## Silver–Water Radial Thermal Pulse Shells');
  sections.push(
    mdTable(
      ['Shell Radius (nm)', 'Peak Temperature (K)', 'Peak Arrival Time (ps)'],
      nanofluidsArticle.thermalPulseShells.map((r) => [String(r.r), String(r.peakK), String(r.peakPs)])
    ),
    ''
  );
  const ec = nanofluidsArticle.electrostaticsComparison;
  sections.push(
    '## TiO₂–Water Interfacial Conductance: Electrostatics Effect',
    `- **${ec.ljCoulomb.label}:** ${ec.ljCoulomb.conductance} ${ec.ljCoulomb.unit} (cools to ~${ec.ljCoulomb.tempAt40ps} K by 40 ps)`,
    `- **${ec.ljOnly.label}:** ${ec.ljOnly.conductance} ${ec.ljOnly.unit} (still ~${ec.ljOnly.tempAt40ps} K at 40 ps — ${ec.ratioLabel} reduction)`,
    ''
  );
  sections.push('## Three-Study Synthesis');
  for (const st of nanofluidsArticle.studiesSummary) {
    sections.push(
      `### ${st.title} (${st.year} · ${st.system})`,
      `- **Headline result:** ${st.headline}`,
      `- **Summary:** ${st.summary}`,
      `- **Open boundary:** ${st.openLimit}`,
      `- **Links:** [Research story](${siteOrigin}${st.journalHref}) · [Published paper](${st.paperUrl})`,
      ''
    );
  }
  sections.push('## Key Takeaways & Conclusion', ...nanofluidsArticle.takeaways.map((t) => `- ${t}`), '', nanofluidsArticle.conclusion, '');
  sections.push('## Sources & Related Guides');
  for (const src of nanofluidsArticle.sources) {
    sections.push(`- [${src.title}](${src.url})`);
  }
  sections.push(
    `- [Atomic Simulation & MD Guide](${siteOrigin}/simulate-atoms)`,
    `- [R&D Portfolio](${siteOrigin}/R&D-Portfolio)`,
    `- [The Journal](${siteOrigin}/journal/)`
  );
  return sections;
}

function buildAtomsSections() {
  const sections = [];
  sections.push('## Overview', atomsArticle.intro, '');
  sections.push('## Interactive Teaching Explorers (Water, Solid Vacancy, Compressed Gas)');
  for (const ex of atomsArticle.simulationExamples) {
    sections.push(
      `### ${ex.label}: ${ex.subtitle}`,
      ex.explanation,
      `**What is measured:** ${ex.measure}`,
      `**Boundary:** ${ex.boundary}`,
      ''
    );
  }
  for (const s of atomsArticle.sections) {
    sections.push(`## ${s.number ? `${s.number}. ` : ''}${s.title}`, ...s.paragraphs, '');
  }
  const ws = atomsArticle.waterStudy;
  sections.push(
    `## ${ws.title}`,
    ws.intro,
    ws.result,
    ws.check,
    ...ws.metrics.map((m) => `- **${m.label} (${m.value}):** ${m.detail}`),
    `- [Read the Ag–water heat-transfer journal story](${siteOrigin}/journal/${ws.slug}/) · [Published paper (DOI)](${ws.url}) · [Nanofluids guide](${siteOrigin}/nanofluids)`,
    ''
  );
  sections.push('## Published 2D & Interface Molecular Dynamics Studies', atomsArticle.grapheneBridge, '');
  for (const r of atomsArticle.research) {
    sections.push(
      ...[
        `### ${r.title} (${r.tabLabel})`,
        r.problem,
        r.text,
        r.implication,
        ...(r.metrics || []).map((m) => `- **${m.label} (${m.value}):** ${m.detail}`),
        r.slug ? `- [Read the journal story: ${r.paperTitle}](${siteOrigin}/journal/${r.slug}/)` : '',
        `- [Published paper](${r.url})`,
        '',
      ].filter((line, idx, arr) => !(line === '' && idx < arr.length - 1 && arr[idx + 1] === '') && (line !== '' || idx === arr.length - 1))
    );
  }
  sections.push(
    '## MLIP vs. Classical Force Fields & Thermal Transport Methods',
    atomsArticle.potentialComparison
      ? mdObjectTable(atomsArticle.potentialComparison)
      : mdTable(
          ['Method / Potential', 'Strengths', 'Limitations & Validation'],
          [
            ['Classical Force Fields (LJ, Tersoff)', 'Fast scaling to large boxes and nanosecond trajectories', 'Empirical fitting may miss bond breaking or vacancy failure (e.g., C2N 2% vacancies)'],
            ['Machine-Learning Potentials (MLIP / MTP)', 'Near-DFT accuracy on phonons and stress–strain at MD speed', 'Extrapolation beyond AIMD training set requires active validation'],
          ]
        ),
    ''
  );
  if (atomsArticle.thermalMethods) {
    sections.push(`### ${atomsArticle.thermalMethods.title}`);
    for (const c of atomsArticle.thermalMethods.cards) {
      sections.push(`- **${c.title} (${c.kicker}):** ${c.text}`);
    }
    sections.push('');
  }
  sections.push('## Simulation Software Toolbox');
  for (const t of atomsArticle.software) {
    sections.push(`- **${t.name} (${t.role}):** ${t.text} ${t.detail} ([Documentation](${t.url}))`);
  }
  sections.push('', '## Technical Reference Notes');
  for (const ts of atomsArticle.technicalSections || []) {
    sections.push(`### ${ts.title}`, ...ts.paragraphs, '');
  }
  sections.push('## Key Takeaways', ...atomsArticle.takeaways.map((t) => `- ${t}`), '');
  sections.push('## Common Questions');
  for (const q of atomsArticle.faq) {
    sections.push(`### ${q.question}`, q.answer, '');
  }
  sections.push('## Sources & Related Guides');
  for (const src of atomsArticle.sources) {
    sections.push(`- [${src.label}](${src.url})`);
  }
  sections.push(
    `- [Nanofluids & Interfacial Heat Transfer](${siteOrigin}/nanofluids)`,
    `- [Meet Graphene](${siteOrigin}/Graphene)`,
    `- [R&D Portfolio](${siteOrigin}/R&D-Portfolio)`
  );
  return sections;
}

function buildJournalIndexSections() {
  return [
    `## [${opticalSensor.title}](${siteOrigin}${opticalSensor.path})`,
    opticalSensor.label,
    opticalSensor.summary,
    '',
    '## Publication Archive (2018–2026)',
    `Plain-language research stories, figures, and quantitative evidence behind ${papers.length} peer-reviewed publications by Saeed Arabha and collaborators.`,
    '',
    ...papers.flatMap((p, idx) => [
      `### ${idx + 1}. [${sanitize(p.title)}](${siteOrigin}/journal/${p.slug}/)`,
      `- **Topic:** ${p.topic} · **Journal:** ${sanitize(p.journal)} · **Published:** ${p.publishedDate || p.year}`,
      `- **Authors:** ${sanitize(p.authors.join(', '))}`,
      `- **DOI:** ${p.url}`,
      `- **Summary:** ${sanitize(p.summary)}`,
      '',
    ]),
    '## Related Guides',
    `- [R&D Portfolio](${siteOrigin}/R&D-Portfolio)`,
    `- [Meet Graphene](${siteOrigin}/Graphene)`,
    `- [2D Materials Metrology](${siteOrigin}/metrology)`,
    `- [Nanofluids & Interfacial Heat Transfer](${siteOrigin}/nanofluids)`,
    `- [Atomic Simulation](${siteOrigin}/simulate-atoms)`,
  ];
}

function buildPrivacySections() {
  return [
    '## Overview',
    'This website (https://www.saeedarabha.com) is the personal academic, research, and R&D portfolio of Saeed Arabha. It does not operate user accounts, login forms, advertising networks, or third-party data resale.',
    '',
    '## Google Analytics 4 (G-F5P7NKYSF4)',
    'Public pages use Google Analytics 4 (measurement ID G-F5P7NKYSF4) to measure aggregated traffic, referral sources, and page usage trends. Visitors can restrict or opt out of analytics cookies through browser privacy settings or the Google Analytics Opt-out Browser Add-on.',
    '',
    '## Vercel Speed Insights',
    'The site uses Vercel Speed Insights (@vercel/speed-insights) to collect anonymous Core Web Vitals performance telemetry (LCP, INP, CLS) to diagnose rendering performance without tracking individual user identities.',
    '',
    '## External Links & Direct Correspondence',
    'External links to Google Scholar, ORCID, LinkedIn, ResearchGate, GitHub, YorkSpace, publisher DOIs, and optional scheduling pages are governed by those external platforms. Inquiries sent to Arabha@Yorku.ca are used solely to reply to research or engineering correspondence.',
    '',
    '## Contact',
    '- Email: Arabha@Yorku.ca',
    `- [Home](${siteOrigin}/)`,
  ];
}

export const coreMarkdownRoutes = {
  '/': {
    title: routeSeo['/'].title,
    summary: routeSeo['/'].description,
    sections: buildHomeSections(),
  },
  '/R&D-Portfolio': {
    title: routeSeo['/R&D-Portfolio'].title,
    summary: routeSeo['/R&D-Portfolio'].description,
    sections: buildPortfolioSections(),
  },
  [researchProfile.href]: {
    title: routeSeo['/AcademicCV'].title,
    summary: routeSeo['/AcademicCV'].description,
    sections: buildAcademicCvSections(),
  },
  '/venture': {
    title: routeSeo['/venture'].title,
    summary: routeSeo['/venture'].description,
    sections: buildVentureSections(),
  },
  '/Graphene': {
    title: routeSeo['/Graphene'].title,
    summary: routeSeo['/Graphene'].description,
    sections: buildGrapheneSections(),
  },
  '/metrology': {
    title: routeSeo['/metrology'].title,
    summary: routeSeo['/metrology'].description,
    sections: buildMetrologySections(),
  },
  '/simulate-atoms': {
    title: routeSeo['/simulate-atoms'].title,
    summary: routeSeo['/simulate-atoms'].description,
    sections: buildAtomsSections(),
  },
  '/nanofluids': {
    title: routeSeo['/nanofluids'].title,
    summary: routeSeo['/nanofluids'].description,
    sections: buildNanofluidsSections(),
  },
  [opticalSensor.path]: {
    title: opticalSensor.title,
    summary: opticalSensor.summary,
    sections: [
      '## How the mirror senses motion',
      'In the proposed cycle, a camera observes the alignment beacon for five seconds. The beacon then switches off for 55 seconds. During that interval the controller must estimate the mirror angle from electrical measurements.',
      'A laser writes conductive graphene traces on a polyimide strip backed by silicone. When current heats the strip, the layers expand by different amounts and the mirror tilts. Both temperature and bending change the electrical resistance. A reference trace and separate calibration tests help distinguish the two effects.',
      '## What the simulations show',
      'The interactive study compares eight designs. Adjust the mirror tilt to see how much light enters the fibre, then explore how silicone creep, air currents and humidity affect alignment. The final design alternates heating and sensing 200 times per second.',
      'Across 25 paired simulations, thermal effects alone give 96.71% projected coupling. Combining vibration, airflow and humidity lowers the estimate to 94.59%, just below the 95% target. These are predictions before physical testing.',
      '## What’s next?',
      'The results are model predictions. The next steps are to fabricate the strip, calibrate its resistance and compare its estimate of mirror motion with a camera measurement on a red-laser bench. Fibre coupling at 1550 nm requires a separate optical test.',
      `[Interactive figures](${siteOrigin}${opticalSensor.path})`,
      `[Research Journal](${siteOrigin}/journal/)`,
    ],
  },
  '/journal/': {
    title: routeSeo['/journal/'].title,
    summary: routeSeo['/journal/'].description,
    sections: buildJournalIndexSections(),
  },
  '/privacy': {
    title: routeSeo['/privacy'].title,
    summary: routeSeo['/privacy'].description,
    sections: buildPrivacySections(),
  },
};

export const journalPaperRoutes = Object.fromEntries(
  papers.map((paper) => [
    paper.slug,
    {
      year: paper.year,
      publishedDate: paper.publishedDate || String(paper.year),
      title: paper.title,
      seoTitle: journalSeoBySlug[paper.slug]?.title || `${paper.title} | Journal`,
      seoDescription: journalSeoBySlug[paper.slug]?.description || paper.summary,
      paper,
    },
  ])
);

export function renderJournalPaperMarkdown(slug) {
  const entry = journalPaperRoutes[slug];
  if (!entry) return null;
  const { paper } = entry;
  const url = `${siteOrigin}/journal/${slug}/`;
  const fallbackGuides = clusterGuideLinks[paper.topic] || clusterGuideLinks['Computational materials'];
  const pillarLinks = [paper.parentPillar, paper.secondaryPillar]
    .filter(Boolean)
    .map((p) => [`[${p.label}](${siteOrigin}${p.to})`, sanitize(paper.topic)]);
  const guides = pillarLinks.length > 0 ? pillarLinks : fallbackGuides;
  const siblings = Array.isArray(paper.relatedSlugs) && paper.relatedSlugs.length > 0
    ? paper.relatedSlugs.map((s) => papers.find((p) => p.slug === s)).filter(Boolean)
    : getSiblingPapers(paper);

  const lines = [
    `# ${sanitize(paper.editorial?.headline || paper.title)}`,
    '',
    `Canonical URL: ${url}`,
    `Full Paper Title: ${sanitize(paper.title)}`,
    `Authors: ${sanitize(paper.authors.join(', '))}`,
    `Journal: ${sanitize(paper.journal)}`,
    `Published: ${paper.publishedDateLabel || paper.publishedDate || paper.year}${paper.volumeYearNote ? ` (${paper.volumeYearNote})` : ''}`,
    `Topic Cluster: ${paper.topic}`,
    `DOI / Publisher Link: ${paper.url}`,
    '',
    sanitize(paper.editorial?.standfirst || paper.summary),
    '',
    `## ${sanitize(paper.editorial?.openingTitle || 'Research context')}`,
    sanitize(paper.story.context),
    '',
    sanitize(paper.story.question),
    paper.editorial?.bridge ? `\n${sanitize(paper.editorial.bridge)}` : '',
    '',
    `## ${sanitize(paper.editorial?.methodsTitle || 'Approach')}`,
    sanitize(paper.story.approach),
    paper.editorial?.methodNote ? `\n${sanitize(paper.editorial.methodNote)}` : '',
    '',
    '## Key Findings',
    ...paper.story.results.flatMap((r) => [
      `### ${sanitize(r.label)}${r.value ? `: ${sanitize(r.value)}` : ''}`,
      sanitize(r.detail),
      '',
    ]),
  ];

  if (paper.editorial?.scenes?.length) {
    lines.push('## Interpretation & Context');
    for (const sc of paper.editorial.scenes) {
      lines.push(`- **${sanitize(sc.title)}:** ${sanitize(sc.explanation)}`);
    }
    lines.push('');
  }

  if (paper.editorial?.publisherPreview?.length) {
    lines.push('## Quantitative Notes from Published Abstract');
    for (const note of paper.editorial.publisherPreview) {
      lines.push(`- ${sanitize(note)}`);
    }
    lines.push('');
  }

  if (paper.figures?.length) {
    lines.push('## Figures');
    for (const fig of paper.figures) {
      lines.push(`- **${fig.source}:** ${sanitize(fig.caption)} ${fig.reading ? sanitize(fig.reading) : ''} (${siteOrigin}${fig.src})`);
    }
    lines.push('');
  }

  if (paper.tables?.length) {
    lines.push('## Evidence Tables');
    for (const tbl of paper.tables) {
      lines.push(`### ${sanitize(tbl.title)}`, mdTable(tbl.columns, tbl.rows));
      if (tbl.source || tbl.note) {
        lines.push(`*${sanitize([tbl.source, tbl.note].filter(Boolean).join(' — '))}*`);
      }
      lines.push('');
    }
  }

  lines.push(
    `## ${sanitize(paper.editorial?.endingTitle || 'What this means')}`,
    sanitize(paper.story.takeaway),
    paper.editorial?.endingNote ? `\n${sanitize(paper.editorial.endingNote)}` : '',
    '',
    '## Related Guides & Companion Studies',
    ...guides.map(([linkMd, desc]) => `- ${linkMd}: ${desc}`),
    ...siblings.map((sib) => `- Companion study: [${sanitize(sib.title)} (${sib.year})](${siteOrigin}/journal/${sib.slug}/)`),
    ...(papers.slice(0, 2).some((item) => item.slug === slug)
      ? [`- [Commercialization Case Study: Venture](${siteOrigin}/venture)`]
      : []),
    `- [All Journal Publications](${siteOrigin}/journal/)`,
    ''
  );

  return lines.filter((line, idx, arr) => !(line === '' && arr[idx - 1] === '')).join('\n');
}
