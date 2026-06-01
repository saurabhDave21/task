import React, { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { fetchOneProject } from '../features/projects/projectapi'
import { useDispatch, useSelector } from 'react-redux'
import { getOneProject } from '../features/projects/projectSlice'
import styles from "./Project.module.css"
const ProjectDetail = () => {
  const {id} = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  useEffect(()=>{
    dispatch(getOneProject(id))
  },[])
  const data=useSelector((state)=>state.project.projectDetail)
  return (
    <div>
      <h1>Project Detail of :{id}</h1>
      <div className={styles["card-continer"]}>
     
          <div className={styles.card}>
            <div>
            <p><b>No :</b>  {data.id}</p>
            <hr />
            <p><b>Title : </b>  {data.title}</p>
            <p><b>Description :</b>   {data.body}</p>
            </div>
            <div className={styles["btn-continer"]}>
              <button className={styles.btn} onClick={()=>navigate(-1)}>Back</button>
            </div>
          </div>
      </div>
    </div>
  )
}

export default ProjectDetail