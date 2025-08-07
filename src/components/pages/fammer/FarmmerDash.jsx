// src/components/pages/farmmer/FarmerDash.jsx
import React, { useState } from "react";
import Sidebar from "./Sidebar";
import Dashboard from "./Dashboard";
import Tasks from './Tasks';
import Payments from './Payments';
import Notifications from './Notifications';
import ContactAdmin from './ContactAdmin';
import Profile from './Profile';


function FarmerDash() {
  const [activePage, setActivePage] = useState("dashboard");

  const renderPage = () => {
    switch (activePage) {
      case "dashboard":
        return <Dashboard />;
      case "tasks":
        return <Tasks />;
      case "payments":
        return <Payments />;
      case "notifications":
        return <Notifications />;
      case "contact":
        return <ContactAdmin />;
      case "profile":
        return <Profile />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="container-fluid">
      <div className="row vh-100">
        {/* Sidebar */}
        <div className="col-md-2 bg-success text-white p-0">
          <Sidebar setPage={setActivePage} />
        </div>

        {/* Main Content */}
        <div className="col-md-10 p-4 bg-light overflow-auto">
          {renderPage()}
        </div>
      </div>
    </div>
  );
}

export default FarmerDash;
