import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectAuthStatus, selectCurrentUser, selectIsAuthenticated } from "../features/auth/authSlice.js";

function AdminRoute() {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const user = useSelector(selectCurrentUser);
  const status = useSelector(selectAuthStatus);

  if (status !== "ready") {
    return null;
  }

  if (!isAuthenticated) {
    return <Navigate to="/connexion" replace />;
  }

  if (user?.role !== "ADMIN") {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

export default AdminRoute;
