import Content1 from "./Content1"
import Content2 from "./Content2"
import r from "../pages/Rectangle.png";
import l from "../pages/leave.png";
import a from "../pages/arrow.png";
import aa from "../pages/arrows.png";
export default function Content3(){
    return(
        <div className="flex">
            <Content1/>
            <div className="flex-1">
            <Content2/>
            
            <div className="">

            <img src={r} alt="r" className="w-[1283px] h-[370px] -mt-[600px] ml-[250px]"/>
            <img src={l} alt="l" className="w-[467px] h-[366px] -mt-[370px] ml-[1000px]"/>
            <img src={a} alt="a" className="w-[210px] h-[156px] -mt-[360px] ml-[350px]"/>
            <p className="font-product text-4xl font-bold ml-[300px] mt-[40px] text-white">Manage All <span className="font-product text-[#ffc20e]">Leave Applications</span></p>
            <p className="text-white ml-[300px] mt-[20px] text-xl font-product">A relaxed employee is a performing employee.</p>
            <img src={aa} alt="aa" className="w-[210px] h-[205px] ml-[780px] -mt-[74px]"/>
            </div>

</div>
        </div>
    )
}