import { useState,useEffect } from "react"
import axios from "axios";
export default function Profile(){
    const[isEditable,setIsEditable]=useState(true);
    const [Profile, setProfile] = useState({
    name: "",
    email: "",
    phone_num: "",
    emergency_phone_num: "",
    address: "",
    role: "",
    team: "",
  });

  const token = localStorage.getItem("token");
  const userId = 1;


  const getProfile = async () => {
    console.log("Fetching profile...");
    try {
      const res = await axios.get(`http://13.60.180.240/api/api/getmyprofile/${userId}`, 
        {
        headers: {
             Authorization: `Bearer ${token}` 
            },
      }
    );
      
console.log("Profile fetched:", res.data.data);
      setProfile({
        name: res.data.data.name || "",
        email: res.data.data.email || "",
        phone_num: res.data.data.phone_num || "",
        emergency_phone_num: res.data.data.emergency_phone_num || "",
        address: res.data.data.address || "",
        role: res.data.data.role.name || "",
        team: res.data.data.team || "",
      });
    } catch (err) {
      console.log("Error fetching profile", err);
      // alert("Network error while fetching profile");
    }
  };



  
  const saveProfile = async (e) => {
     e.preventDefault();
    console.log("Saving profile...",Profile);
    
    try {
      const res = await axios.put(
        `http://13.60.180.240/api/api/users/${userId}`,
        Profile,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      console.log("Profile updated:", res.data);
      // alert("Profile updated successfully!");
      setIsEditable(false);
    } catch (err) {
      console.log("Error updating profile", err);
      // alert("Network error while updating profile");
    }
  };


//  const deleteproject = async () => {
//     console.log("Saving profile...");
//     const userId = "104";
//     try {
//       const res = await axios.delete(
//         `http://13.60.180.240/api/api/projects/${userId}`,
//         // profile,
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       console.log("Profile updated:", res.data);
//       // alert("Profile updated successfully!");
//       setIsEditable(false);
//     } catch (err) {
//       console.log("Error updating profile", err);
//       // alert("Network error while updating profile");
//     }
  // };


  useEffect(() => {
    getProfile();
    //deleteproject();
  }, []);



const handleChange = (e) => {
  const { name, value } = e.target;
  if (isEditable) {
    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));
  }
};

    return(
        <div>
            <form className="shadow-xl rounded-md bg-white w-[1200px] h-[700px] mt-[220px] ml-[620px]">
<h1 className="font-product text-4xl font-bold w-[1200px] bg-blue-200 h-[90px] text-center">Profile
    <p className="text-xl font-medium mt-2 text-gray-600">View or edit your personal information</p>


    <button type="button" onClick={()=>setIsEditable(!isEditable)} className="font-product -mt-[60px] ml-[1000px] p-2 text-xl text-white absolute bg-blue-600 w-[90px] h-[50px] rounded-lg flex items-center justify-center gap-2">


        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className=" w-[20px]" fill="white"><path d="M416.9 85.2L372 130.1L509.9 268L554.8 223.1C568.4 209.6 576 191.2 576 172C576 152.8 568.4 134.4 554.8 120.9L519.1 85.2C505.6 71.6 487.2 64 468 64C448.8 64 430.4 71.6 416.9 85.2zM338.1 164L122.9 379.1C112.2 389.8 104.4 403.2 100.3 417.8L64.9 545.6C62.6 553.9 64.9 562.9 71.1 569C77.3 575.1 86.2 577.5 94.5 575.2L222.3 539.7C236.9 535.6 250.2 527.9 261 517.1L476 301.9L338.1 164z"/></svg>
        {isEditable ? "Cancel" : "Edit"}
        

    </button>
</h1>

<div className="flex">
    <div className="mb-4 mt-6 ml-[100px]">
        <label className="block font-product text-lg mb-3">Full Name </label>
        <input type="text" disabled={!isEditable} readOnly={!isEditable} name="name" value={Profile.name}  onChange={handleChange} className={`border border-gray-400 p-2 w-[400px] rounded-md ${
                isEditable ? "bg-white" : "bg-gray-100 cursor-not-allowed"} ` }></input>
    </div>


     <div className="mb-4 mt-6 ml-[200px]">
        <label className="block font-product text-lg mb-3">Email Address </label>
        <input type="email" disabled={!isEditable} readOnly={!isEditable} name="email" value={Profile.email} className={`border border-gray-400 p-2 w-[400px] rounded-md ${
                isEditable ? "bg-white" : "bg-gray-100 cursor-not-allowed"}`} onChange={handleChange}></input>
    </div>

</div>


<div className="flex">
    <div className="mb-4 mt-6 ml-[100px]">
        <label className="block font-product text-lg mb-3">Phone Number </label>
        <input type="tel" disabled={!isEditable} readOnly={!isEditable} name="phone_num" value={Profile.phone_num} className={`border border-gray-400 p-2 w-[400px] rounded-md ${
                isEditable ? "bg-white" : "bg-gray-100 cursor-not-allowed"}`} onChange={handleChange}></input>
    </div>


     <div className="mb-4 mt-6 ml-[200px]">
        <label className="block font-product text-lg mb-3">Emergency Contact</label>
        <input type="tel" disabled={!isEditable} readOnly={!isEditable} name="emergency_phone_num" value={Profile.emergency_phone_num} className={`border border-gray-400 p-2 w-[400px] rounded-md ${
                isEditable ? "bg-white" : "bg-gray-100 cursor-not-allowed"}`} onChange={handleChange}></input>
    </div>

</div>

<div className="mb-4 mt-6 ml-[100px]">
    <label className="block font-product text-lg mb-3">Address</label>
    <input type="text" disabled={!isEditable} readOnly={!isEditable}  name="address" value={Profile.address} className={`border border-gray-400 p-2 w-[1000px] h-[100px] rounded-md ${
                isEditable ? "bg-white" : "bg-gray-100 cursor-not-allowed"}`} onChange={handleChange}></input>

</div>



<div className="flex">
    <div className="mb-4 mt-6 ml-[100px]">
        <label className="block font-product text-lg mb-3">Role</label>
        <input type="text" disabled={!isEditable} readOnly={!isEditable} name="role" value={Profile.role} className={`border border-gray-400 p-2 w-[400px] rounded-md ${
                isEditable ? "bg-white" : "bg-gray-100 cursor-not-allowed"}`} onChange={handleChange}></input>
    </div>


     <div className="mb-4 mt-6 ml-[200px]">
        <label className="block font-product text-lg mb-3">Team</label>
        <input type="text" disabled={!isEditable} readOnly={!isEditable} name="team" className={`border border-gray-400 p-2 w-[400px] rounded-md ${
                isEditable ? "bg-white" : "bg-gray-100 cursor-not-allowed"}`} onChange={handleChange}></input>
    </div>

</div>
{isEditable &&(
  <div className="flex justify-center">
    <button type="button" onClick={saveProfile}  className="font-product relative text-xl text-white absolute bg-blue-600 w-[90px] h-[50px] rounded-lg flex items-center justify-center gap-2"> Save</button>
    </div>

    )}

            </form>
            
        </div>
    )
}    