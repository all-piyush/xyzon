import React from 'react'
import { FaUserGraduate } from "react-icons/fa6";
import { FaAward } from "react-icons/fa";
import { FaFlag } from "react-icons/fa";
import { FaSuitcase } from "react-icons/fa6";
import { FaLaptopCode } from "react-icons/fa";
import { ImEarth } from "react-icons/im";
import { FaHandshakeAngle } from "react-icons/fa6";
import { FaPaintBrush } from "react-icons/fa";
const About = () => {
    return (
        <div>
            <div class="flex p-12 pl-16 pr-16 gap-40" id="about">
                <div class="max-w-[45%]">
                    <div class="text-5xl">Innovation & Core Offering</div><br />
                    <div class="bg-white rounded-2xl p-4 text-lg border border-black border-l-4 border-l-red-400">Xyzon Innovations Private Limited is a Deeptech firm specializing in AI-driven Fintech automation and custom SaaS
                        product development. We engineer modular, AI-powered architectures that autonomously manage complex financial operations
                        and backend workflows, enabling financial institutions to scale through intelligent, cloud-native solutions.
                    </div>
                    <div class="flex gap-8 mt-8">
                        <button class="h-12 w-44 bg-orange-400 text-white rounded-2xl cursor-pointer text-lg">Explore Programs</button>
                        <button class="h-12 w-36 rounded-2xl border border-solid border-blue-700 cursor-pointer text-lg flex justify-center items-center gap-2 text-blue-600">Get In Touch</button>
                    </div>
                </div>

                <div class="relative top-0 flex items-center w-full ">
                    <div class="absolute rounded-2xl p-4 h-32 z-10
        bg-linear-65 to-[#A23BD6] from-[#5B2BE0] backdrop-blur-lg shadow-lg border border-white/30 
    hover:scale-105 hover:-translate-y-2 transition -rotate-3 w-65">
                        <div class=" font-semibold  text-gray-800 text-2xl">

                            Problem Solved</div>
                        <div>Briding legacy system with modern fintech</div>
                    </div>
                    <div class="absolute rounded-2xl p-4 h-32 top-54 left-4
        bg-linear-65 to-[#F107A3] from-[#7B2FF7] backdrop-blur-lg shadow-lg border border-white/30 
    hover:scale-105 hover:-translate-y-2 transition -rotate-3 w-65 ">
                        <div class="font-semibold text-lg text-gray-800">Scalabilty</div>
                        <div>Global Saas deployment with minimal overload</div>
                    </div>
                    <div class="absolute rounded-2xl p-4 h-32 top-28 left-62 z-6
        bg-linear-65 to-[#F107A3] from-[#7B2FF7] backdrop-blur-lg shadow-lg border border-white/30 
    hover:scale-105 hover:-translate-y-2 transition rotate-2 w-65">
                        <div class="font-semibold text-lg text-gray-800">UN SDG ASCORD</div>
                        <div>Committed to sustainable global impact</div>
                    </div>
                </div>
            </div>
            <div class="pl-16 pr-16 font-bold text-2xl">Accreditations & Partnerships</div><br />
            <div class="grid grid-cols-4 pl-16 pr-16 gap-8">
                <div class="bg-white rounded-2xl p-4 hover:-translate-y-2 hover:scale-105 hover:shadow-lg">
                    <div class="font-semibold text-lg text-gray-800">DPIIT-Recognized Startup</div>
                    <div>Officially recognized by the Department for Promotion of Industry and Internal Trade (DIPP218224).</div>
                </div>
                <div class="bg-white rounded-2xl p-4 hover:-translate-y-2 hover:scale-105 hover:shadow-lg">
                    <div class="font-semibold text-lg text-gray-800">ISO 9001:2015 Certified</div>
                    <div>Internationally certified for QMS (QMS/0A86/0825) in Corporate Training, Software Product Dev, and Creative Services.</div>
                </div>
                <div class="bg-white rounded-2xl p-4 hover:-translate-y-2 hover:scale-105 hover:shadow-lg">
                    <div class="font-semibold text-lg text-gray-800">UN SDG Accord Signatory</div>
                    <div>Official signatory to the UN Sustainable Development Goals Accord, operations rooted in global sustainability.</div>
                </div>
                <div class="bg-white rounded-2xl p-4 hover:-translate-y-2 hover:scale-105 hover:shadow-lg">
                    <div class="font-semibold text-lg text-gray-800">MSME Udyam Registered</div>
                    <div>Micro, Small & Medium Enterprise under Govt of India (UDYAM-TN-08-0120538).</div>
                </div>
                <div class="bg-white rounded-2xl p-4 hover:-translate-y-2 hover:scale-105 hover:shadow-lg">
                    <div class="font-semibold text-lg text-gray-800">Ministry of Corporate Affairs</div>
                    <div>Legally incorporated & compliant with Govt of India (U85500TN2025PTC182250).</div>
                </div>
                <div class="bg-white rounded-2xl p-4 hover:-translate-y-2 hover:scale-105 hover:shadow-lg">
                    <div class="font-semibold text-lg text-gray-800">AICTE Authorized Provider</div>
                    <div>Recognized by AICTE (#CORPORATE6883bb382fc141753463608) as authorized internship & training provider.</div>
                </div>
                <div class="bg-white rounded-2xl p-4 hover:-translate-y-2 hover:scale-105 hover:shadow-lg">
                    <div class="font-semibold text-lg text-gray-800">Skill India & NATS 2.0/NAPS</div>
                    <div>Registered under National Apprenticeship Training Scheme (E12259900019) for govt-mandated stipends/certs.</div>
                </div>
                <div class="bg-white rounded-2xl p-4 hover:-translate-y-2 hover:scale-105 hover:shadow-lg">
                    <div class="font-semibold text-lg text-gray-800">National Career Service</div>
                    <div>Registered with Ministry of Labour & Employment (E21A60-1359112658693) for verified industry links.</div>
                </div>
            </div>
            <div class="pl-16 pr-16 mt-8 flex justify-center flex-col items-center gap-4" >
                <div class="flex items-center gap-2 justify-center font-semibold text-lg text-blue-900 bg-gray-300 p-2 rounded-2xl"> <FaAward /> WHY CHOOSE XYZON</div>
                <div class="text-5xl text-blue-950">What will your journey look like?</div>
                <div class="text-lg">Discover our structured pathways designed to bridge the gap between academia and industry.</div>

            </div>
            <div class="mr-16 ml-16 h-120 mt-8 border border-black grid grid-cols-4 p-8 rounded-lg hover:-translate-y-2 hover:border-pink-400 hover:border-2 bg-white">
                <div class="flex items-center flex-col gap-4 group">
                    <div>
                        <ImEarth class="text-4xl animate-bounce group-hover:text-orange-500 transition-colors" />
                        <div class="h-20 w-8 bg-linear-to-b from-[#0060] to-[#0066] rounded-[50%] blur-sm group-hover:from-orange-100 group-hover:to-orange-400 "></div>
                        
                    </div>
                    <div class="flex items-center w-full gap-2 mt-12 ">
                        <div class="h-0.5 bg-black flex-1 group-hover:bg-orange-500 transition-colors"></div>
                        <div class="h-4 w-4 rounded-full border border-black flex items-center justify-center text-sm group-hover:border-orange-500 group-hover:bg-orange-500 transition-all"></div>
                        <div class="h-0.5 bg-black flex-1 group-hover:bg-orange-500 transition-colors"></div>
                    </div>
                    <h6>Step 01</h6>
                    <h5>Global Standard Certifications</h5>
                    <div>Oracle, Microsoft, CompTIA & international credentials that open global opportunities.</div>
                </div>
                <div class="flex items-center flex-col gap-4 group">
                    <div>
                    <FaLaptopCode class="text-4xl animate-bounce group-hover:text-orange-500" />
                    <div class="h-20 w-8 bg-linear-to-b from-[#0060] to-[#0066] rounded-[50%] blur-sm group-hover:from-orange-100 group-hover:to-orange-400"></div>
                    </div>
                    <div class="flex items-center w-full gap-2 mt-12" >
                        <div class="h-0.5 bg-black flex-1 group-hover:bg-orange-500 transition-colors"></div>
                        <div class="h-4 w-4 rounded-full border border-black flex items-center justify-center text-sm group-hover:border-orange-500  group-hover:bg-orange-500 transition-all"></div>
                        <div class="h-0.5 bg-black flex-1 group-hover:bg-orange-500 transition-colors"></div>
                    </div>
                    <h6>Step 02</h6>
                    <h5>Real-World Project Experience</h5>
                    <p>Hands-on product engineering & capstone projects with industry mentors and real clients.</p>
                </div>
                <div class="flex items-center flex-col gap-4 group">
                    <div>
                    <FaHandshakeAngle class="text-4xl animate-bounce group-hover:text-orange-500" />
                    <div class="h-20 w-8 bg-linear-to-b from-[#0060] to-[#0066] rounded-[50%] blur-sm group-hover:from-orange-100 group-hover:to-orange-400"></div>
                    </div>
                    <div class="flex items-center w-full gap-2 mt-12">
                        <div class="h-0.5 bg-black flex-1 group-hover:bg-orange-500 transition-colors"></div>
                        <div class="h-4 w-4 rounded-full border border-black flex items-center justify-center text-sm group-hover:border-orange-500 group-hover:bg-orange-500 transition-all"></div>
                        <div class="h-0.5 bg-black flex-1 group-hover:bg-orange-500 transition-colors"></div>
                    </div>
                    <h6>Step 03</h6>
                    <h5>Rural-to-Global Bridge</h5>
                    <div>Makerspace & community launch pads that enable income-generating projects for rural talent.</div>
                </div>
                <div class="flex items-center flex-col gap-4 group">
                    <div>
                    <FaPaintBrush class="text-4xl animate-bounce group-hover:text-orange-500" />
                    <div class="h-20 w-8 bg-linear-to-b from-[#0060] to-[#0066] rounded-[50%] blur-sm group-hover:from-orange-100 group-hover:to-orange-400"></div>
                    </div>
                    <div class="flex items-center w-full gap-2 mt-12">
                        <div class="h-0.5 bg-black flex-1 group-hover:bg-orange-500 transition-colors"></div>
                        <div class="h-4 w-4 rounded-full border border-black flex items-center justify-center text-sm group-hover:border-orange-500 group-hover:bg-orange-500 transition-all"></div>
                        <div class="h-0.5 bg-black flex-1 group-hover:bg-orange-500 transition-colors"></div>
                    </div>
                    <h6>Step 04</h6>
                    <h5>Complete Skill Ecosystem</h5>
                    <p>Tech + Creative learning paths to build versatile, future-ready professionals.</p>
                </div>
            </div>
            <div class="grid grid-cols-4 gap-8 pl-20 pr-20 mt-4 ">
                <div class="bg-white rounded-2xl p-8 hover:border-b-4 border-orange-500 group">
                    <div class="bg-blue-950 p-2 w-max group-hover:scale-110 rounded-xl"><FaUserGraduate class="w-8 h-8 text-white" /></div>
                    <div class="text-4xl text-orange-500 font-bold mt-2 mb-2">25,000+</div> Learners Reached
                </div>
                <div class="bg-white rounded-2xl p-8 hover:border-b-4 border-orange-500 group">
                    <div class="bg-blue-950 p-2 w-max group-hover:scale-110 rounded-xl"><FaAward class="w-8 h-8 text-white" /></div>
                    <div class="text-4xl text-orange-500 font-bold mt-2 mb-2">50+</div> Certifications Delivered</div>
                <div class="bg-white rounded-2xl p-8 hover:border-b-4 border-orange-500 group">
                    <div class="bg-blue-950 p-2 w-max group-hover:scale-110 rounded-xl"><FaSuitcase class="w-8 h-8 text-white" /></div>
                    <div class="text-4xl text-orange-500 font-bold mt-2 mb-2">200+</div>Global Placements</div>
                <div class="bg-white rounded-2xl p-8 hover:border-b-4 border-orange-500 group">
                    <div class="bg-blue-950 p-2 w-max group-hover:scale-110 rounded-xl"><FaFlag class="w-8 h-8 text-white" /></div>
                    <div class="text-4xl text-orange-500 font-bold mt-2 mb-2">7+ </div>Countries Reached</div>
            </div>
        </div>
    )
}

export default About
