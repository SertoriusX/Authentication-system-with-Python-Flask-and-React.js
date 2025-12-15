import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios'
import { UserContext } from '../context/UserContext'
import { BaseUrl } from '../api/BaseUrl'
export default function Home() {
  
  const{token}=useContext(UserContext)
  const[profile,setProfile]=useState([])
  useEffect(()=>{
      if (!token) return;
    axios.get(`${BaseUrl}/profile`,{
      headers:{
        Authorization:`Bearer ${token}`
      }
    }).then((res)=>{setProfile(res.data)}).catch((err)=>{console.error(err);
    })


  },[token])
  return (
    <div>
      <h1>Hello Hans, this is for the part of the  {profile.username}  
         {profile.access_token}  
      </h1>
     <h1>Your Access Token:</h1>
      <textarea
        readOnly
        value={token || 'No token found'}
        style={{ width: '100%', height: '100px' }}
      />
    </div>
  )
}
