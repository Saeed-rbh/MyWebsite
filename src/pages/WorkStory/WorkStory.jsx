import React, { useEffect, useRef, useState } from "react";
import { researchProfile } from "../../data/homeResume.mjs";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import {
  TbCube,
  TbArrowUpRight,
  TbHexagon,
  TbMail,
  TbMicroscope,
  TbNetwork,
} from "react-icons/tb";
import usePageReveals from "../../components/SiteMotion/usePageReveals";
import SEO from "../../components/SEO/SEO";
import { routeSeo } from "../../data/siteSeo.mjs";
import styles from "./WorkStory.module.css";

// Unique custom SVG icon components for each controlled variable
const PressureIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M4 18a8 8 0 1 1 16 0" />
    <circle cx="12" cy="18" r="1.5" />
    <line className={styles.gaugeNeedle} x1="12" y1="18" x2="16" y2="10" />
    <path d="M12 4v2" />
    <path d="M6 8l1.5 1.5" />
    <path d="M18 8l-1.5 1.5" />
  </svg>
);

const GasIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
    {/* Particle 1: Argon (Heavy monoatomic) */}
    <circle className={styles.particleAr} cx="6" cy="15" r="2.2" />
    <path className={styles.particleArPath} d="M6 15l4.5-3" strokeDasharray="3 3" />

    {/* Particle 2: Nitrogen (Diatomic molecule) */}
    <g className={styles.particleN2}>
      <circle cx="11.5" cy="7.5" r="1.5" />
      <circle cx="14" cy="9" r="1.5" />
      <line x1="11.5" y1="7.5" x2="14" y2="9" />
    </g>

    {/* Particle 3: Helium (Light monoatomic) */}
    <circle className={styles.particleHe1} cx="17.5" cy="15.5" r="1.2" />
    <path className={styles.particleHe1Path} d="M17.5 15.5l-3.5-4.5" strokeDasharray="2 2" />

    {/* Particle 4: Small Helium atom */}
    <circle className={styles.particleHe2} cx="18.5" cy="6.5" r="1" />

    {/* Collision dynamics / thermal energy indicator */}
    <path className={styles.particleCollision} d="M12.5 12l-1.5-1.5M12.5 12l1.5 1.5M12.5 12l1.5-1.5M12.5 12l-1.5 1.5" opacity="0.6" />

    {/* Thermal dispersion wave */}
    <path className={styles.gasWave} d="M3 6c4-2.5 9-2.5 13 0" opacity="0.5" />

    {/* Small ambient gas particles/dots that float around */}
    <circle className={`${styles.ambientDot} ${styles.ad1}`} cx="4" cy="8" r="0.6" />
    <circle className={`${styles.ambientDot} ${styles.ad2}`} cx="8" cy="4.5" r="0.5" />
    <circle className={`${styles.ambientDot} ${styles.ad3}`} cx="10.5" cy="17" r="0.6" />
    <circle className={`${styles.ambientDot} ${styles.ad4}`} cx="14" cy="13.5" r="0.5" />
    <circle className={`${styles.ambientDot} ${styles.ad5}`} cx="20.5" cy="11" r="0.6" />
    <circle className={`${styles.ambientDot} ${styles.ad6}`} cx="15.5" cy="4" r="0.5" />
    <circle className={`${styles.ambientDot} ${styles.ad7}`} cx="21" cy="16.5" r="0.6" />
    <circle className={`${styles.ambientDot} ${styles.ad8}`} cx="7" cy="10" r="0.5" />
  </svg>
);

const ThermalIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path className={styles.flame} d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
  </svg>
);

const NozzleIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path className={styles.nozzleWave1} d="M15 10c0.8 1 0.8 3 0 4" />
    <path className={styles.nozzleWave2} d="M18 8c1.2 1.5 1.2 4.5 0 6" />
    <path d="M2 6c3 0 5 4 10 4s7-4 10-4" />
    <path d="M2 18c3 0 5-4 10-4s7 4 10 4" />
    <line className={styles.nozzleFlow} x1="2" y1="12" x2="22" y2="12" strokeDasharray="3 3" opacity="0.6" />
  </svg>
);

const FlowIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path className={styles.flowStream1} d="M2 6h8c3 0 4 3 6 3h6" />
    <path className={styles.flowStream2} d="M2 12h5c2 0 3 2 5 2h3c2 0 3-4 5-4h2" />
    <path className={styles.flowStream3} d="M2 18h10c3 0 4-3 6-3h6" />
  </svg>
);

const FeedstockIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path className={styles.feedstockTop} d="M12 3L20 7L12 11L4 7L12 3Z" />
    <path className={styles.feedstockMid} d="M4 12L12 16L20 12" />
    <path className={styles.feedstockBot} d="M4 17L12 21L20 17" />
    <line className={styles.feedstockLine} x1="12" y1="7" x2="12" y2="14" strokeDasharray="2 2" />
  </svg>
);

const RecoveryIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path className={styles.recoveryArrow1} d="M4.05 11a8 8 0 0 1 7.95-7 8 8 0 0 1 6.08 2.78L20 8M20 4v4h-4" />
    <path className={styles.recoveryArrow2} d="M19.95 13a8 8 0 0 1-7.95 7 8 8 0 0 1-6.08-2.78L4 16M4 20v-4h4" />
  </svg>
);

const QualityIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <circle className={styles.qualityCircle} cx="12" cy="12" r="9" />
    <path className={styles.qualityCheck} d="M9 12l2 2 4-4" />
  </svg>
);

const chain = [
  "2D Nanomaterials",
  "Process Scale-Up",
  "Metrology & Characterization",
  "Nanoscale Thermal Transport",
  "Computational Modeling",
];

const approachOrbitSteps = [
  {
    number: "01",
    title: "Materials & Processes",
    detail: "Scalable materials and process development.",
    Icon: TbNetwork,
  },
  {
    number: "02",
    title: "Measurement & Metrology",
    detail: "Precision characterization and accuracy.",
    Icon: TbMicroscope,
  },
  {
    number: "03",
    title: "Modeling & Insights",
    detail: "Predict and optimize with computational models.",
    Icon: TbCube,
  },
];

const navItems = [
  { id: "gap", label: "Gap" },
  { id: "process", label: "CFE" },
  { id: "evidence", label: "Proof" },
  { id: "modeling", label: "Product" },
  { id: "materials", label: "Materials" },
  { id: "industry", label: "Value" },
  { id: "approach", label: "Approach" },
];

const processSteps = [
  { id: "precursor", title: "Precursor", detail: "Layered feedstock enters as a powder, preserving the chemistry while preparing it for mechanical separation." },
  { id: "gas", title: "Pressurization", detail: "Compressed nitrogen or argon becomes the process medium, replacing solvent-heavy exfoliation routes." },
  { id: "heated", title: "Heating", detail: "Temperature sets gas density, viscosity, and momentum transfer before the powder reaches the nozzle." },
  { id: "nozzle", title: "Acceleration", detail: "The gas-powder stream is driven through a controlled restriction where velocity and pressure gradients rise sharply." },
  { id: "exfoliation", title: "Exfoliation", detail: "Shear, impact, and rapid expansion separate stacked crystals into usable nanosheet populations." },
  { id: "characterization", title: "METROLOGY", tone: "metrology", detail: "Metrology closes the loop by checking layer count, lateral size, morphology, and defect density." },
];

const variables = [
  { label: "Pressure ratio", Icon: PressureIcon },
  { label: "Gas identity", Icon: GasIcon },
  { label: "Thermal state", Icon: ThermalIcon },
  { label: "Nozzle geometry", Icon: NozzleIcon },
  { label: "Flow regime", Icon: FlowIcon },
  { label: "Feedstock", Icon: FeedstockIcon },
  { label: "Recovery path", Icon: RecoveryIcon },
  { label: "Quality window", Icon: QualityIcon },
];

const characterization = [
  {
    id: "uv-vis",
    name: "UV",
    proof: "Optical response",
    detail: "Batch consistency via excitonic absorption peaks.",
  },
  {
    id: "sem",
    name: "SEM",
    proof: "Surface morphology",
    detail: "Flake population, particle distribution, and agglomeration checks.",
  },
  {
    id: "tem",
    name: "TEM",
    proof: "Lattice structure",
    detail: "Layer contrast, nanosheet edges, and crystalline domains.",
  },
  {
    id: "raman",
    name: "RAMAN",
    proof: "Structural signature",
    detail: "D/G band ratio, layer fingerprinting, defect density analysis.",
  },
  {
    id: "xps",
    name: "XPS",
    proof: "Chemical composition",
    detail: "C1s dominance, minimal oxygen, non-oxidative proof.",
  },
  {
    id: "afm",
    name: "AFM",
    proof: "Topography",
    detail: "Sub-3nm flakes, 1-10 layers, high-resolution height mapping.",
  }
];

const valueScholarships = [
  { name: "Mitacs Globalink", place: "Germany", amount: "$6K" },
  { name: "Lab2Market Validate", place: "Canada", amount: "$10K" },
  { name: "Lab2Market Launch", place: "Canada", amount: "$10K" },
  { name: "Inventor 2 Founder", place: "Canada", amount: "$10K" },
];
const productQualityMetrics = [
  {
    id: "layers",
    value: "15-20 Layers",
    label: "Layer & Thickness",
    detail: "An optimal balance of performance and processability.",
  },
  {
    id: "defect",
    value: "<5% Defect",
    label: "Defect",
    detail: "Reliable performance in application-ready flakes.",
  },
  {
    id: "lateral-size",
    value: "400-600 nm",
    label: "Lateral size",
    detail: "A consistent size range for 2D material usability.",
  },
  {
    id: "oxidation",
    value: "<10% Oxidation",
    label: "Chemistry",
    detail: "Low oxygen content for high performance and stability.",
  },
];

const exfoliatedMaterialSamples = [
  {
    id: "hbn",
    name: "h-BN",
    concentration: "0.21",
    image: `${import.meta.env.BASE_URL}rnd-materials/hbn-vial.webp`,
    width: 512,
    height: 1024,
    alt: "Pale h-BN dispersion vial with pink laser scattering",
  },
  {
    id: "graphene",
    name: "Graphene",
    concentration: "0.15",
    image: `${import.meta.env.BASE_URL}rnd-materials/graphene-vial.webp`,
    width: 329,
    height: 837,
    alt: "Dark graphene dispersion vial with red laser scattering",
  },
  {
    id: "mos2",
    name: "MoS2",
    concentration: "0.18",
    image: `${import.meta.env.BASE_URL}rnd-materials/mos2-vial.webp`,
    width: 329,
    height: 837,
    alt: "Dark MoS2 dispersion vial with red laser scattering",
  },
];

const researchHighlightPillars = [
  {
    id: "cfe-process",
    eyebrow: "01 / Process Control",
    title: "Compressible Flow Exfoliation & Yield",
    points: [
      "Three-pass graphene recovery: Reprocessing settled graphite sediment across three compressed-air passes recovered 316 mg of exfoliated graphene from 1 g of starting graphite (31.6% cumulative yield).",
      "Centrifugation size and concentration tuning (MoS₂): Stepping speed from 1,500 to 4,500 rpm shifted dispersion concentration from 1.65 g/L down to 0.49 g/L while narrowing mean lateral flake size from 286 nm to 132 nm.",
      "Gas dynamics and preheating (h-BN): Nitrogen preheating raised h-BN dispersion concentration from 0.003 g/L to 0.155 g/L, and 1.4 MPa shock-tube runs showed nearly 4× higher UV–vis absorbance (350 nm) in open-end operation while helium at 1.4 MPa outperformed nitrogen at 5.6 MPa as nozzle-throat thrust (~30 μN) governs peeling.",
    ],
    links: [
      { to: "/journal/compressible-flow-exfoliation-of-two-dimensional-nanomaterials-insights-into-layer-separation-in/", label: "Gas dynamics & nozzle throat thrust study (Adv. Eng. Mater., 2026)" },
      { to: "/journal/free-energy-mapping-of-gas-assisted-exfoliation-pathways-for-graphene-under-compressible-flow-im/", label: "Free-energy mapping of graphene exfoliation (ACS Appl. Nano Mater., 2026)" },
      { to: "/journal/interactions-of-gas-particles-with-graphene-during-high-throughput-compressible-flow-exfoliation/", label: "Gas–graphene collision MD trajectories (J. Phys. Chem. C, 2022)" },
      { to: "/Graphene", label: "Meet Graphene: production route comparisons" },
    ],
  },
  {
    id: "metrology-proof",
    eyebrow: "02 / Experimental Metrology",
    title: "Quantitative 2D Materials Characterization",
    points: [
      "UV–vis spectroscopy: Beer–Lambert concentration curves calibrated by drying and weighing aliquots at 300 nm (h-BN), 600 nm (graphene), and 672 nm (MoS₂).",
      "TEM / HRTEM imaging: Projected single-flake areas measured at 0.404 μm² for graphene and 0.234 μm² for MoS₂, alongside h-BN aspect-ratio distributions (mean 2.84).",
      "Raman & XPS analysis: Graphene D/G defect-ratio tracking, MoS₂ thickness peak separation (26.21 to 23.51 cm⁻¹), and custom Python Shirley-background XPS peak fitting tracking C 1s and Mo–S chemistry.",
    ],
    links: [
      { to: "/metrology", label: "2D Materials Metrology guide and thesis calibration data" },
      { to: "/metrology#check-the-chemistry", label: "Python Shirley-background XPS fitting workflow" },
      { to: "/Graphene", label: "Graphene structural signatures and Raman benchmarks" },
    ],
  },
  {
    id: "atomistic-modeling",
    eyebrow: "03 / Multiscale Simulation",
    title: "Atomistic Modeling & ML Interatomic Potentials",
    points: [
      "Exfoliation mechanics & thermal transport: Steered and equilibrium molecular dynamics across graphene, nitrogenated holey graphene (C₂N), XN₄ (Be, Mg, Pt), porous borophene, and silicon nanowires.",
      "Solid–liquid interfaces & nanofluids: Molecular dynamics and continuum modeling of ordered interfacial water nanolayers and Kapitza thermal conductance around Ag and TiO₂ nanoparticles.",
    ],
    links: [
      { to: "/simulate-atoms", label: "Interactive Atomic Simulation & MD guide" },
      { to: "/nanofluids", label: "Nanofluids & Interfacial Heat Transfer guide" },
      { to: "/journal/recent-advances-in-lattice-thermal-conductivity-calculation-using-machine-learning-interatomic-p/", label: "ML potentials for lattice thermal conductivity (J. Appl. Phys., 2021)" },
      { to: "/journal/thermo-mechanical-properties-of-nitrogenated-holey-graphene-c2n-a-comparison-of-machine-learning/", label: "C₂N ML vs. classical potentials (Int. J. Heat Mass Transf., 2021)" },
      { to: "/journal/engineered-porous-borophene-with-tunable-anisotropic-properties/", label: "Engineered porous borophene anisotropy (Compos. Part B Eng., 2020)" },
      { to: "/journal/interfacial-thermal-conductance-between-tio2-nanoparticle-and-water-a-molecular-dynamics-study/", label: "TiO₂–water interfacial thermal conductance (J. Mol. Liq., 2022)" },
    ],
  },
  {
    id: "commercialization-archive",
    eyebrow: "04 / Market Validation & Record",
    title: "Commercialization & Research Archive",
    points: [
      "Lab2Market Validate and Inventor to Founder case study grounded in 40+ customer discovery interviews across graphite mining and concrete/composite additives.",
      "Full doctoral dissertation, 13 peer-reviewed publication stories, and open-access research summaries connecting process decisions to material performance.",
    ],
    links: [
      { to: "/venture", label: "Graphene & CFE commercialization case study (40+ interviews)" },
      { to: "/AcademicCV", label: "Academic CV & full research profile" },
      { to: "/journal/", label: "All 13 peer-reviewed journal publication stories" },
      { href: "https://hdl.handle.net/10315/44338", label: "YorkSpace doctoral dissertation (Compressible Flow Exfoliation)" },
    ],
  },
];
const ProductMetricIcon = ({ type }) => {
  if (type === "layers") {
    return (
      <svg viewBox="0 0 120 96" aria-hidden="true">
        <defs>
          <clipPath id="product-layer-grid">
            <path d="M16 31 60 10l44 21-44 21Z" />
          </clipPath>
        </defs>
        <path d="M16 49 60 28l44 21-44 21Z" opacity="0.24" />
        <path d="M16 61 60 40l44 21-44 21Z" opacity="0.16" />
        <g clipPath="url(#product-layer-grid)">
          {Array.from({ length: 5 }).map((_, row) => (
            Array.from({ length: 7 }).map((__, col) => {
              const x = 17 + col * 14 + (row % 2 ? 7 : 0);
              const y = 8 + row * 12;
              return <path key={row + "-" + col} d={"M" + x + " " + y + "l7 4v8l-7 4-7-4v-8Z"} />;
            })
          ))}
        </g>
        <path d="M16 31 60 10l44 21-44 21Z" className={styles.productIconAlert} />
      </svg>
    );
  }

  if (type === "defect") {
    return (
      <svg viewBox="0 0 120 96" aria-hidden="true">
        {Array.from({ length: 4 }).map((_, row) => (
          Array.from({ length: 5 }).map((__, col) => {
            const x = 26 + col * 17 + (row % 2 ? 8.5 : 0);
            const y = 18 + row * 15;
            const isDefect = row === 1 && col === 3;
            return (
              <path
                key={row + "-" + col}
                className={isDefect ? styles.productIconAlert : undefined}
                d={"M" + x + " " + y + "l8.5 5v10l-8.5 5-8.5-5V" + (y + 5) + "Z"}
              />
            );
          })
        ))}
        <path d="M79 38 91 51M91 38 79 51" className={styles.productIconAlert} />
      </svg>
    );
  }

  if (type === "lateral-size") {
    return (
      <svg viewBox="0 0 120 96" aria-hidden="true">
        <defs>
          <clipPath id="product-flake-grid">
            <path d="M23 24c13-12 51-15 74 2 9 7 3 22-12 29-18 8-47 5-60-4-12-8-13-18-2-27Z" />
          </clipPath>
        </defs>
        <path d="M23 24c13-12 51-15 74 2 9 7 3 22-12 29-18 8-47 5-60-4-12-8-13-18-2-27Z" />
        <g clipPath="url(#product-flake-grid)" opacity="0.64">
          {Array.from({ length: 4 }).map((_, row) => (
            Array.from({ length: 7 }).map((__, col) => {
              const x = 18 + col * 14 + (row % 2 ? 7 : 0);
              const y = 10 + row * 12;
              return <path key={row + "-" + col} d={"M" + x + " " + y + "l7 4v8l-7 4-7-4v-8Z"} />;
            })
          ))}
        </g>
        <path d="M20 73h80M20 66v14M100 66v14M20 73l8-5M20 73l8 5M100 73l-8-5M100 73l-8 5" className={styles.productIconAlert} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 120 96" aria-hidden="true">
      <path d="M27 58 40 25l30-8 27 23-8 34-34 8Z" />
      <path d="m40 25 15 57m15-65 19 57M27 58l70-18M55 82 70 17M27 58l62 16M40 25l57 15" opacity="0.72" />
      <circle cx="40" cy="25" r="3.4" />
      <circle cx="70" cy="17" r="3.4" />
      <circle cx="97" cy="40" r="3.4" />
      <circle cx="89" cy="74" r="3.4" />
      <circle cx="55" cy="82" r="3.4" />
      <circle cx="27" cy="58" r="3.4" />
      <circle cx="61" cy="49" r="4" className={styles.productIconAlert} />
      <circle cx="18" cy="29" r="3" />
      <circle cx="108" cy="63" r="3" />
      <path d="M18 29 40 25M97 40l11 23" />
      <text x="8" y="24">O</text>
      <text x="108" y="59">O</text>
    </svg>
  );
};
const ProductMetricBadgeIcon = ({ type }) => {
  if (type === "layers") {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="m7 10 9 5 9-5" />
        <path d="m7 15 9 5 9-5" />
        <path d="m7 20 9 5 9-5" />
      </svg>
    );
  }

  if (type === "defect") {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="m16 6 8 3v7c0 5-3.2 8-8 10-4.8-2-8-5-8-10V9Z" />
        <path d="m12 16 3 3 5-6" />
      </svg>
    );
  }

  if (type === "lateral-size") {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M7 20 20 7l5 5-13 13Z" />
        <path d="m15 12 2 2m1-5 2 2m-8 4 2 2m-5 1 2 2" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <text x="16" y="20" textAnchor="middle">O2</text>
    </svg>
  );
};
const ProductQualityTitle = () => (
  <h2
    className={`${styles.sectionTitleStacked} ${styles.spotlightTitle} ${styles.evidenceProofTitle} ${styles.productQualityTitle}`}
    aria-label="Material Quality. Performance."
  >
    {renderFilledTitleWord("Material", styles.evidenceTitleLight, "product-title-material")}
    {renderFilledTitleWord("Quality", styles.evidenceTitleLight, "product-title-quality")}
    {renderFilledTitleWord("Performance", styles.evidenceTitleLight, "product-title-performance")}
  </h2>
);
const ProcessQualityTitle = () => (
  <h2
    className={`${styles.sectionTitleStacked} ${styles.spotlightTitle} ${styles.evidenceProofTitle} ${styles.processQualityTitle}`}
    aria-label="Compressible Flow Exfoliation"
  >
    {renderFilledTitleWord("Compressible", styles.evidenceTitleLight, "process-title-compressible")}
    {renderFilledTitleWord("Flow", styles.evidenceTitleLight, "process-title-flow")}
    {renderFilledTitleWord("Exfoliation", styles.spotlightTitleCopper, "process-title-exfoliation")}
  </h2>
);

// Reveal each card as it enters view instead of animating the entire grid at once.
const ScrollRevealCard = ({ scrollRef, index, className, children, style, ...props }) => {
  const reducedMotion = useReducedMotion();
  return (
    <motion.article
      {...props}
      className={`${className} ${styles.scrollRevealCard}`}
      style={style}
      initial={reducedMotion ? false : { "--card-entry-opacity": 0.35, "--card-entry-y": "22px" }}
      whileInView={{ "--card-entry-opacity": 1, "--card-entry-y": "0px" }}
      viewport={{ root: scrollRef, amount: 0.1, once: true }}
      transition={{ duration: reducedMotion ? 0 : 0.85, delay: reducedMotion ? 0 : (index % 2) * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.article>
  );
};

const ProductRailCard = ({ item, index, isRevealed, scrollRef }) => (
  <ScrollRevealCard
    scrollRef={scrollRef}
    index={index}
    className={styles.productRailCard}
    data-card-index={index + 1}
    data-card-type={item.id}
    data-product-revealed={isRevealed ? "true" : "false"}
  >
    <span className={styles.productRailIndex} aria-hidden="true">
      {String(index + 1).padStart(2, "0")}
    </span>
    <div className={styles.productRailFigure}>
      <ProductMetricIcon type={item.id} />
    </div>
    <div className={styles.productRailCopy}>
      <span className={styles.productRailValue}>{item.value}</span>
      <span className={styles.productRailLabel}>{item.label}</span>
      <span className={styles.productRailRule} aria-hidden="true" />
      <span className={styles.productRailDetail}>{item.detail}</span>
    </div>
  </ScrollRevealCard>
);
const ProductQualityShowcase = ({ items, scrollRef }) => {
  const sceneRef = useRef(null);
  const { scrollYProgress } = useScroll({
    container: scrollRef,
    target: sceneRef,
    offset: ["start end", "end start"],
  });
  const productWordProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    mass: 0.8,
    restDelta: 0.005,
  });
  const productWordTop = useTransform(productWordProgress, [0, 1], ["7%", "55%"]);


  return (
    <div
      ref={sceneRef}
      className={styles.productScrollScene}
      data-product-step={items.length}
    >


      <div className={styles.productScrollStage}>
        <motion.span className={styles.productBackgroundWord} style={{ "--product-word-top": productWordTop }} aria-hidden="true">PRODUCT</motion.span>
        <div className={styles.productStickyCopy}>
          <span className={`${styles.kicker} ${styles.productKickerMotion}`}>PRODUCT</span>
          <div className={styles.productTitleMotion}>
            <ProductQualityTitle />
          </div>
          <p className={styles.productLeadText}>
            Product readiness is defined by measured layer count, defect level, chemistry, and usable lateral size.
          </p>
        </div>

        <div className={styles.productMetricViewport}>
          <div className={styles.productHorizontalRails} aria-label="Material quality and performance metrics">
            {items.map((item, index) => (
              <ProductRailCard
                key={item.id}
                item={item}
                index={index}
                isRevealed={true}
                scrollRef={scrollRef}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
const ExfoliatedMaterialsShowcase = ({ samples, scrollRef }) => {
  const stageRef = useRef(null);
  const [isActive, setIsActive] = useState(false);
  const [isMotionReady, setIsMotionReady] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(max-width: 840px)").matches : false
  );

  useEffect(() => {
    const media = window.matchMedia("(max-width: 840px)");
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener?.("change", update);
    return () => media.removeEventListener?.("change", update);
  }, []);

  useEffect(() => {
    const root = scrollRef?.current ?? null;
    const stage = stageRef.current;
    if (!stage) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsActive(true);
          observer.disconnect();
        }
      },
      { root, threshold: 0, rootMargin: "-34% 0px -34% 0px" }
    );

    const frameId = window.requestAnimationFrame(() => setIsMotionReady(true));
    observer.observe(stage);

    return () => {
      window.cancelAnimationFrame(frameId);
      observer.disconnect();
    };
  }, [scrollRef]);

  return (
    <div
      ref={stageRef}
      className={`${styles.materialsShowcase} ${isMotionReady ? styles.materialsShowcaseMotionReady : ""} ${isActive ? styles.materialsShowcaseActive : ""}`}
    >
      <img
        className={styles.materialsReferenceTexture}
        src={`${import.meta.env.BASE_URL}rnd-materials/exfoliated-materials-reference.webp`}
        width="1672"
        height="941"
        alt=""
        aria-hidden="true"
        decoding="async"
      />

      <div className={styles.materialsLayout}>
        <div className={styles.materialsStage}>
          <div className={styles.materialsSampleGrid} aria-label="Exfoliated material sample concentrations">
            {samples.map((sample, index) => (
              <article className={styles.materialSample} key={sample.id} style={{ "--sample-delay": `${index * 130}ms` }}>
                <div className={styles.materialSampleName}>
                  <TbHexagon aria-hidden="true" />
                  {sample.id === "mos2" ? <span>MoS<sub>2</sub></span> : <span>{sample.name}</span>}
                </div>
                <div className={styles.materialVialFrame}>
                  {!isMobile && (
                    <img
                      className={styles.materialVialReflection}
                      src={sample.image}
                      width={sample.width}
                      height={sample.height}
                      alt=""
                      aria-hidden="true"
                      decoding="async"
                    />
                  )}
                  <img
                    className={styles.materialVialImage}
                    src={sample.image}
                    width={sample.width}
                    height={sample.height}
                    alt={sample.alt}
                    decoding="async"
                  />
                </div>
                <div className={styles.materialConcentration}>
                  <span>Concentration</span>
                  <strong>{sample.concentration}</strong>
                  <em>g/L</em>
                </div>
              </article>
            ))}
          </div>
        </div>

        <aside className={styles.materialsProofPanel} aria-label="Measured and consistent material proof">
          <div className={styles.materialCheckMark} aria-hidden="true">
            <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <filter id="checkmarkGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3.5" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              <circle cx="60" cy="60" r="54" fill="#050608" stroke="rgba(212, 157, 129, 0.15)" strokeWidth="1" />
              <circle cx="60" cy="60" r="44" stroke="rgba(212, 157, 129, 0.35)" strokeWidth="1.2" strokeDasharray="170 30 50 30" strokeDashoffset="110" strokeLinecap="round" />
              <circle cx="91.1" cy="28.9" r="2.2" fill="rgba(222, 177, 149, 1)" filter="url(#checkmarkGlow)" />
              <circle cx="98.1" cy="38.0" r="1.2" fill="rgba(212, 157, 129, 0.6)" />
              <circle cx="102.5" cy="48.6" r="1.8" fill="rgba(222, 177, 149, 0.8)" filter="url(#checkmarkGlow)" />
              <circle cx="93.7" cy="88.2" r="1.2" fill="rgba(212, 157, 129, 0.6)" />
              <path d="M42 62 L54 74 L82 42" stroke="rgba(222, 177, 149, 0.95)" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" filter="url(#checkmarkGlow)" />
              <ellipse cx="82" cy="42" rx="14" ry="0.8" fill="#fff" transform="rotate(-45 82 42)" filter="url(#checkmarkGlow)" opacity="0.9" />
              <ellipse cx="82" cy="42" rx="3.5" ry="3.5" fill="#fff" filter="url(#checkmarkGlow)" />
            </svg>
          </div>
          <h3>
            <span>Measured.</span>
            <strong>Consistent.</strong>
          </h3>
          <p className={styles.materialsProofSubhead}>Exfoliated materials.</p>
        </aside>
      </div>
    </div>
  );
};
const storySpring = {
  stiffness: 140,
  damping: 30,
  mass: 0.9,
  restDelta: 0.005,
};

const useWorkStoryEffects = (scrollRef) => {
  const rafRef = useRef(null);
  const isMobileRef = useRef(false);
  const reducedMotion = useReducedMotion();
  const parallaxSectionsRef = useRef([]);

  useEffect(() => {
    const root = scrollRef.current;
    if (!root) return undefined;

    const mediaQuery = window.matchMedia("(max-width: 840px)");
    const syncCachedLayout = () => {
      isMobileRef.current = mediaQuery.matches;
      root.style.setProperty("--story-frame-height", `${root.clientHeight}px`);
      parallaxSectionsRef.current = Array.from(root.querySelectorAll("[data-parallax-section]"));
    };

    syncCachedLayout();
    window.addEventListener("resize", syncCachedLayout, { passive: true });
    window.addEventListener("orientationchange", syncCachedLayout, { passive: true });
    window.visualViewport?.addEventListener("resize", syncCachedLayout, { passive: true });
    mediaQuery.addEventListener?.("change", syncCachedLayout);

    const applyRevealState = (entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add(styles.visible);
        entry.target.classList.remove(styles.fadeOutUp);
        entry.target.classList.remove(styles.fadeOutDown);

      }
    };

    const revealObserver = new IntersectionObserver(
      (entries) => entries.forEach(applyRevealState),
      { root, threshold: 0.01, rootMargin: "12% 0px 12% 0px" }
    );

    const approachRevealObserver = new IntersectionObserver(
      (entries) => entries.forEach(applyRevealState),
      { root, threshold: 0.01, rootMargin: "0px 0px -8% 0px" }
    );

    root.querySelectorAll("[data-reveal]").forEach((element) => {
      if (element.id === "approach") {
        approachRevealObserver.observe(element);
      } else {
        revealObserver.observe(element);
      }
    });

    return () => {
      window.removeEventListener("resize", syncCachedLayout);
      window.removeEventListener("orientationchange", syncCachedLayout);
      window.visualViewport?.removeEventListener("resize", syncCachedLayout);
      mediaQuery.removeEventListener?.("change", syncCachedLayout);
      revealObserver.disconnect();
      approachRevealObserver.disconnect();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [scrollRef]);

  const handleScroll = () => {
    const root = scrollRef.current;
    if (!root || rafRef.current) return;

    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const scrollTop = root.scrollTop;
      const clientHeight = root.clientHeight;
      const maxScroll = root.scrollHeight - clientHeight;
      const progressRatio = maxScroll <= 0 ? 0 : scrollTop / maxScroll;

      const scrollRatio = scrollTop / clientHeight;
      const bgOpacity = scrollRatio <= 0.05
        ? 0.8
        : Math.max(0.2, 0.8 - ((scrollRatio - 0.05) * 1.08));
      root.style.setProperty("--bg-opacity", bgOpacity.toFixed(3));

      if (isMobileRef.current || reducedMotion) return;

      root.style.setProperty("--scroll-progress", progressRatio.toFixed(4));
      root.style.setProperty("--scroll-shift", `${scrollTop * -0.05}px`);
      root.style.setProperty("--scroll-shift-alt", `${scrollTop * 0.032}px`);

      const rootRect = root.getBoundingClientRect();
      const viewportCenter = clientHeight / 2;

      parallaxSectionsRef.current.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const sectionCenter = rect.top - rootRect.top + rect.height / 2;
        const distance = (sectionCenter - viewportCenter) / clientHeight;
        const clamped = Math.max(-1, Math.min(1, distance));
        section.style.setProperty("--section-progress", clamped.toFixed(3));
        section.style.setProperty("--p-ghost", `${clamped * -132}px`);
      });
    });
  };

  return { handleScroll };
};

const handlePillarLensMove = (event) => {
  const target = event.currentTarget;
  const rect = target.getBoundingClientRect();
  target.style.setProperty("--word-lens-x", `${event.clientX - rect.left}px`);
  target.style.setProperty("--word-lens-y", `${event.clientY - rect.top}px`);
  target.style.setProperty("--word-lens-opacity", "1");
};

const handlePillarLensEnter = (event) => {
  handlePillarLensMove(event);
};

const handlePillarLensLeave = (event) => {
  event.currentTarget.style.setProperty("--word-lens-opacity", "0");
};

const getSpotlightText = (word, fallback = "") => (
  typeof word === "string" || typeof word === "number" ? String(word) : fallback
);

const renderSpotlightWord = (
  word,
  {
    className = "",
    mode = "outline",
    keyId,
  } = {}
) => {
  const isFilled = mode === "filled";
  const textValue = getSpotlightText(word, keyId);

  return (
    <span
      key={keyId || textValue}
      className={className}
      data-spotlight-mode={mode}
      data-text={textValue}
      onPointerEnter={handlePillarLensEnter}
      onPointerMove={handlePillarLensMove}
      onPointerLeave={handlePillarLensLeave}
    >
      <span className={isFilled ? styles.gapPillarWordFill : styles.gapFocusWordOutline}>
        {word}
      </span>
      <span
        className={isFilled ? styles.gapPillarWordLens : styles.gapFocusWordFill}
        aria-hidden="true"
      >
        {word}
      </span>
    </span>
  );
};

const renderPillarWord = (word, keyId) => renderSpotlightWord(word, {
  className: styles.gapPillarWord,
  mode: "filled",
  keyId,
});

const renderFocusWord = (word, className = "", keyId) => renderSpotlightWord(word, {
  className: `${styles.gapFocusWord} ${className}`,
  mode: "outline",
  keyId,
});

const renderFilledTitleWord = (word, className = "", keyId) => renderSpotlightWord(word, {
  className: `${styles.gapPillarWord} ${styles.spotlightTitleFilledWord} ${className}`,
  mode: "filled",
  keyId,
});

const SpotlightTitle = ({ words, className = "" }) => {
  const isSplit = className.includes(styles.splitLineLayout);

  if (isSplit) {
    return (
      <h2
        className={`${styles.sectionTitleStacked} ${styles.spotlightTitle} ${className}`}
        aria-label={words.join(" ")}
      >
        <span style={{ display: "flex", gap: "0.24em" }}>
          {renderFocusWord(words[0], "", `split-${words[0]}`)}
          {renderFocusWord(words[1], "", `split-${words[1]}`)}
        </span>
        <span style={{ display: "flex", gap: "0.24em" }}>
          {renderFocusWord(words[2], "", `split-${words[2]}`)}
          {renderFocusWord(words[3], "", `split-${words[3]}`)}
        </span>
      </h2>
    );
  }

  return (
    <h2
      className={`${styles.sectionTitleStacked} ${styles.spotlightTitle} ${className}`}
      aria-label={words.join(" ")}
    >
      {words.map((word) => renderFocusWord(word, "", `title-${word}`))}
    </h2>
  );
};

const EvidenceMaterialLetter = ({ letter, index, progress }) => {
  const start = 0.16 + index * 0.055;
  const end = start + 0.12;
  const opacity = useTransform(progress, [0, start, end], [0.2, 0.2, 1]);
  const y = useTransform(progress, [0, start, end], ["0.07em", "0.07em", "0em"]);

  return (
    <motion.span style={{ opacity, y, "--letter-index": index }}>{letter}</motion.span>
  );
};

const EvidenceProofTitle = ({ progress }) => {
  const materialLetters = "Material".split("");

  return (
    <h2
      className={`${styles.sectionTitleStacked} ${styles.spotlightTitle} ${styles.evidenceProofTitle}`}
      aria-label="Proving the Material"
    >
      {renderFilledTitleWord("Proving", styles.evidenceTitleLight, "evidence-title-proving")}
      {renderFilledTitleWord("the", styles.evidenceTitleLight, "evidence-title-the")}
      <span className={`${styles.gapFocusWord} ${styles.evidenceMaterialWord}`} data-text="Material">
        <span className={styles.gapFocusWordOutline} aria-hidden="true">Material</span>
        <span className={styles.evidenceMaterialLetters} aria-hidden="true">
          {materialLetters.map((letter, index) => (
            <EvidenceMaterialLetter key={`${letter}-${index}`} letter={letter} index={index} progress={progress} />
          ))}
        </span>
      </span>
    </h2>
  );
};
const SystemSpotlightTitle = () => (
  <h2
    className={`${styles.sectionTitleStacked} ${styles.spotlightTitle} ${styles.systemTitle} ${styles.systemFilledTitle}`}
    aria-label="Building The Process"
  >
    {renderFilledTitleWord("Building", styles.spotlightTitleLight)}
    {renderFilledTitleWord("The", styles.spotlightTitleLight)}
    {renderFilledTitleWord("Process", styles.spotlightTitleCopper)}
  </h2>
);

const SectionShell = ({ id, kicker, title, children, scrollRef, className = "", eager = true }) => {
  const sectionRef = useRef(null);
  const [shouldRenderContent, setShouldRenderContent] = useState(eager);
  const reducedMotion = useReducedMotion();
  const [inView, setInView] = useState(false);
  const { scrollYProgress } = useScroll({ container: scrollRef, target: sectionRef, offset: ["start end", "end start"] });
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 28, mass: 0.6 });
  const copyDrift = useTransform(progress, [0, 0.35, 0.65, 1], ["24px", "0px", "0px", "-24px"]);
  const artDrift = useTransform(progress, [0, 1], ["42px", "-42px"]);
  const artScale = useTransform(progress, [0, 0.5, 1], [0.98, 1, 1.02]);

  useEffect(() => {
    if (eager) {
      setShouldRenderContent(true);
      return undefined;
    }

    const section = sectionRef.current;
    if (!section) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldRenderContent(true);
          observer.disconnect();
        }
      },
      { root: section.closest("main"), rootMargin: "85% 0px", threshold: 0 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [eager]);

  return (
    <motion.section
      ref={sectionRef}
      id={id}
      className={`${styles.section} ${styles.flowingSection} ${className}`}
      data-site-motion-ignore="true"
      data-chapter-in-view={inView}
      viewport={{ root: scrollRef, amount: 0.05 }}
      onViewportEnter={() => setInView(true)}
      onViewportLeave={() => setInView(false)}
      style={{
        "--section-copy-drift": reducedMotion ? "0px" : copyDrift,
        "--section-art-drift": reducedMotion ? "0px" : artDrift,
        "--section-art-scale": reducedMotion ? 1 : artScale,
      }}
      data-reveal
      data-section-ready={shouldRenderContent ? "true" : "false"}
    >
      {kicker && <span className={styles.kicker}>{kicker}</span>}
      {typeof title === 'string' ? <h2>{title}</h2> : title}
      {shouldRenderContent ? children : <div className={styles.sectionPlaceholder} aria-hidden="true" />}
      <motion.span className={styles.chapterScrollRule} aria-hidden="true" style={{ scaleX: reducedMotion ? 1 : progress }} />
    </motion.section>
  );
};

const GapSvg = () => (
  <svg className={`${styles.animatedSvg} ${styles.gapSvg}`} viewBox="0 0 520 260" aria-hidden="true">
    <path className={styles.svgTrace} d="M30 180 L200 180 L260 70 L320 180 L490 180" />
    <path className={styles.svgTraceSlow} d="M110 120 H410" />
    <path className={styles.svgTraceSlow} d="M260 70 V180" strokeDasharray="6 6" />
    <g className={styles.svgNodes}>
      <circle cx="200" cy="180" r="8" />
      <circle cx="260" cy="70" r="8" />
      <circle cx="320" cy="180" r="8" />
    </g>
    <g className={styles.svgRings}>
      <circle cx="260" cy="70" r="32" />
    </g>
  </svg>
);

const grapheneCells = [
  [0, 0], [1, 0], [-1, 0],
  [0, 1], [-1, 1], [1, -1], [0, -1],
  [2, -1], [1, 1], [-2, 1],
  [-1, -1], [2, 0], [-2, 0], [0, 2],
  [1, -2], [2, -2], [-2, 2], [-1, 2],
  [3, -1], [2, 1],
];

const buildGraphenePatch = () => {
  const size = 28;
  const origin = { x: 188, y: 120 };
  const atoms = [];
  const atomMap = new Map();
  const bondMap = new Map();
  const rings = [];

  const getAtomIndex = (x, y) => {
    const key = `${Math.round(x * 10) / 10},${Math.round(y * 10) / 10}`;
    if (!atomMap.has(key)) {
      atomMap.set(key, atoms.length);
      atoms.push([Math.round(x * 10) / 10, Math.round(y * 10) / 10]);
    }
    return atomMap.get(key);
  };

  grapheneCells.forEach(([q, r]) => {
    const cx = origin.x + size * 1.5 * q;
    const cy = origin.y + size * Math.sqrt(3) * (r + q / 2);
    const ring = Array.from({ length: 6 }, (_, index) => {
      const angle = (Math.PI / 180) * (60 * index);
      return getAtomIndex(cx + size * Math.cos(angle), cy + size * Math.sin(angle));
    });

    rings.push(ring);
    ring.forEach((from, index) => {
      const to = ring[(index + 1) % ring.length];
      const key = [from, to].sort((a, b) => a - b).join("-");
      bondMap.set(key, [from, to]);
    });
  });

  const bonds = Array.from(bondMap.values());
  const atomDistances = atoms.map(([x, y]) => Math.hypot(x - origin.x, y - origin.y));
  const maxAtomDistance = Math.max(...atomDistances);
  const atomOrders = atomDistances.map((distance) => distance / maxAtomDistance);
  const bondDistances = bonds.map(([from, to]) => {
    const [x1, y1] = atoms[from];
    const [x2, y2] = atoms[to];
    return Math.hypot((x1 + x2) / 2 - origin.x, (y1 + y2) / 2 - origin.y);
  });
  const maxBondDistance = Math.max(...bondDistances);
  const bondOrders = bondDistances.map((distance) => distance / maxBondDistance);

  return {
    atoms,
    atomOrders,
    bonds,
    bondOrders,
  };
};

const graphenePatch = buildGraphenePatch();

const GrapheneScaleSvg = () => (
  <svg className={styles.grapheneScaleSvg} viewBox="0 0 408 270" aria-hidden="true">
    <defs>
      <radialGradient id="grapheneScaleNodeGrad" cx="35%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.65" />
        <stop offset="40%" stopColor="#ffe2cd" stopOpacity="0.30" />
        <stop offset="100%" stopColor="#d49d81" stopOpacity="0.10" />
      </radialGradient>
    </defs>
    <g className={styles.grapheneScaleBonds}>
      {graphenePatch.bonds.map(([from, to], index) => {
        const [x1, y1] = graphenePatch.atoms[from];
        const [x2, y2] = graphenePatch.atoms[to];
        const order = graphenePatch.bondOrders[index];
        const inStart = order * 0.24;
        const inEnd = inStart + 0.08;
        const outStart = 0.64 + (1 - order) * 0.24;
        const outEnd = outStart + 0.08;
        const keyTimes = `0;${inStart.toFixed(3)};${inEnd.toFixed(3)};${outStart.toFixed(3)};${Math.min(outEnd, 0.98).toFixed(3)};1`;
        return (
          <line
            key={`${from}-${to}`}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            opacity="0"
            strokeDasharray="58"
            strokeDashoffset="58"
          >
            <animate
              attributeName="opacity"
              dur="9.4s"
              repeatCount="indefinite"
              keyTimes={keyTimes}
              values="0;0;0.92;0.92;0;0"
              calcMode="spline"
              keySplines="0.23 1 0.32 1;0.23 1 0.32 1;0.23 1 0.32 1;0.23 1 0.32 1;0.23 1 0.32 1"
            />
            <animate
              attributeName="stroke-dashoffset"
              dur="9.4s"
              repeatCount="indefinite"
              keyTimes={keyTimes}
              values="58;58;0;0;58;58"
              calcMode="spline"
              keySplines="0.23 1 0.32 1;0.23 1 0.32 1;0.23 1 0.32 1;0.23 1 0.32 1;0.23 1 0.32 1"
            />
          </line>
        );
      })}
    </g>
    <g className={styles.grapheneScaleAtoms}>
      {graphenePatch.atoms.map(([cx, cy], index) => {
        const order = graphenePatch.atomOrders[index];
        const atomRadius = index < 6 ? 5.8 : 4.7;
        const inStart = order * 0.24;
        const inEnd = inStart + 0.08;
        const outStart = 0.64 + (1 - order) * 0.24;
        const outEnd = outStart + 0.08;
        const keyTimes = `0;${inStart.toFixed(3)};${inEnd.toFixed(3)};${outStart.toFixed(3)};${Math.min(outEnd, 0.98).toFixed(3)};1`;
        return (
          <circle
            key={`${cx}-${cy}`}
            className={styles.grapheneScaleAtom}
            cx={cx}
            cy={cy}
            r={atomRadius}
            opacity="0"
          >
            <animate
              attributeName="opacity"
              dur="9.4s"
              repeatCount="indefinite"
              keyTimes={keyTimes}
              values="0;0;1;1;0;0"
              calcMode="spline"
              keySplines="0.23 1 0.32 1;0.23 1 0.32 1;0.23 1 0.32 1;0.23 1 0.32 1;0.23 1 0.32 1"
            />
            <animate
              attributeName="r"
              dur="9.4s"
              repeatCount="indefinite"
              keyTimes={keyTimes}
              values={`0.4;0.4;${atomRadius};${atomRadius};0.4;0.4`}
              calcMode="spline"
              keySplines="0.23 1 0.32 1;0.23 1 0.32 1;0.23 1 0.32 1;0.23 1 0.32 1;0.23 1 0.32 1"
            />
          </circle>
        );
      })}
    </g>
  </svg>
);

const ConsistencyCheckSvg = () => (
  <svg className={`${styles.grapheneScaleSvg} ${styles.consistencyCheckSvg}`} viewBox="0 0 408 270" aria-hidden="true">
    <defs>
      <radialGradient id="consistencyNodeGrad" cx="35%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.88" />
        <stop offset="34%" stopColor="#ffe2cd" stopOpacity="0.48" />
        <stop offset="72%" stopColor="#d49d81" stopOpacity="0.28" />
        <stop offset="100%" stopColor="#5b2f20" stopOpacity="0.2" />
      </radialGradient>
      <radialGradient id="consistencyDepthGrad" cx="35%" cy="35%" r="70%">
        <stop offset="0%" stopColor="#d49d81" stopOpacity="0.18" />
        <stop offset="100%" stopColor="#000000" stopOpacity="0.28" />
      </radialGradient>
      <linearGradient id="consistencyScanGrad" x1="82" y1="0" x2="326" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#d49d81" stopOpacity="0" />
        <stop offset="48%" stopColor="#fffaf2" stopOpacity="0.82" />
        <stop offset="100%" stopColor="#d49d81" stopOpacity="0" />
      </linearGradient>
    </defs>

    <g className={styles.consistencySheet}>

      <g className={styles.consistencySheetBonds}>
        {graphenePatch.bonds.map(([from, to]) => {
          const [x1, y1] = graphenePatch.atoms[from];
          const [x2, y2] = graphenePatch.atoms[to];
          return <line key={`${from}-${to}`} x1={x1} y1={y1} x2={x2} y2={y2} />;
        })}
      </g>
      <g className={styles.consistencySheetAtoms}>
        {graphenePatch.atoms.map(([cx, cy], index) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={index < 6 ? "5.2" : "4.2"} />
        ))}
      </g>
    </g>

    <g className={styles.consistencyScan}>
      <rect x="76" y="66" width="256" height="4" rx="2" />
      <path d="M82 66 H326" />
    </g>

    <g className={styles.consistencyConfirm}>
      <circle cx="308" cy="70" r="24" />
      <path d="M296 70 L305 79 L322 59" />
    </g>
  </svg>
);

const EvidenceSvg = () => (
  <svg className={`${styles.animatedSvg} ${styles.evidenceSvg}`} viewBox="0 0 520 240" aria-hidden="true">
    <path className={styles.svgTrace} d="M30 145 C70 52, 106 52, 142 145 S214 238, 254 145 S326 52, 366 145 S438 238, 490 116" />
    <path className={styles.svgTraceSlow} d="M30 180 H92 L112 126 L134 198 L156 82 L184 180 H490" />
    <g className={styles.svgBars}>
      <rect x="64" y="84" width="10" height="96" />
      <rect x="238" y="46" width="10" height="142" />
      <rect x="420" y="98" width="10" height="82" />
    </g>
  </svg>
);

const ModelingSvg = () => (
  <svg className={`${styles.animatedSvg} ${styles.modelSvg}`} viewBox="0 0 520 300" aria-hidden="true">
    <path className={styles.svgTrace} d="M104 92 L260 54 L424 114 L372 244 L178 238 Z" />
    <path className={styles.svgTraceSlow} d="M104 92 L372 244 M424 114 L178 238 M260 54 L178 238" />
    <g className={styles.svgNodesLarge}>
      <circle cx="104" cy="92" r="17" />
      <circle cx="260" cy="54" r="17" />
      <circle cx="424" cy="114" r="17" />
      <circle cx="372" cy="244" r="17" />
      <circle cx="178" cy="238" r="17" />
    </g>
  </svg>
);

const HeroGraphene = () => (
  <div className={styles.heroGraphene} data-page-entrance="atmosphere" aria-hidden="true">
    <svg
      className={styles.grapheneSvg}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 314 301.41"
    >
      <defs>
        <radialGradient id="glassyNodeGrad" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.65" />
          <stop offset="40%" stopColor="#ffe2cd" stopOpacity="0.30" />
          <stop offset="100%" stopColor="#d49d81" stopOpacity="0.10" />
        </radialGradient>
      </defs>
      <g>
        <g className={styles.grapheneBonds}>
          <line x1="51" y1="37" x2="40" y2="19" />
          <line x1="128" y1="83" x2="111.1" y2="53.7" />
          <line x1="189" y1="100" x2="205" y2="129" />
          <line x1="127.55" y1="173.85" x2="111.65" y2="145.55" />
          <line x1="51.55" y1="128.54" x2="35.65" y2="100.24" />
          <line x1="35" y1="191" x2="51" y2="219" />
          <line x1="67" y1="228" x2="96" y2="228" />
          <line x1="111" y1="219" x2="128" y2="191" />
          <line x1="36" y1="174" x2="51" y2="145" />
          <line x1="66" y1="136" x2="97" y2="136" />
          <line x1="111" y1="236" x2="127" y2="265" />
          <line x1="143" y1="273" x2="174" y2="273" />
          <line x1="190" y1="266" x2="206" y2="237" />
          <line x1="206" y1="218" x2="190" y2="190" />
          <line x1="174" y1="182" x2="144" y2="182" />
          <line x1="219" y1="227" x2="249" y2="227" />
          <line x1="265" y1="236" x2="281" y2="265" />
          <line x1="265" y1="219" x2="281" y2="191" />
          <line x1="282" y1="173" x2="266" y2="146" />
          <line x1="249" y1="138" x2="220" y2="138" />
          <line x1="187" y1="173" x2="204" y2="146" />
          <line x1="110" y1="128" x2="128" y2="100" />
          <line x1="143" y1="91" x2="174" y2="91" />
          <line x1="35" y1="83" x2="51" y2="54" />
          <line x1="66" y1="46" x2="97" y2="46" />
          <line x1="188" y1="83" x2="206" y2="57" />
          <line x1="112" y1="37" x2="123" y2="19" />
          <line x1="280" y1="100" x2="264" y2="129" />
          <line x1="280" y1="83" x2="266" y2="56" />
          <line x1="251" y1="48" x2="219" y2="48" />
          <line x1="204" y1="39" x2="193" y2="19" />
          <line x1="267" y1="40" x2="279" y2="23" />
          <line x1="295" y1="91" x2="314" y2="91" />
          <line x1="295" y1="183" x2="311" y2="183" />
          <line x1="189" y1="283" x2="197" y2="301" />
          <line x1="127" y1="281" x2="116" y2="297" />
          <line x1="49" y1="234" x2="38" y2="246" />
          <line x1="21" y1="181" y2="181" />
          <line x1="20" y1="91" x2="7" y2="91" />
        </g>
        <g className={styles.grapheneAtoms}>
          <circle cx="30.5" cy="91.5" r="10" style={{ animationDelay: "-1.53s", animationDuration: "5.22s" }} />
          <circle cx="56.5" cy="136.5" r="10" style={{ animationDelay: "-2.81s", animationDuration: "4.34s" }} />
          <circle cx="56.5" cy="45.5" r="10" style={{ animationDelay: "-1.06s", animationDuration: "4.65s" }} />
          <circle cx="106.5" cy="137.5" r="10" style={{ animationDelay: "-2.34s", animationDuration: "4.75s" }} />
          <circle cx="133.5" cy="91.5" r="10" style={{ animationDelay: "-3.13s", animationDuration: "3.35s" }} />
          <circle cx="106.5" cy="45.5" r="10" style={{ animationDelay: "-1.99s", animationDuration: "4.98s" }} />
          <circle cx="34.5" cy="10.5" r="10" style={{ animationDelay: "-0.61s", animationDuration: "5.5s" }} />
          <circle cx="128.5" cy="10.5" r="10" style={{ animationDelay: "-3.73s", animationDuration: "4.73s" }} />
          <circle cx="30.5" cy="182.5" r="10" style={{ animationDelay: "-1.21s", animationDuration: "5.81s" }} />
          <circle cx="133.5" cy="182.5" r="10" style={{ animationDelay: "-1.93s", animationDuration: "4.92s" }} />
          <circle cx="56.5" cy="227.5" r="10" style={{ animationDelay: "-4.17s", animationDuration: "4.81s" }} />
          <circle cx="106.5" cy="227.5" r="10" style={{ animationDelay: "-0.33s", animationDuration: "4.5s" }} />
          <circle cx="183.5" cy="91.5" r="10" style={{ animationDelay: "-3.01s", animationDuration: "4.61s" }} />
          <circle cx="260.5" cy="47.5" r="10" style={{ animationDelay: "-1.58s", animationDuration: "5.18s" }} />
          <circle cx="209.5" cy="47.5" r="10" style={{ animationDelay: "-0.46s", animationDuration: "5.76s" }} />
          <circle cx="132.5" cy="273.5" r="10" style={{ animationDelay: "-4.37s", animationDuration: "4.42s" }} />
          <circle cx="184.5" cy="273.5" r="10" style={{ animationDelay: "-4.92s", animationDuration: "3.01s" }} />
          <circle cx="183.5" cy="182.5" r="10" style={{ animationDelay: "-2.95s", animationDuration: "4.87s" }} />
          <circle cx="209.5" cy="227.5" r="10" style={{ animationDelay: "-3.6s", animationDuration: "4.27s" }} />
          <circle cx="259.5" cy="227.5" r="10" style={{ animationDelay: "-2.49s", animationDuration: "3.01s" }} />
          <circle cx="209.5" cy="137.5" r="10" style={{ animationDelay: "-2.32s", animationDuration: "4.86s" }} />
          <circle cx="285.5" cy="182.5" r="10" style={{ animationDelay: "-0.44s", animationDuration: "5.18s" }} />
          <circle cx="259.5" cy="138.5" r="10" style={{ animationDelay: "-1.86s", animationDuration: "3.66s" }} />
          <circle cx="285.5" cy="91.5" r="10" style={{ animationDelay: "-4.57s", animationDuration: "4.89s" }} />
          <circle cx="285.5" cy="273.5" r="10" style={{ animationDelay: "-2.9s", animationDuration: "5.91s" }} />
        </g>
      </g>
    </svg>
  </div>
);

// Chapters occupy real document space; only their contents animate into view.
const StoryChapter = ({ index, preset, scrollRef, children }) => {
  const reducedMotion = useReducedMotion();
  const [revealed, setRevealed] = useState(false);
  const [inView, setInView] = useState(false);
  const chapterRef = useRef(null);
  const { scrollYProgress } = useScroll({
    container: scrollRef,
    target: chapterRef,
    offset: ["start end", "end start"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 28, mass: 0.6 });
  const copyDrift = useTransform(progress, [0, 0.35, 0.65, 1], ["24px", "0px", "0px", "-24px"]);
  const sketchDrift = useTransform(progress, [0, 1], ["42px", "-42px"]);
  const ringScale = useTransform(progress, [0, 0.5, 1], [0.91, 1.04, 1.12]);
  const ringOpacity = useTransform(progress, [0, 0.4, 0.7, 1], [0.25, 0.85, 0.85, 0.25]);
  const ringRotation = useTransform(progress, [0, 1], ["-8deg", "8deg"]);
  return (
    <motion.section
      ref={chapterRef}
      className={`${styles.storyPinInner} ${styles.flowChapter}`}
      data-chapter-in-view={inView}
      style={{
        "--chapter-copy-drift": reducedMotion ? "0px" : copyDrift,
        "--chapter-sketch-drift": reducedMotion ? "0px" : sketchDrift,
        "--gap-atmosphere-scale": reducedMotion ? 1 : ringScale,
        "--gap-ring-opacity": reducedMotion ? 0.7 : ringOpacity,
        "--chapter-ring-rotation": reducedMotion ? "0deg" : ringRotation,
      }}
      data-chapter={index}
      aria-label={["The Manufacturing Gap", "Industry Demand", "Scale and Throughput", "Process Economics", "Consistency and Specifications", "My Focus"][index - 1]}
      viewport={{ root: scrollRef, amount: 0.05 }}
      onViewportEnter={() => { setRevealed(true); setInView(true); }}
      onViewportLeave={() => setInView(false)}
    >
      <div className={styles.gapAmbient} aria-hidden="true" />
      <div className={styles.gapSvgContainer} aria-hidden="true"><GapSvg /></div>
      <div className={`${styles.storySlide} ${styles[`storySlide${preset[0].toUpperCase()}${preset.slice(1)}`]} ${revealed || reducedMotion ? styles.activeStorySlide : ""}`}>
        {children}
      </div>
      <motion.span className={styles.chapterScrollRule} aria-hidden="true" style={{ scaleX: reducedMotion ? 1 : progress }} />
    </motion.section>
  );
};

const GapSection = ({ scrollRef }) => {
  const renderSkills = (skills) => skills.map((skill) => <span key={skill}>{skill}</span>);
  return (
    <div className={`${styles.storyPin} ${styles.flowChapters}`} id="gap" data-site-motion-ignore="true">
      <StoryChapter index={1} preset="title" scrollRef={scrollRef}>
          <div className={styles.gapTitleWrapper}>
            <span className={styles.gapTitleAccent}>2D</span>
            <h2 className={styles.gapTitleMain}>
              <span className={styles.gapTitleCategory}>2D Nanomaterials</span>
              <span className={styles.gapTitleLight}>GRAPHENE | h-BN | MoS₂</span>
              <span className={styles.gapTitleHeavy}>
                {renderPillarWord("The")}
                {renderPillarWord("Manufacturing")}
                {renderPillarWord("Gap")}
              </span>
              <span className={styles.gapTitleSub}>
                {["Process Engineering", "Materials Characterization", "Scale-Up", "Root Cause Analysis"].map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </span>
            </h2>
          </div>
      </StoryChapter>
      <StoryChapter index={2} preset="lead" scrollRef={scrollRef}>
          <div className={styles.gapLeadBlock}>
             <div className={styles.gapLeadData}>
                <span className={styles.dataLabel}>INDUSTRY DEMAND</span>
                <span className={styles.dataValue}>HIGH</span>
             </div>
             <div className={styles.gapLeadText}>
                <span className={styles.gapLeadEyebrow}>Promising materials are restricted by laboratory limitations</span>
                <strong>
                  {renderPillarWord("Industry Need")}
                  <span>High</span>
                </strong>
                <span className={styles.gapLeadConnector}>Application-ready materials demand</span>
                <em>
                  <span>Scalable Production</span>
                  <span>Defect Control</span>
                  <span>Process Economics</span>
                  <span>Quality Assurance</span>
                </em>
             </div>
          </div>
      </StoryChapter>
      <StoryChapter index={3} preset="pillarLeft" scrollRef={scrollRef}>
          <div className={`${styles.gapPillarBlock} ${styles.staggerLeft}`}>
            <div className={styles.grapheneScaleWrap}>
              <GrapheneScaleSvg />
            </div>
            <div className={styles.pillarContent}>
              <h3 className={styles.gapPillarTitle}>
                <span className={styles.gapPillarIndex}>01</span>
                <span className={styles.gapPillarFrame}>Scale</span>
                {renderPillarWord("Throughput")}
              </h3>
              <p className={styles.gapPillarDesc}>The challenge is not proving exfoliation once.<br/> It is engineering a continuous, reproducible yield of targeted nanomaterials from bulk powder.</p>
              <div className={styles.pillarMetrics}>
                {renderSkills(["Powder Fluidization", "Gas Dynamics", "Process Optimization", "High-Volume Processing"])}
              </div>
            </div>
          </div>
      </StoryChapter>
      <StoryChapter index={4} preset="pillarRight" scrollRef={scrollRef}>
          <div className={`${styles.gapPillarBlock} ${styles.staggerRight}`}>
            <div className={styles.pillarContent}>
              <h3 className={styles.gapPillarTitle}>
                <span className={styles.gapPillarIndex}>02</span>
                <span className={styles.gapPillarFrame}>Cost</span>
                {renderPillarWord("Process")}
                {renderPillarWord("Economics")}
              </h3>
              <p className={styles.gapPillarDesc}>Industry adoption depends entirely on the real production price.<br/> Minimizing solvent load, optimizing energy input, and maximizing recovery dictate true commercial viability.</p>
              <div className={styles.pillarMetrics}>
                {renderSkills(["System Thermodynamics", "Resource Recovery", "High-Pressure Mechanics", "Energy Efficiency"])}
              </div>
            </div>
          </div>
      </StoryChapter>
      <StoryChapter index={5} preset="pillarLeft" scrollRef={scrollRef}>
          <div className={`${styles.gapPillarBlock} ${styles.staggerLeft}`}>
            <div className={`${styles.grapheneScaleWrap} ${styles.consistencyCheckWrap}`}>
              <ConsistencyCheckSvg />
            </div>
            <div className={styles.pillarContent}>
              <h3 className={styles.gapPillarTitle}>
                <span className={styles.gapPillarIndex}>03</span>
                <span className={styles.gapPillarFrame}>Consistency</span>
                {renderPillarWord("Exact")}
                {renderPillarWord("Specifications")}
              </h3>
              <p className={styles.gapPillarDesc}>Applications demand a precise material window, not a mystery powder.<br/> Advanced metrology connects fluid parameters directly to consistent morphology and surface chemistry.</p>
              <div className={styles.pillarMetrics}>
                {renderSkills(["Advanced Metrology", "Spectroscopic Analysis", "Defect Mapping", "Statistical Process Control"])}
              </div>
            </div>
          </div>
      </StoryChapter>
      <StoryChapter index={6} preset="close" scrollRef={scrollRef}>
          <div className={styles.gapHighlight}>
            <span className={styles.gapHighlightSmall}>My Focus</span>
            <strong>
              {renderFocusWord(<>Build <span className={styles.focusArrow}>{">"}</span></>, "", "focus-build")}
              {renderFocusWord(<>measure <span className={styles.focusArrow}>{">"}</span></>, "", "focus-measure")}
              {renderFocusWord("Optimize", "", "focus-optimize")}
            </strong>
            <span>
              I develop gas-driven exfoliation routes and build the rigorous metrology workflows required for <em>scalable, on-spec nanomaterial manufacturing</em>.
            </span>
            <span className={styles.gapHighlightMeta}>
              <span>Process Engineering</span>
              <span>Metrology & Characterization</span>
              <span>Technology Commercialization</span>
              <span>Thermal Transport</span>
            </span>
          </div>
      </StoryChapter>
    </div>
  );
};

const InteractiveProcessMap = ({ steps, scrollRef }) => {
  const mapRef = useRef(null);
  const [isFlowRunning, setIsFlowRunning] = useState(false);
  const [flowStepIndex, setFlowStepIndex] = useState(-1);
  const [focusedStepId, setFocusedStepId] = useState(null);

  useEffect(() => {
    const map = mapRef.current;
    const root = scrollRef.current;
    if (!map || !root) return undefined;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let isVisible = false;
    const syncFlow = () => setIsFlowRunning(isVisible && !reducedMotion.matches);
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        syncFlow();
      },
      { root, threshold: 0.55 }
    );

    observer.observe(map);
    reducedMotion.addEventListener?.("change", syncFlow);
    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener?.("change", syncFlow);
    };
  }, [scrollRef]);

  useEffect(() => {
    if (!isFlowRunning) {
      setFlowStepIndex(-1);
      return undefined;
    }

    setFlowStepIndex(0);
    const timer = window.setInterval(() => {
      if (!document.hidden) setFlowStepIndex((index) => (index + 1) % steps.length);
    }, 1800);
    return () => window.clearInterval(timer);
  }, [isFlowRunning, steps.length]);

  const activeStepId = focusedStepId ?? steps[flowStepIndex]?.id ?? null;

  return (
    <div className={styles.interactiveProcessWrapper}>
      <div ref={mapRef} className={styles.processMap} data-flow-running={isFlowRunning}>
        {steps.map((step, index) => {
          const isActive = activeStepId === step.id;
          const toneClass = step.tone === "metrology" ? styles.processStepMetrology : "";
          return (
            <div
              key={step.id}
              className={`${styles.processStep} ${toneClass} ${isActive ? styles.processStepActive : ''}`}
              style={{ "--delay": `${index * 80}ms` }}
              tabIndex={0}
              onPointerEnter={(event) => {
                if (event.pointerType !== "touch") setFocusedStepId(step.id);
              }}
              onPointerLeave={() => setFocusedStepId(null)}
              onFocus={() => setFocusedStepId(step.id)}
              onBlur={() => setFocusedStepId(null)}
            >
              <span className={styles.processStepNode} />
              <p>{step.title}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const RamanChart = ({ isActive }) => (
  <svg viewBox="0 0 240 130" style={{ width: "100%", height: "100%" }} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Grid lines */}
    <line x1="20" y1="20" x2="220" y2="20" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
    <line x1="20" y1="50" x2="220" y2="50" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
    <line x1="20" y1="80" x2="220" y2="80" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
    <line x1="20" y1="110" x2="220" y2="110" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
    <line x1="20" y1="20" x2="20" y2="110" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
    <line x1="86.6" y1="20" x2="86.6" y2="110" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
    <line x1="153.3" y1="20" x2="153.3" y2="110" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
    <line x1="220" y1="20" x2="220" y2="110" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />

    {/* Spectral line */}
    <path
      d="M20 110 C36 110 44 109 50 107 C54 105 55 82 58 80 C61 82 62 105 68 108 C78 110 88 109 92 107 C97 104 97 22 100 20 C103 22 103 104 110 108 C124 110 143 110 152 105 C164 99 169 57 178 55 C188 53 191 91 201 104 C207 109 214 110 220 110"
      stroke={isActive ? "url(#ramanGlow)" : "rgba(255,255,255,0.4)"}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    <defs>
      <linearGradient id="ramanGlow" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#f0b07f" />
        <stop offset="50%" stopColor="#d49d81" />
        <stop offset="100%" stopColor="#f0b07f" />
      </linearGradient>
    </defs>
  </svg>
);

const XpsChart = ({ isActive }) => (
  <svg viewBox="0 0 240 130" style={{ width: "100%", height: "100%" }} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Grid lines */}
    <line x1="25" y1="20" x2="220" y2="20" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
    <line x1="25" y1="50" x2="220" y2="50" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
    <line x1="25" y1="80" x2="220" y2="80" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
    <line x1="25" y1="110" x2="220" y2="110" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
    <line x1="25" y1="20" x2="25" y2="110" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />

    {/* XPS Spectral line (White/Grayish to match mockup) */}
    <path
      d="M 25,108 L 75,108 L 82,108 L 90,30 L 98,108 L 165,108 L 172,108 L 178,92 L 183,108 L 220,108"
      stroke={isActive ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.4)"}
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* C 1s and O 1s Annotations matching mockup */}
    <line x1="90" y1="15" x2="90" y2="30" stroke="rgba(255,255,255,0.5)" strokeWidth="0.8" />
    <text x="90" y="10" fill="rgba(255,255,255,0.9)" fontSize="6" fontFamily="Rubik, sans-serif" textAnchor="middle">C 1s</text>

    <line x1="178" y1="75" x2="178" y2="92" stroke="rgba(255,255,255,0.5)" strokeWidth="0.8" />
    <text x="178" y="70" fill="rgba(255,255,255,0.9)" fontSize="6" fontFamily="Rubik, sans-serif" textAnchor="middle">O 1s</text>

    {/* Axes Labels */}
    <text x="12" y="65" fill="rgba(255,255,255,0.4)" fontSize="6" fontFamily="Rubik, sans-serif" textAnchor="middle" transform="rotate(-90 12 65)">Intensity (a.u.)</text>
    <text x="122" y="125" fill="rgba(255,255,255,0.4)" fontSize="6" fontFamily="Rubik, sans-serif" textAnchor="middle">Binding energy (eV)</text>

    {/* Axis Ticks */}
    <text x="25" y="118" fill="rgba(255,255,255,0.3)" fontSize="6" fontFamily="Rubik, sans-serif" textAnchor="middle">1200</text>
    <text x="90" y="118" fill="rgba(255,255,255,0.3)" fontSize="6" fontFamily="Rubik, sans-serif" textAnchor="middle">800</text>
    <text x="155" y="118" fill="rgba(255,255,255,0.3)" fontSize="6" fontFamily="Rubik, sans-serif" textAnchor="middle">400</text>
    <text x="220" y="118" fill="rgba(255,255,255,0.3)" fontSize="6" fontFamily="Rubik, sans-serif" textAnchor="middle">0</text>
  </svg>
);

const SemTemChart = ({ isActive, type }) => (
  <svg viewBox={type === "tem" ? "120 10 100 115" : "10 15 100 110"} style={{ width: "100%", height: "100%" }} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Left Side: 3D layered SEM flake */}
    <g display={type === "tem" ? "none" : undefined} opacity={isActive ? "0.95" : "0.55"}>
      {/* Shaded facets to make it look 3D and premium */}
      <path d="M 20,55 L 60,30 L 95,50 L 85,85 L 40,95 Z" fill="rgba(255, 255, 255, 0.08)" stroke="rgba(255, 255, 255, 0.25)" strokeWidth="1" />
      <path d="M 20,55 L 60,30 L 60,65 L 40,95 Z" fill="rgba(212, 157, 129, 0.08)" stroke="rgba(212, 157, 129, 0.25)" strokeWidth="0.8" />
      <path d="M 60,30 L 95,50 L 85,85 L 60,65 Z" fill="rgba(255, 255, 255, 0.04)" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="0.8" />
      <path d="M 30,65 L 70,40 L 70,75 L 45,85 Z" fill="rgba(212, 157, 129, 0.1)" stroke="rgba(212, 157, 129, 0.35)" strokeWidth="0.8" />
      <path d="M 40,40 L 75,50 L 65,70 L 50,65 Z" fill="rgba(255, 255, 255, 0.1)" stroke="rgba(255, 255, 255, 0.25)" strokeWidth="0.8" />

      {/* SEM Scale bar (1 µm matching mockup) */}
      <line x1="50" y1="112" x2="80" y2="112" stroke="rgba(255,255,255,0.8)" strokeWidth="1.5" />
      <text x="65" y="106" fill="rgba(255,255,255,0.7)" fontSize="6" fontFamily="Rubik, sans-serif" textAnchor="middle">1 µm</text>
    </g>

    {/* Right Side: Simulated Diffraction Pattern (matching mockup) */}
    <g display={type === "sem" ? "none" : undefined} opacity={isActive ? "0.85" : "0.45"}>
      {/* Background box for diffraction pattern */}
      <rect x="130" y="20" width="80" height="80" rx="4" fill="rgba(0,0,0,0.4)" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" />

      {/* Hexagonal dot pattern */}
      <circle cx="170" cy="60" r="3" fill="#ffffff" filter="blur(1px)" />
      <circle cx="170" cy="60" r="1.5" fill="#ffffff" />

      <circle cx="150" cy="48" r="1.5" fill="rgba(255,255,255,0.6)" filter="blur(0.5px)" />
      <circle cx="190" cy="48" r="1.5" fill="rgba(255,255,255,0.6)" filter="blur(0.5px)" />
      <circle cx="150" cy="72" r="1.5" fill="rgba(255,255,255,0.6)" filter="blur(0.5px)" />
      <circle cx="190" cy="72" r="1.5" fill="rgba(255,255,255,0.6)" filter="blur(0.5px)" />
      <circle cx="170" cy="36" r="1.5" fill="rgba(255,255,255,0.6)" filter="blur(0.5px)" />
      <circle cx="170" cy="84" r="1.5" fill="rgba(255,255,255,0.6)" filter="blur(0.5px)" />

      <circle cx="130" cy="60" r="1" fill="rgba(255,255,255,0.4)" />
      <circle cx="210" cy="60" r="1" fill="rgba(255,255,255,0.4)" />
      <circle cx="150" cy="24" r="1" fill="rgba(255,255,255,0.4)" />
      <circle cx="190" cy="24" r="1" fill="rgba(255,255,255,0.4)" />
      <circle cx="150" cy="96" r="1" fill="rgba(255,255,255,0.4)" />
      <circle cx="190" cy="96" r="1" fill="rgba(255,255,255,0.4)" />

      {/* Diffraction Scale bar (5 1/nm matching mockup) */}
      <line x1="150" y1="112" x2="190" y2="112" stroke="rgba(255,255,255,0.8)" strokeWidth="1.5" />
      <text x="170" y="106" fill="rgba(255,255,255,0.7)" fontSize="6" fontFamily="Rubik, sans-serif" textAnchor="middle">5 1/nm</text>
    </g>
  </svg>
);

const AfmChart = ({ isActive }) => (
  <svg viewBox="0 0 240 130" style={{ width: "100%", height: "100%" }} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Stylized AFM contour scan lines */}
    <g opacity={isActive ? "1" : "0.55"}>
      {/* Background base texture */}
      <rect x="15" y="10" width="170" height="110" fill="rgba(212, 157, 129, 0.015)" rx="4" />

      {/* Contour lines (copper color levels) */}
      {/* Level 1 (deepest layer) */}
      <path
        d="M 25,45 Q 60,30 110,40 T 170,80 T 130,110 T 60,95 Q 30,75 25,45 Z"
        fill="rgba(63, 33, 19, 0.25)"
        stroke="rgba(212,157,129,0.18)"
        strokeWidth="1"
      />
      {/* Level 2 */}
      <path
        d="M 40,55 Q 70,42 105,50 T 150,82 T 120,100 T 65,90 Q 45,75 40,55 Z"
        fill="rgba(110, 60, 36, 0.35)"
        stroke="rgba(212,157,129,0.3)"
        strokeWidth="1"
      />
      {/* Level 3 */}
      <path
        d="M 60,65 Q 85,55 110,60 T 135,82 T 110,92 T 75,85 Q 65,75 60,65 Z"
        fill="rgba(180, 105, 68, 0.45)"
        stroke="rgba(212,157,129,0.5)"
        strokeWidth="1"
      />
      {/* Level 4 (Highest/Thickest point) */}
      <path
        d="M 80,72 Q 95,65 110,68 T 120,80 T 110,87 T 88,83 Q 82,78 80,72 Z"
        fill="rgba(242, 165, 110, 0.55)"
        stroke="rgba(242, 165, 110, 0.8)"
        strokeWidth="1.2"
      />

      {/* Scale bar (200 nm matching mockup) */}
      <line x1="140" y1="112" x2="175" y2="112" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5" />
      <text x="157.5" y="106" fill="rgba(255,255,255,0.6)" fontSize="6" fontFamily="Rubik, sans-serif" textAnchor="middle">200 nm</text>
    </g>

    {/* Color Gradient Scale on the Right (matching mockup text) */}
    <g opacity={isActive ? "0.9" : "0.5"}>
      {/* 10 nm top label */}
      <text x="214" y="20" fill="rgba(255,255,255,0.7)" fontSize="6" fontFamily="Rubik, sans-serif" alignmentBaseline="middle">10 nm</text>

      {/* Scale Gradient Bar */}
      <rect x="200" y="25" width="8" height="80" fill="url(#afmScaleGradient)" rx="1" stroke="rgba(255,255,255,0.15)" strokeWidth="0.5" />

      {/* -10 nm bottom label */}
      <text x="214" y="110" fill="rgba(255,255,255,0.7)" fontSize="6" fontFamily="Rubik, sans-serif" alignmentBaseline="middle">-10 nm</text>
    </g>

    <defs>
      <linearGradient id="afmScaleGradient" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#f2a56e" />
        <stop offset="50%" stopColor="#6e3c24" />
        <stop offset="100%" stopColor="#1a0d07" />
      </linearGradient>
    </defs>
  </svg>
);

const UvVisChart = ({ isActive }) => (
  <svg viewBox="0 0 240 130" style={{ width: "100%", height: "100%" }} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Grid lines */}
    <line x1="25" y1="20" x2="220" y2="20" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
    <line x1="25" y1="50" x2="220" y2="50" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
    <line x1="25" y1="80" x2="220" y2="80" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
    <line x1="25" y1="110" x2="220" y2="110" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
    <line x1="25" y1="20" x2="25" y2="110" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />

    {/* Spectral line */}
    <path
      d="M 25,108 Q 50,108 60,70 Q 70,25 80,48 Q 98,90 120,90 Q 155,90 175,102 T 220,108"
      stroke={isActive ? "url(#uvvisGlow)" : "rgba(255,255,255,0.4)"}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Axes Labels */}
    <text x="12" y="65" fill="rgba(255,255,255,0.4)" fontSize="6" fontFamily="Rubik, sans-serif" textAnchor="middle" transform="rotate(-90 12 65)">Absorbance (a.u.)</text>
    <text x="122" y="125" fill="rgba(255,255,255,0.4)" fontSize="6" fontFamily="Rubik, sans-serif" textAnchor="middle">Wavelength (nm)</text>

    {/* Axis Ticks (300, 500, 700, 900) */}
    <text x="25" y="118" fill="rgba(255,255,255,0.3)" fontSize="6" fontFamily="Rubik, sans-serif" textAnchor="middle">300</text>
    <text x="90" y="118" fill="rgba(255,255,255,0.3)" fontSize="6" fontFamily="Rubik, sans-serif" textAnchor="middle">500</text>
    <text x="155" y="118" fill="rgba(255,255,255,0.3)" fontSize="6" fontFamily="Rubik, sans-serif" textAnchor="middle">700</text>
    <text x="220" y="118" fill="rgba(255,255,255,0.3)" fontSize="6" fontFamily="Rubik, sans-serif" textAnchor="middle">900</text>

    <defs>
      <linearGradient id="uvvisGlow" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#f0b07f" />
        <stop offset="100%" stopColor="#d49d81" />
      </linearGradient>
    </defs>
  </svg>
);

const SvgMap = {
  "uv-vis": UvVisChart,
  sem: SemTemChart,
  tem: SemTemChart,
  raman: RamanChart,
  afm: AfmChart,
  xps: XpsChart
};

// SVG Badge Icons matching the declassified print / modern UI layout
const WaveIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: "55%", height: "55%" }}>
    <path d="M2 12c.5-1.5 1.75-3 3.5-3s3 1.5 3.5 3c.5 1.5 1.75 3 3.5 3s3-1.5 3.5-3c.5-1.5 1.75-3 3.5-3s3 1.5 3.5 3" />
  </svg>
);

const LatticeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: "55%", height: "55%" }}>
    <circle cx="12" cy="12" r="2" fill="currentColor" />
    <circle cx="6" cy="6" r="1.2" fill="currentColor" />
    <circle cx="18" cy="6" r="1.2" fill="currentColor" />
    <circle cx="6" cy="18" r="1.2" fill="currentColor" />
    <circle cx="18" cy="18" r="1.2" fill="currentColor" />
    <line x1="6" y1="6" x2="18" y2="18" strokeWidth="0.8" strokeDasharray="1 1" stroke="currentColor" />
    <line x1="18" y1="6" x2="6" y2="18" strokeWidth="0.8" strokeDasharray="1 1" stroke="currentColor" />
    <line x1="6" y1="6" x2="18" y2="6" strokeWidth="0.8" stroke="currentColor" />
    <line x1="18" y1="6" x2="18" y2="18" strokeWidth="0.8" stroke="currentColor" />
    <line x1="18" y1="18" x2="6" y2="18" strokeWidth="0.8" stroke="currentColor" />
    <line x1="6" y1="18" x2="6" y2="6" strokeWidth="0.8" stroke="currentColor" />
  </svg>
);

const RamanIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: "55%", height: "55%" }}>
    <path d="M 3,20 L 9,20 Q 11,20 12,5 Q 13,20 15,20 L 21,20" />
  </svg>
);

const ConcentricIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: "55%", height: "55%" }}>
    <circle cx="12" cy="12" r="8" stroke="currentColor" />
    <circle cx="12" cy="12" r="5" stroke="currentColor" />
    <circle cx="12" cy="12" r="2" fill="currentColor" stroke="currentColor" />
  </svg>
);

const XpsIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: "55%", height: "55%" }}>
    <path d="M 3,20 L 8,20 Q 9.5,20 10,4 Q 10.5,20 12,20 L 15,20 Q 16.5,20 17,12 Q 17.5,20 19,20 L 21,20" />
  </svg>
);

const BadgeIconMap = {
  "uv-vis": WaveIcon,
  sem: LatticeIcon,
  tem: LatticeIcon,
  raman: RamanIcon,
  afm: ConcentricIcon,
  xps: XpsIcon
};

const EvidenceCard = ({ item, index, scrollRef }) => {
  const ChartComponent = SvgMap[item.id] || UvVisChart;
  const BadgeIcon = BadgeIconMap[item.id] || WaveIcon;

  return (
    <ScrollRevealCard scrollRef={scrollRef} index={index} className={styles.evidenceRailCard} style={{ "--motion-delay": `${index * 86}ms` }}>
      <div className={styles.evidenceRailFigure}>
        <ChartComponent isActive={true} type={item.id} />
      </div>
      <div className={styles.evidenceRailCopy}>
        <span className={styles.evidenceRailIcon} aria-hidden="true">
          <BadgeIcon />
        </span>
        <span className={styles.evidenceRailMeta}>
          <span className={styles.evidenceRailTitle}>{item.name}</span>
          <span className={styles.evidenceRailProof}>{item.proof}</span>
        </span>
        <span className={styles.evidenceRailDetail}>{item.detail}</span>
      </div>
    </ScrollRevealCard>
  );
};

const EvidenceShowcase = ({ items, scrollRef }) => {
  const sceneRef = useRef(null);
  const { scrollYProgress } = useScroll({
    container: scrollRef,
    target: sceneRef,
    offset: ["start end", "end start"],
  });
  const railProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    mass: 0.8,
    restDelta: 0.005,
  });
  const firstRailY = useTransform(railProgress, [0, 1], ["16px", "-16px"]);
  const secondRailY = useTransform(railProgress, [0, 1], ["24px", "-24px"]);
  const backgroundWordY = useTransform(railProgress, [0, 1], ["-24px", "24px"]);
  const byId = Object.fromEntries(items.map((item) => [item.id, item]));
  const firstRail = ["uv-vis", "sem", "tem"].map((id) => byId[id]).filter(Boolean);
  const secondRail = ["raman", "xps", "afm"].map((id) => byId[id]).filter(Boolean);

  return (
    <div ref={sceneRef} className={styles.evidenceScrollScene}>
      <div className={styles.evidenceScrollStage}>
        <motion.span className={styles.evidenceBackgroundWord} style={{ y: backgroundWordY }} aria-hidden="true">EVIDENCE</motion.span>
        <div className={styles.evidenceStickyCopy}>
          <span className={styles.kicker}>EVIDENCE</span>
          <EvidenceProofTitle progress={railProgress} />
          <p className={styles.evidenceLeadText}>
            The material is only useful when structure, chemistry, and morphology are verified.
          </p>
        </div>

        <div className={styles.evidenceRails} aria-label="Material evidence methods">
          <motion.div className={`${styles.evidenceRail} ${styles.evidenceRailPrimary}`} style={{ y: firstRailY }}>
            {firstRail.map((item, index) => <EvidenceCard key={item.id} item={item} index={index} scrollRef={scrollRef} />)}
          </motion.div>
          <motion.div className={`${styles.evidenceRail} ${styles.evidenceRailSecondary}`} style={{ y: secondRailY }}>
            {secondRail.map((item, index) => <EvidenceCard key={item.id} item={item} index={index + firstRail.length} scrollRef={scrollRef} />)}
          </motion.div>
        </div>
      </div>
    </div>
  );
};
const ApproachContent = ({ scrollRef }) => {
  const stageRef = useRef(null);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const root = scrollRef.current;
    const stage = stageRef.current;
    if (!root || !stage) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsActive(true);
          observer.disconnect();
        }
      },
      { root, threshold: 0.01, rootMargin: "0px 0px -8% 0px" }
    );

    observer.observe(stage);
    return () => observer.disconnect();
  }, [scrollRef]);

  return (
    <div
      ref={stageRef}
      className={`${styles.approachRebuildStage} ${isActive ? styles.approachRebuildActive : ""}`}
    >
      <div className={styles.approachRebuildCopy}>
        <div className={styles.approachRebuildEyebrow}>
          <span>MY R&amp;D APPROACH</span>
          <i aria-hidden="true" />
        </div>
        <h2
          className={`${styles.sectionTitleStacked} ${styles.spotlightTitle} ${styles.approachRebuildTitle}`}
          aria-label="From Idea To Impact"
        >
          <span className={styles.approachTitleLine}>
            {renderFilledTitleWord("From", styles.evidenceTitleLight)}
            {renderFilledTitleWord("Idea", styles.evidenceTitleLight)}
          </span>
          <span className={styles.approachTitleLine}>
            {renderFilledTitleWord("To", styles.evidenceTitleLight)}
            {renderFilledTitleWord("Impact.", styles.spotlightTitleCopper)}
          </span>
        </h2>
        <p className={styles.approachRebuildLead}>
          I build the process, measure the output,<br />
          and move research toward real-world use.
        </p>
        <div className={styles.approachRebuildActions}>
          <Link to={researchProfile.href}><TbArrowUpRight aria-hidden="true" /><span>View {researchProfile.label}</span></Link>
          <Link to="/venture">Explore the CFE commercialization case <TbArrowUpRight aria-hidden="true" /></Link>
          <a href="mailto:saeedarabha@outlook.com"><TbMail aria-hidden="true" /><span>Contact Me</span></a>
        </div>
      </div>

      <div className={styles.approachRebuildSystem} aria-label="R&D framework focus areas">
        <span className={styles.approachRebuildAxis} aria-hidden="true" />
        <span className={styles.approachRebuildCore} aria-hidden="true">R&amp;D</span>
        <div className={styles.approachRebuildNodes}>
          {approachOrbitSteps.map(({ number, title, detail, Icon }, index) => (
            <article
              key={number}
              className={styles.approachRebuildNode}
              style={{ "--delay": `${index * 110}ms` }}
            >
              <span className={styles.approachRebuildNodeIcon} aria-hidden="true"><Icon /></span>
              <span className={styles.approachRebuildNodeCopy}>
                <span>{number}</span>
                <strong>{title}</strong>
                <em>{detail}</em>
              </span>
            </article>
            ))}
        </div>
      </div>
    </div>
  );
};
const WorkStory = () => {
  const scrollRef = useRef(null);
  usePageReveals(scrollRef);
  const [isMounted, setIsMounted] = useState(false);
  const { scrollYProgress } = useScroll({ container: scrollRef });
  const smoothProgress = useSpring(scrollYProgress, storySpring);
  const glowOpacity = useTransform(smoothProgress, [0, 0.12, 1], [0.42, 0.9, 0.68]);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const { handleScroll } = useWorkStoryEffects(scrollRef);

  return (
    <>
      <SEO {...routeSeo["/R&D-Portfolio"]} />
      <motion.main
        className={styles.page}
        ref={scrollRef}
        onScroll={handleScroll}
        data-site-motion-ignore="true"
      >
        <div className={styles.glowingBg} aria-hidden="true" />
        <div className={styles.progressTrack} aria-hidden="true">
          <motion.span
            style={{
              scaleX: smoothProgress,
              opacity: glowOpacity,
              transformOrigin: "left center",
            }}
          />
        </div>

        <header className={styles.hero} data-reveal>
          <div className={styles.heroFrame}>
            <div className={styles.heroCopy}>
              <HeroGraphene />
              <h1 data-page-entrance="title">
                <span>R<span className={styles.regularAmp}>&</span>D JOURNEY</span>
              </h1>
              <p data-page-entrance="kicker">Process & Metrology Engineer</p>

              <div className={styles.chain} aria-label="R&D skills">
                {chain.map((item, index) => (
                  <span key={item} data-page-entrance="journey" data-entrance-order={index}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <a className={styles.heroScrollCue} data-page-entrance="guide" href="#gap" aria-label="Scroll to the story">
            <i />
            <span>Scroll</span>
          </a>
        </header>

        <div className={styles.storyGrid}>
          {isMounted && <GapSection scrollRef={scrollRef} />}

          <SectionShell
            scrollRef={scrollRef}
            id="process"
            kicker="The Answer"
            title={
              <ProcessQualityTitle />
            }
            className={styles.asymProcess}
          >
            <div className={styles.cfeProcessImage} aria-hidden="true" />
            <div className={styles.sectionIntro}>
              <div>
                <p className={styles.lead}>
                  A dry, gas-driven route that converts layered powders into scalable 2D material populations.
                </p>
              </div>
            </div>
            <InteractiveProcessMap steps={processSteps} scrollRef={scrollRef} />
          </SectionShell>

          <SectionShell
            scrollRef={scrollRef}
            id="system"
            className={`${styles.splitSection} ${styles.asymSystem}`}
          >
            <div className={styles.systemCopy}>
              <SystemSpotlightTitle />
              <p className={`${styles.lead} ${styles.systemLead}`}>
                I tune the operating window,<br />
                then connect each variable<br />
                to material output.
              </p>
            </div>
            <div className={styles.variablePanel}>
              <h3>
                <TbHexagon aria-hidden="true" />
                <span>Controlled Variables</span>
              </h3>
              <div className={styles.controlledList}>
                {variables.map(({ label, Icon }, index) => (
                  <span key={label} style={{ "--delay": `${index * 70}ms` }}>
                    <Icon aria-hidden="true" />
                    <em>{label}</em>
                  </span>
                ))}
              </div>
            </div>
          </SectionShell>

          <SectionShell
            scrollRef={scrollRef}
            id="evidence"
            className={styles.asymEvidence}
            eager
          >
            <EvidenceShowcase items={characterization} scrollRef={scrollRef} />
          </SectionShell>
          <SectionShell
            scrollRef={scrollRef}
            id="modeling"
            title={null}
            className={styles.asymModeling}
            eager
          >
            <ProductQualityShowcase items={productQualityMetrics} scrollRef={scrollRef} />
          </SectionShell>
          <SectionShell
            scrollRef={scrollRef}
            id="materials"
            className={styles.asymMaterials}
            eager
          >
            <ExfoliatedMaterialsShowcase samples={exfoliatedMaterialSamples} scrollRef={scrollRef} />
          </SectionShell>

          <SectionShell
            scrollRef={scrollRef}
            id="industry"
            kicker="INDUSTRY"
            title={
              <SpotlightTitle words={["From", "Research", "To", "Value"]} className={styles.splitLineLayout} />
            }
            className={styles.asymIndustry}
          >
            <p className={styles.lead}>
              The work shifts from making a material once to making it reliably.
            </p>
            <div className={styles.beforeAfter}>
              <article>
                <span>Before</span>
                <h3>Academic<br />Question</h3>
                <p>Can the material be produced and measured?</p>
              </article>
              <article>
                <span>After</span>
                <h3>Industrial<br />Question</h3>
                <p>
                  Can the process deliver consistent material at usable scale?
                </p>
              </article>
            </div>
            <div className={styles.valueScholarshipBand} aria-label="Scholarship and commercialization support">
              <div className={styles.valueScholarshipTrack}>
                {[...valueScholarships, ...valueScholarships].map((award, index) => (
                  <span key={`${award.name}-${index}`}>
                    <strong>{award.name}</strong>
                    <em>{award.place}</em>
                    <b>{award.amount}</b>
                  </span>
                ))}
              </div>
            </div>
          </SectionShell>

          <SectionShell
            scrollRef={scrollRef}
            id="research-highlights"
            kicker="EVIDENCE & CROSS-LINKS"
            title="Verified R&D Benchmarks & Technical Guides"
            className={styles.researchHighlightsSection}
            eager
          >
            <p className={styles.lead}>
              Saeed Arabha connects compressible flow exfoliation (CFE) process engineering, multi-instrument 2D materials metrology, and atomistic modeling into one iterative workflow.
            </p>
            <div className={styles.researchHighlightsGrid}>
              {researchHighlightPillars.map((pillar) => (
                <article key={pillar.id} className={styles.researchHighlightCard} id={pillar.id}>
                  <span className={styles.researchHighlightEyebrow}>{pillar.eyebrow}</span>
                  <h3>{pillar.title}</h3>
                  <ul className={styles.researchHighlightList}>
                    {pillar.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <nav className={styles.researchHighlightLinks} aria-label={`${pillar.title} related links`}>
                    {pillar.links.map((item) =>
                      item.href ? (
                        <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer">
                          <span>{item.label}</span>
                          <TbArrowUpRight aria-hidden="true" />
                        </a>
                      ) : (
                        <Link key={item.to} to={item.to}>
                          <span>{item.label}</span>
                          <TbArrowUpRight aria-hidden="true" />
                        </Link>
                      )
                    )}
                  </nav>
                </article>
              ))}
            </div>
          </SectionShell>

          <SectionShell
            scrollRef={scrollRef}
            id="approach"
            className={styles.asymApproach}
            eager
          >
            <ApproachContent scrollRef={scrollRef} />
          </SectionShell>
        </div>
      </motion.main>
    </>
  );
};

export default WorkStory;
