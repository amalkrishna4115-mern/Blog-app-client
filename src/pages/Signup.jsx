import React, { useState } from 'react'
import axios from "axios";
import { useNavigate } from 'react-router-dom';



    const API_URL = "http://localhost:5000/api/auth/register";

const Signup = () => {

  const navigate = useNavigate()

      const [formData2, setFormData2] = useState({

      name: "",
      email: "",
      password: ""
   
    });



    const handleChange = (e) => {
    setFormData2({
      
      ...formData2,
      [e.target.name]: e.target.value
    });
  };

       
  const handleSubmit2 = async (e) => {
    e.preventDefault();
    await axios.post(API_URL,formData2);
    console.log(formData2);
    
    alert("registerd");
    navigate("/login");
    // console.log(2222);
    
  };

    



  return (
    <div>
       <div className="page-container">
      
      <nav className="navbar">
        <div className="nav-logo">
          <span className="logo-icon">B</span>  Blog
        </div>
        
        <div className="nav-auth">
          <a href="/login"><button className="btn-login">Login</button></a>
          <button className="btn-signup-nav">Sign up</button>
        </div>
      </nav>

      
      <main className="main-content">
        <div className="signup-card">
          <div className="card-head">
            
            <h1>Create account</h1>
            <p>Join our community of creators and start sharing your thoughts today.</p>
          </div>

          <form className="signup-form" onSubmit={handleSubmit2}>
            <div className="form-group">
              <label>Full Name</label>
              <div className="input-wrapper">
                <div className="input-icon"></div>
                <input type="text" name='name' onChange={handleChange} placeholder="Enter your name" />
              </div>
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <div className="input-wrapper">
                <div className="input-icon" ></div>
                <input type="email" name='email' onChange={handleChange}placeholder="enter your email" />
              </div>
            </div>

            <div className="form-group">
              <label>Password</label>
              <div className="input-wrapper">
                
                <input type="password" name='password' onChange={handleChange} placeholder="password" />
                
              </div>
              <div className="password-hint">
                <span>PASSWORD STRENGTH: STRONG</span>
                
              </div>
            </div>

            <div className="form-group">
              <label>Confirm Password</label>
              <div className="input-wrapper">
              <div  className="input-icon" ></div>
                <input type="password" placeholder="password" />
              </div>
            </div>

            <div className="checkbox-group">
              <input type="checkbox" id="terms" />
              <label htmlFor="terms">
                I agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.
              </label>
            </div>

           <a href=""><button onClick={handleSubmit2} type="submit" className="btn-submit">
              Create Account 
            </button></a> 
          </form>

          <div className="card-footer">
            Already have an account? <a href="/login">Log in</a>
          </div>
        </div>

      
      </main>
    </div>
    </div>
  )
}

export default Signup