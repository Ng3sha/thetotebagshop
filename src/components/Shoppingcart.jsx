// import React from 'react'

import Button from "./Button";
import { GoStarFill } from "react-icons/go";
import { FaRegStar } from "react-icons/fa";
import { FaStarHalfAlt } from "react-icons/fa";
import { FaPlus } from "react-icons/fa6";
import { FaMinus } from "react-icons/fa";
import { RiDeleteBinLine } from "react-icons/ri";
import { PiSealWarning } from "react-icons/pi";
import { BiCreditCard } from "react-icons/bi";
import PaymentModal from "./Paymentmodal";

export default function Shoppingcart() {
  return (
    <div className="container  mx-auto">
      <div className="max-w-329.5 mx-auto md:px-0 px-4 flex flex-col gap-9">
        <div>
          <h1 className="text-[40px] font-semibold">Shopping Cart.</h1>
          <p className="text-[18px] text-gray-600">Effortlessly manage your purchases and checkout with ease.</p>
        </div>
        <div className="flex flex-col md:flex-row gap-4 mb-25.5">
          <div className="max-w-218.5 flex flex-col gap-12">
            <div className="flex  px-4 pt-3 pb-9  border-b border-[#BAC0C0] gap-20 items-center">
              <div className="flex gap-3">
                <img className="max-w-32 max-h-35" src="/src/assets/available-stock6.jpeg" alt="item in cart" />
                <div className="flex flex-col gap-4">
                  <div className=" flex flex-col">
                    <p className="text-[28px] font-medium " >Plane totebag</p>
                    <p>thetotebag1500</p>
                    <div className="flex gap-1">
                      <span className="bg-black w-7 h-7 flex justify-center items-center rounded-lg"><GoStarFill fill="#DBB800" size={18}/></span>
                      <span className="bg-black w-7 h-7 flex justify-center items-center rounded-lg"><GoStarFill fill="#DBB800" size={18}/></span>
                      <span className="bg-black w-7 h-7 flex justify-center items-center rounded-lg"><GoStarFill fill="#DBB800" size={18}/></span>
                      <span className="bg-black w-7 h-7 flex justify-center items-center rounded-lg"><FaStarHalfAlt fill="#DBB800" size={18}/></span>
                      <span className="bg-black w-7 h-7 flex justify-center items-center rounded-lg"><FaRegStar fill="#DBB800" size={18}/></span>
                    </div>
                  </div>
                  <div>
                    <p className="text-[#B9BFBF] text-[20px]">color: <span className="text-[#001515] text-[18px]">Cream</span></p>
                  </div>
                </div>
              </div>
              <div className="flex gap-25.5 items-center">
                <div className="flex gap-16 items-center">
                  <div className="font-bold text-2xl font-Montserrat border border-gray-100 p-1.75 rounded flex items-center gap-2.25">
                    <Button 
                    icon={<FaPlus className="w-6 h-6 cursor-pointer"/>}
                    />
                    <span className="bg-white font-ubuntu text-[18px] font-medium rounded-lg border border-[#DFDDDC] py-1.5 px-3.75">1</span>
                    <Button 
                    icon={<FaMinus className="w-6 h-6 cursor-pointer"/>}
                    />
                  </div> 
                  <p className="font-bold text-[26px] font-Montserrat"><span className="line-through">N</span>4,000</p>
                </div>
                <div className="p-2.5 bg-black">
                  <RiDeleteBinLine className="text-white w-7 h-7"/>
                </div>
              </div>
            </div>
            <div className="flex  px-4 pt-3 pb-9 border-b border-[#BAC0C0] gap-20 items-center">
              <div className="flex gap-3">
                <img className="max-w-32 max-h-35" src="/src/assets/available-stock6.jpeg" alt="item in cart" />
                <div className="flex flex-col gap-4">
                  <div className=" flex flex-col">
                    <p className="text-[28px] font-medium " >Plane totebag</p>
                    <p>thetotebag1500</p>
                    <div className="flex gap-1">
                      <span className="bg-black w-7 h-7 flex justify-center items-center rounded-lg"><GoStarFill fill="#DBB800" size={18}/></span>
                      <span className="bg-black w-7 h-7 flex justify-center items-center rounded-lg"><GoStarFill fill="#DBB800" size={18}/></span>
                      <span className="bg-black w-7 h-7 flex justify-center items-center rounded-lg"><GoStarFill fill="#DBB800" size={18}/></span>
                      <span className="bg-black w-7 h-7 flex justify-center items-center rounded-lg"><FaStarHalfAlt fill="#DBB800" size={18}/></span>
                      <span className="bg-black w-7 h-7 flex justify-center items-center rounded-lg"><FaRegStar fill="#DBB800" size={18}/></span>
                    </div>
                  </div>
                  <div>
                    <p className="text-[#B9BFBF] text-[20px]">color: <span className="text-[#001515] text-[18px]">Cream</span></p>
                  </div>
                </div>
              </div>
              <div className="flex gap-25.5 items-center">
                <div className="flex gap-16 items-center">
                  <div className="font-bold text-2xl font-Montserrat border border-gray-100 p-1.75 rounded flex items-center gap-2.25">
                    <Button 
                    icon={<FaPlus className="w-6 h-6 cursor-pointer"/>}
                    />
                    <span className="bg-white font-ubuntu text-[18px] font-medium rounded-lg border border-[#DFDDDC] py-1.5 px-3.75">1</span>
                    <Button 
                    icon={<FaMinus className="w-6 h-6 cursor-pointer"/>}
                    />
                  </div> 
                  <p className="font-bold text-[26px] font-Montserrat"><span className="line-through">N</span>4,000</p>
                </div>
                <div className="p-2.5 bg-black">
                  <RiDeleteBinLine className="text-white w-7 h-7"/>
                </div>
              </div>
            </div>
            <div className="flex  px-4 pt-3 pb-9 border-b border-[#BAC0C0] gap-20 items-center">
              <div className="flex gap-3">
                <img className="max-w-32 max-h-35" src="/src/assets/available-stock6.jpeg" alt="item in cart" />
                <div className="flex flex-col gap-4">
                  <div className=" flex flex-col">
                    <p className="text-[28px] font-medium " >Plane totebag</p>
                    <p>thetotebag1500</p>
                    <div className="flex gap-1">
                      <span className="bg-black w-7 h-7 flex justify-center items-center rounded-lg"><GoStarFill fill="#DBB800" size={18}/></span>
                      <span className="bg-black w-7 h-7 flex justify-center items-center rounded-lg"><GoStarFill fill="#DBB800" size={18}/></span>
                      <span className="bg-black w-7 h-7 flex justify-center items-center rounded-lg"><GoStarFill fill="#DBB800" size={18}/></span>
                      <span className="bg-black w-7 h-7 flex justify-center items-center rounded-lg"><FaStarHalfAlt fill="#DBB800" size={18}/></span>
                      <span className="bg-black w-7 h-7 flex justify-center items-center rounded-lg"><FaRegStar fill="#DBB800" size={18}/></span>
                    </div>
                  </div>
                  <div>
                    <p className="text-[#B9BFBF] text-[20px]">color: <span className="text-[#001515] text-[18px]">Cream</span></p>
                  </div>
                </div>
              </div>
              <div className="flex gap-25.5 items-center">
                <div className="flex gap-16 items-center">
                  <div className="font-bold text-2xl font-Montserrat border border-gray-100 p-1.75 rounded flex items-center gap-2.25">
                    <Button 
                    icon={<FaPlus className="w-6 h-6 cursor-pointer"/>}
                    />
                    <span className="bg-white font-ubuntu text-[18px] font-medium rounded-lg border border-[#DFDDDC] py-1.5 px-3.75">1</span>
                    <Button 
                    icon={<FaMinus className="w-6 h-6 cursor-pointer"/>}
                    />
                  </div> 
                  <p className="font-bold text-[26px] font-Montserrat"><span className="line-through">N</span>4,000</p>
                </div>
                <div className="p-2.5 bg-black">
                  <RiDeleteBinLine className="text-white w-7 h-7"/>
                </div>
              </div>
            </div>
            <div className="flex  px-4 pt-3 pb-9  gap-20 items-center">
              <div className="flex gap-3">
                <img className="max-w-32 max-h-35" src="/src/assets/available-stock6.jpeg" alt="item in cart" />
                <div className="flex flex-col gap-4">
                  <div className=" flex flex-col">
                    <p className="text-[28px] font-medium " >Plane totebag</p>
                    <p>thetotebag1500</p>
                    <div className="flex gap-1">
                      <span className="bg-black w-7 h-7 flex justify-center items-center rounded-lg"><GoStarFill fill="#DBB800" size={18}/></span>
                      <span className="bg-black w-7 h-7 flex justify-center items-center rounded-lg"><GoStarFill fill="#DBB800" size={18}/></span>
                      <span className="bg-black w-7 h-7 flex justify-center items-center rounded-lg"><GoStarFill fill="#DBB800" size={18}/></span>
                      <span className="bg-black w-7 h-7 flex justify-center items-center rounded-lg"><FaStarHalfAlt fill="#DBB800" size={18}/></span>
                      <span className="bg-black w-7 h-7 flex justify-center items-center rounded-lg"><FaRegStar fill="#DBB800" size={18}/></span>
                    </div>
                  </div>
                  <div>
                    <p className="text-[#B9BFBF] text-[20px]">color: <span className="text-[#001515] text-[18px]">Cream</span></p>
                  </div>
                </div>
              </div>
              <div className="flex gap-25.5 items-center">
                <div className="flex gap-16 items-center">
                  <div className="font-bold text-2xl font-Montserrat border border-gray-100 p-1.75 rounded flex items-center gap-2.25">
                    <Button 
                    icon={<FaPlus className="w-6 h-6 cursor-pointer"/>}
                    />
                    <span className="bg-white font-ubuntu text-[18px] font-medium rounded-lg border border-[#DFDDDC] py-1.5 px-3.75">1</span>
                    <Button 
                    icon={<FaMinus className="w-6 h-6 cursor-pointer"/>}
                    />
                  </div> 
                  <p className="font-bold text-[26px] font-Montserrat"><span className="line-through">N</span>4,000</p>
                </div>
                <div className="p-2.5 bg-black">
                  <RiDeleteBinLine className="text-white w-7 h-7"/>
                </div>
              </div>
            </div>
          </div>
          <div className="w-full flex flex-col gap-5.5">
            <div className="bg-[#E0E7E71A] rounded-lg py-12 pl-4.25 pr-9.25 flex flex-col gap-6">
              <h2 className="text-2xl font-bold font-Raleway">Order Summary</h2>
              <div className="flex flex-col gap-9.25">
                <div className="flex flex-col gap-6">
                  <div className="flex justify-between">
                    <span className="text-[18px] text-[#4E5050] font-Montserrat">Subtotal</span>
                    <p className="text-[18px] font-bold text-black"><span className="line-through">N</span>4,500.00</p>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[18px] text-[#4E5050] font-Montserrat">Delivery</span>
                    <p className="text-[18px] font-bold text-black"><span className="line-through">N</span>1,000.00</p>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[18px] text-[#4E5050] font-Montserrat">Zip</span>
                    <p className="text-[18px] font-bold text-black"><span className="line-through">N</span>1,500.00</p>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[18px] text-[#4E5050] font-Montserrat">Front & Back Designs</span>
                    <p className="text-[18px] font-bold text-black"><span className="line-through">N</span>1,000.00</p>
                  </div>
                </div>
                <div className="flex justify-between border-b border-t border-[#E0E7E7] pt-6 pb-6">
                  <span className="font-bold text-2xl">Total</span>
                  <p className="text-[18px] font-bold text-black"><span className="line-through">N</span>7,500.00</p>
                </div>
              </div>
              <div className="bg-[#FAFFFF] border border-[#DFDDDC] rounded-lg w-full flex gap-1 px-2 py-1">
                <PiSealWarning color="#939898" size={24}/>
                <p className="text-base">Please your totebag will be delivered in three to five working days.  </p>
              </div>
            </div>
            <a href="#paymentModal" className="w-full">
              <Button 
              className="bg-[#001616] py-3 pl-3 w-full rounded-lg text-white text-start flex gap-2.5 items-center hover:bg-cyan-950 transition duration-700"
              btnname={"Payment optoins"}
              icon={<BiCreditCard />}
              />
            </a>
            <PaymentModal />
          </div>
        </div>
      </div>
    </div>

  )
}
