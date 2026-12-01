import React from "react";
import PropTypes from "prop-types";
import { animated } from "react-spring";

export const ExternalLink = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
);

ExternalLink.propTypes = {
  href: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
};

export const PersonalTitle = ({ title, size }) => (
  <animated.p
    style={{
      transform: `translateY(${-size[0] / 2}px)`,
    }}
  >
    {title}
  </animated.p>
);
