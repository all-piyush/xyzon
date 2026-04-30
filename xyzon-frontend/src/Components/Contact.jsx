import React, { useState } from 'react'
import contact from '../assets/contact.mp4'
import { IoMdMail } from "react-icons/io";
import { IoCall } from "react-icons/io5";
import { FaWhatsapp } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
const Contact = () => {
    const [reason,setreason]=useState("");
    const [formdata, setformdata] = useState({ "name": "", "email": ""});
    function changeform(e) {
        const { name, value } = e.target;
        setformdata((prev) => ({ ...prev, [name]: value }));
    }
    return (
        <div class="pl-16 pr-16 flex items-center justify-center flex-col mt-12">
            <div class="p-1 pl-6 pr-6 bg-[#f26b2417] rounded-2xl text-orange-500 mb-6">Lets Talk</div>
            <div class="text-indigo-950 text-5xl font-bold mb-6">Get in <span class="text-orange-500">Touch</span></div>
            <div class="text-[#6b7280]">Ready to transform your career or scale your organization?</div>
            <div class="text-[#6b7280]">Let's discuss how Xyzon can help you achieve your goals.</div>
            <div class="flex gap-4 mt-8 self-center justify-center">
                <div class="p-2 bg-linear-to-br from-orange-200/40 to-indigo-200/40 backdrop-blur-md shadow-2xl rounded-lg w-[40%] self-center"><video src={contact} autoPlay loop muted  width='100%'></video></div>
                <form class="bg-white flex flex-col p-2 rounded-xl gap-2 justify-center w-[50%] self-center">
                    <div class="self-center font-medium text-4xl ">Contact US</div>
                    <div>
                    <label>Full Name</label><br/>
                    <input type='text' placeholder='Enter Your Full Name' onChange={changeform} value={formdata.name} name="name" required class="border border-gray-400 p-1 rounded-lg w-full"></input>
                    </div>
                    <br/>
                    <div>
                    <label>Email</label><br/>
                    <input type='email' placeholder='Enter Your Email Id' onChange={changeform} value={formdata.email} name="email" required class="border border-gray-400 p-1 rounded-lg w-full"></input>
                    </div>
                    <div class="mt-4">I am intereseted in</div>
                    
                    <div class="flex gap-2 flex-wrap">
                        <div class={`contact-interset-button ${reason==="tech"?"contact-interset-button-selected":""}`} onClick={()=>setreason("tech")}>Tech Certifications</div>
                        <div class={`contact-interset-button ${reason==="corporate"?"contact-interset-button-selected":""}`} onClick={()=>setreason("corporate")}>Corporate Tranning </div>
                        <div class={`contact-interset-button ${reason==="faculty"?"contact-interset-button-selected":""}`} onClick={()=>setreason("faculty")}>Faculty Development</div>
                        <div class={`contact-interset-button ${reason==="product"?"contact-interset-button-selected":""}`} onClick={()=>setreason("product")}>Product Engineering</div>
                        <div class={`contact-interset-button ${reason==="skills"?"contact-interset-button-selected":""}`} onClick={()=>setreason("skills")}>Creative Skills</div>
                        <div class={`contact-interset-button ${reason==="oyher"?"contact-interset-button-selected":""}`} onClick={()=>setreason("other")}>Other</div>
                    </div>
                </form>
            </div>
            <div class="grid grid-cols-4 gap-4 mt-4">
                <div class="flex p-4 items-center gap-2 bg-white">
                    <div class="bg-linear-135 from-[navy] to-[#3a3aff] p-1.5 rounded-lg"><IoMdMail class="text-white text-2xl"/></div>
                    <div>
                        <div class="text-sm text-gray-500">EMAIL US</div>
                        <div class="text-blue-900 text-xl">contact@xyzon.in</div>
                    </div>
                </div>
                <div class="flex p-4 items-center gap-2 bg-white ">
                    <div class="bg-linear-135 from-[#c84a08] to-orange-300 p-1.5 rounded-lg"><IoCall class="text-white text-2xl"/></div>
                    <div>
                        <div class="text-sm text-gray-500">CALL US</div>
                        <div class="text-blue-900 text-xl">+918754200247</div>
                    </div>
                </div>
                <div class="flex p-4 items-center gap-2 bg-white">
                    <div class="bg-linear-135 from-[#047857] to-[#10b981]  rounded-lg p-1.5"><FaWhatsapp class="text-white text-2xl"/></div>
                    <div>
                        <div class="text-sm text-gray-500">WHATSAPP</div>
                        <div class="text-blue-900 text-xl">Chat With US</div>
                    </div>
                </div>
                <div class="flex p-4 items-center gap-2 bg-white">
                    <div class="bg-linear-135 from-[#d97706] to-[#fcd34d] p-1.5 rounded-lg"><FaLocationDot class="text-white text-2xl"/></div>
                    <div>
                        <div class="text-sm text-gray-500 ">VISIT US</div>
                        <div class="text-blue-900 text-xl">Perengudi,Chennai</div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Contact
