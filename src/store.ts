import { configureStore } from "@reduxjs/toolkit";
import kpiReducer from "./slices/kpiSlice";
import inventoryReducer from "./slices/inventorySlice";
import { alertReducer } from "./components/dashboard/AlertSection";

const store = configureStore({
  reducer: {
    kpi: kpiReducer,
    inventory: inventoryReducer,
    alert: alertReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
