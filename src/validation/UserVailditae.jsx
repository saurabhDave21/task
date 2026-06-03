import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const UserValidate = ({ children }) => {
  const isLogin = useSelector((state) => state.user.isLogin);
  console.log(typeof isLogin);
  if (!isLogin || isLogin === null) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

export default UserValidate;