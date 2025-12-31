import { FaAlignLeft} from "react-icons/fa";
 
import { FaBookOpen} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function Content2(){
  const navigate=useNavigate();

    return(
        <div className="bg-[#e3edf9] w-[1900px] h-[1090px]">
            <div className="flex p-6">
                <FaAlignLeft size={52} className="mt-[50px]"/>
           
            <select className="rounded-l-lg bg-[#253d90] text-xl text-white font-product w-[216px] h-[70px] mt-[50px] ml-[380px]">
              <option value="a" className="text-center">All Candidates</option>
                
{/* <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="text-white w-[18px] h-[18px] ml-[180px] -mt-[22px]" fill="currentColor"><path d="M130.4 268.2C135.4 280.2 147 288 160 288L480 288C492.9 288 504.6 280.2 509.6 268.2C514.6 256.2 511.8 242.5 502.7 233.3L342.7 73.3C330.2 60.8 309.9 60.8 297.4 73.3L137.4 233.3C128.2 242.5 125.5 256.2 130.5 268.2zM130.4 371.7C125.4 383.7 128.2 397.4 137.3 406.6L297.3 566.6C309.8 579.1 330.1 579.1 342.6 566.6L502.6 406.6C511.8 397.4 514.5 383.7 509.5 371.7C504.5 359.7 492.9 352 480 352L160 352C147.1 352 135.4 359.8 130.4 371.8z"/></svg> */}
            </select>

            <button className="rounded-r-lg bg-[#ffffff] text-xl text-gray-500 text-left p-6 w-[505px] h-[70px] mt-[50px] font-product">Search...
                
 
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="w-[32px] h-[32px] ml-[420px] text-[#c4c4c4] -mt-[30px]" fill="currentColor"><path d="M480 272C480 317.9 465.1 360.3 440 394.7L566.6 521.4C579.1 533.9 579.1 554.2 566.6 566.7C554.1 579.2 533.8 579.2 521.3 566.7L394.7 440C360.3 465.1 317.9 480 272 480C157.1 480 64 386.9 64 272C64 157.1 157.1 64 272 64C386.9 64 480 157.1 480 272zM272 416C351.5 416 416 351.5 416 272C416 192.5 351.5 128 272 128C192.5 128 128 192.5 128 272C128 351.5 192.5 416 272 416z"/></svg>
            </button>


                                <svg
                        xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="#253d90"
  
  className="h-[55px] w-[55px] ml-[300px] mt-[55px]"
  aria-hidden="true"
>
  <circle cx="12" cy="12" r="10" fill="#253d90"
  stroke="none"
  strokeWidth="2"
  strokeLinecap="round"
  strokeLinejoin="round" />
</svg>

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="w-[28px] h-[28px] mt-[69px] -ml-[42px]" fill="white"><path d="M320 64C302.3 64 288 78.3 288 96L288 99.2C215 114 160 178.6 160 256L160 277.7C160 325.8 143.6 372.5 113.6 410.1L103.8 422.3C98.7 428.6 96 436.4 96 444.5C96 464.1 111.9 480 131.5 480L508.4 480C528 480 543.9 464.1 543.9 444.5C543.9 436.4 541.2 428.6 536.1 422.3L526.3 410.1C496.4 372.5 480 325.8 480 277.7L480 256C480 178.6 425 114 352 99.2L352 96C352 78.3 337.7 64 320 64zM258 528C265.1 555.6 290.2 576 320 576C349.8 576 374.9 555.6 382 528L258 528z"/></svg>


                    <svg
                        xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="red"
  
  className="h-6 w-6 mt-[55px] z-10 -ml-[6px]"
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

                                <svg
                        xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="#ffc20e"
  
  className="h-[55px] w-[55px] ml-[30px] mt-[55px]"
  aria-hidden="true"
>
  <circle cx="12" cy="12" r="10" fill="#ffc20e"
  stroke="none"
  strokeWidth="2"
  strokeLinecap="round"
  strokeLinejoin="round" />
</svg>


<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="w-[28px] h-[28px] mt-[69px] -ml-[42px]"><path d="M541.4 162.6C549 155 561.7 156.9 565.5 166.9C572.3 184.6 576 203.9 576 224C576 312.4 504.4 384 416 384C398.5 384 381.6 381.2 365.8 376L178.9 562.9C150.8 591 105.2 591 77.1 562.9C49 534.8 49 489.2 77.1 461.1L264 274.2C258.8 258.4 256 241.6 256 224C256 135.6 327.6 64 416 64C436.1 64 455.4 67.7 473.1 74.5C483.1 78.3 484.9 91 477.4 98.6L388.7 187.3C385.7 190.3 384 194.4 384 198.6L384 240C384 248.8 391.2 256 400 256L441.4 256C445.6 256 449.7 254.3 452.7 251.3L541.4 162.6z"/></svg>


  <svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="#3f861e"
  
  className="h-[55px] w-[55px] ml-[40px] mt-[55px]"
  aria-hidden="true"
>
  <circle cx="12" cy="12" r="10" fill="#3f861e"
  stroke="none"
  strokeWidth="2"
  strokeLinecap="round"
  strokeLinejoin="round" />
</svg>


<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="w-[28px] h-[28px] mt-[69px] -ml-[42px]" fill="white"><path d="M112 128C85.5 128 64 149.5 64 176C64 191.1 71.1 205.3 83.2 214.4L291.2 370.4C308.3 383.2 331.7 383.2 348.8 370.4L556.8 214.4C568.9 205.3 576 191.1 576 176C576 149.5 554.5 128 528 128L112 128zM64 260L64 448C64 483.3 92.7 512 128 512L512 512C547.3 512 576 483.3 576 448L576 260L377.6 408.8C343.5 434.4 296.5 434.4 262.4 408.8L64 260z"/></svg>


<svg
                        xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="red"
  
  className="h-6 w-6 mt-[55px] z-10 -ml-[6px]"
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

<FaBookOpen className="mt-[200px] -ml-[1680px]" size={35}/>
<p className="text-xl font-bold mt-[202px] ml-[17px] font-product">Leave Management</p>

<button className="bg-[#253d90] w-[290px] h-[70px] rounded-xl mt-[280px] -ml-[237px] text-white font-product font-bold text-lg hover:bg-[#ffc20e] hover:text-black transition"  onClick={()=>{
  navigate("/Content6")
}}>Leave Settings</button>

<button className="bg-[#253d90] w-[290px] h-[70px] rounded-xl mt-[280px] ml-[187px] text-white font-product font-bold text-lg hover:bg-[#ffc20e] hover:text-black transition"  onClick={()=>{
  navigate("/Content5")
}}>Leave Recall</button>

<button className="bg-[#253d90] w-[290px] h-[70px] rounded-xl mt-[280px] ml-[187px] text-white font-product font-bold text-lg hover:bg-[#ffc20e] hover:text-black transition"  onClick={()=>{
  navigate("/Content4")
}}>Leave History</button>

<button className="bg-[#253d90] w-[290px] h-[70px] rounded-xl mt-[280px] ml-[187px] text-white font-product font-bold text-lg hover:bg-[#ffc20e] hover:text-black transition">Relief Officers</button>

             </div>

        </div>
    )
}