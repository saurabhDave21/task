import { createSlice } from "@reduxjs/toolkit";
import { useContext } from "react";
import { userDataContext } from "../../context/userContext";
const initialState = {
  users: [],
  isLogin:null
};
const userReducer = createSlice({
  name: "users",
  initialState,
  reducers: {
    addUser(state, action) {
      const { email, password } = action.payload;
      state.users.push({ email, password });
    },
    vaildUser(state, action) {
      const { Email, Password } = action.payload;
       state.isLogin= state.users.some(
        (elm) => elm.email === Email && elm.password === Password,
       );
    },
    logout(state,action){
        state.isLogin=null
    }
  },
});

export const { addUser, vaildUser , logout} = userReducer.actions;
export default userReducer.reducer;
