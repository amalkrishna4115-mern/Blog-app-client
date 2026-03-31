import axios from 'axios';
import React, { useState } from 'react'

const Blogcreate = () => {

  const API_URL = import.meta.env.VITE_BACKEND_URL;
  
  // const API_URL = "http://localhost:5000/api/blogcreate";

     const [data, setdata] = useState({ title:"",content:"",date:""});




     const handleChange = (e) => {
    setdata({
      
      ...data,
      [e.target.name]: e.target.value
    
      
      
    });
     }

      const Submit1 = async (e) => {
  e.preventDefault();
  // await axios.post(API_URL, data);
  const token = localStorage.getItem("token");

await axios.post('API_URL/api/blogcreate', data, {
  headers: {
    Authorization: token, 
  },
});

  console.log(data);
  setdata({ title: "", content: "",date:"" });
};
  return (


    <div>
         <div className="editor-container">
      {/* Navbar */}
      <div className="navbar">
        <h2>Simple Blog</h2>
        <div className="nav-right">
         <a href="/home"><button className="nav-btn">Home</button></a> 
        <a href="/dashboard"> <button className="nav-btn">Dashboard</button></a> 
         <a href="/dashboard"><button className="new-post"> New Post</button></a> 
        </div>
      </div>

      <div className="editor-main">
       
        <div className="editor-left">
          <input
  type="text"
  placeholder="Post title..."
  className="title-input"
  name="title"
  value={data.title}
  onChange={handleChange}
/>

<textarea
  placeholder="Start writing your content..."
  className="content-area"
  name="content"
  value={data.content}
  onChange={handleChange}
/>
        </div>

       
        <div className="editor-right">
          <h3>Publishing</h3>
           <div className="section">
            <h4>Date</h4>
            <input type="date" name='date' onChange={handleChange}/>
          </div>

          <button className="publish-btn" onClick={Submit1}>Publish Now</button>
          <a href="/blogcreate"><button className="cancel-btn">Cancel</button></a>

         

         
        </div>
      </div>
    </div>
    </div>
  )
}

export default Blogcreate