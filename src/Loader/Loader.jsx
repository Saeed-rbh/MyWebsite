import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import GrapheneCell from "./GrapheneCell";
import "./Loader.css";
import { updateVisibility } from "../actions/Actions";
import { hasSeenIntro, markIntroSeen } from "./introSession";

const CONTENT_EXIT_TIME = 70;
const EXIT_TIME = 160;

const Loader = ({ routeReady, onComplete }) => {
  const dispatch = useDispatch();
  const visibility = useSelector((state) => state.ui.visibility);
  const [introSeen] = useState(() => hasSeenIntro() || window.location.pathname !== "/");
  const [entered, setEntered] = useState(false);
  const [retiring, setRetiring] = useState(false);
  const [fade, setFade] = useState(false);
  const [showLoader, setShowLoader] = useState(!introSeen);
  const [reducedMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  const dataReady = useSelector((state) => state.data.academicData.length > 0);

  useEffect(() => {
    if (!showLoader) onComplete?.();
  }, [showLoader, onComplete]);

  useEffect(() => {
    if (introSeen) markIntroSeen();
  }, [introSeen]);

  useEffect(() => {
    let secondFrame;
    const firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(() => setEntered(true));
    });
    return () => {
      cancelAnimationFrame(firstFrame);
      cancelAnimationFrame(secondFrame);
    };
  }, []);

  useEffect(() => {
    if (dataReady && !visibility) dispatch(updateVisibility(true));
  }, [dataReady, dispatch, visibility]);

  useEffect(() => {
    if (!showLoader || !entered || !visibility || !routeReady) return undefined;
    const timer = setTimeout(() => setRetiring(true), reducedMotion ? 0 : 90);
    return () => clearTimeout(timer);
  }, [entered, reducedMotion, routeReady, showLoader, visibility]);

  useEffect(() => {
    if (!retiring) return undefined;
    const timer = setTimeout(() => setFade(true), reducedMotion ? 0 : CONTENT_EXIT_TIME);
    return () => clearTimeout(timer);
  }, [retiring, reducedMotion]);

  useEffect(() => {
    if (!fade) return undefined;
    const timer = setTimeout(() => {
      markIntroSeen();
      setShowLoader(false);
    }, reducedMotion ? 0 : EXIT_TIME + 60);
    return () => clearTimeout(timer);
  }, [fade, reducedMotion]);


  return (
    showLoader && (
      <div
        className={`Intro${entered ? " Intro--entered" : ""}${retiring ? " Intro--retiring" : ""}${fade ? " Intro--exiting" : ""}`}
        id="Intro"
        role="status"
        aria-label="Loading Saeed Arabha's portfolio"
        onTransitionEnd={(event) => {
          if (fade && event.target === event.currentTarget && event.propertyName === "opacity") {
            markIntroSeen();
            setShowLoader(false);
          }
        }}
      >
        <GrapheneCell
          text="Saeed Arabha"
          subtext="MATERIALS · RESEARCH · ENGINEERING"
          ready={visibility && routeReady}
        />
      </div>
    )
  );
};
export default Loader;
