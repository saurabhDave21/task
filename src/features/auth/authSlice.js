import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  users: [],
  isLogin: localStorage.getItem("isLogin") ? JSON.parse(localStorage.getItem("isLogin")) : null,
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
        state.isLogin = null;
        localStorage.setItem("isLogin", JSON.stringify(null));
    }
  },
});

export const { addUser, vaildUser , logout} = userReducer.actions;
export default userReducer.reducer;
