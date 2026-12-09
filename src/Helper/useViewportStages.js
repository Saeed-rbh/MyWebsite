import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { updateStages } from "../actions/Actions";
import { getViewportStages } from "../features/data/dataSlice";

/** Sync viewport breakpoint stages in Redux on debounced window resize. */
export default function useViewportStages() {
  const dispatch = useDispatch();

  useEffect(() => {
    let timerId;

    const handleResize = () => {
      clearTimeout(timerId);
      timerId = setTimeout(() => {
        dispatch(updateStages(getViewportStages()));
      }, 200);
    };

    window.addEventListener("resize", handleResize, { passive: true });
    return () => {
      clearTimeout(timerId);
      window.removeEventListener("resize", handleResize);
    };
  }, [dispatch]);
}
