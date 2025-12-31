import h from "../pages/hhhhhh.png";
import g from "../pages/Group.png";
import e from "../pages/Ellipse.png";
import v from "../pages/vv.png";
import i from "../pages/image.svg";
import { useNavigate } from "react-router-dom";

import { FaBookOpen, FaEnvelope , FaMoneyBill} from "react-icons/fa";

export default function Content1(){
  const navigate=useNavigate();
    return(
        <div className="relative">
            <div className="w-[400px] h-[1093px] bg-[#121c3e]">
            <img src={h} alt="h" className="w-[290px] absolute mt-[20px] ml-[30px]"></img>
            <img src={g} alt="g" className="w-[100px] absolute mt-[120px] ml-[35px] p-1 cursor-pointer " onClick={()=>{
              navigate("/Profile");
            }}></img>
            <img src={e} alt="e" className="w-[100px] absolute mt-[120px] ml-[35px] pointer-events-none"></img>


<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="w-[40px] mt-[30px] absolute right-[1930px] cursor-pointer" fill="white">
<path d="M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z"/>
</svg>

            <p className="text-white text-3xl mt-[130px] absolute ml-[155px] font-bold font-product">Kashish Admin</p>
            <p className="absolute text-white mt-[175px] ml-[155px] font-product text-lg">Admin</p>
            <p className="absolute text-white mt-[270px] ml-[34px] text-xl font-product">Features</p>
            <button className="bg-[#ffc20e] w-[350px] absolute mt-[320px] font-product rounded-xl ml-[35px] h-[60px] text-xl"><span className="-ml-[117px]">Dashboard</span></button>
            <img src={v} alt="v" className="absolute w-[33px] mt-[336px] ml-[55px]"></img>
           
           <div className="text-white absolute mt-[405px] ml-[50px] flex">
              <FaEnvelope size={36} />
              <p className="font-product ml-[30px] mt-[7px] text-xl">Messages</p>


                      <svg
                        xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="red"
  
  className="h-8 w-8 absolute top-[8%] left-[190%] -translate-x-1/2 "
  aria-hidden="true"
>
  <circle cx="12" cy="12" r="10" fill="red"
  stroke="white"
  strokeWidth="2"
  strokeLinecap="round"
  strokeLinejoin="round" />

       <text
        x="12"
        y="16"
        textAnchor="middle"
        fill="white"
        fontSize="12"
        fontFamily="Arial, sans-serif"
        
      >
        13
      </text>
</svg>
              </div>

            <p className="text-white text-xl mt-[490px] ml-[50px] absolute font-product">Recruitment</p>

<div className="flex">
            <svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  className="h-8 w-8 text-white mt-[540px] ml-[45px] absolute"
  fill="currentColor"
>
  <path d="M10 2a2 2 0 0 0-2 2v2H6a2 2 0 0 0-2 2v2h16V8a2 2 0 0 0-2-2h-2V4a2 2 0 0 0-2-2h-4zm0 2h4v2h-4V4zM4 10v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8H4zm6 3h4a1 1 0 1 1 0 2h-4a1 1 0 1 1 0-2z" />
</svg>
<p className="font-product text-lg text-white absolute mt-[540px] ml-[86px] cursor-pointer rounded-lg w-[300px] h-[40px] hover:bg-[#ffc20e] hover:text-black p-1" onClick={()=>{
  navigate("/Content6")
}}>Jobs</p>
</div>

<div className="flex">
<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  className="h-8 w-8 text-white mt-[590px] ml-[45px] absolute"
  fill="currentColor"
>
  <circle cx="8" cy="8" r="3" />
  <circle cx="16" cy="8" r="3" />
  <path d="M2 20c0-3 3-5 6-5s6 2 6 5v1H2v-1z" />
  <path d="M10 20c0-3 3-5 6-5s6 2 6 5v1h-6" />
</svg>

<p className="font-product text-lg text-white absolute mt-[595px] ml-[86px] cursor-pointer rounded-lg w-[300px] h-[40px] hover:bg-[#ffc20e] hover:text-black p-1" onClick={()=>{
  navigate("/Content5")
}}>Roles</p>
</div>

<div className="flex">
<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  className="h-8 w-8 text-white mt-[640px] ml-[45px] absolute"
  fill="currentColor"
>
  <path d="M6 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9l-7-7H6zm7 1.5L18.5 9H13V3.5z" />
</svg>

<p className="font-product text-lg text-white absolute mt-[645px] ml-[86px] cursor-pointer rounded-lg w-[300px] h-[40px] hover:bg-[#ffc20e] hover:text-black p-1" onClick={()=>{
  navigate("/Content4")
}}>Activity</p>
</div>

<p className="font-product text-xl text-white absolute mt-[715px] ml-[50px]">Organization</p>


<div className="flex">
    <svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  className="h-8 w-8 text-white mt-[770px] ml-[45px] absolute"
  fill="currentColor"
>
  <circle cx="12" cy="8" r="4" />
  <path d="M4 20c0-4 4-6 8-6s8 2 8 6v1H4v-1z" />
</svg>
<p className="font-product text-xl text-white absolute mt-[775px] ml-[86px]">Employee Management</p>

</div>


<div className="flex ">
<FaBookOpen size={30} className="mt-[820px] ml-[45px] text-white"/>

<p className="font-product text-xl text-white absolute mt-[820px] ml-[86px]">Leave Management</p>
</div>

<div className="flex">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" fill="currentColor" className="h-8 w-8 text-white mt-[17px] ml-[45px] absolute">
    <path d="M384 96L512 96C529.7 96 544 110.3 544 128C544 145.7 529.7 160 512 160L398.4 160C393.2 185.8 375.5 207.1 352 217.3L352 512L512 512C529.7 512 544 526.3 544 544C544 561.7 529.7 576 512 576L128 576C110.3 576 96 561.7 96 544C96 526.3 110.3 512 128 512L288 512L288 217.3C264.5 207 246.8 185.7 241.6 160L128 160C110.3 160 96 145.7 96 128C96 110.3 110.3 96 128 96L256 96C270.6 76.6 293.8 64 320 64C346.2 64 369.4 76.6 384 96zM439.6 384L584.4 384L512 259.8L439.6 384zM512 480C449.1 480 396.8 446 386 401.1C383.4 390.1 387 378.8 392.7 369L487.9 205.8C492.9 197.2 502.1 192 512 192C521.9 192 531.1 197.3 536.1 205.8L631.3 369C637 378.8 640.6 390.1 638 401.1C627.2 445.9 574.9 480 512 480zM126.8 259.8L54.4 384L199.3 384L126.8 259.8zM.9 401.1C-1.7 390.1 1.9 378.8 7.6 369L102.8 205.8C107.8 197.2 117 192 126.9 192C136.8 192 146 197.3 151 205.8L246.2 369C251.9 378.8 255.5 390.1 252.9 401.1C242.1 445.9 189.8 480 126.9 480C64 480 11.7 446 .9 401.1z"/></svg>
<p className="font-product text-xl text-white absolute mt-[20px] ml-[86px]">Performance Management</p>
</div>


<div className="flex">
<FaMoneyBill size={30} className="mt-[65px] ml-[45px] text-white"/>
<p className="font-product text-xl text-white absolute mt-[67px] ml-[86px]">Payroll Management</p>
</div>

<button onClick={()=>{
  localStorage.removeItem("token");
  navigate('/login')
}} className="bg-[#ff0000] text-white font-product text-xl w-[330px] h-[51px] rounded-2xl mt-[20px] ml-[40px] font-bold">
    Log Out
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="h-8 w-8 text-white -mt-[30px] ml-[90px] absolute" fill="currentColor">
<path d="M352 64C352 46.3 337.7 32 320 32C302.3 32 288 46.3 288 64L288 320C288 337.7 302.3 352 320 352C337.7 352 352 337.7 352 320L352 64zM210.3 162.4C224.8 152.3 228.3 132.3 218.2 117.8C208.1 103.3 188.1 99.8 173.6 109.9C107.4 156.1 64 233 64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 233 532.6 156.1 466.3 109.9C451.8 99.8 431.9 103.3 421.7 117.8C411.5 132.3 415.1 152.2 429.6 162.4C479.4 197.2 511.9 254.8 511.9 320C511.9 426 425.9 512 319.9 512C213.9 512 128 426 128 320C128 254.8 160.5 197.1 210.3 162.4z"/></svg>
    </button>

    <img src={i} alt="i" className="absolute w-[399px] mt-[22px] ml-[0px]"/>
            </div>
            
            </div>
    )
}