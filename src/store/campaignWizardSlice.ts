import { createSlice } from "@reduxjs/toolkit";
import { type PayloadAction } from "@reduxjs/toolkit";

interface WizardState {
  currentStep: number; // 1: Audience, 2: Sender, 3: Settings, 4: Stats
  importMethod: "linkedin" | "csv" | "lookalike" | "webhook" | null;
  linkedInUrl: string;
}

const initialState: WizardState = {
  currentStep: 1,
  importMethod: null,
  linkedInUrl: "",
};

export const campaignWizardSlice = createSlice({
  name: "campaignWizard",
  initialState,
  reducers: {
    setStep: (state, action: PayloadAction<number>) => {
      state.currentStep = action.payload;
    },
    setImportMethod: (
      state,
      action: PayloadAction<WizardState["importMethod"]>,
    ) => {
      state.importMethod = action.payload;
    },
    setLinkedInUrl: (state, action: PayloadAction<string>) => {
      state.linkedInUrl = action.payload;
    },
    resetWizard: () => initialState,
  },
});

export const { setStep, setImportMethod, setLinkedInUrl, resetWizard } =
  campaignWizardSlice.actions;
export default campaignWizardSlice.reducer;
