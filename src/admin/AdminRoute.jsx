import { useAuth } from "../context/AuthContext";
import AdminLogin from "./AdminLogin";
import Admin from "./Admin";

export default function AdminRoute() {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Admin /> : <AdminLogin />;
}
