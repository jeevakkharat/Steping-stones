import { useState } from 'react'
import {Link} from 'react-router-dom'
import { Routes, Route } from 'react-router-dom'
import './App.css'
import Home from './Home.jsx'
import About from './About.jsx'
import Contact from './Contact.jsx'
import Login from './Login.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
   <> 
    <div className="home">
      <div className="header">
        <div className='contact-info'>
          <span> 📍 Gut No. 508, Near Shani Ashram, Chilkalthana, <br />     Aurangabad, Maharashtra 431003</span>
           <span>✉️ info@StepingStonesSchool.org</span>
        </div>
         <button className="reach-btn">Reach to US</button>
      </div>
    </div>

    <nav className="nav-bar">
      <div className="logo">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBtJTU8eElCY-hCh7ax-CmTHjBDiQokUu_kA&s" alt="Logo" />
      </div>

    <div className=" nav-links">
    <Link to="/">Home</Link>
    <Link to="/about">About</Link>
    <Link to="/contact">Contact</Link>
    <Link to="/login">Login</Link>
   </div>

      <div className="phone">
        <span>📞 +91 982 345 6789</span>
      </div>
    </nav>

   <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="/login" element={<Login />} />
   </Routes>
   </>
  )
}

export default App
