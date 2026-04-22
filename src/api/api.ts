import axios from "axios";

const BASE_URL = "https://dev-api.stratsync.ai";
const TOKEN = "bc692627-a271-4d55-a8a8-02ffede5f708";

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "accept": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const requestUrl = config.url ?? "";
  const isLoginRequest = requestUrl === "/login" || requestUrl.endsWith("/login");
  const sessionId = localStorage.getItem("session_id");

  if (isLoginRequest) {
    config.headers["x-token-stratsync"] = TOKEN;
  } else if (sessionId) {
    config.headers["x-token-stratsync"] = sessionId;
  } else {
    delete config.headers["x-token-stratsync"];
  }

  return config;
});

// Fetch purchase history for a supplier
export const fetchSupplierPurchaseHistory = async (supplierId: string) => {
  const res = await api.get(`/supplier/${supplierId}/purchase_history`);
  return res.data.data.data || [];
};
// Fetch COWs for a supplier
export const fetchSupplierCows = async (supplierId: string) => {
  const res = await api.get(`/supplier/${supplierId}/cows`);
  return res.data.data.data || [];
};
// Fetch key brands for a supplier
export const fetchSupplierKeyBrands = async (supplierId: string) => {
  const res = await api.get(`/supplier/${supplierId}/key_brands`);
  return res.data.data.data || [];
};

// Fetch expiring POS for a supplier
export const fetchSupplierExpiringPos = async (supplierId: string) => {
  const res = await api.get(`/supplier/${supplierId}/expiring_pos`);
  return res.data.data.data || [];
};

// Fetch expiring sales orders for a customer
export const fetchCustomerExpiringSalesOrders = async (customerId: string) => {
  const res = await api.get(`/customer/${customerId}/expiring_sales_orders`);
  return res.data.data.data || [];
};

export default api;
