import { createContext, useContext, useEffect, useMemo, useState } from "react";

type ActiveTabContextValue = {
  activeTab: string;
  setActiveTab: (tab: string) => void;
};

const ACTIVE_TAB_STORAGE_KEY = "dashboard-active-tab";
const DEFAULT_ACTIVE_TAB = "Summary";

const ActiveTabContext = createContext<ActiveTabContextValue | undefined>(undefined);

export function ActiveTabProvider({ children }: { children: React.ReactNode }) {
  const [activeTab, setActiveTab] = useState(() => {
    if (typeof window === "undefined") return DEFAULT_ACTIVE_TAB;
    return localStorage.getItem(ACTIVE_TAB_STORAGE_KEY) || DEFAULT_ACTIVE_TAB;
  });

  useEffect(() => {
    localStorage.setItem(ACTIVE_TAB_STORAGE_KEY, activeTab);
  }, [activeTab]);

  const value = useMemo(
    () => ({ activeTab, setActiveTab }),
    [activeTab]
  );

  return <ActiveTabContext.Provider value={value}>{children}</ActiveTabContext.Provider>;
}

export function useActiveTab() {
  const context = useContext(ActiveTabContext);
  if (!context) {
    throw new Error("useActiveTab must be used inside ActiveTabProvider");
  }
  return context;
}