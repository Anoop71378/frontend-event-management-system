import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role"); 

  // Not logged in
  if (!token) {
    return <Navigate to="/" replace />;
  }

  // Logged in but not allowed role
  if (role !== "admin") {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
}


export  function Change({children} ) {
  const token = localStorage.getItem("token");
    if(!token) {
        return <Navigate to="/" replace />;
    }
    return children; 
}