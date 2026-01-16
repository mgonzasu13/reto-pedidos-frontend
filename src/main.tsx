import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import './index.css'
import React from "react";
import { router } from "./app/router";
import { AuthProvider } from "./app/providers/AuthProvider";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </React.StrictMode>
);
