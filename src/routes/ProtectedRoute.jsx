import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectAuthStatus, selectIsAuthenticated } from "../features/auth/authSlice.js";

function ProtectedRoute() {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const status = useSelector(selectAuthStatus);
  const location = useLocation();

  if (status !== "ready") {
    return null;
  }

  if (!isAuthenticated) {
    return <Navigate to="/connexion" state={{ from: location }} replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
