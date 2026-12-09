import React, { useState, useEffect, useRef, useCallback } from "react";
import { useSpring, animated } from "react-spring";

import { useSelector } from "react-redux";
import "../../pages/Home/Home.css";
import "./Footer.css";
import ContactInfo from "./ContactInfo";
import ResumeInfo from "./ResumeInfo";
import ArticlesMenu from "./ArticlesMenu";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { updateMenu, updateCurrentPage } from "../../actions/Actions";
import FooterLattice from "./FooterLattice";
import FooterHoverIcon from "./FooterHoverIcon";
import FooterLiquidGlass from "./FooterLiquidGlass";
import { PopupModal } from "react-calendly";
import { backgroundBehind, createGlassSampler, applyControlContrast } from "./footerContrast";

const Footer = ({ accent = "#d49d81" }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const inkRef = useRef(null);
  const glassRef = useRef(null);
  const { visibility } = useSelector((state) => state.ui);
  const dispatch = useDispatch();

  const { isMenuOpen } = useSelector((state) => state.ui);

  const [screenWidth, setScreenWidth] = useState(window.innerWidth);
  const [isCalendlyOpen, setIsCalendlyOpen] = useState(false);
  const [isScrollHidden, setIsScrollHidden] = useState(false);
  const [liquidGlassReady, setLiquidGlassReady] = useState(false);
  const handleLiquidReady = useCallback((ready) => setLiquidGlassReady(ready), []);
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(preference.matches);
    preference.addEventListener("change", updateMotion);
    return () => preference.removeEventListener("change", updateMotion);
  }, []);
  const mobileFooter = screenWidth <= 640;
  const separateContactPill = screenWidth >= 940;
  const footerWidth = mobileFooter
    ? Math.min(520, screenWidth - 36)
    : separateContactPill ? Math.min(700, screenWidth - 280) : Math.min(820, screenWidth - 24);
  const footerHeight = mobileFooter ? 56 : 60;
  const introComplete = useRef(false);
  const [isMouseHover, setMouseHover] = useState([false, null, null]);
  const [isHoveredJournal, setIsHoveredJournal] = useState(false);

  useEffect(() => {
    setIsScrollHidden(false);
    const positions = new WeakMap();
    const handleScroll = (event) => {
      const container = event.target === document ? document.scrollingElement : event.target;
      // Ignore horizontal strips, menus, and small independently scrolling panels.
      if (!(container instanceof HTMLElement) ||
          !container.closest('[data-route-motion-root]') ||
          container.clientHeight < window.innerHeight * .5) return;
      const top = Math.max(0, Math.min(container.scrollTop, container.scrollHeight - container.clientHeight));
      const previous = positions.get(container) ?? { top: 0, travel: 0 };
      const delta = top - previous.top;
      const travel = Math.sign(delta) === Math.sign(previous.travel) ? previous.travel + delta : delta;
      positions.set(container, { top, travel });
      if (
        isMenuOpen ||
        isCalendlyOpen ||
        inkRef.current?.contains(document.activeElement) ||
        inkRef.current?.querySelector('.footer-articles-panel[data-open="true"]')
      ) return;
      if (top <= 24 || travel <= -10) setIsScrollHidden(false);
      else if (top > 80 && travel >= 10) setIsScrollHidden(true);
    };
    document.addEventListener('scroll', handleScroll, { capture: true, passive: true });
    return () => document.removeEventListener('scroll', handleScroll, true);
  }, [location.pathname, isMenuOpen, isCalendlyOpen, visibility]);

  const footerHiddenClass = isScrollHidden ? ' footer-scroll-hidden' : '';
  const isProfileRoute = /^\/AcademicCV\/?$/i.test(location.pathname);
  const profileGlassClass = isProfileRoute ? ' footer-profile-glass' : '';
  const glassTheme = accent === "#0645ee" ? "cfe" : isProfileRoute ? "profile" : "dark";

  const navigateTo = (path) => {
    dispatch(updateCurrentPage(path));
    dispatch(updateMenu(false));
    navigate(path);
  };
  const handleClickCommercialization = () => navigateTo("/venture");
  const handleClickResearch = () => navigateTo("/R&D-Portfolio");

  useEffect(() => {
    const updateWidth = () => {
      setScreenWidth(window.innerWidth);
    };
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);
  useEffect(() => {
    document.body.classList.toggle("calendly-open-bg", isCalendlyOpen);
    return () => document.body.classList.remove("calendly-open-bg");
  }, [isCalendlyOpen]);
  useEffect(() => {
    if (mobileFooter) setLiquidGlassReady(false);
  }, [mobileFooter]);
  const contactInfoOpenSpring = useSpring({
    from: { opacity: 0, y: 18, width: 72, height: 38 },
    opacity: 1,
    y: 0,
    width: footerWidth,
    height: footerHeight,
    config: { mass: .85, tension: 240, friction: 28 },
    delay: introComplete.current || reducedMotion ? 0 : 180,
    onRest: () => { introComplete.current = true; },
    immediate: reducedMotion,
  });

  const TextOpenSpring = useSpring({
    from: { opacity: 0, y: 7 },
    opacity: 1,
    y: 0,
    config: { mass: .8, tension: 180, friction: 25 },
    delay: introComplete.current || reducedMotion ? 0 : 340,
    immediate: reducedMotion,
  });

  const actionPillSpring = useSpring({
    from: { separation: 0 },
    separation: separateContactPill ? 1 : 0,
    config: { mass: 1, tension: 220, friction: 20 },
    delay: introComplete.current || reducedMotion ? 0 : 460,
    immediate: reducedMotion,
  });

  useEffect(() => {
    if (!visibility || isMenuOpen) return;
    let frame;
    const update = () => {
      frame = null;
      const ink = inkRef.current, glass = glassRef.current;
      if (!ink || !glass) return;
      if (glass.dataset.liquidGlass !== "ready") {
        const mainSampler = createGlassSampler(glass.querySelector('.HomeConsole'));
        const actionSampler = createGlassSampler(glass.querySelector('.footer-action-pill'));
        ink.querySelectorAll('a, button').forEach(control => {
          if (control.closest('.footer-articles-panel')) return;
          const labelEl = control.querySelector('.footer-page-label, p, span') || control;
          const rect = labelEl.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          const sampler = control.closest('.footer-action-pill') ? actionSampler : mainSampler;
          const y = rect.top + rect.height / 2;
          const xs = [0.15, 0.38, 0.5, 0.62, 0.85].map(t => rect.left + rect.width * t);
          const samples = xs.map(x => sampler(backgroundBehind(x, y), x, y));
          const cx = Math.max(0, Math.min(window.innerWidth - 1, rect.left + rect.width * 0.5));
          const cy = Math.max(0, Math.min(window.innerHeight - 1, y));
          const hit = document
            .elementsFromPoint(cx, cy)
            .find(el => !el.closest('.HomeLandingFooter, [data-liquid-glass-stage]'));
          const surfaceHint = hit?.closest('[data-footer-surface]')?.dataset.footerSurface || null;
          applyControlContrast(control, samples, glassTheme, surfaceHint);
        });
      }
      const openArticlesPanel = ink.querySelector('.footer-articles-panel[data-open="true"]');
      if (openArticlesPanel) {
        const articleLinks = Array.from(openArticlesPanel.querySelectorAll('a'));
        const articlesSampler = createGlassSampler(openArticlesPanel);
        const pooledSamples = [];
        for (const link of articleLinks) {
          const labelEl = link.querySelector('span') || link;
          const rect = labelEl.getBoundingClientRect();
          if (!rect.width || !rect.height) continue;
          const y = rect.top + rect.height / 2;
          const xs = [0.2, 0.5, 0.8].map(t => rect.left + rect.width * t);
          pooledSamples.push(...xs.map(x => articlesSampler(backgroundBehind(x, y), x, y)));
        }
        if (pooledSamples.length) {
          const panelRect = openArticlesPanel.getBoundingClientRect();
          const cx = Math.max(0, Math.min(window.innerWidth - 1, panelRect.left + panelRect.width * 0.5));
          const cy = Math.max(0, Math.min(window.innerHeight - 1, panelRect.top + panelRect.height * 0.5));
          const hit = document
            .elementsFromPoint(cx, cy)
            .find(el => !el.closest('.HomeLandingFooter, [data-liquid-glass-stage]'));
          const panelSurfaceHint = hit?.closest('[data-footer-surface]')?.dataset.footerSurface || null;
          articleLinks.forEach(link => applyControlContrast(link, pooledSamples, glassTheme, panelSurfaceHint));
        }
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    document.addEventListener('scroll', schedule, true);
    window.addEventListener('resize', schedule);
    const observer = new ResizeObserver(schedule);
    if (inkRef.current) observer.observe(inkRef.current);
    if (glassRef.current) observer.observe(glassRef.current);
    // The curtain and inert content affect hit testing. Sample again as soon as
    // the transition releases the page, independent of loading/animation duration.
    const transitionRoot = inkRef.current?.closest('.PageTransitionContent');
    const transitionObserver = new MutationObserver(() => {
      if (transitionRoot?.getAttribute('aria-busy') !== 'true') schedule();
    });
    if (transitionRoot) transitionObserver.observe(transitionRoot, { attributes: true, attributeFilter: ['aria-busy'] });
    const articlesPanel = inkRef.current?.querySelector('.footer-articles-panel');
    const articlesObserver = new MutationObserver(schedule);
    if (articlesPanel) articlesObserver.observe(articlesPanel, { attributes: true, attributeFilter: ['data-open'] });
    // Recheck after the existing entrance and route animations settle.
    const timers = [0, 260, 750].map(delay => window.setTimeout(schedule, delay));
    return () => {
      cancelAnimationFrame(frame);
      timers.forEach(window.clearTimeout);
      observer.disconnect();
      transitionObserver.disconnect();
      articlesObserver.disconnect();
      document.removeEventListener('scroll', schedule, true);
      window.removeEventListener('resize', schedule);
    };
  }, [location.pathname, visibility, isMenuOpen, glassTheme]);

  return (
    visibility && (
      <>
      {!mobileFooter && (
        <FooterLiquidGlass
          glassRootRef={glassRef}
          inkRootRef={inkRef}
          theme={glassTheme}
          isMobile={false}
          hidden={isScrollHidden || isMenuOpen}
          pathname={location.pathname}
          onReadyChange={handleLiquidReady}
        />
      )}
      <div
        ref={glassRef}
        data-liquid-glass={liquidGlassReady ? "ready" : undefined}
        className={`HomePage-M-T-F HomeLandingFooter footer-glass-layer${footerHiddenClass}${profileGlassClass}`}
        aria-hidden="true"
      >
        <animated.div className="HomeConsole" style={{ ...contactInfoOpenSpring,
          "--footer-pill-width": contactInfoOpenSpring.width.to(value => `${value}px`),
          "--footer-pill-height": contactInfoOpenSpring.height.to(value => `${value}px`),
        }}><FooterLattice accent={accent} /></animated.div>
        {separateContactPill && <animated.div className="HomeConsole footer-action-pill" style={{
          opacity: actionPillSpring.separation.to(value => Math.min(1, value * 1.7)),
          transform: actionPillSpring.separation.to(value => `translate3d(${-46 * (1 - value)}px, 0, 0) scale(${.82 + .18 * value}, ${.78 + .22 * value})`),
        }} />}
      </div>
      <div
        ref={inkRef}
        data-liquid-glass={liquidGlassReady ? "ready" : undefined}
        className={`HomePage-M-T-F HomeLandingFooter footer-ink-layer${footerHiddenClass}${profileGlassClass}`}
        inert={isMenuOpen || isScrollHidden ? true : undefined}
        aria-hidden={isScrollHidden || undefined}
      >
        <PopupModal
          url="https://calendly.com/arabha-yorku/30min"
          onModalClose={() => setIsCalendlyOpen(false)}
          open={isCalendlyOpen}
          rootElement={document.getElementById("root")}
          pageSettings={{
            backgroundColor: "020201",
            textColor: "faf9f1",
            primaryColor: "d49d81",
          }}
        />
        <animated.div
          style={{
            ...contactInfoOpenSpring,
            "--footer-pill-width": contactInfoOpenSpring.width.to(value => `${value}px`),
            "--footer-pill-height": contactInfoOpenSpring.height.to(value => `${value}px`),
          }}
          className="HomeConsole"
        >
          <animated.div style={{ ...TextOpenSpring, "--footer-content-width": `${footerWidth - (mobileFooter ? 6 : separateContactPill ? 48 : 24)}px` }} className="home-footer-content">
            <ResumeInfo
              handleClickCommercialization={handleClickCommercialization}
              handleClickResearch={handleClickResearch}
              resumeClicked={false}
              MenuHide={visibility}
              screenWidth={screenWidth}
            />
            <ArticlesMenu reducedMotion={reducedMotion} onNavigate={path => { dispatch(updateCurrentPage(path)); dispatch(updateMenu(false)); }} />
            <NavLink
              className="footer-journal-link"
              to="/journal/"
              onClick={() => { dispatch(updateCurrentPage("/journal/")); dispatch(updateMenu(false)); }}
              onMouseEnter={() => setIsHoveredJournal(true)}
              onMouseLeave={() => setIsHoveredJournal(false)}
              onFocus={() => setIsHoveredJournal(true)}
              onBlur={() => setIsHoveredJournal(false)}
            >
              <FooterHoverIcon kind="journal" isHovered={isHoveredJournal} />
              <span className="footer-page-label">JOURNAL</span>
            </NavLink>
            <ContactInfo
              isMouseHover={isMouseHover}
              setMouseHover={setMouseHover}
              onBookCall={() => setIsCalendlyOpen(true)}
            />

          </animated.div>
        </animated.div>
        {separateContactPill && (
          <>
            <animated.span
              className="footer-liquid-bridge"
              aria-hidden="true"
              style={{
                left: contactInfoOpenSpring.width.to(width => `calc(50% + ${(width - 250) / 2}px)`),
                opacity: actionPillSpring.separation.to(value => Math.max(0, Math.sin(Math.PI * Math.min(1, value))) * .42),
                transform: actionPillSpring.separation.to(value => `translateY(-50%) scaleX(${Math.max(0, 1 - value) * 1.2})`),
              }}
            />
            <animated.div
              className="HomeConsole footer-action-pill"
              style={{
                opacity: actionPillSpring.separation.to(value => Math.min(1, value * 1.7)),
                transform: actionPillSpring.separation.to(value => `translate3d(${-46 * (1 - value)}px, 0, 0) scale(${.82 + .18 * value}, ${.78 + .22 * value})`),
              }}
            >
              <button type="button" onClick={() => setIsCalendlyOpen(true)}>BOOK A CALL</button>
              <span className="footer-action-divider" aria-hidden="true" />
              <a href="mailto:saeedarabha@outlook.com">EMAIL ME</a>
            </animated.div>
          </>
        )}
      </div>
      </>
    )
  );
};

export default Footer;
