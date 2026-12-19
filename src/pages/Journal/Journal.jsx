import React, { useRef } from "react";
import { ScrollFade } from "../Commercialization/StoryMotion";
import { Link } from "react-router-dom";
import usePageReveals from "../../components/SiteMotion/usePageReveals";
import SEO from "../../components/SEO/SEO";
import { buildJournalCollectionSchema, routeSeo } from "../../data/siteSeo.mjs";
import { opticalSensor } from "../../data/opticalSensor.mjs";
import papers from "../../data/journalPapers.json";
import styles from "./Journal.module.css";

const scholar = "https://scholar.google.ca/citations?user=mroBfIwAAAAJ&hl=en";
const journalSeo = routeSeo["/journal/"];

function DirectionIcon() {
  return <svg className={styles.directionIcon} width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m6 4 4 4-4 4" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export default function Journal() {
  const pageRef = useRef(null);
  usePageReveals(pageRef);
  return (
    <div className={styles.page} ref={pageRef} data-site-motion-ignore="true">
      <SEO
        title={journalSeo.title}
        description={journalSeo.description}
        type="website"
        schema={buildJournalCollectionSchema(papers)}
      />
      <main className={styles.main}>
        <section className={styles.hero} aria-labelledby="journal-title">
          <ScrollFade root={pageRef} className={styles.heroIntro}>
            <div className={styles.eyebrow} data-page-entrance="eyebrow">Projects and publications</div>
            <div className={styles.heroMark}><span className={styles.heroBackdrop} data-page-entrance="atmosphere" aria-hidden="true">Research.</span><h1 id="journal-title" data-page-entrance="title"><span>The</span> <em>Journal.</em></h1></div>
            <p className={styles.heroLead} data-page-entrance="intro">Explore my work in quantum optics and the stories behind {papers.length} peer-reviewed papers on graphene, 2D materials, heat transfer and molecular dynamics.</p>
          </ScrollFade>
          <ScrollFade root={pageRef} stagger={1} className={styles.heroAside}>
            <div className={styles.label} data-page-entrance="eyebrow">From atom to application</div>
            <ol className={styles.researchSteps}><li data-page-entrance="journey" data-entrance-order="0">understand materials</li><li data-page-entrance="journey" data-entrance-order="1">explore mechanisms</li><li data-page-entrance="journey" data-entrance-order="2">inform applications</li></ol>
            <p data-page-entrance="intro" data-entrance-order="1">My work uses molecular dynamics, physical modeling, and machine learning methods to understand materials at small scales, and to make those insights useful for real processes.</p>
            <a className={styles.textLink} data-page-entrance="actions" href={scholar} target="_blank" rel="noopener noreferrer">Google Scholar profile (Saeed Arabha) <DirectionIcon /></a>
          </ScrollFade>
        </section>

        <ScrollFade root={pageRef} as="section" aria-labelledby="sensor-title">
          <Link className={styles.project} to={opticalSensor.path} aria-labelledby="sensor-title">
            <img src={opticalSensor.path + "pbr_qpu.webp"} alt="Model of the optical bench showing the light paths through the steering mirror" width="1160" height="652" />
            <div>
              <div className={styles.label}>{opticalSensor.label}</div>
              <h2 id="sensor-title">{opticalSensor.title}</h2>
              <p>{opticalSensor.summary}</p>
              <span className={styles.textLink}>Explore the interactive study <DirectionIcon /></span>
            </div>
          </Link>
        </ScrollFade>

        <section className={styles.archive} aria-labelledby="archive-title">
          <ScrollFade root={pageRef} className={styles.archiveHeading} data-page-entrance="guide">
            <div><div className={styles.label}>Selected journal papers</div><h2 id="archive-title">Publication archive</h2></div>
            <span className={styles.archiveCount}>{papers.length} papers</span>
          </ScrollFade>
          {papers.map((paper, index) => (
            <ScrollFade root={pageRef} as="article" className={styles.paper} key={paper.url}>
              <div className={styles.paperIndex}><span>{String(index + 1).padStart(2, "0")}</span><span className={styles.paperIndexLine} /><time dateTime={paper.publishedDate}>{paper.year}</time></div>
              <div className={styles.paperBody}>
                <div className={styles.paperTopline}>
                  <span>{paper.topic}</span>
                  <span>{paper.journal} · <time dateTime={paper.publishedDate}>{paper.publishedDateLabel}</time>{paper.volumeYearNote ? ` (${paper.volumeYearNote})` : ""}</span>
                </div>
                <div className={styles.paperLead}>
                  <h3><Link to={`/journal/${paper.slug}/`}>{paper.title}</Link></h3>
                  <p className={styles.paperAuthors}>{paper.authors.join(", ")}</p>
                </div>
                <p>{paper.summary}</p>
                <div className={styles.paperActions}>
                  <Link className={styles.paperLink} to={`/journal/${paper.slug}/`} aria-label={`Read research story: ${paper.title}`}>Read research story <DirectionIcon /></Link>
                  <a className={styles.paperLink} href={paper.url} target="_blank" rel="noopener noreferrer" aria-label={`DOI ${paper.doi} in ${paper.journal}`}>DOI: {paper.doi} <span aria-hidden="true">↗</span></a>
                  {paper.pdf && <a className={styles.paperLink} href={paper.pdf} download aria-label={`Download PDF for ${paper.title}`}>Paper PDF <span aria-hidden="true">↓</span></a>}
                </div>
              </div>
            </ScrollFade>
          ))}
        </section>

        <ScrollFade root={pageRef} as="section" className={styles.closing}>
          <div><div className={styles.label}>Continue exploring</div><h2>From publication<br />to possibility.</h2></div>
          <div>
            <p>See how these papers connect to compressible flow exfoliation, 2D characterization, nanofluids, molecular dynamics, and commercialization across the technical guides.</p>
            <nav className={styles.clusterLinks} aria-label="Research pillar guides">
              <Link className={styles.textLink} to="/R&D-Portfolio">R&amp;D Portfolio <DirectionIcon /></Link>
              <Link className={styles.textLink} to="/Graphene">Meet Graphene <DirectionIcon /></Link>
              <Link className={styles.textLink} to="/metrology">2D Metrology <DirectionIcon /></Link>
              <Link className={styles.textLink} to="/nanofluids">Nanofluids <DirectionIcon /></Link>
              <Link className={styles.textLink} to="/simulate-atoms">Atomic Simulation <DirectionIcon /></Link>
              <Link className={styles.textLink} to="/venture">Venture Case <DirectionIcon /></Link>
            </nav>
          </div>
        </ScrollFade>
        <div className={styles.endnote}><span>© {new Date().getFullYear()} Saeed Arabha</span><a href={scholar} target="_blank" rel="noopener noreferrer">Google Scholar</a></div>
      </main>
    </div>
  );
}
