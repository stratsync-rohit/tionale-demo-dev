

import { configureStore } from "@reduxjs/toolkit";
import kpiReducer from "./slices/kpiSlice";
import inventoryReducer from "./slices/inventorySlice";
import toCoverReducer from "./slices/toCoverSlice";
import costDistributionReducer from "./slices/costDistributionSlice";
import warehouseBreakdownReducer from "./slices/warehouseBreakdownSlice";
import keySuppliersReducer from "./slices/keySuppliersSlice";
import keyCustomersReducer from "./slices/keyCustomersSlice";
import customersReducer from "./slices/customersSlice";
import keyBrandsReducer from "./slices/keyBrandsSlice";

import keySkusReducer from "./slices/keySkusSlice";
import supplierReducer from "./slices/supplierSlice";
import brandReducer from "./slices/brandSlice";
import pendingSalesOrdersReducer from "./slices/pendingSalesOrdersSlice";
import cowsReducer from "./slices/cowsSlice";
import confirmedPOsReducer from "./slices/confirmedPOsSlice";


import keyCustomersApiReducer from "./slices/keyCustomersApiSlice";
import keySuppliersApiReducer from "./slices/keySuppliersApiSlice";
import authReducer from "./slices/authSlice";
import itemsWithInventoryNeedReducer from "./slices/itemsWithInventoryNeedSlice";


import pendingPOValueReducer from "./slices/pendingPOValueSlice";
import pendingSOValueReducer from "./slices/pendingSOValueSlice";
import soExpiryBucketsReducer from "./slices/soExpiryBucketsSlice";
import cowsArrivingReducer from "./slices/cowsArrivingSlice";
import expiringSalesOrdersReducer from "./slices/expiringSalesOrdersSlice";
import expiringPurchaseOrdersReducer from "./slices/expiringPurchaseOrdersSlice";
import customerExpiringSalesOrdersReducer from "./slices/customerExpiringSalesOrdersSlice";


const store = configureStore({
  reducer: {
    kpi: kpiReducer,
    inventory: inventoryReducer,
    toCover: toCoverReducer,
    costDistribution: costDistributionReducer,
    warehouseBreakdown: warehouseBreakdownReducer,
    keySuppliers: keySuppliersReducer,
    keyCustomers: keyCustomersReducer,
    customers: customersReducer,
    keyBrands: keyBrandsReducer,
    keySkus: keySkusReducer,
    suppliers: supplierReducer,
    brands: brandReducer,
    pendingSalesOrders: pendingSalesOrdersReducer,
    cows: cowsReducer,
    confirmedPOs: confirmedPOsReducer,
    keyCustomersApi: keyCustomersApiReducer,
    keySuppliersApi: keySuppliersApiReducer,
    auth: authReducer,
    itemsWithInventoryNeed: itemsWithInventoryNeedReducer,
    pendingPOValue: pendingPOValueReducer,
    pendingSOValue: pendingSOValueReducer,
    soExpiryBuckets: soExpiryBucketsReducer,
    cowsArriving: cowsArrivingReducer,
    expiringSalesOrders: expiringSalesOrdersReducer,
    expiringPurchaseOrders: expiringPurchaseOrdersReducer,
    customerExpiringSalesOrders: customerExpiringSalesOrdersReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
