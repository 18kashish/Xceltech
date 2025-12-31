import Content1 from "./Content1";
import Content2 from "./Content2";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Content4() {
  // Mock data
  const [clients, setClients] = useState([]);
  const [roles, setRoles] = useState([]);
  const [ss, setSs] = useState([]);
  const navigate=useNavigate();

 useEffect(()=>{
 
 const Submit = async()=>{
     console.log("1");
      const token=localStorage.getItem('token') || "Not Found";

     console.log("token after login",token);
     try{
         console.log("in try");
           const def= await axios.get("http://13.60.180.240/api/api/roles",
                                       
                                    
            {
           headers:{
             Authorization:`Bearer ${token}`
           },
         }
           );
           
 
           const wer=await axios.get("http://13.60.180.240/api/api/clients",
         {
           headers:{
             Authorization:`Bearer ${token}`
           },
         }
       );
 
 
 
       const rty=await axios.get("http://13.60.180.240/api/api/teams",
         {
           headers:{
             Authorization:`Bearer ${token}`
           },
         }
       );
 
 
 
       const uio=await axios.get("http://13.60.180.240/api/api/getactivity-tag"  ,
     
 
         {
           headers:{
             Authorization:`Bearer ${token}`
           },
         }
       );
 
             const set=def.data.data;
       const set1=wer.data.data;
       const set2=uio.data.data;
           
       
 
       setRoles(set);
       setClients(set1);
       setSs(set2);
 
 
           console.log("Fetched roles:", set); 
         console.log("Fetched clients:", set1);
         console.log("Fetched activities:",set2);
 
 
         }catch(e){
         console.error("Login Failed",e);
        //  alert(`network error`);
         navigate("/Login")
         
     }
 }
 Submit();
 
 },[]);

  return (
    <div className="flex">
        <Content1/>
    <div className="flex-1">
        <Content2/>

    <div className="p-10 ml-[1000px] w-[729px] h-[672px] -mt-[690px] bg-white shadow-lg rounded-3xl overflow-y-auto">
      <h1 className="text-4xl mb-[65px] font-product font-bold flex">Manage Leave Settings
        
        
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="w-[19px] h-[18px] mt-[15px] ml-[180px]"><path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z"/></svg>
      </h1>
    
      <table className="table-auto border-collapse w-full">
        <thead>
          <tr className="bg-[#E3EDF9] text-lg text-left font-product">
            <th className="p-4">Team</th>
            <th className="p-4">Client Type</th>
            <th className="p-4">Role</th>
            <th className="p-4">Activity Tag</th>
            <th className="p-4">Actions</th>
          </tr>
        </thead>
        <tbody>
          {clients.map((client, index) => (
            <tr key={client.id} className="text-lg even:bg-[#E3EDF9] font-product">
              <td className="p-4">{client.name}</td>
              <td className="p-4">{client.client_type}</td>
              <td className="p-4">
                {roles[index] ? roles[index].name : "-"}
              </td>
              <td className="p-4">
                {ss[index] ? ss[index].name : "-"}
              </td>
              <td className="p-4">
          <select
            className=" border border-gray-300 text-base rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400 bg-[#253d90] text-white font-product "
            // onChange={(e) => console.log(`Action for ${client.name}: ${e.target.value}`)}
          >
            <option value="" className="bg-[#253d90] text-white font-product">Actions</option>
            <option value="view" className="bg-[#253d90] text-white font-product">Approve</option>
            <option value="edit" className="bg-[#253d90] text-white font-product">Decline</option>
            <option value="delete" className="bg-[#253d90] text-white font-product">View Details</option>
            <option value="delete" className="bg-[#253d90] text-white font-product">Extension</option>
          </select>
        </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>






    <form className="bg-white shadow-lg w-[729px] h-[672px] p-6 -mt-[670px] ml-[200px] rounded-3xl">
      <h1 className="text-4xl mb-[20px] font-product font-bold">Create Leave Settings</h1>
     
      <div className="flex">

        <div className="mb-3">
        <label className="font-product block font-bold mb-2">Leave Plan Name</label>
          <input type="text" className="font-product w-[260px] h-[50px] border border-gray-400 rounded-md border p-4 text-[#494949] bg-[#E3EDF9]" placeholder="Maternity"></input>
          </div>

          <div className="mb-3 ml-[70px]">
        <label className="font-product block font-bold mb-2">Duration(days)</label>
          <input type="text" className="font-product w-[260px] h-[50px] border border-gray-400 rounded-md border p-4 text-[#494949] bg-[#E3EDF9]" placeholder="60">
          
          </input>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="text-black w-[18px] h-[18px] ml-[200px] -mt-[29px]" fill="currentColor"><path d="M130.4 268.2C135.4 280.2 147 288 160 288L480 288C492.9 288 504.6 280.2 509.6 268.2C514.6 256.2 511.8 242.5 502.7 233.3L342.7 73.3C330.2 60.8 309.9 60.8 297.4 73.3L137.4 233.3C128.2 242.5 125.5 256.2 130.5 268.2zM130.4 371.7C125.4 383.7 128.2 397.4 137.3 406.6L297.3 566.6C309.8 579.1 330.1 579.1 342.6 566.6L502.6 406.6C511.8 397.4 514.5 383.7 509.5 371.7C504.5 359.7 492.9 352 480 352L160 352C147.1 352 135.4 359.8 130.4 371.8z"/></svg>
          </div>

      </div>

      <div>
        <label className="font-product block font-bold mb-2 ">Do you want to activate Leave Recall for this plan ?</label>

        <select className="font-product w-[643px] h-[50px] rounded-md border p-4 text-[#494949] bg-[#E3EDF9] border border-gray-400">
            <option value="">Select option from dropdown</option>
            <option value="a">a</option>
            <option value="b">b</option>
            <option value="c">c</option>
            <option value="d">d</option>
        </select>
       
      </div>

      <div className="flex">

<div className="mb-3 mt-[20px]">
<label className="font-product block font-bold mb-2">Would you like to activate leave bonus</label>
<select className="border border-gray-400 font-product w-[262px] h-[50px] rounded-md border p-4 text-[#494949] bg-[#E3EDF9]">
            <option value="">Select option from dropdown</option>
            <option value="a">a</option>
            <option value="b">b</option>
            <option value="c">c</option>
            <option value="d">d</option>
        </select>

  </div>

  <div className="mb-3 ml-[40px] mt-[20px]">
<label className="font-product block font-bold mb-2">How much percentage of leave bonus ?</label>
  <input type="text" className="font-product w-[260px] h-[50px] border border-gray-400 rounded-md border p-4 text-[#494949] bg-[#E3EDF9]" placeholder="Percentage (%)">
  
  </input>
  </div>

</div>

<div>
        <label className="font-product block font-bold mb-2 ">Select Level Allocation</label>

        <select className="font-product w-[643px] h-[50px] rounded-md border p-4 text-[#494949] bg-[#E3EDF9] border border-gray-400">
            <option value="">Senior Level</option>
            <option value="a">a</option>
            <option value="b">b</option>
            <option value="c">c</option>
            <option value="d">d</option>
        </select>
       
      </div>

      <div className="mb-5 mt-[20px]">
        <label className="font-product block font-bold mb-2 ">Reason for Recall</label>
        <input type="text" className="font-product w-[643px] h-[82px] border border-gray-400 rounded-md border p-4 text-[#494949] bg-[#E3EDF9]"></input>
      </div>
      

      <button className="bg-[#3F861E] font-bold font-product tet-xl rounded-xl text-white w-[643px] h-[50px]">Create</button>

    </form>

    </div>
    </div>
  );
}
