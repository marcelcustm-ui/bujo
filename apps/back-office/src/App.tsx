import React, { useState } from "react";
import { DashboardLayout } from "./layouts/DashboardLayout";
import { Dashboard } from "./pages/Dashboard";
import { Products } from "./pages/Products";
import { Inventory } from "./pages/Inventory";
import { Finance } from "./pages/Finance";
import { HumanResources } from "./pages/HumanResources";

export default function App() {
  const [activePage, setActivePage] = useState("dashboard");

  const renderPage = () => {
    switch (activePage) {
      case "dashboard":
        return <Dashboard />;
      case "products":
        return <Products />;
      case "inventory":
        return <Inventory />;
      case "finance":
        return <Finance />;
      case "hr":
        return <HumanResources />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <DashboardLayout activeNav={activePage} onNavigate={setActivePage}>
      {renderPage()}
    </DashboardLayout>
  );
}
