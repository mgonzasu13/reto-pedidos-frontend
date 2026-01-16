import { createBrowserRouter } from "react-router-dom";
import LoginPage from "../features/auth/pages/LoginPage";
import RequireAuth from "./guards/RequireAuth";
import PedidosPage from "../features/pedidos/pages/PedidosPage";



export const router = createBrowserRouter([
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    element: <RequireAuth />, 
    children: [
      {
        path: "/pedidos",
        element: <PedidosPage />,
      },
    ],
  },
  {
    path: "*",
    element: <LoginPage />,
  },
]);
