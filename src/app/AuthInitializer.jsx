import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setCredentials, setAuthStatus, logoutLocal } from "../features/auth/authSlice.js";
import { useRefreshSessionMutation } from "../features/auth/authApiSlice.js";

function AuthInitializer({ children }) {
  const dispatch = useDispatch();
  const [refreshSession] = useRefreshSessionMutation();

  useEffect(() => {
    refreshSession()
      .unwrap()
      .then((data) => dispatch(setCredentials(data)))
      .catch(() => dispatch(logoutLocal()))
      .finally(() => dispatch(setAuthStatus("ready")));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return children;
}

export default AuthInitializer;
