import React from "react";
import Login from "./pages/Login";
import { createHashRouter, RouterProvider } from "react-router";
import Layout from "./pages/Layout";
import Dashboard from "./pages/Dashboard";
import Items from "./pages/Items";
import Transactions from "./pages/Transactions";

import Profile from "./pages/Profile";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";

const App: React.FC = () => {
  const router = createHashRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: "",
          element: <Dashboard />,
        },
        {
          path: "items",
          element: <Items />,
        },
        {
          path: "transactions",
          element: <Transactions />,
        },
        {
          path: "settings",
          element: <Settings />,
        },
        {
          path: "reports",
          element: <Reports />,
        },
        {
          path: "profile",
          element: <Profile />,
        },
      ],
    },
    {
      path: "/login",
      element: <Login />,
    },
  ]);
  return <RouterProvider router={router} />;
};

export default App;
