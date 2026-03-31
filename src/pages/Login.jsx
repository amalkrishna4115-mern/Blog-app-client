import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from "axios";



const Login = () => {
  
  const API_URL = import.meta.env.VITE_BACKEND_URL;
 
  const navigate = useNavigate()

  const [form,setform]=useState({
    email:"",
    password:"",
  })

  
   const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await axios.post("http://localhost:5000/api/auth/login", form);
    localStorage.setItem("token", res.data.token);
    navigate("/home");
  };

  return (
 
    <div className="container">
      <nav className="navbar">
        <div className="logo"> Blog</div>
        <div className="nav-links">
         
          <a href="/"><button className="signup-btn">Sign up</button></a>
        </div>
      </nav>

      <div className="login-card">
        <h2>Welcome back</h2>
        <p className="subtitle">
          Enter your credentials to access your author dashboard
        </p>

        <form>
          <label>Email Address</label>
          <input type="email" placeholder="ente the email" onChange={(e)=>setform({...form,email: e.target.value})}  />

          <div className="password-row">
            <label>Password</label>
            <a href="#">Forgot password?</a>
          </div>
          <input type="password" placeholder="password" onChange={(e)=>setform({...form,password: e.target.value})}  />

          <div className="remember">
            <input type="checkbox" id="remember" />
            <label htmlFor="remember">Remember me for 30 days</label>
          </div>

          <button className="signin-btn" onClick={handleSubmit}>Sign In</button>
        </form>

        <div className="divider">OR CONTINUE WITH</div>

        <div className="social-buttons">
          <button className="social-btn">Face book</button>
          <button className="social-btn">Twitter</button>
        </div>

        <p className="signup-text">
          Don’t have an account? <a href="#">Sign up for free</a>
        </p>

        
        <a href="#" className="back">← Back to home</a>
      </div>
    </div>
    
  
  )
}

export default Login


