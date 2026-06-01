import {configureStore} from "@reduxjs/toolkit"
import user, { addUser, vaildUser } from "../features/auth/authSlice"
import project from "../features/projects/projectSlice"
export const store=configureStore({
    reducer:{
        user,
        project
    }})

store.dispatch(addUser({email:"sa@gmail.com",password:"12345678"}))
// store.dispatch(addUser({email:"u@gmail.com",password:"87654123"}))
// console.log(store.getState())
// store.dispatch(vaildUser({email:"u@gmail.com",password:"87654123"}))
// store.dispatch(vaildUser({email:"sa@gmail.com",password:"12345678"}))

