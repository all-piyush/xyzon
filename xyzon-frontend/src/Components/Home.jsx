import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import iso from '../assets/ISO.png'
import webb from '../assets/evolution.mp4'
import { FaArrowRight } from "react-icons/fa";
import About from './About'
import Contact from './Contact'
import Programs from './Programs'
import Services from './Services'
import Learn from './Learn'
const Home = () => {
    const navigate = useNavigate();
    
    return (
        <div class="p-2 pt-0 min-h-screen bg-linear-to-br from-slate-50 via-indigo-50 to-orange-50 relative">
            
            <div class="flex p-12 pl-16 pr-16 pt-20 gap-12">
                <div class="max-w-[45%]">
                    <div class="flex gap-4 items-center">
                        <img src={iso} alt="iso-logo" height="100px" width="100px"></img>
                        <div class="text-lg font-bold border border-solid p-2 rounded-xl bg-sky-100 text-sky-400">DPIIT-Recognized ISO 9001:2015 Certified</div>
                    </div>
                    <div class="text-7xl/20 font-semibold text-[#000066]">Developing India Into The Global <span class="text-orange-400">Development Hub</span></div>
                    <div class=" mt-4 text-xl text-gray-500">Empowering aspirants with world-class certifications, cutting-edge training,
                        and global opportunities — focused on Tier 2 & 3 impact and nation-building.</div>
                    <div class="flex gap-8 mt-8">
                    <button class="h-12 w-44 bg-orange-400 text-white rounded-2xl cursor-pointer text-lg">Explore Programs</button>
                    <button class="h-12 w-36 rounded-2xl  border-solid border-2 border-[#000066] cursor-pointer text-lg flex justify-center items-center gap-2 text-[#000066]">Contact Us <FaArrowRight/></button>
                    </div>
                    <div class="mt-4 text-sm text-gray-500">We provide college & corporate training, faculty development programs and product engineering services.</div>
                </div>
                <div class="self-center p-2 bg-linear-to-br from-orange-200/40 to-indigo-200/40 backdrop-blur-md shadow-2xl rounded-lg"><video src={webb} height="300" width="100%" autoPlay muted loop playsInline class="rounded-2xl animate-float transition duration-500 hover:scale-105 shadow-4xl"></video></div>
            </div>
            <About></About>
            <Programs/>
            <Contact></Contact>
            <Services></Services>
        </div>
    )
}

export default Home
