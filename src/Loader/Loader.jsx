import { useEffect, useLayoutEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateVisibility } from "../actions/Actions";
import { markIntroSeen } from "./introSession";

/**
 * Ensure initial paint renders hero text immediately without an LCP-blocking
 * #Intro curtain or eager dataset dependency.
 */
const Loader = ({ onComplete }) => {
  const dispatch = useDispatch();
  const visibility = useSelector((state) => state.ui.visibility);

  useLayoutEffect(() => {
    if (!visibility) dispatch(updateVisibility(true));
    onComplete?.();
  }, [dispatch, onComplete, visibility]);

  useEffect(() => {
    markIntroSeen();
  }, []);

  return null;
};

export default Loader;
