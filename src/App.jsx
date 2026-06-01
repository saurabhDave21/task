import React from 'react'
import NavBar from './components/NavBar'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Login from './pages/Login'
import Dashborad from './pages/Dashborad'
import Project from './pages/Project'
import ProjectDetail from './pages/ProjectDetail'
import AddProject from './pages/AddProject'
import EditProject from './pages/EditProject'
import ErrorPage from './pages/ErrorPage'
import './index.css'

const router = createBrowserRouter([
  {
    path:"/",
    element:<Layout/>,
    children:[
      {
        path:"/",
        element:<Home/>
      },
      {
        path:"/login",
        element:<Login/>
      },
      {
        path:"/dashborad",
        element:<Dashborad/>
      },
      {
        path:"/project",
        element:<Project/>
      },
      {
        path:"/project/:id",
        element:<ProjectDetail/>
      },
      {
        path:"/createproject",
        element:<AddProject/>
      },
      {
        path:"/editProject/:id",
        element:<EditProject/>
      },
      {
        path:"*",
        element:<ErrorPage/>
      }
    ]
  }
])
const App = () => {
  return (
    <RouterProvider router={router}></RouterProvider>
  )
}

export default App
