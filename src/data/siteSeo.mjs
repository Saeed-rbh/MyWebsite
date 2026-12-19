import { opticalSensor } from './opticalSensor.mjs';

export const siteUrl = 'https://www.saeedarabha.com';
export const defaultSocialImage = '/images/social-card.png';
export const defaultSocialAlt = 'Saeed Arabha — Materials Scientist & Process Engineer: Materials R&D, Process Development, and Metrology.';

export const person = {
  '@type': 'Person',
  '@id': `${siteUrl}/#person`,
  name: 'Saeed Arabha',
  jobTitle: 'Materials Scientist and Process & Metrology Engineer',
  description: 'Materials scientist (PhD in Mechanical Engineering, York University) specializing in graphene and 2D materials, compressible flow exfoliation, experimental metrology, and molecular dynamics.',
  url: `${siteUrl}/`,
  image: `${siteUrl}/images/saeed-arabha.webp`,
  sameAs: [
    'https://www.linkedin.com/in/saeedarabha/',
    'https://scholar.google.com/citations?user=mroBfIwAAAAJ',
    'https://orcid.org/0000-0002-6183-5066',
    'https://www.researchgate.net/profile/Saeed-Arabha',
    'https://github.com/Saeed-rbh',
  ],
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'York University' },
    { '@type': 'CollegeOrUniversity', name: 'IK International University' },
  ],
  hasCredential: [
    {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'degree',
      name: 'PhD in Mechanical Engineering',
      recognizedBy: { '@type': 'CollegeOrUniversity', name: 'York University' },
    },
    {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'degree',
      name: 'Master of Science in Mechanical Engineering, Energy Conversion',
      recognizedBy: { '@type': 'CollegeOrUniversity', name: 'IK International University' },
    },
    {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'degree',
      name: 'Bachelor of Science in Mechanical Engineering',
      recognizedBy: { '@type': 'CollegeOrUniversity', name: 'IK International University' },
    },
    {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'certificate',
      name: 'mIRage-Raman Main Operator Certification',
    },
  ],
  award: [
    'Lab2Market Validate (Mitacs Award, $1,000), 2025',
    'Mitacs Globalink Research Award ($6,000), Visiting Researcher, Universität Kassel, Germany, 2025',
    'Ranked 1st Among the BS Mechanical Engineering Alumni, IK International University',
  ],
  knowsAbout: [
    'Materials science',
    'Graphene',
    'Two-dimensional materials',
    'Compressible flow exfoliation',
    'Experimental metrology',
    'Molecular dynamics',
    'Raman spectroscopy',
    'X-ray photoelectron spectroscopy',
    'Research commercialization',
  ],
};

export const website = {
  '@type': 'WebSite',
  '@id': `${siteUrl}/#website`,
  name: 'Saeed Arabha',
  url: `${siteUrl}/`,
  publisher: { '@id': person['@id'] },
};

export const routeSeo = {
  '/': {
    title: 'Saeed Arabha | Materials Scientist & Process Engineer',
    description: 'Materials scientist (PhD in Mechanical Engineering, York University): compressible flow exfoliation, 2D material metrology, and molecular dynamics.',
    type: 'website',
  },
  '/R&D-Portfolio': {
    title: 'Materials, Process & Metrology R&D | Saeed Arabha',
    description: 'R&D portfolio covering compressible flow exfoliation of graphene, h-BN, and MoS2, experimental characterization, and multiscale modeling.',
    type: 'website',
  },
  '/AcademicCV': {
    title: 'Academic CV & Research Profile | Saeed Arabha',
    description: 'PhD in Mechanical Engineering, York University (Toronto): 13 peer-reviewed papers, CFE process development, XPS/Raman metrology, and awards.',
    type: 'profile',
  },
  '/venture': {
    title: 'Graphene & CFE Commercialization Case | Saeed Arabha',
    description: 'Lab2Market commercialization case study built on 40+ customer interviews, two entry markets (graphite mining and concrete additives), and pilot milestones.',
    type: 'article',
    image: '/images/commercialization/commercialization-social.png',
    imageAlt: 'Saeed Arabha, Research commercialization, from materials science to market. Customer discovery, market strategy, and scale-up.',
  },
  '/Graphene': {
    title: 'What is graphene, and why does it matter? | Saeed Arabha',
    description: 'Guide to graphene from pencil graphite to a single carbon sheet: measured properties, exfoliation routes, Raman checks, and 2D material uses.',
    type: 'article',
  },
  '/metrology': {
    title: 'How do we characterize 2D materials? | Saeed Arabha',
    description: 'How do we study atomically thin materials? A plain-language guide to six instruments, what they measure, and what my thesis results show.',
    type: 'article',
  },
  '/nanofluids': {
    title: 'Nanofluids & Interfacial Heat Transfer | Saeed Arabha',
    description: 'How suspended nanoparticles and structured water nanolayers alter liquid density, viscosity, and cooling across Ag-water and TiO2 MD studies.',
    type: 'article',
  },
  '/simulate-atoms': {
    title: 'Atomistic Simulation & MD Guide | Saeed Arabha',
    description: 'Interactive water and Lennard-Jones molecular dynamics guide linking trajectories and MSD to published thermal transport and graphene exfoliation studies.',
    type: 'article',
  },
  [opticalSensor.path]: {
    title: `${opticalSensor.title} — Saeed Arabha`,
    description: 'Explore 29 simulations of a self-sensing graphene mirror designed to hold optical alignment for 55 seconds without a beacon.',
    image: opticalSensor.path + 'pbr_qpu.webp',
    imageAlt: 'Model of the optical bench showing the light paths through the steering mirror',
    type: 'article',
  },
  '/journal/': {
    title: 'Research Journal | Saeed Arabha',
    description: 'Explore a self-sensing mirror for quantum optics and 13 peer-reviewed papers on graphene, 2D materials, heat transfer and molecular dynamics.',
    type: 'website',
  },
  '/privacy': {
    title: 'Privacy Policy & Analytics Notice | Saeed Arabha',
    description: 'Privacy policy for saeedarabha.com covering Google Analytics 4 (G-F5P7NKYSF4), Vercel Speed Insights, and contact details (Arabha@Yorku.ca).',
    type: 'website',
  },
};

export const journalSeoBySlug = {
  'free-energy-mapping-of-gas-assisted-exfoliation-pathways-for-graphene-under-compressible-flow-im': {
    title: 'Free-Energy Mapping of Graphene Exfoliation | Journal',
    description: 'Free-energy and steered MD comparison showing gas flow lowers graphene edge-peeling barriers more than sliding across compressible-flow conditions.',
  },
  'compressible-flow-exfoliation-of-two-dimensional-nanomaterials-insights-into-layer-separation-in': {
    title: 'Gas Dynamics in Compressible Flow Exfoliation | Journal',
    description: 'Shock-tube and nozzle h-BN experiments with 1D flow modeling show gas acceleration and particle thrust drive layer separation more than shock waves.',
  },
  'nonreciprocal-forces-enable-cold-to-hot-heat-transfer-between-nanoparticles': {
    title: 'Nonreciprocal Nanoparticle Heat Transfer | Journal',
    description: 'Controlled unequal forces turn two copper nanoparticles into a nanoscale refrigerator, mapping trade-offs among cooling power, work, and precision.',
  },
  'lattice-thermal-conductivity-and-young-s-modulus-of-xn-4-x-be-mg-and-pt-2d-materials-using-machi': {
    title: 'XN4 2D Thermal Conductivity & Stiffness via MLIP | Journal',
    description: 'Machine-learning interatomic potentials compare BeN4, MgN4, and PtN4 monolayers, showing heat transport and stiffness rank differently by direction.',
  },
  'interfacial-thermal-conductance-between-tio2-nanoparticle-and-water-a-molecular-dynamics-study': {
    title: 'TiO2–Water Interfacial Thermal Conductance | Journal',
    description: 'Molecular dynamics shows electrostatic interactions dominate cooling at a TiO2 nanoparticle–water interface far more than particle size or wettability.',
  },
  'interactions-of-gas-particles-with-graphene-during-high-throughput-compressible-flow-exfoliation': {
    title: 'Gas–Graphene Collisions in Flow Exfoliation | Journal',
    description: 'Atomistic trajectories reveal gas streams slide graphene layers laterally before vertical separation, shaped by flow speed, pressure, and gas species.',
  },
  'recent-advances-in-lattice-thermal-conductivity-calculation-using-machine-learning-interatomic-p': {
    title: 'ML Potentials for Lattice Thermal Conductivity | Journal',
    description: 'Perspective on machine-learning interatomic potentials for thermal conductivity: where DFT-trained models match well and where validation still fails.',
  },
  'thermo-mechanical-properties-of-nitrogenated-holey-graphene-c2n-a-comparison-of-machine-learning': {
    title: 'C2N Thermo-Mechanical Models: ML vs Classical | Journal',
    description: 'Comparing ML and classical potentials for holey graphene C2N: learned forces match DFT heat transport better and reveal 2% vacancy failure.',
  },
  'elucidation-of-thermo-mechanical-properties-of-silicon-nanowires-from-a-molecular-dynamics-persp': {
    title: 'Silicon Nanowire Thermo-Mechanical MD Study | Journal',
    description: 'Molecular dynamics review of how nanowire width, length, temperature, and simulation method reshape heat conduction and failure in silicon wires.',
  },
  'engineered-porous-borophene-with-tunable-anisotropic-properties': {
    title: 'Porous Borophene Anisotropic Properties | Journal',
    description: 'Elliptical pores tune directional heat flow or stiffness in borophene, though one pore geometry rarely balances both properties at once.',
  },
  'effect-of-planar-torsional-deformation-on-the-thermal-conductivity-of-2d-nanomaterials-a-molecul': {
    title: 'Torsion & Wrinkles in 2D Thermal Conductivity | Journal',
    description: 'Molecular dynamics across twisted graphene, h-BN, and MoS2 shows thermal conductivity drops with the square of wrinkle height.',
  },
  'thermal-transport-at-a-nanoparticle-water-interface-a-molecular-dynamics-and-continuum-modeling': {
    title: 'Ag Nanoparticle–Water Interface Heat Transfer | Journal',
    description: 'Resolving 0.2 nm water shells over 2,000 MD runs reveals picosecond cooling near silver and how continuum models must treat the boundary.',
  },
  'importance-of-nanolayer-formation-in-nanofluid-properties-equilibrium-molecular-dynamic-simulati': {
    title: 'Ag–Water Nanofluid Nanolayer Density & Viscosity | Journal',
    description: 'Equilibrium MD models Ag–water nanofluids as particle, ordered water nanolayer, and bulk liquid to fix errors in two-component mixture rules.',
  },
};

export const commercializationSeo = routeSeo['/venture'];

export function canonicalPath(path) {
  let decoded = path || '/';
  try {
    decoded = decodeURIComponent(decoded);
  } catch {
    // Keep raw path when percent-decoding fails
  }
  const lowerTrimmed = decoded.toLowerCase().replace(/\/$/, '');
  if (lowerTrimmed === '/simulate-atoms') return '/simulate-atoms';
  if (lowerTrimmed === '/metrology') return '/metrology';
  if (lowerTrimmed === '/nanofluids') return '/nanofluids';
  if (lowerTrimmed === '/graphene') return '/Graphene';
  if (lowerTrimmed === '/academiccv') return '/AcademicCV';
  if (['/work-story', '/r&d-portfolio'].includes(lowerTrimmed)) return '/R&D-Portfolio';
  if (['/commercialization', '/venture'].includes(lowerTrimmed)) return '/venture';
  if (lowerTrimmed === '/privacy') return '/privacy';
  if (lowerTrimmed === '/mafia') return '/Mafia';
  if (lowerTrimmed === '/journal') return '/journal/';
  if (decoded.startsWith('/journal/') && !decoded.endsWith('/')) return `${decoded}/`;
  return decoded;
}

export function getRouteSeo(path) {
  const canonical = canonicalPath(path);
  if (routeSeo[canonical]) return routeSeo[canonical];
  const journalMatch = canonical.match(/^\/journal\/([^/]+)\/$/);
  if (journalMatch && Object.hasOwn(journalSeoBySlug, journalMatch[1])) {
    return { ...journalSeoBySlug[journalMatch[1]], type: 'article' };
  }
  return null;
}

function breadcrumbList(id, items) {
  return {
    '@type': 'BreadcrumbList',
    '@id': id,
    itemListElement: items.map(([name, item], index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item,
    })),
  };
}

export function buildAtomsSchema(atomsArticle) {
  const url = `${siteUrl}/simulate-atoms`;
  const seo = routeSeo['/simulate-atoms'];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      person,
      website,
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: seo.title,
        description: seo.description,
        inLanguage: 'en',
        isPartOf: { '@id': website['@id'] },
        mainEntity: { '@id': `${url}#article` },
        breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: atomsArticle?.title || 'Matter, atom by atom: a guide to atomistic simulation',
        description: seo.description,
        mainEntityOfPage: { '@id': `${url}#webpage` },
        author: { '@id': person['@id'] },
        publisher: { '@id': person['@id'] },
        image: [
          `${siteUrl}/journal-figures/nanoparticle-water-shells.jpg`,
          `${siteUrl}${defaultSocialImage}`,
        ],
        inLanguage: 'en',
        isAccessibleForFree: true,
        about: [
          'Molecular dynamics',
          'Atomistic simulation',
          'Interatomic potentials',
          'Interfacial thermal transport',
        ],
        citation: (atomsArticle?.sources || []).filter(s => s.url).map(s => s.url),
      },
      breadcrumbList(`${url}#breadcrumb`, [
        ['Home', `${siteUrl}/`],
        ['Atomic Simulation', url],
      ]),
    ],
  };
}

export function buildMetrologySchema(metrologyArticle) {
  const url = `${siteUrl}/metrology`;
  const seo = routeSeo['/metrology'];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      person,
      website,
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: seo.title,
        description: seo.description,
        inLanguage: 'en',
        isPartOf: { '@id': website['@id'] },
        mainEntity: { '@id': `${url}#article` },
        breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: metrologyArticle?.title || 'How do we characterize 2D materials?',
        description: seo.description,
        mainEntityOfPage: { '@id': `${url}#webpage` },
        author: { '@id': person['@id'] },
        publisher: { '@id': person['@id'] },
        image: [
          `${siteUrl}/images/metrology/device-raman-principle-v1.webp`,
          `${siteUrl}/images/metrology/mos2-xps.webp`,
          `${siteUrl}${defaultSocialImage}`,
        ],
        inLanguage: 'en',
        isAccessibleForFree: true,
        about: ['Metrology', 'Two-dimensional materials', 'Materials characterization'],
        citation: (metrologyArticle?.sources || []).filter(s => s.url).map(s => s.url),
      },
      breadcrumbList(`${url}#breadcrumb`, [
        ['Home', `${siteUrl}/`],
        ['Metrology', url],
      ]),
    ],
  };
}

export function buildGrapheneSchema(grapheneArticle) {
  const url = `${siteUrl}/Graphene`;
  const seo = routeSeo['/Graphene'];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      person,
      website,
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: seo.title,
        description: seo.description,
        inLanguage: 'en',
        isPartOf: { '@id': website['@id'] },
        mainEntity: { '@id': `${url}#article` },
        breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: grapheneArticle?.title || 'What is graphene, and why does it matter?',
        description: seo.description,
        mainEntityOfPage: { '@id': `${url}#webpage` },
        author: { '@id': person['@id'] },
        publisher: { '@id': person['@id'] },
        inLanguage: 'en',
        isAccessibleForFree: true,
        image: [
          `${siteUrl}/images/commercialization/graphite.webp`,
          `${siteUrl}${defaultSocialImage}`,
        ],
        about: { '@type': 'Thing', name: 'Graphene' },
        citation: (grapheneArticle?.sources || []).filter(s => s.url).map(source => source.url),
      },
      breadcrumbList(`${url}#breadcrumb`, [
        ['Home', `${siteUrl}/`],
        ['Graphene', url],
      ]),
    ],
  };
}

const defaultNanofluidsCitations = [
  'https://eta-publications.lbl.gov/publications/nanofluid-based-direct-absorption',
  'https://doi.org/10.1016/j.molliq.2018.05.122',
  'https://doi.org/10.1063/1.5084234',
  'https://doi.org/10.1016/j.molliq.2021.118053',
];

export function buildNanofluidsSchema(nanofluidsArticle) {
  const url = `${siteUrl}/nanofluids`;
  const seo = routeSeo['/nanofluids'];
  const citations = (nanofluidsArticle?.sources || []).filter(s => s.url).map(s => s.url);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      person,
      website,
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: seo.title,
        description: seo.description,
        inLanguage: 'en',
        isPartOf: { '@id': website['@id'] },
        mainEntity: { '@id': `${url}#article` },
        breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: nanofluidsArticle?.title || 'Meet Nanofluids.',
        description: seo.description,
        mainEntityOfPage: { '@id': `${url}#webpage` },
        author: { '@id': person['@id'] },
        publisher: { '@id': person['@id'] },
        image: [
          `${siteUrl}/images/nanofluids/collecting-sunlight.webp`,
          `${siteUrl}${defaultSocialImage}`,
        ],
        inLanguage: 'en',
        isAccessibleForFree: true,
        about: [
          'Nanofluids',
          'Interfacial thermal conductance',
          'Nanolayer formation',
          'Molecular dynamics',
        ],
        citation: citations.length > 0 ? citations : defaultNanofluidsCitations,
      },
      breadcrumbList(`${url}#breadcrumb`, [
        ['Home', `${siteUrl}/`],
        ['Nanofluids', url],
      ]),
    ],
  };
}

export function buildJournalCollectionSchema(papers) {
  const url = `${siteUrl}/journal/`;
  const seo = routeSeo['/journal/'];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      person,
      website,
      {
        '@type': 'CollectionPage',
        '@id': `${url}#collection`,
        url,
        name: seo.title,
        description: seo.description,
        inLanguage: 'en',
        about: { '@id': person['@id'] },
        isPartOf: { '@id': website['@id'] },
        breadcrumb: { '@id': `${url}#breadcrumb` },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: papers.length,
          itemListElement: papers.map((paper, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            url: `${siteUrl}/journal/${paper.slug}/`,
            name: paper.title,
          })),
        },
      },
      breadcrumbList(`${url}#breadcrumb`, [
        ['Home', `${siteUrl}/`],
        ['Journal', url],
      ]),
    ],
  };
}

export function buildJournalPaperSchema(paper) {
  const url = `${siteUrl}/journal/${paper.slug}/`;
  const seo = journalSeoBySlug[paper.slug];
  const doiMatch = typeof paper.url === 'string' ? paper.url.match(/doi\.org\/(.+)$/i) : null;
  const doi = doiMatch ? doiMatch[1] : null;
  const figureImages = (paper.figures || []).map(f => `${siteUrl}${f.src}`);
  const image = figureImages.length > 0
    ? [...figureImages, `${siteUrl}${defaultSocialImage}`]
    : `${siteUrl}${defaultSocialImage}`;
  const headline = paper.editorial?.headline || paper.title;
  const description = seo?.description || paper.summary;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      person,
      website,
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: seo?.title || `${paper.title} | Journal`,
        description,
        inLanguage: 'en',
        isPartOf: { '@id': website['@id'] },
        mainEntity: { '@id': `${url}#article` },
        breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline,
        description,
        mainEntityOfPage: { '@id': `${url}#webpage` },
        author: { '@id': person['@id'] },
        publisher: { '@id': person['@id'] },
        image,
        inLanguage: 'en',
        isAccessibleForFree: true,
        about: {
          '@type': 'ScholarlyArticle',
          headline: paper.title,
          author: (paper.authors || []).map(name =>
            /Saeed\s+Arabha/i.test(name) ? { '@id': person['@id'] } : { '@type': 'Person', name }
          ),
          datePublished: String(paper.publishedDate || paper.datePublished || paper.year),
          isPartOf: {
            '@type': 'Periodical',
            name: paper.journal === 'The Journal of chemical physics'
              ? 'The Journal of Chemical Physics'
              : paper.journal,
          },
          ...(doi
            ? {
                identifier: {
                  '@type': 'PropertyValue',
                  propertyID: 'DOI',
                  value: doi,
                },
              }
            : {}),
          url: paper.url,
        },
      },
      breadcrumbList(`${url}#breadcrumb`, [
        ['Home', `${siteUrl}/`],
        ['Journal', `${siteUrl}/journal/`],
        [headline, url],
      ]),
    ],
  };
}

export function schemaFor(path) {
  const canonical = canonicalPath(path);
  if (canonical === opticalSensor.path) {
    return {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: opticalSensor.title,
      author: person,
      articleSection: 'Research in progress',
      url: siteUrl + canonical,
      image: siteUrl + routeSeo[canonical].image,
    };
  }

  if (canonical === '/') {
    const seo = routeSeo['/'];
    return {
      '@context': 'https://schema.org',
      '@graph': [
        person,
        website,
        {
          '@type': 'ProfilePage',
          '@id': `${siteUrl}/#profile`,
          url: `${siteUrl}/`,
          name: seo.title,
          description: seo.description,
          inLanguage: 'en',
          mainEntity: { '@id': person['@id'] },
          isPartOf: { '@id': website['@id'] },
        },
      ],
    };
  }

  if (canonical === '/AcademicCV') {
    const url = `${siteUrl}/AcademicCV`;
    const seo = routeSeo['/AcademicCV'];
    return {
      '@context': 'https://schema.org',
      '@graph': [
        person,
        website,
        {
          '@type': 'ProfilePage',
          '@id': `${url}#profilepage`,
          url,
          name: seo.title,
          description: seo.description,
          inLanguage: 'en',
          mainEntity: { '@id': person['@id'] },
          isPartOf: { '@id': website['@id'] },
          breadcrumb: { '@id': `${url}#breadcrumb` },
        },
        breadcrumbList(`${url}#breadcrumb`, [
          ['Home', `${siteUrl}/`],
          ['Research Profile', url],
        ]),
      ],
    };
  }

  if (canonical === '/R&D-Portfolio') {
    const url = `${siteUrl}/R&D-Portfolio`;
    const seo = routeSeo['/R&D-Portfolio'];
    return {
      '@context': 'https://schema.org',
      '@graph': [
        person,
        website,
        {
          '@type': 'WebPage',
          '@id': `${url}#webpage`,
          url,
          name: seo.title,
          description: seo.description,
          inLanguage: 'en',
          primaryImageOfPage: `${siteUrl}${defaultSocialImage}`,
          author: { '@id': person['@id'] },
          about: [
            'Compressible flow exfoliation',
            'Two-dimensional materials',
            'Experimental characterization',
            'Multiscale modeling',
          ],
          isPartOf: { '@id': website['@id'] },
          breadcrumb: { '@id': `${url}#breadcrumb` },
        },
        breadcrumbList(`${url}#breadcrumb`, [
          ['Home', `${siteUrl}/`],
          ['R&D Portfolio', url],
        ]),
      ],
    };
  }

  if (canonical === '/nanofluids') {
    return buildNanofluidsSchema(null);
  }

  if (canonical === '/privacy') {
    const url = `${siteUrl}/privacy`;
    const seo = routeSeo['/privacy'];
    return {
      '@context': 'https://schema.org',
      '@graph': [
        person,
        website,
        {
          '@type': 'WebPage',
          '@id': `${url}#webpage`,
          url,
          name: seo.title,
          description: seo.description,
          inLanguage: 'en',
          isPartOf: { '@id': website['@id'] },
          breadcrumb: { '@id': `${url}#breadcrumb` },
        },
        breadcrumbList(`${url}#breadcrumb`, [
          ['Home', `${siteUrl}/`],
          ['Privacy Policy', url],
        ]),
      ],
    };
  }

  if (canonical !== '/venture') return null;

  const url = `${siteUrl}/venture`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      person,
      website,
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: commercializationSeo.title,
        description: commercializationSeo.description,
        inLanguage: 'en',
        isPartOf: { '@id': website['@id'] },
        mainEntity: { '@id': `${url}#case-study` },
        breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      {
        '@type': 'Article',
        '@id': `${url}#case-study`,
        headline: 'Research. Meet the market.',
        description: commercializationSeo.description,
        mainEntityOfPage: { '@id': `${url}#webpage` },
        author: { '@id': person['@id'] },
        publisher: { '@id': person['@id'] },
        contributor: { '@type': 'Person', name: 'Reza Rizvi' },
        image: `${siteUrl}${commercializationSeo.image}`,
        inLanguage: 'en',
        about: ['Materials commercialization', 'Customer discovery', 'Compressible flow exfoliation', 'Graphene scale-up'],
        isAccessibleForFree: true,
      },
      breadcrumbList(`${url}#breadcrumb`, [
        ['Home', `${siteUrl}/`],
        ['Venture', url],
      ]),
    ],
  };
}
