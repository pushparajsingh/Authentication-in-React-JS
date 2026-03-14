import { Routes, Route, Navigate } from "react-router-dom";
import Dashboard from '../pages/dashboard/Dashboard';
import PublicRoutes from "./publicRoute";
import Login from "../components/Auth/loginPage";
import PrivateRoutes from "./privateRoute";

const IndexRoutes = () => {
    return (
        <Routes>
            <Route 
                path="/" 
                element={<PublicRoutes><Login /></PublicRoutes>} 
            />
            <Route 
                path="/dashboard" 
                element={<PrivateRoutes><Dashboard /></PrivateRoutes>} 
            />
        </Routes>
    )
}

export default IndexRoutes
