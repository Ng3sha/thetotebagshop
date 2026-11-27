// import React from 'react'
import { PiShoppingCartSimpleBold } from "react-icons/pi";
import Button from "./Button";
import { PiTrademarkRegistered } from "react-icons/pi";
import { NavLink } from "react-router";
import Dropdown from "./Dropdown"



export default function Nav() {
  return (
    <>
    <nav className="" aria-label="Main navigation">
      <div className="mx-auto flex h-21.25 max-w-329.5 items-center justify-between">
        <div className="flex items-center gap-8 lg:w-1/3">
          <ul className="hidden items-center gap-7 lg:flex">
            <li className="group relative">
              <NavLink to="/" className="border-black hover:border-b-2 block text-[18px] font-normal uppercase tracking-[0.12em] text-[#001414] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-900">
              Home
              </NavLink>
            </li>
            
            <li>
              <NavLink
                to="/Shop"
                className="border-black hover:border-b-2 block text-[18px] font-normal uppercase tracking-[0.12em] text-[#001414] transition-all duration-300 hover:text-stone-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-900"
              >
                SHOP
              </NavLink>
            </li>
          </ul>
        </div>
        <div>        
          <div className="relative flex">
            <p className="block font-mono text-[36px]">thetotebagshop</p>
            <PiTrademarkRegistered className="w-6 h-6"/>
          </div>
        </div>
        <div className="flex items-center justify-end gap-1 lg:w-1/3">
          <Dropdown        
          />      
          <div className="relative">
            <Button
              type={"button"}
              className="relative rounded-md p-2.5 text-stone-700 transition-colors duration-200 hover:bg-stone-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-900"
              icon = {<PiShoppingCartSimpleBold className="w-9 h-9"/>}
            />
              <span id="cartcount" className="absolute right-1 top-1 flex h-3 w-3 items-center justify-center rounded-full bg-black text-[6px] font-medium text-white">
                0
              </span>
          </div>
        </div>
      </div> 
    </nav>  
</>

  )
}
