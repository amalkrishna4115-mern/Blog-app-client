import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'

import Footer from './componets/Footer.jsx'
import Signup from './pages/Signup.jsx'
import Login from './pages/Login.jsx'
import Dashbord from './pages/Dashbord.jsx'
import Home from './pages/Home.jsx'
import Blogcreate from './pages/Blogcreate.jsx'
import Blogdetailes from './pages/Blogdetailes.jsx'


createRoot(document.getElementById('root')).render(
  <>
   <BrowserRouter> 
   <App />
   </BrowserRouter>

   
    {/* <Footer/> */}
    {/* <Signup/> */}
    {/* <Login/> */}
    {/* <Dashbord/> */}
    {/* <Home/> */}
    {/* <Blogcreate/> */}
    {/* <Blogdetailes/> */}
   
  </>,
)
