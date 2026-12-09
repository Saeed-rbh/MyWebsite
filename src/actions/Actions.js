// Re-export actions from slices for backward compatibility
export {
  updateVisibility,
  updateMenu,
  updateCurrentPage,
} from "../features/ui/uiSlice";

export { updateStages } from "../features/data/dataSlice";
