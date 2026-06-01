import axios from "axios"

const api=axios.create({
    baseURL:"https://jsonplaceholder.typicode.com"
})

export const fetchProject=async()=>{
   try{
     const res =await api.get("/posts")
      return res.data
    }
   catch(err){
    console.log(err)
   }
}

export const fetchOneProject=async(id)=>{
  try{
    const res = await api.get(`/posts/${id}`)
    return res.data
  }
  catch(err){
    console.log(err)
  }
}

export const deleteProject=async(id)=>{
  try{
    const res=await api.delete(`/posts/${id}`)
    return res
  }
  catch(err){
    console.log(err)
  }
}

export const addProject=async(data)=>{
  try{
    const res = await api.post("/posts",data)
    return res
  }
  catch(err){
    console.log(err)
  }
}


export const EditProject=async(id,data)=>{
  try{
    const res = await api.patch(`/posts/${id}`,data)
    return res.data
  }
  catch(err){
    console.log(err)
  }
}
