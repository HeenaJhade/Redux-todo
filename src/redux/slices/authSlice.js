import { createSlice } from "@reduxjs/toolkit";

const authSlice=createSlice({
    name:"authen",
    initialState:{
        user:{},
        isLoggedIn:false,
    },
    reducers:{
        addUser:(state,action)=>{
            state.user=action.payload.user;
            state.isLoggedIn=action.payload.isLoggedIn;
        },
        removeUser:(state,action)=>{
            state.user={};
            state.isLoggedIn=false;

        },
    }

});
export const {addUser,removeUser}= authSlice.actions;
export default authSlice.reducer;