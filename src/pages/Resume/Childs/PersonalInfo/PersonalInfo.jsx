import React, { useState } from "react";
import { animated } from "react-spring";
import { PersonalTitle } from "./ExternalLink";
import { cvResearch } from "../../../../data/cvResearch.mjs";
import { homeResume } from "../../../../data/homeResume.mjs";
import { useUtilize } from "../../Styles/useUtilize";
import { useSelector } from "react-redux";
import useScrollPosition from "../../General/useScrollPosition";
import { useCombinedAnimation } from "../../Styles/otherStyles";
import { useInView } from "react-intersection-observer";
import useElementSize from "../../Styles/useElementSize";
import { useScrollableRef } from "../../General/ScrollableRefContext";

export const PersonalInfo = () => {
  const componentName = "PersonalInfo";
  const {
    id,
    size,
    name,
    top,
    adjustViewport,
    adjustTop,
    isActive,
    list
  } = useUtilize(componentName);

  const { ref, inView } = useInView({
    threshold: 0.5,
  });

  const elementSize = useElementSize("MoreInfoAcademic").width;
  const { stages, toggle } = useSelector((state) => state.data);
  const scrollableRef = useScrollableRef();
  const { scrollTop } = useScrollPosition(scrollableRef);

  const Style = {
    borderRadius: "40px",
    height: `${size[0]}px`,

    cursor: "default",
    // filter removed - controlled by hook
    opacity: "1",
    // backgroundColor removed
    overflow: "visible",
    width: stages && stages[1] ? Math.min(elementSize * 0.97, size[1]) : size[1],
    left:
      stages && stages[1]
        ? (elementSize - Math.min(elementSize * 0.97, size[1])) / 2
        : 0,
    border: "2px solid rgba(212, 157, 129, 0.2)",
    zIndex: "10",
    top: stages && stages[1] ? top : top + adjustTop,
    boxSize: "border-box",
  };

  const [initial, setInitial] = useState(false);
  // Calculate dynamic blur
  // Starts blurring when component is 50px from the top (offset by menu height approx)
  // Calculate dynamic blur
  // Starts blurring when component is 50px from the top (offset by menu height approx)
  const blurThreshold = (stages && stages[1]) ? top - 50 : top + adjustTop - 50;
  const currentScroll = scrollTop || 0;
  const scrollDiff = currentScroll - blurThreshold;
  const blurValue = Math.min(5, Math.max(0, scrollDiff / 5));

  // Calculate dynamic opacity
  const opacityValue = Math.max(0.5, Math.min(1, 1 - scrollDiff / 50));

  const combinedStyle = useCombinedAnimation({
    top,
    adjustViewport,
    size,
    scrollTop,
    toggle,
    name,
    id,
    inView,
    isActive,
    initial,
    setInitial,
    scrollBlur: blurValue,
    scrollOpacity: opacityValue,
  });

  const email = list?.[0]?.email || "saeedarabha@outlook.com";

  return (
    <>
      <animated.div
        ref={ref}
        style={{ ...Style, ...combinedStyle }}
        className={name}
        id={name}
        data-page-entrance="intro"
        data-entrance-order="0"
      >
        <PersonalTitle title="Materials R&D" size={size} />
        <div className="cv-profile">
          <strong>Process development and metrology</strong>
          <span>Recovered 316 mg of graphene from 1 g of graphite across three passes.</span>
          <div className="cv-profile-actions">
            <a className="cv-resume-link" href={homeResume.links[0].href} download>Résumé (PDF)</a>
            <button type="button" popoverTarget="cv-research-results">Research results</button>
            <a href={`mailto:${email}`}>Email</a>
          </div>
        </div>
      </animated.div>
      <section id="cv-research-results" popover="auto" aria-labelledby="cv-research-heading">
        <button type="button" popoverTarget="cv-research-results" popoverTargetAction="hide">Close</button>
        <h2 id="cv-research-heading">Selected research results</h2>
        {cvResearch.map(({ title, text, url, source }) => (
          <article key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
            {url && <a href={url}>{source}</a>}
          </article>
        ))}
      </section>
    </>
  );
};

export default PersonalInfo;
