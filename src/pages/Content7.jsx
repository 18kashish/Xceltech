import Content5 from "./Content5";

export default function Content7() {

  return (
    <div className="relative">
    <div className="blur-sm brightness-75">
    <div>
         <Content5/>
</div>
</div>


<div className="absolute z-50">
    <form className="bg-white shadow-lg w-[729px] h-[722px] p-6 -mt-[830px] ml-[900px] rounded-3xl">
        

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="w-[57px] h-[57px]"><path d="M224.2 89C216.3 70.1 195.7 60.1 176.1 65.4L170.6 66.9C106 84.5 50.8 147.1 66.9 223.3C104 398.3 241.7 536 416.7 573.1C493 589.3 555.5 534 573.1 469.4L574.6 463.9C580 444.2 569.9 423.6 551.1 415.8L453.8 375.3C437.3 368.4 418.2 373.2 406.8 387.1L368.2 434.3C297.9 399.4 241.3 341 208.8 269.3L253 233.3C266.9 222 271.6 202.9 264.8 186.3L224.2 89z"/></svg>
      <h1 className="text-2xl mb-[20px] font-product font-bold">Leave Recall
      <p className="font-product text-gray-500 text-lg font-medium">Fill in the required details to recall this employee</p>
      </h1>
      

        <div className="mb-3">
        <label className="font-product block font-bold mb-2">Employee Name</label>
          <input type="text" className="font-product w-[623px] h-[40px] border border-gray-400 rounded-md border p-4 text-[#494949] bg-[#E3EDF9]" placeholder="aman bey"></input>
          </div>

          <div className="mb-3">
        <label className="font-product block font-bold mb-2">Department</label>
          <input type="text" className="font-product w-[623px] h-[40px] border border-gray-400 rounded-md border p-4 text-[#494949] bg-[#E3EDF9]" placeholder="Sales and Marketing">
          
          </input>
          </div>

<div className="flex">
      <div>
        <label className="font-product block font-bold mb-2 ">Start Date</label>
       <input type="date" className="font-product w-[284px] h-[40px] border border-gray-400 rounded-md border p-4 text-[#494949] bg-[#E3EDF9]" placeholder="22/04/2022"></input>
       
      </div>

      <div className="ml-[55px]">
        <label className="font-product block font-bold mb-2 ">End Date</label>
       <input type="date" className="font-product w-[284px] h-[40px] border border-gray-400 rounded-md border p-4 text-[#494949] bg-[#E3EDF9]" placeholder="22/04/2022"></input>
       
      </div>
      </div>

      <div className="flex">

<div className="mb-3 mt-[20px]">
<label className="font-product block font-bold mb-2">Days Remaining</label>
<input type="text" className="font-product w-[284px] h-[40px] border border-gray-400 rounded-md border p-4 text-[#494949] bg-[#E3EDF9]" placeholder="3"></input>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="text-white w-[18px] h-[18px] ml-[250px] -mt-[30px]" fill="black"><path d="M130.4 268.2C135.4 280.2 147 288 160 288L480 288C492.9 288 504.6 280.2 509.6 268.2C514.6 256.2 511.8 242.5 502.7 233.3L342.7 73.3C330.2 60.8 309.9 60.8 297.4 73.3L137.4 233.3C128.2 242.5 125.5 256.2 130.5 268.2zM130.4 371.7C125.4 383.7 128.2 397.4 137.3 406.6L297.3 566.6C309.8 579.1 330.1 579.1 342.6 566.6L502.6 406.6C511.8 397.4 514.5 383.7 509.5 371.7C504.5 359.7 492.9 352 480 352L160 352C147.1 352 135.4 359.8 130.4 371.8z"/></svg>

  </div>

  <div className="mb-3 mt-[20px] ml-[55px]">
<label className="font-product block font-bold mb-2">New Resumption Date</label>
  <input type="date" className="font-product w-[284px] h-[40px] border border-gray-400 rounded-md border p-4 text-[#494949] bg-[#E3EDF9]">
  
  </input>
  </div>

</div>

<div>
        <label className="font-product block font-bold mb-2 ">Relief Officer(s)</label>
        <input type="text" className="font-product w-[623px] h-[40px] border border-gray-400 rounded-md border p-4 text-[#494949] bg-[#E3EDF9]" placeholder="HR bethel"></input>
       
      </div>   

      <button className="bg-[#3F861E] font-bold font-product tet-xl rounded-xl text-white w-[290px] h-[70px] mt-[40px]">Initiate Recall</button>

      <button className="border border-red-400 border-4 ml-[45px] font-bold font-product tet-xl rounded-xl text-red-500 w-[290px] h-[70px] font-extrabold">Cancel</button>

    </form>
    </div>

</div>
    
  );
}