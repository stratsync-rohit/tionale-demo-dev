import { configureStore } from "@reduxjs/toolkit";
import kpiReducer from "./slices/kpiSlice";
import inventoryReducer from "./slices/inventorySlice";
import toCoverReducer from "./slices/toCoverSlice";
import { alertReducer } from "./components/inventory/AlertSection";

const store = configureStore({
  reducer: {
    kpi: kpiReducer,
    inventory: inventoryReducer,
    alert: alertReducer,
    toCover: toCoverReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
