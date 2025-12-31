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

  // useEffect(() => {
  //   // Replace this with actual API calls if you have a token
  //   const mockClients = [
  //     { id: 1, name: "Client A", client_type: "Type 1" },
  //     { id: 2, name: "Client B", client_type: "Type 2" },
  //     { id: 3, name: "Client C", client_type: "Type 3" },
  //   ];

  //   const mockRoles = [
  //     { id: 1, name: "Developer" },
  //     { id: 2, name: "Manager" },
  //     { id: 3, name: "Designer" },
  //   ];

  //   const mockActivities = [
  //     { id: 1, name: "Activity 1" },
  //     { id: 2, name: "Activity 2" },
  //     { id: 3, name: "Activity 3" },
  //   ];

  //   setClients(mockClients);
  //   setRoles(mockRoles);
  //   setSs(mockActivities);
  // }, []);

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
      
      <h1 className="text-4xl mb-6 font-product font-bold flex">Ongoing Leave Applications</h1>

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
         <button className="bg-[#FF0000] text-white font-product w-[154px] h-[45px] rounded-lg font-bold">Recall</button>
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
