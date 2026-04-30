import React from 'react'
import course1 from '../assets/course1.png' 
import course2 from '../assets/course2.png' 
import course3 from '../assets/course3.png' 
import course4 from '../assets/course4.png' 
import course5 from '../assets/course5.png' 
import course6 from '../assets/course6.png' 
import { FaArrowRight } from "react-icons/fa";

const Learn = () => {
  const courses = [
  {
    id: 1,
    img:course1,
    title: "Vibe Coding",
    tag: "Creative Tech",
    price: 9999,
    emi: 3333,
    color: "bg-pink-500",
    cta: "Start Your Journey",
    brochure: true
  },
  {
    id: 2,
    img:course2,
    title: "AI-Powered MERN Stack",
    tag: "Startup Favorite",
    price: 9999,
    emi: 3333,
    color: "bg-blue-500",
    cta: "Start Your Journey",
    brochure: true
  },
  {
    id: 3,
    img:course3,
    title: "Java SE 17",
    tag: "Enterprise Ready",
    price: 9999,
    emi: 3333,
    color: "bg-orange-500",
    cta: "Start Your Journey",
    brochure: true
  },
  {
    id: 4,
    img:course4,
    title: "Cybersecurity & CEH",
    tag: "High Demand",
    price: 9999,
    emi: 3333,
    color: "bg-green-500",
    cta: "Start Your Journey",
    brochure: true
  },
  {
    id: 5,
    img:course5,
    title: "Agentic AI & Prompt Engineering",
    tag: "Most Popular",
    price: 9999,
    emi: 3333,
    color: "bg-indigo-500",
    cta: "Start Your Journey",
    brochure: true
  },
  {
    id: 6,
    img:course6,
    title: "Japanese Language",
    tag: "Global Edge",
    price: 9999,
    emi: 3333,
    color: "bg-red-500",
    cta: "Start Your Journey",
    brochure: true
  }
];
  return (
    <div class="pl-16 pr-16 flex items-center flex-col bg-linear-to-br from-slate-50 via-indigo-50 to-orange-50 pt-32 gap-8">
        <div class="p-1 pl-6 pr-6 bg-[#f26b2417] rounded-2xl text-orange-500  flex items-center"><div class="rounded-full h-2.5 w-2.5 animate-pulse bg-orange-500 inline-block mr-2"></div>Alpha Class - Now Enrolling</div>
        <div class="text-8xl font-bold"><span class="text-[#000066] ">Level Up. </span><span class="text-orange-500">Shift Real. </span><span>Get </span></div>
        <div class="text-8xl font-bold">Hired.</div>
        <div class="text-xl text-[#0069]">6 intensive programs. 100% focussed learning. industry-aligned.</div>
        <div class="flex gap-4"> 
            <div class="text-[#0069]"><span class="text-[#006] font-semibold">500+</span> Skilled Individuals</div>
            <div class="text-[#0069]"><span class="text-[#006] font-semibold">6</span> Programs</div>
            <div class="text-[#0069]"><span class="text-[#006] font-semibold">95% </span>Total success Rate</div>
            <div class="text-[#0069]"><span class="text-[#006] font-semibold">₹30 </span>LPA Highest</div>
        </div>
        <div class="flex gap-8 ">
            <button class="h-12 w-44 rounded-xl bg-orange-500 text-white">Explore Courses</button>
            <button class="h-12 w-40 rounded-2xl  border-solid border-2 border-[#000066] cursor-pointer flex justify-center items-center gap-2 text-[#000066] ">Talk To A Mentor <FaArrowRight/> </button>
        </div>
        
        <div class='grid grid-cols-[repeat(auto-fill,minmax(350px,1fr))] self-start w-full gap-8'>
          {courses.map((course)=>{
            return <div class="bg-white rounded-xl">
              <img src={course.img} alt='course-img' class='w-full h-64 rounded-lg'></img>
              <div class="pl-2 mt-4 flex flex-col gap-4">
                <div class="text-2xl font-semibold">{course.title}</div>
                <div class="flex justify-between"><div class="font-medium text-2xl">${course.price}</div><div class=' pr-4'>${course.emi}/mo <div >Emi from</div></div></div>
                <button class={`${course.color} ml-2 mr-4 p-2 rounded-lg text-white cursor-pointer hover:scale-105`}>Start Your Journey</button>
                <button class="ml-2 mr-4 p-2 rounded-lg border border-solid mb-4 cursor-pointer">Download Brochure</button>
              </div>
            </div>
          })}
        </div>
    </div>
  )
}

export default Learn
