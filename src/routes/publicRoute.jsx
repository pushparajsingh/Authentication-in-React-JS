import { Route, Navigate } from "react-router-dom";

const PublicRoutes = ({ children }) => {
  const token = JSON.parse(localStorage.getItem("token"));
  if (token) {
    return <Navigate to="/dashboard" />
  }

  return children;
}

export default PublicRoutes;