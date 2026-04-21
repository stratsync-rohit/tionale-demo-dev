import api from "./api";

export const fetchSalesOrderExpiryBuckets = async () => {
  const res = await api.get("/summary/sales_order_expiry_buckets");
  return res.data.data.data || [];
};
