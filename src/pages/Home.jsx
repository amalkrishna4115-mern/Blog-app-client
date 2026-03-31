import React, { useEffect } from 'react'
import { useState } from 'react';
import axios from 'axios';
import { Navigate } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";



const Home = () => {

  
  

const API_URL = import.meta.env.VITE_BACKEND_URL;

  
// const API_URL = "http://localhost:5000/api/blogcreate";
     const API_URLL = "http://localhost:5000/api/auth/getusershow";
     
    const[blog,setblog] = useState([])
    
   const[user1,setuser1] = useState([])
   const navigate = useNavigate();
   const [searchTerm, setSearchTerm] = useState("");
   



    
   const fetchblogt = async () => {
  try {
     
  
      
     const res = await axios.get(API_URL);
     
      console.log(res);
      
     setblog(res.data); // not res.data
      
  
    
      
      
     
  } catch (error) {
    console.log("error",error);
    
  }
    };

      console.log(blog);
  
    // ____________________________________
  
    
   const fetchusers = async () => {
  try {
     
  
      
      const res = await axios.get(API_URLL);
     
      console.log(res);
      
      setuser1(res.data);
      console.log(setuser1);
      
     
  } catch (error) {
    console.log("error",error);
    
  }
    };



  // ________________________________________



  
  useEffect(() => {

    const fetchHome = async () => {
      try {
        const token = localStorage.getItem("token");

        await axios.get("API_URL/api/auth/home", {
          headers: { Authorization: token },
        });

      } catch (err) {
        navigate("/"); 
      }
    };

    fetchHome();
     fetchblogt();
      fetchusers();
      

  }, []);

  const search1 = blog.filter((post) =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  
 


  return (
    <div>
        <div className="container">
    
      <nav className="navbar">
        <h2 className="logo"> Blog</h2>
        <div className="nav-links">
         
          <a href="/login"><button className="login">Login</button></a>
         <a href="/"><button className="signup">Sign up</button></a>
           <a href="/"><button className="signup">Logout</button></a>
        </div>
      </nav>

    
      <header className="main12">
      
        <h1>Latest Posts</h1>
        
      </header>

      
      <div className="fisrtbt">
        <button >All</button>
     

        <input placeholder="Search articles..." value={searchTerm}  onChange={(e) => setSearchTerm(e.target.value)} />
      </div>

{search1 && search1.length > 0 ? (
  search1.map((post) => (
    <div key={post._id} className="card">
      <h3>{post.title}</h3>
      <p className="meta">{user1[0]?.name} • {user1[0]?.email}</p>
      <Link to={`/blog/${post._id}`} className='read12'>Read more</Link>
    </div>
  ))
) : (
  <p>No posts found.</p>
)}
     
      <div className="last1bt">
        
        <button>...</button>
      </div>

      
      <div className="letterss">
        <div>
          <h2>Stay updated with the latest</h2>
          <p> fresh content.</p>
        </div>
        <div className="dash1">
          
         <a href="/dashboard"><button>Dashboard</button></a> 
        </div>
      </div>
    </div>
    </div>
  )
}

export default Home


