import { configureStore } from "@reduxjs/toolkit";
import uiReducer from "./uiSlice";
import campaignWizardSlice from "./campaignWizardSlice";

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    campaignWizard: campaignWizardSlice,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
