"use client";

import React, {useState} from "react";
import axios from "axios";
const API = process.env.NEXT_PUBLIC_API_URL;

export default function Login(){
    const [ formData, setFormData ] = useState({
    email: "",
    password: ""
    })
    const handleChange = (e) => {
        const {name, value} = e.target;
        setFormData((prev) => ({...prev, [name]: value}));
    }
     const handleLogin = async (e) => {
    e.preventDefault();
    
    try {
      await axios.post(`${API}/api/auth/login`, formData, {
        headers: {
          "Content-Type": "application/json"
        },
        withCredentials: true
      }).then((res) => {
        if(res.data.status){
          router.push("/home");
        } else {
          let message = res.data.message;
          alert(message);
        }
      })
    } catch (error) {
      console.log(error);
    }
  };

    return(
        <div>
            <form onSubmit={handleLogin}>
                <input type="email" placeholder="Email" name="email"  onChange={handleChange}/>
                <input type="passwor  d" placeholder="Password" name="password" onChange={handleChange}/>
                <button type="submit">
                    LOGIN
                </button>
            </form>
        </div>
    )
}