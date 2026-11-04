// import React from 'react'

import Card from "./Card";
import avialablestock1 from "/src/assets/available-stock1.jpeg";
import avialablestock3 from "/src/assets/available-stock3.jpeg"
import avialablestock5 from "/src/assets/available-stock5.jpeg"
import avialablestock6 from "/src/assets/available-stock6.jpeg"
import avialablestock7 from "/src/assets/available-stock7.jpeg"
import avialablestock8 from "/src/assets/available-stock8.jpeg"


export default function Youmaylike() {
  return (
    <>
      <section className="min-h-screen max-w-360">
        <div className="h-full flex flex-col gap-6 max-w-329.5 dark:bg-gray-800 p-2 mx-auto">
          <div>
            <p className="font-semibold text-4xl mb-2">Totebags you may like</p>
            <p className="text-2xl text-gray-700">Similar totebags like the one selected.</p>
          </div>
          <div className="grid gap-8 grid-cols-2 md:grid-cols-3 lg:grid-cols-4 p-2 md:p-2 mx-auto">
            {/* card  */}
            <Card 
            imageUrl={avialablestock7}
            title={"Chinos"}
            price={"N5,000"}
            />
            {/* card  */}
            <Card 
            imageUrl={avialablestock8}
            title={"Chinos"}
            price={"N5,000"}
            />
            {/* card  */}
            <Card 
            imageUrl={avialablestock7}
            title={"Chinos"}
            price={"N5,000"}
            />
            {/* card  */}
            <Card 
            imageUrl={avialablestock8}
            title={"Chinos"}
            price={"N5,000"}
            />
            {/* card  */}
            <Card 
            imageUrl={avialablestock5}
            title={"Chinos"}
            price={"N5,000"}
            />
            {/* card  */}
            <Card 
            imageUrl={avialablestock6}
            title={"Chinos"}
            price={"N5,000"}
            />
            {/* card  */}
            <Card 
            imageUrl={avialablestock1}
            title={"Chinos"}
            price={"N5,000"}
            />
            {/* card  */}
            <Card 
            imageUrl={avialablestock3}
            title={"Chinos"}
            price={"N5,000"}
            />
          </div>
        </div>
      </section>
    </>
  )
}
