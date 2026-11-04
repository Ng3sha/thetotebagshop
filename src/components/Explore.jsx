// import React from 'react'

import explore from "../assets/explore.jpg";
import Button from "./Button";
import branded from "../assets/branded.jpeg";
import officewear  from "../assets/officewear.jpg";

function Explore() {
  return (
    <section className="max-w-7xl mx-auto px-5 my-10 grid grid-cols-1 md:grid-cols-2 gap-5">
      <div>
        <div
          className="max-w-153.75 h-155 rounded-3xl bg-cover bg-center relative overflow-hidden"
          style={{ backgroundImage: `url(${explore})` }}>
          <div className="max-w-95 z-10 absolute p-5 bottom-15 flex flex-col gap-4">
            <div>
              <p className="font-medium text-2xl font-Raleway text-[#FFFFFF]">
                Explore the totebag fashion
              </p>
              <p className="font-Raleway text-sm text-[#FFFFFF] mt-2">
                Totes are reliable carriage that adds to the details of your dress
                fashion with contradicting your fashion sense.
              </p>
            </div>
            <Button 
                  className="w-45.25 h-20 justify-center bg-white  text-black flex items-center gap-2.5 rounded-[30px] text-[20px] text-center"
                  btnname={"Shop now"}
                  />
          </div>
          <div className="absolute bg-black/50 inset-0 z-0"></div>
        </div>
      </div>

      <div className="flex gap-5">
              <div
        className="w-75 h-155 rounded-3xl bg-cover bg-center overflow-hidden relative"
        style={{ backgroundImage: `url(${branded})` }}
      >
        <div className="w-70 absolute z-10 bottom-49 it p-3 flex flex-col gap-1">
          <p className="font-Raleway font-medium text-2xl text-[#FFFFFF]">Branded Collections</p>
          <p className="font-Raleway text-sm text-[#FFFFFF]">Cuustomize your style and brandshere on thetotebagshop.</p>
        </div>
        <div className="absolute bg-black/50 inset-0 z-0"></div>
      </div>

      <div
        className="w-75 h-155 rounded-3xl bg-cover bg-center overflow-hidden relative"
        style={{ backgroundImage: `url(${officewear})` }}
      >
        <div className="w-70 absolute z-10 bottom-49 it p-3 flex flex-col gap-1">
          <p className="font-Raleway font-medium text-2xl text-[#FFFFFF]">Totes as Office wears.</p>
          <p className="font-Raleway text-sm text-[#FFFFFF]">Totes can be worn to workspacesand to the office likewise.</p>
        </div>
        <div className="absolute bg-black/50 inset-0 z-0"></div>
      </div>
      </div>
    </section>
  );
}

export default Explore;
