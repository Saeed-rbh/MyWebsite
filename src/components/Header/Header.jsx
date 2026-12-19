import { isOpticalStudy, opticalSensor } from "../../data/opticalSensor.mjs";
import React, { useEffect, useState, useCallback, useRef } from "react";
import { researchProfile } from "../../data/homeResume.mjs";
import { useDispatch, useSelector } from "react-redux";
import { useSpring, animated, easings } from "react-spring";
import { NavLink, useLocation, useNavigate } from "react-router-dom";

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

const useScrollOpacity = (isResumeClicked) => {
  const [scrollOpacity, setScrollOpacity] = useState(false);

  useEffect(() => {
    if (isResumeClicked && window.location.pathname.toLowerCase() === "/academiccv") {
      const scrollableDiv = document.getElementById("AcademicCV-M");
      if (!scrollableDiv) return undefined;

      const handleScroll = () => {
        const scrollPosition = scrollableDiv.scrollTop;
        const maxScroll = scrollableDiv.scrollHeight - scrollableDiv.clientHeight;
        setScrollOpacity(scrollPosition / maxScroll + 1 > 0.1);
      };

      scrollableDiv.addEventListener("scroll", handleScroll, { passive: true });
      return () => scrollableDiv.removeEventListener("scroll", handleScroll);
    }
    return undefined;
  }, [isResumeClicked]);

  return scrollOpacity;
};

const Header = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const normalizedPath = (() => {
    try {
      return decodeURIComponent(location.pathname).toLowerCase();
    } catch {
      return location.pathname.toLowerCase();
    }
  })();

  const { isMenuOpen } = useSelector((state) => state.ui);
  const { stages } = useSelector((state) => state.data);
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(preference.matches);
    preference.addEventListener("change", updateMotion);
    return () => preference.removeEventListener("change", updateMotion);
  }, []);

  const [isResumeClicked, setIsResumeClicked] = useState(normalizedPath !== "/");

  useEffect(() => {
    setIsResumeClicked(normalizedPath !== "/");
  }, [normalizedPath]);

  const handleButtonClick = useCallback(
    (value) => dispatch(updateMenu(value)),
    [dispatch]
  );
  const scrollOpacity = useScrollOpacity(isResumeClicked);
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

  const contactInfoAnimation1 = useSpring({
    transform: `translate3d(0px,${isMenuOpen ? (stages[1] ? 0 : 10) : stages[1] ? -20 : 0}px,0)`,
    backgroundColor: isResumeClicked && scrollOpacity ? "rgba(0, 0, 0, 1)" : "rgba(0, 0, 0, 0)",
    easing: easings.easeOutCubic,
    config: { duration: 500, delay: 5 },
    immediate: reducedMotion,
  });

  const contactInfoAnimation3 = useSpring({
    opacity: "1",
    transform: `translate3d(${isResumeClicked ? 55 : 0}px,${stages[1] ? (isMenuOpen ? -5 : -25) : isMenuOpen ? 15 : 0}px,0)`,
    config: { duration: 500 },
    delay: 5,
    immediate: reducedMotion,
  });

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
    if (path.replace(/\/$/, "") === "/venture") return "Venture";
    if (isOpticalStudy(path)) return opticalSensor.menuLabel;
    if (path === "/journal" || path.startsWith("/journal/")) return "Journal";
    if (path === "/simulate-atoms") return "Atomic simulation";
    if (path === "/graphene") return "Graphene";
    if (path.replace(/\/$/, "") === "/privacy") return "Privacy";

    const formatted = normalizedPath.replace(/^\//, "").replace(/-/g, " ");
    if (!formatted) return null;
    return formatted.replace(/\b\w/g, (l) => l.toUpperCase());
  };

  const currentLabel = getPageTitle();
  const isHomePage = location.pathname === "/";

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
      <animated.div style={contactInfoAnimation1} className="MainHeader" />

      <animated.div className="HomePage-M-T-L" inert={isMenuOpen ? true : undefined}>
        <animated.div style={contactInfoAnimation3}>
          <animated.div ref={MainRef} style={MainStyle} className="header-identity">
            <button type="button" onClick={handleHomeClick}>
              <Logo className="Logo" size="26" />
              <p>Saeed</p>
              <b>Arabha</b>
            </button>
            {!isHomePage && currentLabel && (
              <span className="header-section-label" aria-label={`Current section: ${currentLabel}`}>
                <span className="header-section-divider" aria-hidden="true">·</span>
                <span>{currentLabel}</span>
              </span>
            )}
          </animated.div>
        </animated.div>
      </animated.div>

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
