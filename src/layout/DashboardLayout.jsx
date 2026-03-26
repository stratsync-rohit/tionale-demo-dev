// layout/DashboardLayout.jsx
import Sidebar from "./Sidebar.tsx";
import Header from "./Header.tsx";
import { useState, useEffect, useRef } from "react";


import SupplierReport from "../pages/SupplierReport";
import CustomerReport from "../pages/CustomerReport";
import Summary from "../pages/Summary";
import Inventory from "../pages/Inventory";
import BrandReportPage from "../pages/BrandReportPage";

export default function DashboardLayout() {
  const [active, setActive] = useState("Summary");
  const [collapsed, setCollapsed] = useState(false);
  const [countryTime, setCountryTime] = useState("");
  const [todayDate, setTodayDate] = useState("");
  const intervalRef = useRef(null);

  const getCountryTime = () =>
    new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

  const getTodayDate = () =>
    new Date().toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  useEffect(() => {
    setCountryTime(getCountryTime());
    setTodayDate(getTodayDate());
    intervalRef.current = setInterval(() => {
      setCountryTime(getCountryTime());
      setTodayDate(getTodayDate());
    }, 1000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const countryName = timeZone.split("/")[1] || "";

  return (
    <div>
      <Sidebar active={active} setActive={setActive} collapsed={collapsed} setCollapsed={setCollapsed} />
      <div
        className="flex-1 flex flex-col"
        style={{ marginLeft: collapsed ? '5rem' : '16rem', transition: 'margin-left 0.3s' }}
      >
        <Header nData={todayDate} countryTime={countryTime} countryName={countryName} />
        <div className="flex-1" style={{ paddingTop: '48px' }}>
          {active === "Summary" && <Summary />}
          {active === "Inventory Report" && <Inventory />}
          {active === "Customer Report" && <CustomerReport />}
          {active === "Supplier Report" && <SupplierReport />}
          {active === "Brand Report" && <BrandReportPage />}
        </div>
      </div>
    </div>
  );
}