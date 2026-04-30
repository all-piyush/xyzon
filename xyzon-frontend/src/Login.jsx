import React, { useContext, useState } from 'react'
import loginimg from './assets/default-logo.jpeg'
import { useNavigate } from 'react-router-dom'
import { GoogleLogin } from '@react-oauth/google';
import { AppContext } from './Appcontext';
const Login = () => {
  const navigate = useNavigate();
  const [loading, setloading] = useState(false);
  const { newuser, setnewuser } = useContext(AppContext);
  const [signup, setsignup] = useState(false);
  const [formdata, setformdata] = useState({ email: '', password: '' });
  const api = import.meta.env.VITE_API_URL;
  function handleform(e) {
    const { name, value } = e.target;
    setformdata((prev) => ({ ...prev, [name]: value }));
  }
  const handlesubmit = async (e) => {

    e.preventDefault();
    setloading(true);
    try {
      const opt = signup === true ? "signup" : "login";
      const req = await fetch(`${api}/${opt}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", },
        body: JSON.stringify({ name: formdata.name, email: formdata.email, password: formdata.password }),
        credentials: 'include'
      })
      const data = await req.json();
      if (data.success === true) {
        navigate('/studentdashboard/overview');
      }
      else {
        setformdata({ name: "", email: "", password: "" });
      }
    } catch (error) {
      console.log(error);
    }
    setloading(false);
  }
  return (
    <div class="min-w-dvw min-h-dvh flex justify-center items-center back bg-sky-50">
      <div class="flex bg-white gap-4 rounded-3xl shadow-md pr-2 w-full max-w-6xl">
        <div class="flex-1 bg-linear-135 from-[#000066] to-[#1a1a8a] p-12 flex justify-center items-center flex-col text-white gap-5 rounded-s-3xl">
          <img src={loginimg} alt='login-img' id='login-img' class="w-52 h-100px rounded-3xl "></img>
          <div class="font-black text-4xl">Welcome Back!</div>
          <div>Empowering Innovation Through Learning</div>
          <div class="flex items-center rounded-lg gap-3 bg-linear-to-br from-[#3F4BB8]  to-[#2B2F7F] shadow-md hover:shadow-lg p-1 w-96 transition-all duration-300 cursor-pointer hover:translate-0.5 " >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6 ">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z" />
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
            </svg>
            <div >
              <div class="font-semibold text-xl">Hands-On-Programs</div>
              <div >Gain practical skills with immersive knowledge</div>
            </div>
          </div>
          <div class="flex items-center rounded-lg gap-3 bg-linear-to-br from-[#3F4BB8]  to-[#2B2F7F] shadow-md hover:shadow-lg p-1 w-96 transition-all duration-300 cursor-pointer hover:translate-0.5">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.383a14.406 14.406 0 0 1-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 1 0-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
            </svg>
            <div>
              <div class="font-semibold text-xl">Hackathon Centric Learning</div>
              <div >Participate in real world tech hackathons</div>
            </div>
          </div>

          <div class="flex items-center rounded-lg gap-3 bg-linear-to-br from-[#3F4BB8]  to-[#2B2F7F] shadow-md hover:shadow-lg p-1 w-96 transition-all duration-300 cursor-pointer hover:translate-0.5">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15.59 14.37a6 6 0 0 1-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 0 0 6.16-12.12A14.98 14.98 0 0 0 9.631 8.41m5.96 5.96a14.926 14.926 0 0 1-5.841 2.58m-.119-8.54a6 6 0 0 0-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 0 0-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 0 1-2.448-2.448 14.9 14.9 0 0 1 .06-.312m-2.24 2.39a4.493 4.493 0 0 0-1.757 4.306 4.493 4.493 0 0 0 4.306-1.758M16.5 9a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z" />
            </svg>
            <div>
              <div class="font-semibold text-xl">Entrepreneur Ecosystem</div>
              <div >Network and build your startup ideas</div>
            </div>
          </div>
        </div>
        <form id='login-form' onSubmit={handlesubmit} class="flex flex-col gap-4 p-8 flex-1" >
          <div id='loginform-heading' class="text-3xl font-bold">{newuser ? "Create Account" : "Sign In"}</div>
          <hr class="text-gray-400 " />
          {newuser && <div >
            <label for='name' class="font-semibold">Name</label><br />
            <div>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6 absolute w-5 h-5 left-1 text-[#2B2F7F] font-bold">
                <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
              </svg>
              <input type='text' value={formdata.name} name='name' placeholder='Enter Your Name' onChange={handleform} className='input' class="w-full h-10 border border-gray-300 border-solid p-2 rounded-lg"></input>
            </div>
          </div>}
          <div>
            <label for="email" class="font-semibold">Email</label><br />

            <div class="relative flex items-center ">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6" class="absolute w-5 h-5 left-1 text-[#2B2F7F] font-bold">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
              </svg>
              <input type="email" value={formdata.email} name="email" placeholder="Enter Your Email" onChange={handleform} className='input' class="w-full h-10 border border-gray-300 border-solid p-2 pl-8 rounded-lg"></input>
            </div>
          </div>

          <div >
            <label for="password" class="font-semibold">Password</label><br />
            <div class="relative flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="absolute w-5 h-5 left-1 text-[#2B2F7F] font-extrabold">
                <path stroke-linecap="round" stroke-linejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
              </svg>
              <input type="password" value={formdata.password} name="password" placeholder="Enter Your Password" onChange={handleform} className='input' class="w-full h-10 border border-gray-300 border-solid p-2 pl-8 rounded-lg"></input>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="absolute w-5 h-5 right-2 text-orange-400">
                <path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
              </svg>

            </div>
            {!newuser && <div class="text-end text-sm text-orange-400 cursor-pointer">Forgot Password?</div>}
          </div>
          <button type="submit" id='submitlogin' disabled={loading} class="h-12 w-full bg-orange-400 text-white font-semibold text-lg rounded-xl cursor-pointer mt-4">{newuser ? "Sign Up" : "Log In"}</button>
          <div class="flex items-center justify-center text-gray-500 gap-2">
            <hr class="w-[46%] inline-block" />
            <span>OR</span>
            <hr class="w-[46%] inline-block" />
          </div>
          <GoogleLogin class="border border-gray-300"></GoogleLogin>
          <button class="text-orange-400 self-center cursor-pointer" onClick={() => { setsignup(prev => !prev); setformdata({ name: '', password: '', email: '' }) }} id="newuser">{newuser ? "Already Have An Account" : "Create An Account"}</button>
        </form>


      </div>
    </div>
  )
}

export default Login
