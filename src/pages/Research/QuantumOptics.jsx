import React, { memo, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/SEO/SEO';
import { opticalSensor } from '../../data/opticalSensor.mjs';
import { alignment, chapters, opening, viewer } from '../../data/quantumOpticsArticle.mjs';
import { ScrollFade } from '../Commercialization/StoryMotion';
import StoryNavigation from './AtomsStoryNavigation';
import useStoryNavigation from './useStoryNavigation';
import useGrapheneReveals from './useGrapheneReveals';
import useSoftScroll from './useSoftScroll';
import mountSimulations from './quantumOpticsSimulations';
import styles from './GrapheneArticle.module.css';
import './QuantumOptics.css';

// Only local, static templates enter these blocks. Preserve the live canvas,
// sliders and diagram selections across chapter navigation updates.
const Experiment = memo(function Experiment({ html, ...props }) {
  return <div {...props} dangerouslySetInnerHTML={{ __html: html }} />;
});

const Chapter = memo(function Chapter({ chapter, page }) {
  const { id, number, kicker, title, paragraphs, blocks } = chapter;
  return (
    <section id={id} className={styles.chapter}>
      <ScrollFade root={page} className={styles.chapterHeading}>
        <span className={styles.chapterNumber} aria-hidden="true">{number}</span>
        <span className={styles.eyebrow}>Chapter {number} / {kicker}</span>
        <h2 tabIndex={-1}>{title}</h2>
      </ScrollFade>
      {paragraphs.length > 0 && (
        <div className={styles.prose}>
          {paragraphs.map((text, i) => (
            <ScrollFade root={page} as="p" key={i} stagger={i}>
              <span dangerouslySetInnerHTML={{ __html: text }} />
            </ScrollFade>
          ))}
        </div>
      )}
      {blocks.map((html, i) => (
        <ScrollFade root={page} key={i} className="opticsBlock" subtle>
          <Experiment html={html} />
        </ScrollFade>
      ))}
    </section>
  );
});

export default function QuantumOptics() {
  const page = useRef(null);
  const { active, navigate } = useStoryNavigation(page, chapters);
  useGrapheneReveals(page, true);
  useSoftScroll(page);
  useEffect(() => mountSimulations(page.current), []);

  function followChapter(event) {
    if (event.defaultPrevented) return;
    const link = event.target.closest('a[href^="#"]');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigate(link.hash.slice(1), true);
  }

  return (
    <div className={`${styles.page} quantumOptics`} ref={page} data-site-motion-ignore="true">
      <SEO type="article" />
      <main className={styles.main}>
        <article aria-label={opticalSensor.title} onClick={followChapter}>
          <header className={`${styles.hero} opticsHero`}>
            <div className={styles.heroIdentity}>
              <span className={styles.ghostWord} data-page-entrance="atmosphere" aria-hidden="true">55s</span>
              <span className={styles.eyebrow} data-page-entrance="eyebrow">Quantum optics · Simulation study</span>
              <h1>
                <span className={styles.heroPrefix} data-page-entrance="prefix">Steering Light</span>{' '}
                <em data-page-entrance="title">in the Dark</em>
              </h1>
            </div>
            <div className={`${styles.heroIntro} opticsIntro`} data-page-entrance="intro">
              <h2><span aria-hidden="true">◆</span> {opening[0]}</h2>
              <p>{opening[1]}</p>
              <div className={styles.heroActions}>
                <a href="#overview">Two-minute overview <span aria-hidden="true">↓</span></a>
                <a href="#scorecard">Compare designs <span aria-hidden="true">↓</span></a>
                <a href="#next">What’s next? <span aria-hidden="true">↓</span></a>
              </div>
            </div>
            <Experiment className="opticsAlignment" html={alignment} data-page-entrance="component" />
          </header>
          <StoryNavigation
            chapters={chapters}
            active={active}
            navigate={id => navigate(id, true)}
            groupTitles={['The mirror', 'Design constraints', 'From simulation to measurement']}
          />
          {chapters.map(chapter => <Chapter key={chapter.id} chapter={chapter} page={page} />)}
          <div className="opticsCredit">
            <span>Saeed Arabha · Department of Mechanical Engineering, York University</span>
            <Link to="/journal/">← Back to Journal</Link>
          </div>
        </article>
      </main>
      <dialog className="lightbox" id="lightbox" aria-labelledby="lightboxTitle">
        <Experiment html={viewer} />
      </dialog>
    </div>
  );
}
