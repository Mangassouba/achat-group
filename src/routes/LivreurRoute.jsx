import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectAuthStatus, selectCurrentUser, selectIsAuthenticated } from "../features/auth/authSlice.js";

function LivreurRoute() {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const user = useSelector(selectCurrentUser);
  const status = useSelector(selectAuthStatus);
  const location = useLocation();

  if (status !== "ready") {
    return null;
  }

  if (!isAuthenticated) {
    return <Navigate to="/connexion" state={{ from: location }} replace />;
  }

  if (user?.role !== "LIVREUR") {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

export default LivreurRoute;
