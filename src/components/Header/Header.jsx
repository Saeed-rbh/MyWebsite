import { isOpticalStudy, opticalSensor } from "../../data/opticalSensor.mjs";
import React, { useEffect, useState, useCallback, useRef } from "react";
import { researchProfile } from "../../data/homeResume.mjs";
import { useDispatch, useSelector } from "react-redux";
import { useSpring, animated } from "react-spring";
import { NavLink, useNavigate } from "react-router-dom";

import { updateMenu, updateCurrentPage } from "../../actions/Actions";
import Logo from "./Logo";
import MenuButton from "./MenuButton";
import useHoverMoveEffect from "../../Helper/useHoverMoveEffect";
import "./Header.css";

const headerGuides = [
  { path: "/Graphene", label: "Graphene" },
  { path: "/metrology", label: "Metrology" },
  { path: "/nanofluids", label: "Nanofluids" },
  { path: "/simulate-atoms", label: "Atomic Simulation" },
  { path: opticalSensor.path, label: opticalSensor.menuLabel },
];

const Header = ({ normalizedPath }) => {
  const dispatch = useDispatch();
  const { isMenuOpen } = useSelector((state) => state.ui);
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(preference.matches);
    preference.addEventListener("change", updateMotion);
    return () => preference.removeEventListener("change", updateMotion);
  }, []);

  const handleButtonClick = useCallback(
    (value) => dispatch(updateMenu(value)),
    [dispatch]
  );
  const MainRef = useRef(null);
  const MainStyle = useHoverMoveEffect(MainRef, 50, 0.2);

  const MenuRef = useRef(null);
  const MenuStyle = useHoverMoveEffect(MenuRef, 50, 0.2);

  const [activeSection, setActiveSection] = useState("");
  const [activeGapSlide, setActiveGapSlide] = useState("1");
  useEffect(() => {
    const isRDPage = normalizedPath === "/r&d-portfolio";
    if (!isRDPage) {
      setActiveSection("");
      setActiveGapSlide("1");
      return undefined;
    }
    const sectionIds = ["gap", "process", "system", "evidence", "modeling", "industry", "approach"];
    let rafId = null;
    let scrollContainer = null;

    const updateActiveSection = () => {
      if (normalizedPath !== "/r&d-portfolio") {
        setActiveSection("");
        return;
      }

      const containerRect = scrollContainer?.getBoundingClientRect();
      const containerTop = containerRect?.top ?? 0;
      const containerBottom = containerRect?.bottom ?? window.innerHeight;
      const containerHeight = scrollContainer?.clientHeight ?? window.innerHeight;
      const viewportCenter = containerTop + containerHeight / 2;
      let nextSection = "";
      let gapElement = null;
      let minDistance = Infinity;

      sectionIds.forEach((id) => {
        const element = document.getElementById(id);
        if (!element) return;

        const rect = element.getBoundingClientRect();
        if (id === "gap") gapElement = element;

        if (rect.top <= viewportCenter && rect.bottom >= viewportCenter) {
          nextSection = id;
        } else {
          const distance = Math.min(Math.abs(rect.top - viewportCenter), Math.abs(rect.bottom - viewportCenter));
          if (!nextSection && distance < minDistance) {
            minDistance = distance;
            if (rect.top < containerBottom && rect.bottom > containerTop) {
              nextSection = id;
            }
          }
        }
      });

      if (nextSection) {
        setActiveSection((current) => (current === nextSection ? current : nextSection));
      } else if (scrollContainer && scrollContainer.scrollTop < 100) {
        setActiveSection("");
      }

      if (nextSection === "gap" && gapElement && scrollContainer) {
        const currentChapter = Array.from(gapElement.querySelectorAll("[data-chapter]")).find((chapter) => {
          const rect = chapter.getBoundingClientRect();
          return rect.top <= viewportCenter && rect.bottom >= viewportCenter;
        });
        const slideFromStory = currentChapter?.getAttribute("data-chapter") || gapElement.getAttribute("data-active-slide");
        let next = slideFromStory || "6";

        if (!slideFromStory) {
          const pinDistance = Math.max(gapElement.offsetHeight - scrollContainer.clientHeight, 1);
          const rawProgress = (scrollContainer.scrollTop - gapElement.offsetTop) / pinDistance;
          const latest = Math.min(Math.max(rawProgress, 0), 1);
          next = "6";
          if (latest < 0.15) next = "1";
          else if (latest < 0.31) next = "2";
          else if (latest < 0.47) next = "3";
          else if (latest < 0.63) next = "4";
          else if (latest < 0.79) next = "5";
        }

        setActiveGapSlide((current) => (current === next ? current : next));
      }
    };

    const requestUpdate = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        updateActiveSection();
      });
    };

    let setupTimer = null;
    let attempts = 0;

    const setup = () => {
      const gapElement = document.getElementById("gap");
      if (!gapElement && normalizedPath === "/r&d-portfolio") {
        attempts++;
        if (attempts < 100) {
          setupTimer = setTimeout(setup, 100);
        }
        return;
      }

      scrollContainer = gapElement?.closest("main") || document.querySelector('main[class*="page"]') || document.querySelector("main") || document.documentElement;

      updateActiveSection();
      window.addEventListener("scroll", requestUpdate, { capture: true, passive: true });
      window.addEventListener("resize", requestUpdate, { passive: true });
      window.addEventListener("orientationchange", requestUpdate, { passive: true });
      window.visualViewport?.addEventListener("resize", requestUpdate, { passive: true });
    };

    setup();

    return () => {
      if (setupTimer) clearTimeout(setupTimer);
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", requestUpdate, { capture: true });
      window.removeEventListener("resize", requestUpdate);
      window.removeEventListener("orientationchange", requestUpdate);
      window.visualViewport?.removeEventListener("resize", requestUpdate);
    };
  }, [normalizedPath]);

  const sectionLabels = {
    gap: "The Gap",
    process: "The Answer",
    system: "The System",
    evidence: "Evidence",
    modeling: "Product",
    industry: "Industry demand",
    approach: "My Approach",
  };

  const gapSubLabels = {
    "1": "The Gap",
    "2": "Industry Demand",
    "3": "Scale",
    "4": "Cost",
    "5": "Consistency",
    "6": "My Focus",
  };

  const navigate = useNavigate();

  const handleHomeClick = () => {
    dispatch(updateCurrentPage("/"));
    handleButtonClick(false);
    navigate("/");
  };

  const getPageTitle = () => {
    const path = normalizedPath;
    if (path === "/") return null;
    if (path === "/r&d-portfolio" || path === "/work-story") {
      if (activeSection === "gap") {
        return gapSubLabels[activeGapSlide] || "The Gap";
      }
      return activeSection && sectionLabels[activeSection] ? sectionLabels[activeSection] : "R&D Journey";
    }
    if (path === "/academiccv") return researchProfile.label;
    if (path === "/venture") return "Venture";
    if (isOpticalStudy(path)) return opticalSensor.menuLabel;
    if (path === "/journal" || path.startsWith("/journal/")) return "Journal";
    if (path === "/simulate-atoms") return "Atomic simulation";
    if (path === "/privacy") return "Privacy";
    // A long unknown URL must never push the navigation button off screen.
    return headerGuides.find(guide => guide.path.toLowerCase() === path)?.label || "Page not found";
  };

  const currentLabel = getPageTitle();

  const containerAnimation = useSpring({
    opacity: 1,
    transform: "translate3d(0,0px,0)",
    from: { opacity: 1, transform: "translate3d(0,0px,0)" },
    config: { mass: 0.85, tension: 220, friction: 29 },
    immediate: true,
  });

  return (
    <animated.header
      style={containerAnimation}
      className={`HomePage-M-T-H HomeLandingHeader${isMenuOpen ? " NavigationOpen" : ""}`}
    >
      {!isMenuOpen && (
        <a
          className="header-skip"
          href="#portfolio-content"
          onClick={event => {
            const content = document.getElementById("portfolio-content");
            if (content) {
              event.preventDefault();
              content.focus();
            }
          }}
        >
          Skip to content
        </a>
      )}
      <div className="HomePage-M-T-L" inert={isMenuOpen ? true : undefined}>
        <animated.div ref={MainRef} style={MainStyle} className="header-identity">
          <button type="button" onClick={handleHomeClick}>
            <Logo className="Logo" size="26" />
            <p>Saeed</p>
            <b>Arabha</b>
          </button>
          {currentLabel && (
            <span className="header-section-label" aria-label={`Current section: ${currentLabel}`}>
              <span className="header-section-divider" aria-hidden="true">·</span>
              <span>{currentLabel}</span>
            </span>
          )}
        </animated.div>
      </div>

      <div className="header-right-cluster">
        <nav
          className="header-guides-nav"
          aria-label="Research guides"
          inert={isMenuOpen ? true : undefined}
        >
          {headerGuides.map((guide) => (
            <NavLink
              key={guide.path}
              to={guide.path}
              className="header-guide-link"
              onClick={() => {
                dispatch(updateCurrentPage(guide.path));
                handleButtonClick(false);
              }}
            >
              {guide.label}
            </NavLink>
          ))}
        </nav>

        <MenuButton
          reducedMotion={reducedMotion}
          MenuRef={MenuRef}
          MenuStyle={MenuStyle}
          isMenuOpen={isMenuOpen}
          handleButtonClick={handleButtonClick}
        />
      </div>
    </animated.header>
  );
};

export default Header;
