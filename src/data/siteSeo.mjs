export const siteUrl = 'https://www.saeedarabha.com';
export const defaultSocialImage = '/images/social-card.png';
export const defaultSocialAlt = 'Saeed Arabha — Materials Scientist & Researcher: Materials R&D, Process Development, and Metrology.';

export const person = {
  '@type': 'Person',
  '@id': `${siteUrl}/#person`,
  name: 'Saeed Arabha',
  jobTitle: 'Materials Scientist and Process & Metrology Engineer',
  description: 'Materials scientist and PhD mechanical engineer specializing in graphene and 2D materials, compressible flow exfoliation, experimental metrology, and molecular dynamics.',
  url: `${siteUrl}/`,
  sameAs: ['https://www.linkedin.com/in/saeedarabha/'],
  knowsAbout: ['Materials science', 'Graphene', 'Two-dimensional materials', 'Research commercialization', 'Compressible flow exfoliation'],
};

export const website = {
  '@type': 'WebSite',
  '@id': `${siteUrl}/#website`,
  name: 'Saeed Arabha',
  url: `${siteUrl}/`,
  publisher: { '@id': person['@id'] },
};

export const commercializationSeo = {
  title: 'Venture | Saeed Arabha',
  description: 'Explore Saeed Arabha’s materials commercialization case study: 40+ reported customer interviews, graphene market choices, business models, and pilot planning.',
  type: 'article',
  image: '/images/commercialization/commercialization-social.png',
  imageAlt: 'Saeed Arabha, Research commercialization, from materials science to market. Customer discovery, market strategy, and scale-up.',
};

export function canonicalPath(path) {
  if (path.toLowerCase().replace(/\/$/, '') === '/simulate-atoms') return '/simulate-atoms';
  if (path.toLowerCase().replace(/\/$/, '') === '/metrology') return '/metrology';
  if (path.toLowerCase().replace(/\/$/, '') === '/nanofluids') return '/nanofluids';
  if (path.toLowerCase().replace(/\/$/, '') === '/graphene') return '/Graphene';
  if (path.toLowerCase().replace(/\/$/, '') === '/academiccv') return '/AcademicCV';
  if (['/work-story', '/r&d-portfolio'].includes(path.toLowerCase().replace(/\/$/, ''))) return '/R&D-Portfolio';
  if (['/commercialization', '/commercialization/', '/venture/'].includes(path)) return '/venture';
  if (path === '/journal' || (path.startsWith('/journal/') && !path.endsWith('/'))) return `${path}/`;
  return path;
}

export function buildAtomsSchema(atomsArticle) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: atomsArticle.title,
    description: atomsArticle.description,
    author: person,
    mainEntityOfPage: `${siteUrl}/simulate-atoms`,
    citation: atomsArticle.sources.map(s => s.url),
  };
}

export function buildMetrologySchema(metrologyArticle) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: metrologyArticle.title,
    description: metrologyArticle.description,
    author: person,
    mainEntityOfPage: `${siteUrl}/metrology`,
    inLanguage: 'en',
    isAccessibleForFree: true,
    about: ['Metrology', 'Two-dimensional materials', 'Materials characterization'],
    citation: metrologyArticle.sources.filter(s => s.url).map(s => s.url),
  };
}

export function buildGrapheneSchema(grapheneArticle) {
  const url = `${siteUrl}/Graphene`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      website,
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: grapheneArticle.title,
        description: grapheneArticle.description,
        mainEntityOfPage: url,
        author: { '@id': person['@id'] },
        publisher: person,
        inLanguage: 'en',
        isAccessibleForFree: true,
        image: `${siteUrl}/images/commercialization/graphite.webp`,
        about: { '@type': 'Thing', name: 'Graphene' },
        citation: grapheneArticle.sources.map(source => source.url),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Graphene', item: url },
        ],
      },
    ],
  };
}

export function schemaFor(path) {
  if (path === '/') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        person,
        website,
        {
          '@type': 'ProfilePage',
          '@id': `${siteUrl}/#profile`,
          url: `${siteUrl}/`,
          name: 'Saeed Arabha | Materials Scientist & Researcher',
          mainEntity: { '@id': person['@id'] },
          isPartOf: { '@id': website['@id'] },
        },
      ],
    };
  }
  if (canonicalPath(path) !== '/venture') return null;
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
        isPartOf: { '@id': website['@id'] },
        mainEntity: { '@id': `${url}#case-study` },
        breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      {
        '@type': 'Article',
        '@id': `${url}#case-study`,
        headline: commercializationSeo.title,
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
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Venture', item: url },
        ],
      },
    ],
  };
}
