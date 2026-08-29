import { useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectIsAuthenticated } from "../Redux/slices/authSlice";

// Gate for actions that only make sense for a logged-in user (add to cart,
// checkout, ...). Guests are sent to /login together with the page they came
// from, so Login can drop them back where they were once they sign in.
export function useRequireAuth() {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const navigate = useNavigate();
  const location = useLocation();

  const requireAuth = useCallback(
    (action) => {
      if (!isAuthenticated) {
        navigate("/login", { state: { from: location } });
        return false;
      }

      action();
      return true;
    },
    [isAuthenticated, location, navigate],
  );

  return { isAuthenticated, requireAuth };
}

export default useRequireAuth;
