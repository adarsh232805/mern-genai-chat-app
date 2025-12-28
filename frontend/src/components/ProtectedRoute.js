import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function ProtectedRoute({ children, admin }) {
  const { user } = useContext(AuthContext);

  // Not logged in → go to login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Logged in but not admin → block admin page
  if (admin && user.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return children;
}
