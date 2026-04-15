

import { configureStore } from "@reduxjs/toolkit";
import kpiReducer from "./slices/kpiSlice";
import inventoryReducer from "./slices/inventorySlice";
import toCoverReducer from "./slices/toCoverSlice";
import { alertReducer } from "./components/inventory/AlertSection";
import costDistributionReducer from "./slices/costDistributionSlice";
import warehouseBreakdownReducer from "./slices/warehouseBreakdownSlice";
import keySuppliersReducer from "./slices/keySuppliersSlice";
import keyCustomersReducer from "./slices/keyCustomersSlice";
import customersReducer from "./slices/customersSlice";
import keyBrandsReducer from "./slices/keyBrandsSlice";
import keySkusReducer from "./slices/keySkusSlice";
import supplierReducer from "./slices/supplierSlice";


const store = configureStore({
  reducer: {
    kpi: kpiReducer,
    inventory: inventoryReducer,
    alert: alertReducer,
    toCover: toCoverReducer,
    costDistribution: costDistributionReducer,
    warehouseBreakdown: warehouseBreakdownReducer,
    keySuppliers: keySuppliersReducer,
    keyCustomers: keyCustomersReducer,
    customers: customersReducer,
    keyBrands: keyBrandsReducer,
    keySkus: keySkusReducer,
    suppliers: supplierReducer
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
