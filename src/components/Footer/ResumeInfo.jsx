import React, { useState, useRef } from "react";
import { useMatch } from "react-router-dom";
import { useSpring, animated, easings } from "react-spring";
import useHoverMoveEffect from "../../Helper/useHoverMoveEffect";
import ResearchStoryIcon from "./ResearchStoryIcon";
import FooterHoverIcon from "./FooterHoverIcon";

const ResumeInfo = ({
  handleClickCommercialization,
  handleClickResearch,
  resumeClicked,
  MenuHide,
  screenWidth,
}) => {
  const isVenturePage = useMatch("/venture");
  const isResearchPage = useMatch("/R&D-Portfolio");
  const Ref_1 = useRef(null);
  const Style_1 = useHoverMoveEffect(Ref_1, 50, 0.2);

  const Ref_2 = useRef(null);
  const Style_2 = useHoverMoveEffect(Ref_2, 50, 0.2);

  const [isHoveredResearch, setIsHoveredResearch] = useState(false);
  const [isHoveredResume, setIsHoveredResume] = useState(false);
  const resumeInfoOpenSpring = useSpring({
    opacity: resumeClicked && MenuHide ? "0" : "1",
    transform: !resumeClicked
      ? screenWidth < 1120
        ? "translate3d(0, 0, 0)"
        : "translate3d(0, 0, 0)"
      : screenWidth < 1120
        ? "translate3d(0, 25px, 0)"
        : "translate3d(0, 25px, 0)",
    config: {
      duration: 300,
      easing: easings.easeOutCubic,
    },
  });
  return (
    <animated.div className="resumee" style={resumeInfoOpenSpring}>
      <div className="social">
        {!resumeClicked && (
          <>
            <animated.button
              type="button"
              aria-current={isVenturePage ? "page" : undefined}
              onClick={handleClickCommercialization}
              style={{ ...Style_1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
              ref={Ref_1}
              onMouseEnter={() => setIsHoveredResume(true)}
              onMouseLeave={() => setIsHoveredResume(false)}
              onFocus={() => setIsHoveredResume(true)}
              onBlur={() => setIsHoveredResume(false)}
            >
              <FooterHoverIcon kind="commercialization" isHovered={isHoveredResume} />
              <span className="footer-page-label">VENTURE</span>
            </animated.button>
            <animated.button
              type="button"
              aria-current={isResearchPage ? "page" : undefined}
              aria-label="R&D Work"
              onClick={handleClickResearch}
              style={{ ...Style_2, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
              ref={Ref_2}
              onMouseEnter={() => setIsHoveredResearch(true)}
              onMouseLeave={() => setIsHoveredResearch(false)}
              onFocus={() => setIsHoveredResearch(true)}
              onBlur={() => setIsHoveredResearch(false)}
            >
              <ResearchStoryIcon isHovered={isHoveredResearch} />
              <span className="footer-page-label footer-rd-full">R&amp;D WORK</span>
              <span className="footer-page-label footer-rd-short" aria-hidden="true">R&amp;D</span>
            </animated.button>
          </>
        )}
      </div>
    </animated.div>
  );
};

export default ResumeInfo;
