import { useContext } from "react";

import { Navigate, useLocation } from "react-router";
import { AuthContext } from "../Context/AuthContext";
import CircularText from "../Animation/CircularText";


const PrivateRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext)
  const location = useLocation();

  if (loading) {
    return <CircularText>
      
    </CircularText>
  }

  if (!user) {
    // Redirect to login page and keep track of where the user wanted to go
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

export default PrivateRoute;
