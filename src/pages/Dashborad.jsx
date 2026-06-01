import React, { useContext, useEffect } from 'react'
import { useSelector , useDispatch } from 'react-redux'
import { getProject } from '../features/projects/projectSlice'
import { userDataContext } from '../context/userContext'

const Dashborad = () => {
  const isLogin =useSelector((state)=>state.user.isLogin)
  const {theme} = useContext(userDataContext)
  const dispatch = useDispatch() 
    useEffect(()=>{
      if(isLogin){
        dispatch(getProject())
      }
    },[isLogin])
  if(!isLogin) {return <h1 style={{display:"flex",justifyContent:"center",alignItems:"center",color:`${theme ? "white" : "black"}`}}>Please Login</h1>} 
  return (
    <div>Dashbrad</div>
  )
}

export default Dashborad