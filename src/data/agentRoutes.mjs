export const siteOrigin = 'https://www.saeedarabha.com';

export const coreMarkdownRoutes = {
  '/': {
    title: 'Saeed Arabha | Materials Scientist & Researcher',
    summary: 'Materials scientist and PhD mechanical engineer (Toronto, ON) connecting graphene and 2D materials synthesis, compressible flow exfoliation (CFE), experimental metrology, and molecular dynamics.',
    sections: [
      '## Focus areas',
      '- Compressible flow exfoliation (CFE) and scalable production of graphene, hBN, and MoS2',
      '- Experimental metrology across Raman spectroscopy, XPS, TEM, SEM, AFM, and UV-Vis',
      '- Classical and machine-learning interatomic potential molecular dynamics and continuum heat-transfer modeling',
      '- Materials commercialization, customer discovery (40+ interviews), and pilot validation planning',
      '',
      '## Key links',
      `- [R&D Portfolio](${siteOrigin}/R&D-Portfolio)`,
      `- [Research Profile & Academic CV](${siteOrigin}/AcademicCV)`,
      `- [Resume PDF](${siteOrigin}/materials-rd-resume.pdf)`,
      `- [Venture Case Study](${siteOrigin}/venture)`,
      `- [The Journal (13 peer-reviewed paper stories)](${siteOrigin}/journal/)`,
      `- [Meet Graphene](${siteOrigin}/Graphene)`,
      `- [Metrology of 2D Materials](${siteOrigin}/metrology)`,
      `- [Atomic Simulation](${siteOrigin}/simulate-atoms)`,
      `- [Nanofluids & Interfacial Heat Transfer](${siteOrigin}/nanofluids)`,
      `- [Full Agent Guide (llms.txt)](${siteOrigin}/llms.txt)`,
    ],
  },
  '/R&D-Portfolio': {
    title: 'R&D Portfolio | Saeed Arabha | Materials, Process & Metrology',
    summary: 'How compressible flow exfoliation, multi-technique metrology, and atomistic/CFD modeling connect processing conditions to 2D nanomaterial structure and quality.',
    sections: [
      '## Highlights',
      '- High-pressure gas shear exfoliates layered feedstocks (graphite, hBN, MoS2) into few-layer nanoplatelets.',
      '- Systematic study of carrier gas, pressure, temperature, and nozzle flow conditions.',
      '- Direct characterization feedback loop using TEM, SEM, AFM, Raman, XPS, and UV-Vis.',
      `- Related reading: [Venture case study](${siteOrigin}/venture) · [Publication archive](${siteOrigin}/journal/)`,
    ],
  },
  '/AcademicCV': {
    title: 'Saeed Arabha | Research Profile & Academic CV',
    summary: 'PhD in Mechanical Engineering (York University, Toronto). Experience across 2D nanomaterials synthesis, compressible flow exfoliation, surface characterization, automated deposition, and computational modeling.',
    sections: [
      '## Quick links',
      `- [Download Resume (PDF)](${siteOrigin}/materials-rd-resume.pdf)`,
      `- [R&D Portfolio](${siteOrigin}/R&D-Portfolio)`,
      `- [Metrology & Thesis Figures](${siteOrigin}/metrology)`,
      `- [Journal Publications](${siteOrigin}/journal/)`,
    ],
  },
  '/venture': {
    title: 'Venture | Saeed Arabha — Materials Commercialization Case Study',
    summary: 'Lab2Market / Inventor to Founder commercialization case study led by Saeed Arabha (Entrepreneurial Lead) with Reza Rizvi (Technical Lead): 40+ customer discovery interviews, entry-market selection (graphite/mining licensing and concrete/composite additives), and a six-month pilot validation plan.',
    sections: [
      '## Key takeaways',
      '- Four recurring customer requirements: scalable production, application-matched cost, consistent quality specifications, and industrial supply volume.',
      '- Two candidate entry routes: process licensing/advisory for graphite and mining producers, and direct additive supply for concrete and composites.',
      `- Underlying science: [R&D Portfolio](${siteOrigin}/R&D-Portfolio) · [Journal papers](${siteOrigin}/journal/)`,
    ],
  },
  '/Graphene': {
    title: 'Meet Graphene | Saeed Arabha',
    summary: 'Interactive 3D lattice explorer and scientific guide to graphene: discovery, mechanical/electrical/thermal/optical properties, production trade-offs, characterization, applications, and related 2D sheets (hBN, MoS2).',
    sections: [
      `- Full HTML interactive explorer: ${siteOrigin}/Graphene`,
      `- Related characterization guide: ${siteOrigin}/metrology`,
      `- Published research stories: ${siteOrigin}/journal/`,
    ],
  },
  '/metrology': {
    title: 'Metrology of 2D Materials | Saeed Arabha',
    summary: 'Practical guide to six characterization tools used in 2D materials R&D (UV-Vis, TEM, AFM, SEM, XPS, and Raman spectroscopy) paired with original PhD dissertation measurements on graphene, hBN, and MoS2.',
    sections: [
      `- Full HTML guide with interactive Raman & calibration explorers: ${siteOrigin}/metrology`,
      `- Related R&D work: ${siteOrigin}/R&D-Portfolio`,
    ],
  },
  '/simulate-atoms': {
    title: 'Atomic Simulation | Saeed Arabha',
    summary: 'Interactive molecular dynamics guide progressing from a single water molecule and Lennard-Jones pair potentials to interfacial heat transport, graphene exfoliation pathways, and machine-learning interatomic potentials.',
    sections: [
      `- Interactive simulations: ${siteOrigin}/simulate-atoms`,
      `- Published MD studies: ${siteOrigin}/journal/`,
    ],
  },
  '/nanofluids': {
    title: 'Nanofluids & Interfacial Heat Transfer | Saeed Arabha',
    summary: 'How ordered liquid nanolayers at solid-liquid nanoparticle interfaces shape local density, viscosity, and thermal boundary conductance.',
    sections: [
      `- Full illustrated article: ${siteOrigin}/nanofluids`,
      `- Related MD & continuum papers: ${siteOrigin}/journal/`,
    ],
  },
  '/journal/': {
    title: 'The Journal | Saeed Arabha — Peer-Reviewed Research Stories',
    summary: 'Plain-language research stories, methods, and key findings behind 13 peer-reviewed publications on 2D materials, compressible flow exfoliation, thermal transport, and molecular dynamics.',
    sections: [
      `- Full publication index: ${siteOrigin}/llms.txt`,
      `- Sitemap: ${siteOrigin}/sitemap.xml`,
    ],
  },
};

export const journalPaperRoutes = {
  'free-energy-mapping-of-gas-assisted-exfoliation-pathways-for-graphene-under-compressible-flow-im': {
    year: 2026,
    title: 'Free-Energy Mapping of Gas-Assisted Exfoliation Pathways for Graphene under Compressible Flow: Implications for High-Volume Nanocomposite Applications',
  },
  'compressible-flow-exfoliation-of-two-dimensional-nanomaterials-insights-into-layer-separation-in': {
    year: 2026,
    title: 'Compressible Flow Exfoliation of Two-Dimensional Nanomaterials: Insights Into Layer Separation Informed by Gas Dynamics',
  },
  'nonreciprocal-forces-enable-cold-to-hot-heat-transfer-between-nanoparticles': {
    year: 2023,
    title: 'Nonreciprocal forces enable cold-to-hot heat transfer between nanoparticles',
  },
  'lattice-thermal-conductivity-and-young-s-modulus-of-xn-4-x-be-mg-and-pt-2d-materials-using-machi': {
    year: 2023,
    title: "Lattice thermal conductivity and Young's modulus of XN 4 (X= Be, Mg and Pt) 2D materials using machine learning interatomic potentials",
  },
  'interfacial-thermal-conductance-between-tio2-nanoparticle-and-water-a-molecular-dynamics-study': {
    year: 2022,
    title: 'Interfacial thermal conductance between TiO2 nanoparticle and water: A molecular dynamics study',
  },
  'interactions-of-gas-particles-with-graphene-during-high-throughput-compressible-flow-exfoliation': {
    year: 2022,
    title: 'Interactions of gas particles with graphene during high-throughput compressible flow exfoliation: A Molecular Dynamics simulations study',
  },
  'recent-advances-in-lattice-thermal-conductivity-calculation-using-machine-learning-interatomic-p': {
    year: 2021,
    title: 'Recent advances in lattice thermal conductivity calculation using machine-learning interatomic potentials',
  },
  'thermo-mechanical-properties-of-nitrogenated-holey-graphene-c2n-a-comparison-of-machine-learning': {
    year: 2021,
    title: 'Thermo-mechanical properties of nitrogenated holey graphene (C2N): A comparison of machine-learning-based and classical interatomic potentials',
  },
  'elucidation-of-thermo-mechanical-properties-of-silicon-nanowires-from-a-molecular-dynamics-persp': {
    year: 2021,
    title: 'Elucidation of thermo-mechanical properties of silicon nanowires from a molecular dynamics perspective',
  },
  'engineered-porous-borophene-with-tunable-anisotropic-properties': {
    year: 2020,
    title: 'Engineered porous borophene with tunable anisotropic properties',
  },
  'effect-of-planar-torsional-deformation-on-the-thermal-conductivity-of-2d-nanomaterials-a-molecul': {
    year: 2020,
    title: 'Effect of planar torsional deformation on the thermal conductivity of 2D nanomaterials: A molecular dynamics study',
  },
  'thermal-transport-at-a-nanoparticle-water-interface-a-molecular-dynamics-and-continuum-modeling': {
    year: 2019,
    title: 'Thermal transport at a nanoparticle-water interface: A molecular dynamics and continuum modeling study',
  },
  'importance-of-nanolayer-formation-in-nanofluid-properties-equilibrium-molecular-dynamic-simulati': {
    year: 2018,
    title: 'Importance of nanolayer formation in nanofluid properties: Equilibrium molecular dynamic simulations for Ag-water nanofluid',
  },
};
