import { Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const ProtectedRoute = ({ children }) => {
    const { auth } = useAuth();
    
    const isAuthenticated = auth?.accessToken || localStorage.getItem("authToken") || localStorage.getItem("accessToken");
    
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return children;
};

export default ProtectedRoute;



