import { homeResume, researchProfile } from "../src/data/homeResume.mjs";
import { cvResearch, depositionExample, processExample, profileHeading, profileIntro, profileToolGroups, selectedPapers, surfaceExample } from "../src/data/cvResearch.mjs";
import { nanofluidsArticle } from '../src/data/nanofluidsArticle.mjs';
import { metrologyArticle } from '../src/data/metrologyArticle.mjs';
import { atomsArticle } from '../src/data/atomsArticle.mjs';
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  buildAtomsSchema,
  buildGrapheneSchema,
  buildMetrologySchema,
  commercializationSeo,
  defaultSocialAlt,
  defaultSocialImage,
  schemaFor,
} from '../src/data/siteSeo.mjs';
import { renderCommercialization } from './render-commercialization.mjs';
import { grapheneArticle } from '../src/data/grapheneArticle.mjs';

// Give each public SPA route useful HTML before JavaScript runs. React replaces
// this snapshot on mount; the content is drawn from the same editorial data.
const site = "https://www.saeedarabha.com";
const dist = process.env.SEO_DIST_DIR
  ? resolve(process.env.SEO_DIST_DIR)
  : fileURLToPath(new URL("../dist/", import.meta.url));
// The generator can run again against an existing build. Remove the previous
// snapshot and its owned metadata before adding current route-specific content.
const template = readFileSync(join(dist, "index.html"), "utf8")
  .replace(/<(title|script)\b[^>]*data-seo-snapshot="true"[^>]*>[\s\S]*?<\/\1>/g, '')
  .replace(/<(?:meta|link)\b[^>]*data-seo-snapshot="true"[^>]*>/g, '')
  .replace(/<style id="seo-snapshot-style">[\s\S]*?<\/style>/g, '')
  .replace(/<div id="root">[\s\S]*<\/div>(?=\s*(?:<script\b|<\/body>))/g, '<div id="root"></div>');
const papers = JSON.parse(readFileSync(new URL("../src/data/journalPapers.json", import.meta.url), "utf8"));
const escape = (value) => String(value ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
const paragraph = (value) => `<p>${escape(value)}</p>`;
const link = (href, label) => `<a href="${escape(href)}">${escape(label)}</a>`;
const snapshotImage = (image, priority = 'loading="lazy"') => {
  const dimensions = image.width && image.height ? ` width="${image.width}" height="${image.height}"` : '';
  const responsive = image.inlineSrcSet ? ` srcset="${escape(image.inlineSrcSet)}" sizes="(max-width: 972px) calc(100vw - 152px), 820px"` : '';
  return `<img src="${escape(image.inlineSrc ?? image.src)}"${responsive}${dimensions} alt="${escape(image.alt)}" ${priority}>`;
};
const grapheneFigureImage = image => `<a href="${escape(image.src)}">${snapshotImage(image)}</a>`;
const json = (value) => JSON.stringify(value).replaceAll("<", "\\u003c");
const nav = `<nav aria-label="Main navigation">${[
  ["/", "Home"], ["/R&D-Portfolio", "R&D portfolio"], [researchProfile.href, researchProfile.label],
  ["/venture", "Venture"], ["/journal/", "Journal"], ["/metrology", "Metrology"],
].map(([url, label]) => link(url, label)).join("")}</nav>`;

const cv = JSON.parse(readFileSync(new URL("../src/data/cvData.json", import.meta.url), "utf8"));
const cvItems = (section) => cv.find(item => item.name === section).list;
const cvList = (items) => `<ul>${items.map(item => `<li>${item}</li>`).join("")}</ul>`;

const pages = [
  {
    path: '/nanofluids',
    title: nanofluidsArticle.title + ' | Saeed Arabha',
    description: nanofluidsArticle.intro,
    type: 'article',
    body: `<h1>${escape(nanofluidsArticle.title)}</h1>${paragraph(nanofluidsArticle.intro)}
      <figure>${snapshotImage(nanofluidsArticle.solarImage, 'fetchpriority="high"')}<figcaption>${escape(nanofluidsArticle.solarImage.caption)}</figcaption></figure>
      <figure>${snapshotImage(nanofluidsArticle.interfaceImage)}</figure>
      <figure>${snapshotImage(nanofluidsArticle.densityMap)}<figcaption>${escape(nanofluidsArticle.densityMap.caption)} ${link(nanofluidsArticle.densityMap.url,nanofluidsArticle.densityMap.source)}</figcaption></figure>
      ${nanofluidsArticle.sections.map(s => {
        const images = [s.illustration, s.mechanism, s.figure].filter(Boolean).map(f => `<figure>${snapshotImage(f)}<figcaption>${escape(f.caption || f.reading)} ${escape(f.source || '')}</figcaption></figure>`).join('');
        return `<section id="${s.id}"><h2>${escape(s.title)}</h2>${s.paragraphs.map(paragraph).join('')}${images}${s.link ? link(s.link[1], s.link[0]) : ''}</section>`;
      }).join('')}
      <section><h2>Back to the water at the surface.</h2>${paragraph(nanofluidsArticle.conclusion)}</section>`,
  },
  {
    path: '/metrology',
    title: `${metrologyArticle.title} | Saeed Arabha`,
    description: metrologyArticle.description,
    type: 'article',
    schema: buildMetrologySchema(metrologyArticle),
    body: `<h1>${escape(metrologyArticle.title)}</h1>${paragraph(metrologyArticle.intro)}
      ${metrologyArticle.sections.map(s => `<section id="${s.id}"><h2>${escape(s.title)}</h2>${s.paragraphs.map(paragraph).join('')}${s.resultParagraphs?.length ? '<h3>My thesis results</h3>' + s.resultParagraphs.map(paragraph).join('') + (s.technicalDetails?.length ? '<details><summary>Go deeper: measurements and scientific details</summary>' + s.technicalDetails.map(paragraph).join('') + '</details>' : '') : s.method ? paragraph('No original thesis result is presented here for this method.') : ''}</section>`).join('')}
      <section><h2>The instruments</h2>${metrologyArticle.instruments.map(i => `<h3>${escape(i.name)}</h3>${i.illustration ? `<figure><img src="${i.illustration.src}" width="${i.illustration.width}" height="${i.illustration.height}" alt="${escape(i.illustration.alt)}" loading="lazy"><figcaption>${escape(i.illustration.caption)}</figcaption></figure>` : ''}${paragraph(i.question)}${paragraph(i.howItWorks)}${paragraph(i.output)}${paragraph(i.limitation)}${paragraph(i.thesisRole)}`).join('')}</section>
      <section><h2>Measured MoS₂ Raman peak separation</h2><table><thead><tr><th>Sample</th><th>Δ (cm⁻¹)</th></tr></thead><tbody>${metrologyArticle.results[0].data.map(d => `<tr><th>${escape(d.sample)}</th><td>${d.value}</td></tr>`).join('')}</tbody></table>${paragraph(metrologyArticle.results[0].interpretation)}</section>
      <section><h2>Original thesis figures</h2>${['graphene-tem','hbn-tem','mos2-tem','uv-vis-calibration','mos2-xps','graphene-raman','hbn-raman','mos2-raman'].map(name => `<figure><img src="/images/metrology/${name}.webp" alt="${escape(name.replaceAll('-',' '))}: original dissertation figure" loading="lazy"></figure>`).join('')}</section>
      <section><h2>Key takeaways</h2>${paragraph(metrologyArticle.conclusion)}${metrologyArticle.takeaways.map(paragraph).join('')}</section>
      <section><h2>Sources</h2>${metrologyArticle.sources.slice(1).map(s => s.url ? link(s.url,s.title) : paragraph(s.title + '. ' + s.detail)).join('')}</section>
      ${link('/Graphene','Meet graphene')}${link('/journal/','Read my research')}`,
  },
  {
    path: '/simulate-atoms', title: `${atomsArticle.title} | Saeed Arabha`, description: atomsArticle.description,
    type: 'article', schema: buildAtomsSchema(atomsArticle),
    body: `<h1>${escape(atomsArticle.title)}</h1>${paragraph(atomsArticle.intro)}
      <section id="atoms-explorer"><h2>Explore water molecules in motion</h2><p>Three interactive teaching models connect atomic structure, interactions and motion.</p>${atomsArticle.simulationExamples.map(e => `<h3>${escape(e.label)}: ${escape(e.subtitle)}</h3>${paragraph(e.explanation)}${paragraph(e.measure)}`).join('')}</section>
      ${atomsArticle.sections.map(s => `<section id="${s.id}"><h2>${escape(s.title)}</h2>${s.paragraphs.map(paragraph).join('')}${link(atomsArticle.sources[s.source].url, 'Source')}${atomsArticle.diagrams.filter(d => d.chapter === s.id).map(d => `<figure><img src="${d.src}" width="960" height="540" alt="${escape(d.alt)}"><figcaption>${escape(d.title)} ${escape(d.caption)}</figcaption></figure>`).join('')}</section>`).join('')}
      <section id="water-research"><h2>${escape(atomsArticle.waterStudy.title)}</h2>${paragraph(atomsArticle.waterStudy.intro)}${paragraph(atomsArticle.waterStudy.result)}${paragraph(atomsArticle.waterStudy.check)}<figure><img src="${atomsArticle.waterStudy.figure.src}" width="${atomsArticle.waterStudy.figure.width}" height="${atomsArticle.waterStudy.figure.height}" alt="${escape(atomsArticle.waterStudy.figure.alt)}"><figcaption>${escape(atomsArticle.waterStudy.figure.caption)}</figcaption></figure>${link(atomsArticle.waterStudy.url, 'Original paper')}</section>
      <section id="simulation-papers"><h2>What can the same method tell us about graphene?</h2>${paragraph(atomsArticle.grapheneBridge)}${atomsArticle.research.map(r => `<h3>${escape(r.title)}</h3>${paragraph(r.problem)}${paragraph(r.text)}${paragraph(r.implication)}<figure><img src="${r.figure.src}" alt="${escape(r.figure.alt)}"><figcaption>${escape(r.figure.source)}. ${escape(r.paperTitle)}</figcaption></figure>${link(r.url,'Original paper')}`).join('')}</section>
      <section id="simulation-software"><h2>Which software does what?</h2>${atomsArticle.software.map(t => `<h3>${escape(t.name)}: ${escape(t.role)}</h3>${paragraph(t.text)}${paragraph(t.detail)}${link(t.url, 'Official documentation')}`).join('')}</section>
      <section><h2>Key takeaways</h2>${atomsArticle.takeaways.map(paragraph).join('')}</section>
      <section><h2>Common questions</h2>${atomsArticle.faq.map(s => `<h3>${escape(s.question)}</h3>${paragraph(s.answer)}`).join('')}</section>
      <section><h2>Sources and further reading</h2>${atomsArticle.sources.map(s => link(s.url, s.label)).join('')}</section>
      ${link('/Graphene', 'Explore graphene')}${link('/journal/', 'Read the research')}`,
  },
  {
    path: "/venture",
    ...commercializationSeo,
    schema: schemaFor('/venture'),
    body: await renderCommercialization(),
    isFullPage: true,
  },
  {
    path: "/",
    title: "Saeed Arabha | Materials Scientist & Researcher",
    description: "Saeed Arabha connects materials science, process development, and metrology through graphene research, experimental characterization, and computational modeling. Explore his R&D work and academic CV.",
    body: `<h1>Saeed Arabha</h1><p class="lead">Materials scientist · Process and metrology engineer</p>
      <p>I develop materials, engineer processes, and measure quality, connecting experiments with computational models.</p>
      ${paragraph(homeResume.result)}<nav aria-label="Résumés">${homeResume.links.map(item => link(item.href, item.label)).join(" ")}</nav>
      <section><h2>Research and development</h2><p>My work focuses on graphene and other two-dimensional materials, compressible flow exfoliation, characterization, and thermal transport.</p>${link("/R&D-Portfolio", "Explore the R&D portfolio")}${link("/venture", "Research commercialization: from materials science to market")}</section>
      <section><h2>Selected research areas</h2><ul>
      <li>Compressible flow exfoliation and scalable production of 2D nanomaterials</li>
      <li>Metrology using microscopy, spectroscopy, and Raman measurements</li>
      <li>Molecular dynamics, fluid dynamics, and machine learning models</li></ul>
      ${link("/journal/", "Read the journal and publication stories")}</section>
`,
    schema: schemaFor('/'),
  },
  {
    path: "/R&D-Portfolio",
    title: "R&D Portfolio | Saeed Arabha | Materials, Process & Metrology",
    description: "Explore Saeed Arabha's R&D work in graphene and 2D materials, compressible flow exfoliation, experimental characterization, modeling, and scale-up.",
    body: `<h1>Materials, process, and metrology</h1><p class="lead">Research and development portfolio</p>
      <p>My research connects how two-dimensional materials are produced with their structure, quality, and possible uses. I study graphene, hexagonal boron nitride, and molybdenum disulfide through experiments and modeling.</p>
      <section><h2>Compressible flow exfoliation</h2><p>High-pressure gas flow can separate layered feedstocks into thinner nanoplatelets. I investigate pressure, temperature, carrier gas, and flow conditions to understand material quality and production behavior.</p></section>
      <section><h2>Characterization and process feedback</h2><p>Microscopy and spectroscopy reveal morphology, chemistry, structure, and defects. These measurements help connect a change in processing conditions with the material produced.</p></section>
      <section><h2>Modeling and scale-up</h2><p>Computational fluid dynamics and molecular simulations help test mechanisms and guide experiments. I also explore industry needs and adoption barriers for scalable nanomaterial production.</p>${link("/journal/", "Read the related research papers")}${link("/venture", "Explore customer discovery and the CFE commercialization strategy")}</section>`,
  },
  {
    path: researchProfile.href,
    title: `Saeed Arabha | ${researchProfile.label}`,
    description: "Saeed Arabha’s research experience, methods, publications, education, and teaching.",
    body: `<h1>Saeed Arabha | ${researchProfile.label}</h1><p class="lead">Materials R&amp;D · Process Development</p>
      ${paragraph("PhD in Mechanical Engineering · Toronto, ON")}${link("/materials-rd-resume.pdf", "Download résumé")}
      <h2>${escape(profileHeading)}</h2>${paragraph(profileIntro)}
      <section id="process-development"><h2>${escape(processExample.title)}</h2>${paragraph(processExample.summary)}${paragraph(processExample.recovery + "% cumulative recovery")}${link("/R&D-Portfolio", "See the apparatus")}</section>
      <section id="surface-characterization"><h2>${escape(surfaceExample.title)}</h2>${paragraph(surfaceExample.summary)}<figure><img src="${escape(surfaceExample.figure)}" width="1440" height="542" alt="Fitted MoS₂ XPS spectra"><figcaption>${escape(surfaceExample.caption)}</figcaption></figure>${link("/metrology#check-the-chemistry", "See the XPS analysis")}</section>
      <section id="automated-deposition"><h2>${escape(depositionExample.title)}</h2>${paragraph(depositionExample.summary)}</section>
      <section><h2>Methods in practice</h2>${cvResearch.map(item => `<h3>${escape(item.title)}</h3>${paragraph(item.text)}${item.url ? link(item.url, item.source) : ""}`).join("")}</section>
      <section><h2>Research interests</h2>${paragraph(cvItems("ResearchInterests").map(item => item.label).join(", "))}</section>
      <section id="education"><h2>Education</h2>${cvItems("Qualifications").map(q => `<h3>${escape(q.title)}</h3>${paragraph([q.Location, q.Date].filter(Boolean).join(" · "))}${/^PhD\b/i.test(q.title) ? paragraph(q.Thesis) : ""}`).join("")}</section>
      <section><h2>Tools and techniques</h2>${profileToolGroups(cvItems("Skills")).map(group => `<h3>${escape(group.title)}</h3>${paragraph(group.tools.join(" · "))}${group.certification ? paragraph(group.certification) : ""}`).join("")}</section>
      <section><h2>Research and development</h2>${link("/R&D-Portfolio", "Materials, process development, and metrology portfolio")} ${link("/metrology", "Measurements and original thesis results")} ${link("/venture", "Research commercialization and customer discovery")}</section>
      <section><h2>Teaching experience</h2>${cvList(cvItems("Teaching").map(item => escape(item.Teaching)))}</section>
      <section><h2>Awards</h2>${cvList(cvItems("Awards").map(item => escape(item.Award)))}</section>
      <section><h2>Conference presentations</h2>${cvList(cvItems("Conference").map(item => escape([item.Title, item.Type, item.Location, item.Year].filter(Boolean).join(" · "))))}</section>
      <section id="publications"><h2>Publications</h2>
      <h3 id="selected-papers">Selected papers</h3>${cvList(selectedPapers.map(paper => {
        const citation = papers.find(item => item.slug === paper.slug);
        return link(`/journal/${paper.slug}/`, paper.title) + (citation ? paragraph(citation.journal + " · " + citation.year) : "") + paragraph(paper.contribution);
      }))}
      <h3>Full publication list</h3>${cvList(papers.map(paper => link(`/journal/${paper.slug}/`, paper.title) + " · " + escape(paper.authors.join(", ")) + " · " + escape(paper.journal) + " · " + escape(paper.year)))}${link("/journal/", "Publication archive")}</section>`,
  },
  {
    path: "/Graphene",
    title: `${grapheneArticle.title} | Saeed Arabha`,
    description: grapheneArticle.description,
    type: 'article',
    schema: buildGrapheneSchema(grapheneArticle),
    body: `<h1>${escape(grapheneArticle.title)}</h1>${paragraph(grapheneArticle.intro)}
      <section><h2>Explore the carbon lattice in 3D</h2><p>Rotate the model, separate its layers, and isolate one graphene sheet. The illustration uses exaggerated atom sizes and spacing for clarity.</p></section>
      <section><h2>See the bigger picture</h2>${grapheneArticle.gallery.map(item => `<figure>${grapheneFigureImage(item)}<figcaption>${escape(item.title)}. ${escape(item.caption)}</figcaption></figure>`).join('')}</section>
      <section><h2>Measured properties</h2>${grapheneArticle.measurements.map(item => `<h3>${escape(item.value)}: ${escape(item.label)}</h3>${paragraph(item.detail)}`).join('')}</section>
      <section><h2>Production routes</h2>${grapheneArticle.methods.map(row => `<h3>${escape(row[0])}</h3>${paragraph(row[1] + ' ' + row[2])}`).join('')}</section>
      ${grapheneArticle.sections.map(section => `<section id="${section.id}"><h2>${escape(section.title)}</h2>${section.paragraphs.map((text, i) => paragraph(text) + ((section.paragraphSources || i === section.paragraphs.length - 1) ? link(grapheneArticle.sources[section.paragraphSources?.[i] ?? section.source].url, 'Source') : '')).join('')}${grapheneArticle.diagrams.filter(item => item.chapter === section.id).map(item => `<figure><h3>${escape(item.title)}</h3>${item.generated ? `${grapheneFigureImage(item)}${paragraph("Conceptual teaching illustration; atomic sizes and spacing are illustrative.")}` : ""}${item.steps.map(step => `${step.src ? `<img src="${step.src}" width="${step.width || 320}" height="${step.height || 180}" alt="${escape(step.alt || "")}" loading="lazy">` : ""}<h4>${escape(step.title)}</h4>${paragraph(step.text)}${step.generated ? paragraph("Conceptual illustration; not to scale.") : ""}${step.stages ? paragraph(step.stages.join(" → ")) : ""}${step.result ? paragraph(step.result) : ""}`).join('')}<figcaption>${escape(item.takeaway)}</figcaption></figure>`).join('')}${grapheneArticle.literatureFigures.filter(item => item.chapter === section.id).map(item => `<figure><h3>${escape(item.title)}</h3>${paragraph(item.takeaway)}${paragraph(item.startHere)}<img src="${item.src}" alt="${escape(item.alt)}" loading="lazy"><figcaption>${paragraph(item.caption)}${paragraph(item.reading)}${paragraph(item.credit)}${link(item.url, 'Original paper / DOI')}${link(item.figureUrl, 'Publisher figure')}${link(item.licenseUrl, item.license)}${paragraph(item.changes)}</figcaption></figure>`).join('')}</section>`).join('')}
      <section><h2>Graphene applications</h2>${grapheneArticle.applications.map(item => `<section id="${item.id}"><h3>${escape(item.title)}</h3>${paragraph(item.text)}<figure><img src="${item.figure.src}" alt="${escape(item.figure.alt)}" loading="lazy"><figcaption>${paragraph(item.figure.caption)}${paragraph(item.figure.credit)}${link(item.figure.url,"Research behind this idea")}</figcaption></figure><h4>Where does it go?</h4>${paragraph(item.form)}<h4>How can it help?</h4>${paragraph(item.contribution)}<h4>What must work?</h4>${paragraph(item.challenge)}${link(grapheneArticle.sources[item.source].url, 'Source')}</section>`).join('')}</section>
      <section><h2>Key takeaways</h2>${grapheneArticle.takeaways.map(paragraph).join('')}</section>
      <section><h2>Common questions about graphene</h2>${grapheneArticle.faq.map(item => `<h3>${escape(item.question)}</h3>${paragraph(item.answer)}`).join('')}</section>
      <section id="beyond-graphene"><h2>Beyond graphene</h2>${grapheneArticle.beyondGraphene.map(item => `<section><h3>${escape(item.name)}</h3><figure><img src="${item.src}" width="1200" height="800" alt="${escape(item.alt)}" loading="lazy"><figcaption>${escape(item.legend)}</figcaption></figure>${paragraph(item.text)}${link(grapheneArticle.sources[item.source].url, 'Source')}</section>`).join('')}</section>
      <section><h2>Continue exploring</h2>${link('/R&D-Portfolio', 'Explore my R&D work')}${link('/journal/', 'Read the research')}</section>
      <section><h2>Sources and further reading</h2>${grapheneArticle.sources.map(source => link(source.url, source.label)).join('')}</section>`,
  },
];

pages.push({
  path: "/journal/",
  title: "Journal Publications | Saeed Arabha | Graphene & Materials Research",
  description: "Explore Saeed Arabha's research papers on graphene exfoliation, two-dimensional materials, thermal transport and molecular dynamics, each explained in plain language.",
  body: `<h1>The Journal</h1><p class="lead">Research papers on materials, heat, forces, and two-dimensional sheets</p>
    <p>These publication stories explain the questions, methods, and findings behind my peer-reviewed research.</p>
    <section><h2>Publication archive</h2>${papers.map((paper) => `<article><h3>${link(`/journal/${paper.slug}/`, paper.title)}</h3><p>${escape(paper.journal)} · ${escape(paper.year)}</p>${paragraph(paper.summary)}</article>`).join("")}</section>`,
  schema: { "@context": "https://schema.org", "@type": "CollectionPage", name: "Journal Publications | Saeed Arabha", url: `${site}/journal/`, mainEntity: { "@type": "ItemList", itemListElement: papers.map((paper, i) => ({ "@type": "ListItem", position: i + 1, url: `${site}/journal/${paper.slug}/`, name: paper.title })) } },
});

for (const paper of papers) {
  const path = `/journal/${paper.slug}/`;
  pages.push({
    path,
    title: `${paper.title} | Journal | Saeed Arabha`,
    description: paper.summary,
    type: "article",
    body: `<article><p>${link("/journal/", "← All journal papers")}</p><h1>${escape(paper.editorial.headline)}</h1>
      <p class="lead">${escape(paper.editorial.standfirst)}</p>
      <p>${escape(paper.journal)} · ${escape(paper.year)} · ${escape(paper.authors.join(", "))}</p>
      <section><h2>${escape(paper.editorial.openingTitle || "Research context")}</h2>${paragraph(paper.story.context)}${paragraph(paper.story.question)}</section>
      <section><h2>${escape(paper.editorial.methodsTitle || "Approach")}</h2>${paragraph(paper.story.approach)}${paragraph(paper.editorial.methodNote)}</section>
      <section><h2>Key findings</h2>${paper.story.results.map((result) => `<h3>${escape(result.label)}</h3>${paragraph(result.detail)}`).join("")}</section>
      <section><h2>${escape(paper.editorial.endingTitle || "What this means")}</h2>${paragraph(paper.story.takeaway)}${paragraph(paper.editorial.endingNote)}</section>
      <p>${link(paper.url, "Read the original published paper")}</p>${papers.slice(0,2).some(item=>item.slug===paper.slug) ? `<p>${link("/venture", "From this research to customer discovery: the CFE commercialization case")}</p>` : ""}</article>`,
    schema: { "@context": "https://schema.org", "@type": "Article", headline: paper.editorial.headline, description: paper.summary, author: { "@type": "Person", name: "Saeed Arabha" }, mainEntityOfPage: `${site}${path}`, about: { "@type": "ScholarlyArticle", headline: paper.title, url: paper.url, datePublished: String(paper.year) } },
  });
}

const snapshotStyle = `<style id="seo-snapshot-style">#root>.seo-snapshot{box-sizing:border-box;min-height:100vh;background:#020201;color:#f5f1e9;padding:36px max(24px,calc((100vw - 900px)/2));font:400 17px/1.7 Arial,sans-serif}#root>.seo-snapshot img{max-width:100%;height:auto}#root>.seo-snapshot svg{max-width:100%;height:auto}#root>.seo-snapshot section{margin:48px 0}#root>.seo-snapshot button{padding:10px;margin:5px}#root>.seo-snapshot details{margin:18px 0}#root>.seo-snapshot a{color:#edbd9d}#root>.seo-snapshot nav{display:flex;flex-wrap:wrap;gap:12px 22px;margin-bottom:70px}#root>.seo-snapshot h1{font:400 clamp(42px,7vw,76px)/1.1 Georgia,serif}#root>.seo-snapshot h2{font:400 34px/1.2 Georgia,serif;margin-top:64px}#root>.seo-snapshot h3{font-size:21px}#root>.seo-snapshot article{margin:32px 0}#root>.seo-snapshot .lead{font-size:21px;color:#dccbbd}</style>`;

for (const page of pages) {
  const canonical = `${site}${page.path}`;
  const resolvedImage = page.image || defaultSocialImage;
  const resolvedAlt = page.image ? (page.imageAlt || defaultSocialAlt) : defaultSocialAlt;
  const imageUrl = new URL(resolvedImage, site).href;
  const meta = `<title>${escape(page.title)}</title><meta name="description" content="${escape(page.description)}"><link rel="canonical" href="${escape(canonical)}"><meta property="og:type" content="${page.type || "website"}"><meta property="og:site_name" content="Saeed Arabha"><meta property="og:url" content="${escape(canonical)}"><meta property="og:title" content="${escape(page.title)}"><meta property="og:description" content="${escape(page.description)}"><meta property="og:locale" content="en_US"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escape(page.title)}"><meta name="twitter:description" content="${escape(page.description)}"><meta property="og:image" content="${escape(imageUrl)}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${escape(resolvedAlt)}"><meta name="twitter:image" content="${escape(imageUrl)}"><meta name="twitter:image:alt" content="${escape(resolvedAlt)}">${page.schema ? `<script id="site-structured-data" type="application/ld+json">${json(page.schema)}</script>` : ""}`;
  const html = template
    .replace(/<meta name="description"[\s\S]*?>/, "")
    .replace(/<title>[\s\S]*?<\/title>/, "")
    .replace("</head>", `${meta.replace(/<(title|meta|link|script)\b/g, '<$1 data-rh="true" data-seo-snapshot="true"')}${snapshotStyle}</head>`)
    .replace('<div id="root"></div>', `<div id="root"><div class="seo-snapshot">${nav}${page.isFullPage ? page.body : `<main>${page.body}</main>`}</div></div>`)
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
  .replace('<div id="root"></div>', `<div id="root"><div class="seo-snapshot">${nav}${notFoundBody}</div></div>`)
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

writeFileSync(join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((page) => `  <url><loc>${escape(`${site}${page.path}`)}</loc></url>`).join("\n")}\n</urlset>\n`);
console.log(`Generated ${pages.length} crawlable public pages, 404.html, Mafia shell, and sitemap.xml`);
