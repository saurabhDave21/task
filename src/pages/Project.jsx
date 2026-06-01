import React, { useContext, useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getProject, removeProject, setValues } from '../features/projects/projectSlice'
import styles from "./Project.module.css"
import { NavLink } from 'react-router-dom'
import { deleteProject } from '../features/projects/projectapi'
import "../index.css"
import { userDataContext } from '../context/userContext'


const Project = () => {
  const dispatch = useDispatch()
  const isLogin = useSelector((state) => state.user.isLogin)
  const [input, setinput] = useState("")
  const [deboucned,setDeboucned] = useState("")
  const { theme } = useContext(userDataContext)
  const { project, error, loading } = useSelector((state) => state.project)

  useEffect(() => {
    if (isLogin) {
      dispatch(getProject())
    }
  }, [isLogin])

    useEffect(()=>{
      const timmer = setTimeout(()=>{
        setDeboucned(input)
      }, 500)
      return () => clearTimeout(timmer)
    },[input])

  const filterData = useMemo(() => {
    if(!deboucned.trim()) return project
    return project.filter((elm) => {
      return elm.title.toLowerCase().includes(deboucned.toLowerCase());
    });
  }, [project, deboucned]);
  
  
  if(!isLogin) {return <h1 style={{display:"flex",justifyContent:"center",alignItems:"center",color:`${theme ? "white" : "black"}`}}>Please Login To View Project</h1>} 
  
  const handleDelete = async (id) => {
    dispatch(removeProject(id))
  }
  const handleUpdate = async (id) => {
    dispatch(setValues(id));
  }
  if (loading) return <span className={styles.loader}></span>
  if (error) return <h1>{error?.message}</h1>
  return (
    <div>
      <h1>All Project</h1>
      <div className={styles["search-continer"]}>
        <input type="text" placeholder='Enter Project Name' value={input} onChange={(e) => setinput(e.target.value)} className={styles.search} />
        <NavLink to="/createproject"><button className={styles.btn}>AddProject</button></NavLink>
      </div>
      <div className={styles["card-continer"]}>
        {
          filterData.map((elm) => {
            return <div key={elm.id} className={styles.card}>
              <div>
                <p><b>No :</b>  {elm.id}</p>
                <hr />
                <p><b>Title : </b>  {elm.title}</p>
                <p><b>Description :</b>   {elm.body}</p>
              </div>
              <div className={styles["btn-continer"]}>
                <NavLink to={`/project/${elm.id}`}><button className={styles.btn}>View</button></NavLink>
                <button className={styles.btn} onClick={() => handleDelete(elm.id)}>Delete</button>
                <NavLink to={`/editProject/${elm.id}`}><button className={styles.btn} onClick={() => handleUpdate(elm.id)}>Update</button></NavLink>
              </div>
            </div>

          })
        }
      </div>
    </div>
  )
}

export default Project