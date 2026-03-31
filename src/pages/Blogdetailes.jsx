import React from 'react'
import axios from 'axios';
import { useEffect } from 'react';
import { useState } from 'react';
import { useParams } from 'react-router-dom'
import { useNavigate } from "react-router-dom";



const Blogdetailes = () => {

  const { id } = useParams();
   const navigate = useNavigate();

  const API_URL = "http://localhost:5000/api/blogcreate";
   const API_URLL = "http://localhost:5000/api/auth/getusershow";
   
   
 const [blog, setblog] = useState(null); 
 const[user1,setuser1] = useState([])
  
 const fetchblogt = async () => {
try {
   

    
    const res = await axios.get(`http://localhost:5000/api/blogcreate/${id}`);
   
    console.log(res);
    
    setblog(res.data);

   
    


    console.log(setblog);
    
   
} catch (error) {
  console.log("error",error);
  
}
  };

  console.log(blog,"=======blog");
  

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


 useEffect(() => {
      fetchblogt();
      fetchusers();
    }, [id]);

  if (!blog) return <p>Loading...</p>;

  return (
    <div>
         <div className="post-container">
      
      <div className="navbar">
        <h2 className="logo"> Blog</h2>
        <div className="nav-links">
          <a href="/home"><span>Home</span></a>
         <a href="/dashboard"><span>Dashboard</span></a> 
          <button className="new-post">+ New Post</button>
        </div>
      </div>
    {blog&&(
      <div className="post-content">
        <button onClick={() => navigate("/home")} className='finish'> Back</button>

       

        <h1 className="title">
          {blog.title}
        </h1>

        

         {user1.map((val,ind)=>(
        <div className="author">
         
          <div>
            <h4> AUTHOR : {val.name}</h4>
            <p>USERID : {val.email}</p>
          </div>

          <div className="actions">

          </div>
        </div>
))}
      
        <p className="paragraph">
          {blog.content}
        </p>

      


        {/* Tags */}
        <div className="tags">
          <span>blog</span>
      
          <span>Productivity read</span>
        </div>

        
        <div className="footer-actions">
          <button className="like"> Like</button>
          <button className="share">Share Story</button>
         <a href="/home"><button className="finish">Finish Reading & Go Home</button></a> 
        </div>
      </div>
)}

    </div>
    </div>
  )
}

export default Blogdetailes



