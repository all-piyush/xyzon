import React from 'react'
import { FaLaptopCode, FaChalkboardTeacher, FaTools, FaRocket, FaArrowRight } from "react-icons/fa";
import { MdWork } from "react-icons/md";
import { GiArtificialIntelligence } from "react-icons/gi";
import { TiTick } from "react-icons/ti";

const Services = () => {
    const cardsdata = [
  {
    id: 1,
    title: "College Training Programs",
    description:"Bridging the gap between academic learning and industry requirements with career-ready confidence.",
    features: ["Industry-Oriented Technical Training","Internship Programs with Live Projects","Placement-Focused Skill Development","Final Year Project Guidance"],
    color: "bg-blue-500",icon: FaLaptopCode
  },
  {
    id: 2,
    title: "Corporate Training",
    description:"Customized upskilling programs designed to align with business goals and modern industry demands.",
    features: ["Technical Skill Enhancement","Leadership & Soft Skills Training","Digital Transformation Workshops","Measurable Productivity Outcomes"],
    color: "bg-orange-500",    icon: MdWork
  },
  {
    id: 3,
    title: "Product Development",
    description:"Transforming innovative concepts into scalable, high-performance digital products for startups and enterprises.",
    features: ["Idea Validation & Strategy","UI/UX Design & Prototyping","Web & Mobile App Development","Product Maintenance & Scaling"],
    color: "bg-green-500",icon: FaTools
  },
  {
    id: 4,
    title: "Makerspace Services",
    description:"A collaborative environment for experimentation, prototyping, and real-world hardware innovation.",
    features: ["Access to Advanced Tools","Robotics & IoT Development","3D Printing & Prototyping","Innovation Bootcamps"],
    color: "bg-amber-500",icon: GiArtificialIntelligence
  },
  {
    id: 5,
    title: "Hackathon-Centric Certifications",
    description:"Practical, building-focused certification programs that test skills through real-time competitive challenges.",
    features: ["Real-Time Hackathon Challenges","Industry-Based Problem Statements","Agile Team Collaboration","Performance-Based Recognition"],
    color: "bg-purple-500",icon: FaChalkboardTeacher
  },
  {
    id: 6,
    title: "Entrepreneur Ecosystem Enablement",
    description:"Nurturing founders and innovators by providing the framework to ideate, validate, and scale ventures.",
    features: ["Startup Mentorship & Guidance","MVP & Business Model Development","Investor & Industry Connect","Incubation & Acceleration Assistance"],
    color: "bg-rose-500",icon: FaRocket
  }
];
  return (
    <div class="pl-16 pr-16 flex items-center flex-col mt-12 ">
        <div class="p-1 pl-6 pr-6 bg-[#f26b2417] rounded-2xl text-orange-500 mb-6">What We Do</div>
      <div class="text-indigo-950 text-5xl font-bold mb-6">Our <span class="text-orange-500">Services</span></div>
      <div class="text-[#6b7280]">Comprehensive solutions designed to empower individuals, institutions, and </div>
      <div class="text-[#6b7280]">organizations with cutting-edge skills and technology.</div>
      <div class="grid grid-cols-2 grid-rows-3 gap-8 mt-12 ">
        {cardsdata.map((card)=>{
            const Icon=card.icon;
            return <div class="w-160 bg-white p-6 rounded-2xl flex gap-2 flex-col hover:shadow-xl hover:translate-x-1 hover:scale-y-105">
                <div class="font-semibold flex items-center gap-2 text-2xl text-[#000066]"><div class={`${card.color} p-1.5 inline-block text-3xl rounded-xl`}><Icon class="text-white"/></div>{card.title}</div>
                <div class="text-[#6b7280] text-ms mb-10">{card.description}</div>
                <div class="text-[#6b7280]">{card.features.map((feature)=>{
                    return <div class="flex items-center border-b border-gray-200"> <TiTick class="text-blue-400 inline"/>{feature}</div>
                })}</div>
                <div class={`flex items-center justify-center gap-2 p-2 pl-3 pr-3 text-white ${card.color} w-max rounded-2xl mt-4 cursor-pointer`}>Learn More <FaArrowRight/> </div>
            </div>
        })}
      </div>
    </div>
  )
}

export default Services
