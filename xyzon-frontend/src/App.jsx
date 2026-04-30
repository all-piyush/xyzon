import { useState } from 'react'
import loginimg from './assets/default-logo.jpeg'
import './App.css'
import { Link, NavLink, Route, Routes, useNavigate } from 'react-router-dom'
import Login from './Login'
import Home from './Components/Home'
import Learn from './Components/Learn'

function App() {
  const navigate=useNavigate();
  return (
    
    <>
    <div class="flex justify-between items-center pr-4 mb-2 w-full fixed bg-[rgba(248,250,252,0.96)] z-1300 backdrop-blur-2xl">
                    <img src={loginimg} alt="logo" class="w-40 h-16"></img>
                    <div class="flex gap-6 text-[#000066] font-semibold">
                        <NavLink to='/' classname="links">Home</NavLink>
                        <select className=" px-3 py-1 rounded-md cursor-pointer focus:outline-none" defaultValue="">
            <option value="" disabled>Company</option>
            <option value="about" onChange={(e) => { const id = e.target.value; if (!id) return;const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth" });
  }}value=""className="border px-3 py-1 rounded-md">About Us</option>
            <option value="programs">Programs</option>
            <option value="contact">Contact</option>
          </select>
                        <NavLink to='/learn'>Learn</NavLink>
                    </div>
                    <div class="flex gap-4">
                        <button onClick={() => { navigate('login') }} class="border border-gray-400 rounded-lg w-16 h-10 cursor-pointer text-[#000066]">Login</button>
                        <button onClick={() => { navigate('login') }} class="w-30 h-10 rounded-lg bg-orange-400 text-white cursor-pointer">Get Started</button>
                    </div>
                </div>
      <Routes>
        <Route path='/login' element={<Login ></Login>}></Route>
        <Route path='/learn' element={<Learn/>}></Route>
        <Route path='/' element={<Home></Home>}></Route>
      </Routes>
    </>
  )
}

export default App
