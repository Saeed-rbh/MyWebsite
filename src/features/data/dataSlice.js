import { createSlice } from "@reduxjs/toolkit";
import { academicCV } from "../../data/academicCV";

/** Compute responsive layout stage flags from the current window and user agent. */
export function getViewportStages() {
    if (typeof window === "undefined" || typeof navigator === "undefined") {
        return [false, false, false, false];
    }

    const width = window.innerWidth;
    const height = window.innerHeight;
    const isMobile =
        width < 970 || /iPhone|Android/i.test(navigator.userAgent);
    const isTablet =
        (width >= 768 && width <= 1024) ||
        (window.devicePixelRatio > 1 && Math.max(width, height) >= 1024) ||
        /iPad|Tablet|Kindle/i.test(navigator.userAgent);
    const isVerticalTablet = isTablet && height > width;

    return [
        false, // Stage 1
        isMobile, // Stage 2
        isMobile && !isTablet && !isVerticalTablet, // Stage 3
        isTablet && isVerticalTablet, // Stage 4
    ];
}

const initialState = {
    academicData: academicCV,
    homeData: academicCV.find((s) => s.name === "Home") || {},
    contactData: academicCV.find((s) => s.name === "ContactInfo") || {},
    stages: getViewportStages(),
};

const dataSlice = createSlice({
    name: "data",
    initialState,
    reducers: {
        updateStages: (state, action) => {
            const next = action.payload;
            if (
                state.stages.length === next.length &&
                state.stages.every((flag, index) => flag === next[index])
            ) {
                return;
            }
            state.stages = next;
        },
    },
});

export const { updateStages } = dataSlice.actions;

export default dataSlice.reducer;
