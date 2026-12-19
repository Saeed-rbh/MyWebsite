import { opticalSensor } from "./data/opticalSensor.mjs";
import "./App.css";
import React, { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { BrowserRouter as Router, Navigate, Route, Routes, useLocation } from "react-router-dom";
import useViewportStages from "./Helper/useViewportStages";
import Header from "./components/Header/Header";
import Menu from "./components/Menu/Menu";
import Footer from "./components/Footer/Footer";
const QuantumOptics = lazy(() => import("./pages/Research/QuantumOptics"));
const Atoms = lazy(() => import("./pages/Research/Atoms"));
const Nanofluids = lazy(() => import("./pages/Research/Nanofluids"));
const Metrology = lazy(() => import("./pages/Research/Metrology"));
const Graphene = lazy(() => import("./pages/Research/Research"));
import Mouse from "./Mouse";
import ErrorBoundary from "./components/ErrorBoundary/ErrorBoundary";
import BackgroundLattice from "./components/BackgroundLattice/BackgroundLattice";
import SiteMotionObserver from "./components/SiteMotion/SiteMotionObserver";
import PageTransition from "./components/SiteMotion/PageTransition";

const AcademicCV = lazy(() => import("./pages/Resume/Resume"));
const HomePage = lazy(() => import("./pages/Home/Home"));
const Commercialization = lazy(() => import("./pages/Commercialization/Commercialization"));
const WorkStory = lazy(() => import("./pages/WorkStory/WorkStory"));
const Journal = lazy(() => import("./pages/Journal/Journal"));
const JournalPaper = lazy(() => import("./pages/Journal/JournalPaper"));
const Privacy = lazy(() => import("./pages/Privacy/Privacy"));
import Loader from "./Loader/Loader";
const Mafia = lazy(() => import("./pages/Mafia/Mafia"));
const NotFound = lazy(() => import("./pages/NotFound/NotFound"));

import { HelmetProvider } from "react-helmet-async";

function RouteReady({ onReady }) {
  const { hash, pathname } = useLocation();

  // Lazy routes mount after the browser's initial fragment lookup. The CV owns
  // its tab hashes and scrolls its own panel when the active tab changes.
  useEffect(() => {
    if (!hash || /^\/academiccv\/?$/i.test(pathname)) return;
    let id;
    try {
      id = decodeURIComponent(hash.slice(1));
    } catch {
      return;
    }
    const target = document.getElementById(id);
    if (!target?.closest("[data-route-motion-root]")) return;

    // A late font swap can reflow several chapters above the link. Re-align
    // only while the reader has not started navigating or scrolling.
    const controller = new AbortController();
    const { signal } = controller;
    const align = () => {
      if (!signal.aborted && window.location.hash === hash && target.isConnected) {
        target.scrollIntoView({ block: "start", behavior: "instant" });
      }
    };
    const frame = requestAnimationFrame(align);
    document.fonts.addEventListener("loadingdone", align, { signal });
    const stop = () => controller.abort();
    for (const event of ["wheel", "touchstart", "pointerdown", "keydown"]) {
      window.addEventListener(event, stop, { signal, capture: true, passive: true });
    }
    return () => {
      stop();
      cancelAnimationFrame(frame);
    };
  }, [pathname, hash]);

  useEffect(() => {
    onReady(true);
  }, [onReady]);
  return null;
}

function AppContent({ onRouteReady, introComplete }) {
  useViewportStages();
  const { isMenuOpen } = useSelector((state) => state.ui);
  const location = useLocation();
  const normalizedPath = (() => {
    try {
      return decodeURIComponent(location.pathname);
    } catch {
      return location.pathname;
    }
  })();

  const path = normalizedPath.replace(/\/+$/, "").toLowerCase() || "/";
  const isCommercialization = path === "/venture";
  const isWorkStoryPage = path === "/r&d-portfolio" || path === "/work-story";
  const isMafia = path === "/mafia";
  const redirect = pathname => (
    <Navigate to={{ pathname, search: location.search, hash: location.hash }} replace />
  );

  return (
    <div className="App" data-site-theme={isCommercialization ? "cfe" : "dark"}>
      <div className="MainBackground">
        <div className="BackgroundColor1"></div>
      </div>
      {/* Floating carbon lattice — root-level so z-index works correctly */}
      {!isWorkStoryPage && !isMafia && <BackgroundLattice theme={isCommercialization ? "light" : "dark"} />}
      {/* Show Mouse on desktop dark portfolio routes */}
      {!isCommercialization && !isMafia && <Mouse />}

      {/* Use one shared header and menu across the public portfolio pages. */}
      {!isMafia && (
        <div
          role={isMenuOpen ? "dialog" : undefined}
          aria-modal={isMenuOpen ? true : undefined}
          aria-labelledby={isMenuOpen ? "portfolio-menu-title" : undefined}
        >
          <Header normalizedPath={path} />
          <Menu />
        </div>
      )}
      {!isMafia && <Footer accent={isCommercialization ? "#0645ee" : "#d49d81"} />}

      <ErrorBoundary key={location.pathname} onError={onRouteReady}>
          <Suspense fallback={null}>
            <div key={location.pathname} id="portfolio-content" tabIndex={-1} className="RouteMotionFrame" data-route-motion-root inert={isMenuOpen ? true : undefined}>
                <Routes location={location}>
                  <Route path="/" element={<HomePage entranceReady={introComplete} />} />
                  <Route path="/venture" element={<Commercialization />} />
                  <Route path="/commercialization" element={redirect("/venture")} />
                  <Route path="/R&D-Portfolio" element={<WorkStory />} />
                  <Route path={opticalSensor.path} element={<QuantumOptics />} />
                  <Route path="/journal/:slug/" element={<JournalPaper />} />
                  <Route path="/journal/" element={<Journal />} />
                  <Route path="/journal" element={redirect("/journal/")} />
                  <Route path="/R%26D-Portfolio" element={redirect("/R&D-Portfolio")} />
                  <Route path="/work-story" element={redirect("/R&D-Portfolio")} />
                  <Route path="/AcademicCV" element={<AcademicCV />} />
                  <Route path="/academiccv" element={<AcademicCV />} />
                  <Route path="/simulate-atoms" element={<Atoms />} />
                  <Route path="/nanofluids" element={<Nanofluids />} />
                  <Route path="/metrology" element={<Metrology />} />
                  <Route path="/Graphene" element={<Graphene />} />
                  <Route path="/graphene" element={redirect("/Graphene")} />
                  <Route path="/privacy" element={<Privacy />} />
                  <Route caseSensitive path="/Mafia" element={<Mafia />} />
                  <Route path="/mafia" element={redirect("/Mafia")} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
                <SiteMotionObserver />
                <RouteReady onReady={onRouteReady} />
            </div>
          </Suspense>
      </ErrorBoundary>
    </div>
  );
}

function App() {
  const [routeReady, setRouteReady] = useState(false);
  const [introComplete, setIntroComplete] = useState(true);
  const completeIntro = useCallback(() => setIntroComplete(true), []);

  return (
    <HelmetProvider>
      <Router>
        <Loader routeReady={routeReady} onComplete={completeIntro} />
        <PageTransition onInitialReady={setRouteReady}>
          {(onReady) => <AppContent onRouteReady={onReady} introComplete={introComplete} />}
        </PageTransition>
      </Router>
    </HelmetProvider>
  );
}

export default App;
