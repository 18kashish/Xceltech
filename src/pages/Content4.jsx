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
        // alert(`network error`);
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

    <div className="p-10 ml-[300px] w-[1283px] h-[409px] -mt-[600px] bg-white shadow-lg rounded-3xl overflow-y-auto">
        
      <h1 className="text-4xl mb-6 font-product font-bold flex">Leave History
      
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="w-[25px] h-[25px] ml-[650px] mt-[10px]"><path d="M96 128C83.1 128 71.4 135.8 66.4 147.8C61.4 159.8 64.2 173.5 73.4 182.6L256 365.3L256 480C256 488.5 259.4 496.6 265.4 502.6L329.4 566.6C338.6 575.8 352.3 578.5 364.3 573.5C376.3 568.5 384 556.9 384 544L384 365.3L566.6 182.7C575.8 173.5 578.5 159.8 573.5 147.8C568.5 135.8 556.9 128 544 128L96 128z"/></svg>

<button className="text-white font-product text-lg bg-[#3F861E] w-[158px] h-[56px] rounded-xl ml-[40px] font-bold">Export 
 

 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="w-[14px] h-[14px] -mt-[18px] ml-[120px]" fill="currentColor"><path d="M320 64C178.6 64 64 178.6 64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64zM199 305C189.6 295.6 189.6 280.4 199 271.1C208.4 261.8 223.6 261.7 232.9 271.1L319.9 358.1L406.9 271.1C416.3 261.7 431.5 261.7 440.8 271.1C450.1 280.5 450.2 295.7 440.8 305L337 409C327.6 418.4 312.4 418.4 303.1 409L199 305z"/></svg></button></h1>
 
      <table className="table-auto border-collapse w-full">
        <thead>
          <tr className="bg-[#E3EDF9] text-xl text-left font-product">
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
    </div>
    </div>
  );
}
