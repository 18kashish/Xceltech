import axios from "axios";
import { useState,useEffect } from "react"
import { useNavigate } from 'react-router-dom';
export default function Login(){
    const navigate=useNavigate();
    const[name,setName]=useState('');

    const[password,setPassword]=useState('');
    const[UserName,setUserName]=useState('');
    const[PhoneNumber,setPhoneNumber]=useState('');
    const[FirstName,setFirstName]=useState('');
    const[LastName,setLastName]=useState('');
    const[storemail,setStorEmail]=useState('');
   


const Submit = async(name,password)=>{
    console.log("1");
    try{
        console.log("in try");
          const abc= await axios.post("http://13.60.180.240/api/api/login",
            {
                email:name,
                password:password,
            }
          )
          
           localStorage.setItem("token",abc.data.data.token);
           console.log("Token after login:", abc.data.data.token);   
           navigate("/Content3");

        }catch(e){
        console.error("Login Failed",e);
        // alert(`network error`);
        
    }
    finally{
        console.log("helloooo",storemail)
    }
}


    return(
        
        <div className=" flex justify-center items-center min-h-screen">
            <form className="bg-gray-100 rounded-md shadow-lg w-[990px] p-6 h-[600px]" onSubmit={(e)=>{
                e.preventDefault();
                Submit(name,password);
            }} >
                <h1 className="text-5xl italic text-center font-semibold">Log in</h1>


<div className="flex">
            <div className="mb-10 mt-10">
                <label className="block font-medium mb-2 text-xl">UserName</label>
                <input type="text" className="w-[400px] h-[40px] focus:outline-none p-6 border rounded-md" onChange={(e)=>setUserName(e.target.value)}/>
            </div>


        <div className="mb-10 ml-[140px] mt-10">
                <label className="block font-medium mb-2 text-xl">PhoneNumber</label>
                <input type="text" className="w-[400px] h-[40px]  focus:outline-none p-6 border rounded-md" onChange={(e)=>setPhoneNumber(e.target.value)}/>
            </div>
            </div>




<div className="flex ">
            <div className="mb-10 mt-4">
                <label className="block font-medium mb-2 text-xl">FirstName</label>
                <input type="text" className="w-[400px] h-[40px] focus:outline-none p-6 border rounded-md" onChange={(e)=>setFirstName(e.target.value)}/>
           </div>


            <div className="mb-10 ml-[140px] mt-4">
                <label className="block font-medium mb-2 text-xl">LastName</label>
                <input type="text" className="w-[400px] h-[40px] focus:outline-none p-6 border rounded-md" onChange={(e)=>setLastName(e.target.value)}/>
            </div>
             
             </div>

<div className="flex">
            <div className="mb-10 mt-4">
                <label className="block font-medium mb-2 text-xl">Email</label>
                <input type="email" className="w-[400px] h-[40px] focus:outline-none p-6 border rounded-md" onChange={(e)=>setName(e.target.value)}/>
            </div>


        <div className="mb-10 ml-[140px] mt-4">
                <label className="block font-medium mb-2 text-xl">Password</label>
                <input type="password" className="w-[400px] h-[40px]  focus:outline-none p-6 border rounded-md" onChange={(e)=>setPassword(e.target.value)}/>
            </div>
            </div>


        <button type="submit" className="text-3xl w-full h-[60px] bg-blue-500 hover:bg-blue-600 text-white rounded-md p-2">Submit</button>

             <div>
                {storemail.phone_num}
            </div>

            </form>
    </div>
        

    )
}