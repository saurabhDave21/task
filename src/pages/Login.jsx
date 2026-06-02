import React, { useEffect, useRef } from 'react'
import { useForm  } from 'react-hook-form';
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from 'yup';
import styles from "./Login.module.css"
import style from "../components/NavBar.module.css"
import { useDispatch, useSelector } from 'react-redux';
import { vaildUser } from '../features/auth/authSlice';
const Login = () => {
  const schema = yup.object().shape({
    Email: yup.string().email("Plz Enter Vaild").required("Field Required"),
    Password: yup.string().min(6, "Minimum Length 6").required("Password Require")
  })
  const { register, handleSubmit, setError , formState: { errors } } = useForm({
    resolver: yupResolver(schema)
  });
  // const eref = useRef(null);

  // useEffect(() => {
  //   const handlefocus = () => {
  //     eref.current.focus();
  //   };
  //   handlefocus();
  // }, []);



  const dispatch = useDispatch()
  const onSubmit = (data) => {
    console.log(data)
    dispatch(vaildUser(data))
  }
  const isLogin = useSelector((state) => state.user.isLogin)
  useEffect(() => {
  if (isLogin === false) {
    setError("root", {
      type: "manual",
      message: "Unauthorized Login"
    });
  }
  localStorage.setItem("isLogin", JSON.stringify(isLogin));
}, [isLogin, setError]);
  return (
    <div className={styles.continer}>
      <h2 className={styles.heading}>Login Form</h2>
      <hr />
      <form onSubmit={handleSubmit(onSubmit)} className={styles["form-continer"]}>
        <input type="email" placeholder="Enter Email" name='email' {...register("Email", { pattern: /^\S+@\S+$/i})} className={styles.input} />
        <p style={{ color: "red" }}>{errors.Email?.message}</p>
        <input type="password" placeholder="Enter Password " name='password' {...register("Password")} className={styles.input} />
        <p style={{ color: "red" }}>{errors.Password?.message}</p>
        <input type="submit" className={style["btn-login"]} />
        {errors.root && <p style={{display: "flex",justifyContent: "center", color: "red" }}>{errors.root.message}</p>}
      </form>
    </div>
  );
}
export default Login