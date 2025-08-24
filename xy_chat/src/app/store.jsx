import {configureStore} from "@reduxjs/toolkit";
import userInfoReducer from "../features/user/userInfoSlice.jsx";
const store=configureStore({
reducer:{
    userInfo:userInfoReducer,

}});




export default store;

