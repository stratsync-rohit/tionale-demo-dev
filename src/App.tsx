import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Inventory from "./pages/Inventory.tsx";
import NotFound from "./pages/NotFound.tsx";
import Summary from "./pages/Summary.tsx";
import Header from "@/components/Header.tsx";
import ComingSoon from "./pages/ComingSoon.tsx";
import CustomerReportPage from "./pages/customers/CustomerReportPage";
import SupplierReportPage from "./pages/suppliers/SupplierReportPage";
import BrandReportPage from "./pages/brands/BrandReportPage";
import React, { useRef, useEffect, useState } from "react";
import { SidebarProvider } from "@/components/dashboard/SidebarContext";


const queryClient = new QueryClient();

const App = () => {
  const [countryTime, setCountryTime] = useState("");
  const [todayDate, setTodayDate] = useState("");
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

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
    <QueryClientProvider client={queryClient}>
      <SidebarProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <Header nData={todayDate} countryTime={countryTime} countryName={countryName} />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Navigate to="/summary" replace />} />
              <Route path="/summary" element={<Summary />} />
              <Route path="/inventory" element={<Inventory />} />
              <Route path="/customers" element={<CustomerReportPage />} />
              <Route path="/suppliers" element={<SupplierReportPage />} />
              <Route path="/brands" element={<BrandReportPage />} />
              <Route path="/coming-soon" element={<ComingSoon />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </SidebarProvider>
    </QueryClientProvider>
  );
}

export default App;
