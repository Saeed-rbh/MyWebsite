import { createSlice } from "@reduxjs/toolkit";

// Lightweight shell data kept in the entry bundle so cvData.json and journalPapers.json
// stay in route-split chunks while preserving state.data for initial UI consumers.
const HOME_DATA = {
    id: 10,
    name: "Home",
    title: "Home Page",
    list: [
        {
            id: 1,
            text: "I connect process decisions with material quality in my R&D work. In my $(graphene and 2D materials) research, I combine $(process development), $(metrology), $(characterization), and $(computational modeling) to understand how processing shapes structure and quality. My work on $(Compressible Flow Exfoliation) explores scalable production, while $(commercialization) connects the research with industry needs.",
            degreeLabel: "EXPERTISE IN",
            degree: "2D & advanced Nanomaterials",
            hobbyLabel: "FOCUS",
            hobby: "R&D & Commercialization",
        },
    ],
};

const CONTACT_DATA = {
    id: 9,
    name: "ContactInfo",
    title: "Contact Information",
    list: [
        { id: 1, category: "Phone Numbers", text: "CA Cell:", info: "+1 (416) 836 5851", link: "+14168365851" },
        { id: 2, category: "Phone Numbers", text: "IR Cell:", info: "+98 (919) 659 5351", link: "+989196595351" },
        { id: 3, category: "Emails", text: "Email:", info: "Saeedarabha@outlook.com", link: "Saeedarabha@outlook.com" },
        { id: 4, category: "Emails", text: "Email:", info: "Arabha@Yorku.ca", link: "Arabha@Yorku.ca" },
        { id: 5, category: "Social Media", text: "Social Media:", info: "@saeed_rbh", link: "https://www.instagram.com/saeed_rbh/" },
        { id: 6, category: "Research Gate", text: "Research Gate:", info: "Saeed Arabha", link: "https://www.researchgate.net/profile/Saeed-Arabha" },
    ],
};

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
    academicData: [HOME_DATA, CONTACT_DATA],
    homeData: HOME_DATA,
    contactData: CONTACT_DATA,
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
