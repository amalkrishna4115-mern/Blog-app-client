import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
// import './App.css'
import './style/global.css'
import { Route, Routes } from 'react-router-dom'
import Signup from './pages/Signup'
import Footer from './componets/Footer'
import Login from './pages/Login'
import Home from './pages/Home'
import Dashbord from './pages/Dashbord'
import Blogcreate from './pages/Blogcreate'
import Blogdetailes from './pages/Blogdetailes'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
        <Routes>

        
         <Route path='/login' element={< Login />} />
         <Route path='/' element={< Signup />} />
         <Route path='/home' element={< Home />} />
         <Route path='/dashboard' element={< Dashbord />} />
         <Route path='/blogcreate' element={< Blogcreate />} />

       
        
{/* <Route path='/blogcreate/:id' element={<Blogdetailes />} /> */}
         <Route path="/blog/:id" element={<Blogdetailes />} />  // 


      </Routes>
          <Footer/>
    </>
  )
}

export default App
