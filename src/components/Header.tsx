
import React from "react";
import type { HeaderProps } from "../types/header";



const Header: React.FC<HeaderProps> = ({ nData, countryTime, countryName }) => {
  return (
    <header className="w-full bg-background border-b border-border px-8 py-3 flex justify-end fixed top-0 left-0 z-20" style={{height: '42px'}}>
      <div className="text-sm text-foreground font-medium">
        {nData}
        <span className="mx-2 text-muted-foreground">•</span>
        {countryTime}
        <span className="mx-2 text-muted-foreground">•</span>
        {countryName}
      </div>
    </header>
  );
};

export default Header;