import React, { useContext, useEffect, useState } from 'react'
import styles from "./NavBar.module.css"
import { NavLink, useNavigate } from 'react-router-dom'
import { userDataContext } from '../context/UserContext';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from "../features/auth/authSlice"
import "../index.css"
const NavBar = () => {
  const navigate = useNavigate();
  const isLogin = useSelector((state) => state.user.isLogin)
  const { theme, setTheme } = useContext(userDataContext)
  const dispatch = useDispatch()
  const handleLogout = () => {
    dispatch(logout())
  }
  useEffect(() => {
    // const value = JSON.parse(localStorage.getItem("isLogin")) here i need to update 
    if (isLogin) {
      navigate("/dashborad")
    }
    else {
      navigate("/login")
    }
  }, [isLogin])
  return (
    <div className={styles.nav}>
      <div className={styles.logo}>
        <h1>PMD</h1>
      </div>
      <div className={styles["nav-link"]}>
        <NavLink to="/dashborad" className={styles.link}><span>Dashborad</span></NavLink>
        <NavLink to="/project" className={styles.link}><span>Project</span></NavLink>
        {isLogin && <button className={styles["btn-mode"]} onClick={() => setTheme((prev) => !prev)}>{theme ? "White" : "Dark"}</button>}
        {isLogin ? <button className={styles["btn-logout"]} onClick={handleLogout}>Logout</button> : <NavLink to="/login"><button className={styles["btn-login"]}>Login</button></NavLink>}
      </div>
    </div>
  )
}

export default NavBar
