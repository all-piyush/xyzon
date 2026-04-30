import React, { useEffect, useState } from 'react'
import { FaLaptopCode, FaGlobe, FaChalkboardTeacher, FaTools } from "react-icons/fa";
import { MdWork } from "react-icons/md";
import { FaArrowRight } from "react-icons/fa";
import { VscTriangleRight } from "react-icons/vsc";

const Programs = () => {
  const[start,setstart]=useState(0);
  const cards = [
  {
    id: 1,title: "Technical Certifications",tag: "POPULAR",
    description: "Global IT credentials & practical lab exposure.",
    points: ["Oracle / Microsoft / CompTIA","Cybersecurity & Cloud","Data / DevOps / AI & ML","Full Stack & Blockchain"],
    icon: FaLaptopCode,theme: {iconBg: "bg-indigo-600",tagBg: "bg-indigo-600",text: "text-indigo-900"}
  },
  {
    id: 2,title: "Corporate Upskilling",tag: "B2B",
    description: "Tailored workforce capability programs.",
    points: ["Role gap mapping","Custom learning paths","Productivity analytics","Certification pathways"],
    icon: MdWork,theme: {iconBg: "bg-indigo-600",tagBg: "bg-indigo-600",text: "text-indigo-900"}
  },
  {
    id: 3,title: "Faculty Development (FDP)",tag: "FDP",
    description: "Modern pedagogy & emerging tech enablement.",
    points: ["Outcome-based delivery","Emerging tech masterclasses","Assessment frameworks","Mentor resource kits"],
    icon: FaChalkboardTeacher,theme: {iconBg: "bg-orange-500",tagBg: "bg-orange-500",text: "text-orange-900"}
  },
  {
    id: 4,title: "Software Product Engineering",tag: "BUILD",
    description: "Full-cycle build & technical acceleration.",
    points: ["MVP & rapid prototyping","Architecture & scaling","Dev sprints & QA automation","Launch & support"],
    icon: FaLaptopCode,theme: {iconBg: "bg-orange-500",tagBg: "bg-orange-500",text: "text-orange-900"}
  },
  {
    id: 5,title: "Makerspace Initiative",tag: "IMPACT",
    description: "Rural + student talent to global marketplaces.",
    points: ["Project sourcing bridge","Mentor & tool access","Earn while learning","Community innovation hub"],
    icon: FaTools,theme: {iconBg: "bg-green-500",tagBg: "bg-green-500",text: "text-green-900"}
  }
];
const getindex = (index) => {
  return (index + cards.length) % cards.length;
};
const next = () => {
  setstart((prev) => (prev + 1) % cards.length);
};

const prev = () => {
  setstart((prev) => (prev - 1 + cards.length) % cards.length);
};
useEffect(() => {
  const interval = setInterval(() => {
    setstart((prev) => (prev + 1) % cards.length);
  }, 3000);

  return () => clearInterval(interval);
}, []);
  return (
    <div class="pl-16 pr-16 flex items-center flex-col mt-12 ">
      <div class="p-1 pl-6 pr-6 bg-[#f26b2417] rounded-2xl text-orange-500 mb-6">What We Offer</div>
      <div class="text-indigo-950 text-5xl font-bold mb-6">Comprehensive <span class="text-orange-500">Learning</span>Solutions</div>
      <div class="text-[#6b7280]">Structured learning ecosystems spanning certifications, creative disciplines, pedagogy enablement,</div>
      <div class="text-[#6b7280]">engineering delivery, corporate transformation and maker-driven impact.</div>
      <div class="relative w-full flex items-center justify-center ">
        <button class="h-12 w-12 rounded-full bg-white cursor-pointer text-2xl" onClick={prev}>&lt;</button>
      <div class=" relative flex justify-center items-center h-125 w-full">
        {[-1,0,1].map((pos)=>{
            const card = cards[getindex(start + pos)];
          const Icon=card.icon;
          return <div  className={`absolute w-80 p-6 rounded-2xl shadow-xl bg-white transition-all duration-500 ${pos === 0 ? "scale-100 z-20 opacity-100" : "scale-85 opacity-40 z-10"}`}style={{transform: `translateX(${pos * 320}px)`}}>
            <div class={`${card.theme.iconBg } rounded-xl w-max p-2`}><Icon class="text-white text-3xl"></Icon></div>
            <br/>
            <div class="text-[#000066] font-bold text-xl flex items-center gap-2">{card.title} <span class={`${card.theme.tagBg} text-sm p-0.5 pl-2 pr-2 rounded-xl text-white`}>{card.tag}</span></div>
            <div class="text-[#6b7898] mb-14">{card.description}</div>
            {card.points.map((point)=>{
              return <div class="text-[#0000509e] text-[0.9rem] flex items-center gap-2 border-b border-gray-300 mb-0.5"><VscTriangleRight class="text-orange-400"/>{point}</div>
            })}
            <br/>
            <div class="flex items-center justify-center gap-2 p-2 pl-3 pr-3 text-white bg-blue-950 w-max rounded-2xl">Learn More <FaArrowRight/> </div>
          </div>
        })}
      </div>
      <button class="h-12 w-12 rounded-full bg-white cursor-pointer text-2xl" onClick={next}>&gt;</button>
      </div>
    </div>
  )
}

export default Programs
