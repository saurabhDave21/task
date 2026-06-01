import { useParams } from 'react-router-dom'
import styles from "./Login.module.css"
import React, { useEffect, useRef } from 'react'
import { useForm } from 'react-hook-form';
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from 'yup';
import style from "../components/NavBar.module.css"
import { useDispatch, useSelector } from 'react-redux';
import { vaildUser } from '../features/auth/authSlice';
import { CreateProject, UpdateProject } from "../features/projects/projectSlice";
import { useNavigate } from "react-router-dom";
const EditProject = () => {
      const schema = yup.object().shape({
      title: yup.string().min(5,"Minimun Length 5").required("Title Required"),
      body: yup.string().min(20, "Minimum Length 20").required("Description Require")
    })
    const { register, handleSubmit,setValue, formState: { errors } } = useForm({
      resolver: yupResolver(schema)
    });
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const value=useSelector((state)=>state.project.updateProject)
    useEffect(()=>{
      setValue("title",value.title)
      setValue("body",value.body)
    },[])
    const onSubmit = (data) => {
      dispatch(UpdateProject({id: value.id,data,}))
      navigate("/project")
    }   
  return (
     <div className={styles["addProject-continer"]}>
          <h2 className={styles.heading}>Update Project Form</h2>
          <hr />
          <form onSubmit={handleSubmit(onSubmit)} className={styles["form-continer"]}>
            <input type="text" placeholder="Enter Title" name='title' {...register("title")} className={styles.input} />
            <p style={{ color: "red" }}>{errors.title?.message}</p>
            <textarea rows={10} placeholder="Enter Description " name='body' {...register("body")} className={styles.input} />
            <p style={{ color: "red" }}>{errors.body?.message}</p>
            <input type="submit" className={style["btn-login"]} />
          </form>
        </div>
  )
}

export default EditProject
