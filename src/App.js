import {BrowserRouter,Routes,Route} from "react-router-dom";
import { useEffect,useState } from "react";
import Content1 from "./pages/Content1";
import Content2 from "./pages/Content2";
import Content3 from "./pages/Content3";
import Content4 from "./pages/Content4";
import Content5 from "./pages/Content5";
import Content6 from "./pages/Content6";
import Content7 from "./pages/Content7";
import Login from "./pages/Login";
import Profile from "./pages/Profile";

// import { useNavigate } from 'react-router-dom';
import { Navigate } from "react-router-dom";
import Redirect from "./pages/Redirect";

export default function App(){
  const[valid,setValid]=useState('');
    
        // const navigate=useNavigate();

useEffect(() => {
const token=localStorage.getItem("token");
setValid(token);
console.log("tokeennn",token);
console.log("1");
if(!valid){
  console.log("2");
 <Navigate to={`/login`} />
}

}, [])

  return(
    <div className="">
      
    <BrowserRouter>
    <Routes>
      
<Route path="/Login" element={<Redirect/>}></Route>
{valid && ( 
  <>
      <Route path="/Content1" element={<Content1/>}></Route>
      <Route path="/Content2" element={<Content2/>}></Route>
      <Route path="/Content3" element={<Content3/>}></Route>
      <Route path="/Content4" element={<Content4/>}></Route>
      <Route path="/Content5" element={<Content5/>}></Route>
      <Route path="/Content6" element={<Content6/>}></Route>
      <Route path="/Content7" element={<Content7/>}></Route>
      <Route path="/Profile" element={<Profile/>}></Route>
      
      </>
     )} 

    </Routes>
    </BrowserRouter>
 
    </div>
  )
}