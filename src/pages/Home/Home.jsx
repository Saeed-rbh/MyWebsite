import React, { useEffect, useRef, useState } from "react";
import "./Home.css";
import styles from "./Home.module.css";
import SEO from "../../components/SEO/SEO";
import { routeSeo } from "../../data/siteSeo.mjs";
import usePageReveals from "../../components/SiteMotion/usePageReveals";
import MainText from "./MainText";
import Popup from "../../components/Popup/Popup";
import { popupsData } from "../../data/homePopupsData";

const homeSeo = routeSeo["/"];

const homeEntrance = {
  autoOpening: false,
  openingTimings: {
    atmosphere: { delay: 0, duration: 760, x: -14, y: 0 },
    eyebrow: { delay: 120, duration: 480, y: 8 },
    journey: { delay: 200, duration: 500, x: 14, y: 0 },
  },
};

const HomePage = ({ entranceReady = true }) => {
  const [popupOpen, setPopupOpen] = useState(false);
  const [currentPopupIndex, setCurrentPopupIndex] = useState(0);
  const [originRect, setOriginRect] = useState(null);
  const nameRef = useRef(null);
  const pageRef = useRef(null);
  usePageReveals(pageRef, true, homeEntrance, entranceReady);

  useEffect(() => {
    if (!nameRef.current) return undefined;

    const name = nameRef.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer;
    let previousX = 0;

    const drift = () => {
      if (reducedMotion.matches) return;

      let x;
      do {
        x = Math.random() * 100;
      } while (Math.abs(x - previousX) < 35);

      const duration = 8000 + Math.random() * 5000;
      name.style.transition = `background-position ${duration}ms ease-in-out`;
      name.style.backgroundPosition = `${x}% 50%`;
      previousX = x;
      timer = window.setTimeout(drift, duration);
    };

    const handleMotionChange = () => {
      window.clearTimeout(timer);
      name.style.transition = "";
      name.style.backgroundPosition = "";
      previousX = 0;
      if (!reducedMotion.matches) timer = window.setTimeout(drift, 1200);
    };

    reducedMotion.addEventListener("change", handleMotionChange);
    handleMotionChange();

    return () => {
      window.clearTimeout(timer);
      reducedMotion.removeEventListener("change", handleMotionChange);
      name.style.transition = "";
      name.style.backgroundPosition = "";
    };
  }, []);

  const handleWordClick = (word, e) => {
    const normalizedWord = word.replace(/-/g, " ").toLowerCase();

    if (e && e.currentTarget) {
      setOriginRect(e.currentTarget.getBoundingClientRect());
    }

    const matchedIndex = popupsData.findIndex((p) =>
      p.keywordMatches.some((kw) => normalizedWord.includes(kw))
    );

    if (matchedIndex !== -1) {
      setCurrentPopupIndex(matchedIndex);
      setPopupOpen(true);
      window.location.hash = popupsData[matchedIndex].hash;
    }
  };

  const handleNextPopup = () => {
    if (currentPopupIndex < popupsData.length - 1) {
      const nextIndex = currentPopupIndex + 1;
      setCurrentPopupIndex(nextIndex);
      window.location.hash = popupsData[nextIndex].hash;
    }
  };

  const handlePrevPopup = () => {
    if (currentPopupIndex > 0) {
      const prevIndex = currentPopupIndex - 1;
      setCurrentPopupIndex(prevIndex);
      window.location.hash = popupsData[prevIndex].hash;
    }
  };

  const currentPopup = popupsData[currentPopupIndex];

  return (
    <>
      <div
        ref={pageRef}
        className={styles.container}
        data-site-motion-ignore="true"
      >
        <SEO
          title={homeSeo.title}
          description={homeSeo.description}
          name="Saeed Arabha"
          type={homeSeo.type}
        />
        <main className={styles.homeMain}>
          <div className={styles.heroGrid}>
            <div className={styles.heroTitle}>
              <div className={styles.heroMark}>
                <span className={styles.greeting} data-page-entrance="atmosphere" aria-hidden="true">
                  Hello.
                </span>
                <h1 data-page-entrance-ignore="true">
                  <span className={styles.namePrefix}>I'm</span> <em ref={nameRef}>Saeed Arabha.</em>
                </h1>
              </div>
              <p className={styles.heroRole} data-page-entrance-ignore="true">
                <span>Materials scientist</span>
                <span className={styles.roleSeparator} aria-hidden="true" />
                <span>Process &amp; metrology engineer</span>
              </p>
            </div>
            <div className={styles.heroAside}>
              <span className={styles.asideLabel} data-page-entrance="eyebrow">
                MATERIALS · PROCESS · METROLOGY
              </span>
              <ol className={styles.asideStatement} aria-label="Materials, process, and metrology">
                <li data-page-entrance="journey" data-entrance-order="0">
                  <span className={styles.progressCue} aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className={styles.progressWord}>
                    <span className={styles.desktopCopy}>develop materials</span>
                    <span className={styles.mobileCopy}>develop</span>
                  </span>
                </li>
                <li data-page-entrance="journey" data-entrance-order="1">
                  <span className={styles.progressCue} aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className={styles.progressWord}>
                    <span className={styles.desktopCopy}>engineer processes</span>
                    <span className={styles.mobileCopy}>engineer</span>
                  </span>
                </li>
                <li data-page-entrance="journey" data-entrance-order="2">
                  <span className={styles.progressCue} aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className={styles.progressWord}>
                    <span className={styles.desktopCopy}>measure quality</span>
                    <span className={styles.mobileCopy}>measure</span>
                  </span>
                </li>
              </ol>
            </div>
          </div>
          <div className={styles.storyGrid}>
            <span className={styles.sectionLabel} data-page-entrance-ignore="true">
              <span className={styles.sectionMarker} aria-hidden="true" />
              A closer look at the work
            </span>
            <div className={styles.storyBody}>
              <MainText onWordClick={handleWordClick} />
              <p className={styles.interactionHint} data-page-entrance-ignore="true">
                <span className={styles.hintDot} aria-hidden="true" />
                <span>Need materials, process, or metrology expertise?</span>
                <a href="mailto:Arabha@Yorku.ca">Arabha@Yorku.ca</a>
              </p>
            </div>
          </div>
        </main>
        <Popup
          isOpen={popupOpen}
          onClose={() => {
            setPopupOpen(false);
            window.history.pushState("", document.title, window.location.pathname + window.location.search);
          }}
          topic={currentPopup}
          originRect={originRect}
          onNext={handleNextPopup}
          onPrev={handlePrevPopup}
          hasNext={currentPopupIndex < popupsData.length - 1}
          hasPrev={currentPopupIndex > 0}
          nextTitle={currentPopupIndex < popupsData.length - 1 ? popupsData[currentPopupIndex + 1].shortTitle : null}
          prevTitle={currentPopupIndex > 0 ? popupsData[currentPopupIndex - 1].shortTitle : null}
        />
      </div>
    </>
  );
};

export default HomePage;
