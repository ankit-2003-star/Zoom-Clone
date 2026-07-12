
import React, { createContext, useContext, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import httpStatus from "http-status";
// import { getUserHistory } from "../../../backend/src/controllers/user.controller";
import server from "../environment";

export const AuthContext = React.createContext();

const client=axios.create({
    baseURL:`${server.prod}/api/v1/users`
})
export const AuthProvider=({children})=>{
    const [userData,setUserData]=useState(null);
    const router=useNavigate();

    const handleRegister=async(name,username,password)=>{
        try{
            let request=await client.post('/register',{name:name,username:username,password:password});
            if(request.status===httpStatus.CREATED){
                return request.data.message;
            }
            throw new Error('Registration failed');
        }catch(err){
            throw err;
        }
    }

    const handleLogin=async(username,password)=>{
        try{
            let request=await client.post('/login',{username:username,password:password});
            if(request.status===httpStatus.OK){
                localStorage.setItem('token',request.data.token);
                setUserData({ username });
                return request.data;
            }
            throw new Error('Login failed');
        }catch(err){
            throw err;
        }
    }

    const getHistoryOfUser=async()=>{
        try{
            let request=await client.get('/get_all_activity',{params:{
                token:localStorage.getItem('token')
            }})
            return request.data
        }catch(err){
            throw err;
        }
    }

    const addToUserHistory=async(meetingCode)=>{
        try{
            let request=await client.post('/add_to_activity',{
                token:localStorage.getItem('token'),
                meeting_code:meetingCode
            });
            return request
        }catch(err){
            throw err;
        }
    }
    
    const data={
        userData,
        setUserData,
        getHistoryOfUser,
        addToUserHistory,
        handleRegister,
        handleLogin
    }
    return(
        <AuthContext.Provider value={data}>
            {children}
        </AuthContext.Provider>
    )
    
}