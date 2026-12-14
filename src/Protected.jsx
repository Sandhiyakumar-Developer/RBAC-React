import { Navigate, Outlet } from "react-router-dom";

export function ProtectedRoute() {
  const user = JSON.parse(sessionStorage.getItem("user"));
  return user ? <Outlet /> : <Navigate to="/login" replace />;
}

export function PublicRoute() {
  const user = JSON.parse(sessionStorage.getItem("user"));
  return user ? <Navigate to="/" replace /> : <Outlet />;
}
