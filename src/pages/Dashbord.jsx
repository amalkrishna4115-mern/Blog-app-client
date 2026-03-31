import React from 'react'
import axios from 'axios';
import { useEffect } from 'react';
import { useState } from 'react';


const Dashbord = () => {

  
const API_URL = import.meta.env.VITE_BACKEND_URL;


  // const API_URL = "http://localhost:5000/api/blogcreate";
  // const API_URL = "http://localhost:5000/api/blogcreate/by-user";
  const API_URLL = "http://localhost:5000/api/auth/getusershow";

  const [blog, setblog] = useState([])
  // const [data,setdata] = useState()
  // const [index,setindex]= useState(null)
  const [editData, setEditData] = useState(null);
  const [user1, setuser1] = useState([])

  //  const fetchblogt = async () => {
  // try {

  //    const token = localStorage.getItem("token");


  //     const res = await axios.get(API_URL);
  //     {

  //     }

  //     console.log(res);

  //     setblog(res.data);
  //     


  // } catch (error) {
  //   console.log("error",error);

  // }
  //   };


  
  const fetchblogt = async () => {
    try {
      const token = localStorage.getItem("token");
      const userBlogs = await axios.get('http://localhost:5000/api/blogcreate/by-user', {
        headers: { Authorization: token },
      });

      console.log(userBlogs, "===userBlogs");

      // const userBlogs = res.data.filter(blog => blog.userId === user1.id);
      setblog(userBlogs.data);

      // console.log(res.data,"===========dta2");

    } catch (error) {
      console.error(error);
    }
  };
  // ____________________________________


  const fetchusers = async () => {
    try {



      const res = await axios.get(`http://localhost:5000/api/auth/getusershow`);

      console.log(res);

      setuser1(res.data);



    } catch (error) {
      console.log("error", error);

    }
  };



  useEffect(() => {
    fetchblogt();
    fetchusers();
  }, []);

  let temp = async (id) => {
    await axios.delete(`'http://localhost:5000/api/blogcreate'/${id}`);
    fetchblogt();
    console.log(id);

  };

// let OnHandleEdit = async (id) => {
//     setindex()
//     console.log(id);

//   };

let OnHandleEdit = (blog) => {
  setEditData(blog); // store selected blog
};

const handleUpdate = async () => {
  try {
    const token = localStorage.getItem("token");

    await axios.put(
      `http://localhost:5000/api/blogcreate/${editData._id}`,
      editData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setEditData(null); 
    fetchblogt(); 
  } catch (error) {
    console.log(error);
  }
};


  
  return (
    <div>
      <div className="dashboard">
        <header className="topbar">
          <h2 className="logo"> Blog</h2>
          <div className="nav">
            <a href="/home" className='homewrd'><span>Home</span></a>
            <span >Dashboard</span>
          </div>
          <a href="/blogcreate"> <button className="new-post-btn">+ New Post</button></a>
        </header>

        <div className="container">
          <div className="header-row">
            <div>
              <h1>Dashboard</h1>

            </div>
            <a href="/blogcreate"> <button className="create-btn">Create New Post</button></a>
          </div>

          <div className="stats">
            <div className="card">
              <h4>Total Posts</h4>
              <h2>{blog.length}</h2>
            </div>
            <div className="card">
              {blog.map((val, index) => (
                <div>

                  <h1>HI...</h1>
                  
                </div>
              ))}
            </div>

          </div>


          {/* {blog.map((val, ind) => ( */}
            <div className="articles" >
              <h3>Your Articles</h3>

              <table>
                <thead>
                  <tr>
                    <th>Post Title</th>
                    <th>view</th>
                    <th>Status</th>
                    <th>Edit/Delete</th>
                  </tr>
                </thead>

                <tbody>
                  {blog.map((val2, index) => (
                    <tr key={val2._id || index}>
                      <td>
                        <strong>{val2.title}</strong>

                        <p>{val2.email}</p>
                      </td>
                      <td>{val2.date}</td>
                      <td>
                        <span>
                          Published

                        </span>
                      </td>
                      <td><button className="new-post-btn" onClick={OnHandleEdit}>Edit</button>
                        <button className="new-post-btn"  onClick={()=>temp(val2._id)}>Delete</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
           {/* ))} */}



        </div>
      </div>
      {/* ___________________________________________________ */}

      {editData && (
  <div className="edit-box">
    <h2>Edit Blog</h2>

    <input
      type="text"
      value={editData.title}
      onChange={(e) =>
        setEditData({ ...editData, title: e.target.value })
      }
      placeholder="Title"
    />

    <textarea
      value={editData.content}
      className="content-area"
      onChange={(e) =>
        setEditData({ ...editData, content: e.target.value })
      }
      placeholder="Content"
    />

    <button  className="new-post-btn"  onClick={handleUpdate}>Update</button>
    <button  className="new-post-btn" onClick={() => setEditData(null)}>Cancel</button>
  </div>
)}



    </div>
  )
}

export default Dashbord


