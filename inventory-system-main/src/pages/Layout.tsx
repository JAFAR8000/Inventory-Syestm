import React from "react";
import { Navigate, Outlet } from "react-router";
import Navigation from "../components/Navigation";
import { useApp } from "../context/AppContext";

const Layout: React.FC = () => {
  const { user } = useApp();
  if (!user || !user.email) return <Navigate to="/login" />;
  return (
    <div className="grid lg:grid-cols-[15%_1fr] grid-cols-1  w-full h-auto">
      <Navigation />
      <Outlet />
    </div>
  );
};

export default Layout;
