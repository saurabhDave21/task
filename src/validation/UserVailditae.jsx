import React from "react";
import { Navigate } from "react-router-dom";

const UserValidate = ({ children }) => {
  const isLogin = JSON.parse(localStorage.getItem("isLogin"));
  console.log(typeof isLogin);
  if (!isLogin || isLogin === null) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

export default UserValidate;