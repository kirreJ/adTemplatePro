import React, { useContext, useEffect, useState } from "react";
import { auth } from "../assets/js/api/Auth";
import { useNavigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const [authSettings, setAuthSettings] = useState(false);

  const navigate = useNavigate();

  const userExistChecker = async () => {
    const token = window.localStorage.getItem("token");

    if (token == null) {
      navigate("/");
      return;
    }
    const tokenvalidator = await auth.userExist(token);

    if (tokenvalidator === false) {
      navigate("/home");
      return;
    }

    window.localStorage.setItem("token", tokenvalidator["token"]);

    setAuthSettings(true);
  };

  useEffect(() => {
    userExistChecker();
  }, []);
  return <div>{authSettings ? children : <div></div>}</div>;
};

export default ProtectedRoute;
