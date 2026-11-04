// import React from 'react'
import { GoStarFill } from "react-icons/go";
import { FaRegStar } from "react-icons/fa";
import { IoCheckmarkCircleOutline } from "react-icons/io5";
import { GiScooter } from "react-icons/gi";
import preview from "../assets/available-stock7.jpeg";
import Button from "./Button";
import { FaPlus } from "react-icons/fa6";
import { FaMinus } from "react-icons/fa";
import { IoIosArrowDown } from "react-icons/io";

export default function YourCart() {
  return (
    <>
  {/* Tailwind CDN (for quick demo). For production, build with Tailwind CLI/PostCSS */}
  <style
    dangerouslySetInnerHTML={{
      __html:
        "\n    /* small extras */\n    .glass { background: rgba(255,255,255,0.6); backdrop-filter: blur(6px); }\n    .price-shadow{ text-shadow: 0 1px 0 rgba(0,0,0,0.03); }\n  "
    }}
  />
  <main className="max-w-329.5 mx-auto  lg:p-0 p-1 flex flex-col gap-12">
    {/* Breadcrumb / Header */}
    <nav className="text-sm text-gray-500 mb-6" aria-label="Breadcrumb">
      <ol className="flex flex-col gap-2">
        <li>
          <a href="#" className="hover:underline text-[#001616] text-[40px] font-semibold">
            Your Cart
          </a>
        </li>
        <li className="text-gray-700">Review and manage the items in your shopping cart.</li>
      </ol>
    </nav>
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
      {/* LEFT: Images */}
      <div className="flex flex-col gap-8">
        <div className=" bg-contain bg-center max-w-161 max-h-150" style={{ backgroundImage: `url(${preview})` }}>   
          <img className="h-140" src="../assets/available-stock7.jpeg" alt="" />    
        </div>
        <div className="flex flex-col gap-4 items-center">
          <div className="flex gap-6">
            <div className="flex flex-col items-center">
              <img className="w-31.25 h-31.25" src="/src/assets/available-stock7.jpeg" alt="colours" />
              <p className="text-[20px]">WHITE</p>
            </div>
            <div className="flex flex-col items-center">
              <img className="w-31.25 h-31.25" src="/src/assets/available-stock7.jpeg" alt="colours" />
              <p className="text-[20px]">BLACK</p>
            </div>
            <div className="flex flex-col items-center">
              <img className="w-31.25 h-31.25" src="/src/assets/available-stock7.jpeg" alt="colours" />
              <p className="text-[20px]">GREY</p>
            </div>
          </div>
          <div className="flex flex-col gap-2 items-center">
            <div className="flex bg-white gap-6 border border-[#E0E7E7] p-3 font-[18px]">
              <span className="flex items-center gap-1">
                <IoCheckmarkCircleOutline className="w-5.5 h-5.5" />
                <p>Zip</p>
              </span>
              <span className="flex items-center gap-1">
                <IoCheckmarkCircleOutline  className="w-5.5 h-5.5"/>
                <p>Button</p>
              </span>
              <span className="flex items-center gap-1">
                <IoCheckmarkCircleOutline  className="w-5.5 h-5.5"/>
                <p>Zip or Button</p>
              </span>
              <span className="flex items-center gap-1">
                <IoCheckmarkCircleOutline className="w-5.5 h-5.5" />
                <p>none</p>
              </span>
            </div>
            <p className="text-[#4E5050]">Zip cost N1,000.00 extra while button cost N500.00</p>
          </div>
        </div>
      </div>
      {/* RIGHT: Product Info */}
      <aside className="flex flex-col gap-6">
        <div className=" flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <h1 className="text-[16px] lg:text-[18px] text-[#001616] font-extrabold leading-tight">
            Products
            </h1>
            <span className="bg-[#EBF7F7] w-[256px] rounded  flex items-center gap-3.5 border border-gray-200 px-4 py-2">
              <GiScooter className="w-8 h-8"/>
              <p>Delivery fee</p>
              <span className="bg-[#001414] px-3.75 py-1.25 text-white rounded-md">1500</span>
            </span>
          </div>
          <div className=" flex flex-col gap-4">
            <p className="text-[32px] " >Cream colored totebag</p>
            <div className="flex gap-1">
              <span className="bg-black w-10 h-10 flex justify-center items-center rounded-lg"><GoStarFill fill="#DBB800" size={27}/></span>
              <span className="bg-black w-10 h-10 flex justify-center items-center rounded-lg"><GoStarFill fill="#DBB800" size={27}/></span>
              <span className="bg-black w-10 h-10 flex justify-center items-center rounded-lg"><GoStarFill fill="#DBB800" size={27}/></span>
              <span className="bg-black w-10 h-10 flex justify-center items-center rounded-lg"><GoStarFill fill="#DBB800" size={27}/></span>
              <span className="bg-black w-10 h-10 flex justify-center items-center rounded-lg"><FaRegStar fill="#DBB800" size={27}/></span>
              <span className="bg-white w-10 h-10 flex justify-center items-center rounded-lg font-semibold text-2xl border border-[#B0B0B0]">2.4</span>
            </div>
          </div>
          {/* Price & Quantity */}
          <div className="flex items-center gap-4 py-4">
            <div className="flex gap-3 items-center">
              <p className="font-semibold text[20px] font-Raleway">Price:</p>
              <p className="font-bold text-2xl font-Montserrat border border-gray-100 px-3 py-2 rounded"><span className="line-through">N</span>4,000</p>
            </div>
            <span className=" bg-[#D4D4D4] h-13.25 w-1 rounded-2xl flex flex-col"></span>
            <div className="flex gap-3 items-center">
              <p className="font-semibold text[20px] font-Raleway">Quantity:</p>
              <div className="font-bold text-2xl font-Montserrat border border-gray-100 px-3 py-2 rounded flex items-center gap-1.25">
                <Button 
                icon={<FaPlus className="w-6 h-6 cursor-pointer"/>}
                />
                <span className="bg-white font-ubuntu text-[18px] font-medium rounded-md border border-[#DFDDDC] py-1.5 px-3.75">1</span>
                <Button 
                icon={<FaMinus className="w-6 h-6 cursor-pointer"/>}
                />
              </div>  
            </div>
          </div>
            <p className="text-[#4E5050] text-[18px]">The Cream-Colored Totebag is a blend of elegance and functionality. Crafted from luxurious fabric, its spacious interior accommodates daily essentials. Lig..</p>
        </div>
        <div className="flex flex-col gap-4">
          <Button 
          className="border border-gray-500 px-45.75 py-5 rounded-md  text-2xl font-semibold max-w-122.5"
          btnname={"Buy Now"}
          />
          <Button 
          className="bg-black text-white text-2xl font-semibold border border-gray-500 px-40.75 py-5 rounded-md max-w-122.5"
          btnname={"Add to cart"}
          />
        </div>
        <div className="border border-[#00807F] text-[28px] text-[#005A59] font-semibold w-full p-6 rounded-md flex justify-between items-center bg-[#E0E7E7]">
          <p>Select your country</p>
          <IoIosArrowDown className="w-6 text-black"/>
        </div>
      </aside>
    </section>
    {/* Description */}
    <section>
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-semibold">Description</h2>
        <p className="text-[#4E5050] text-[20px] tracking-wide">The Cream-Colored Totebag is a blend of elegance and functionality. Crafted from luxurious fabric, its spacious interior accommodates daily essentials. Lightweight and stylish, it's perfect for any occasion, offering comfort and sophistication. The tote features sturdy, reinforced handles for added durability, ensuring it can carry heavier items without compromising on style. Inside, multiple pockets provide organized storage, making it easy to find your keys, phone, or wallet. The classic cream color pairs effortlessly with any outfit, making it a versatile accessory for both casual and formal settings. Whether you're heading to work, running errands, or enjoying a night out, this tote bag elevates your look while providing practical storage solutions.</p>
      </div>
    </section>
  </main>
</>

  )
}
