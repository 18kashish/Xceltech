import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import Login from "../pages/Login";

const Redirect = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
const token = localStorage.getItem("token");
setIsLoggedIn(token)
}, []);

  if (isLoggedIn) {
    return <Navigate to={`/Content3`} replace />;
  }

  return <Login />;
};
export default Redirect;