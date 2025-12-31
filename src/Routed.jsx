import Content1 from "./pages/Content1";
import Content2 from "./pages/Content2";
import Content3 from "./pages/Content3";
import Content4 from "./pages/Content4";
import Content5 from "./pages/Content5";
import Content6 from "./pages/Content6";
import Content7 from "./pages/Content7";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
export default function App(){
  return(
    <div className="overflow-hidden">
      <Content1/>
      <Content2/>
      <Content3/>
      <Content4/>
      <Content5/>
      <Content6/>
      <Content7/>
      <Login/>
      <Profile/>
    </div>
  )
}