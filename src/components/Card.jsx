// import React from 'react'
import { Link } from "react-router"

export default function Card({title, price,imageUrl, className ="",}) {
  return (
    <>
     
    <div className={` dark:bg-gray-800 dark:border-gray-700 transform transition duration-500 hover:scale-105 flex-col flex gap-6 ${className}`}>
        <Link to="/shop">
        <div className={` flex justify-center max-w-77.5 h-84.5 ${className}`}>
        {<img className="" src={imageUrl} alt={title} />}
        </div>
        <div  className={`px-2 py-5 ${className}`}>
            
            <div className={` flex justify-between ${className}`}>              
                <p className={`text-xl font-semibold tracking-tight text-gray-900 ${className}`}>{title}</p>
                <p className={`font-mono font-semibold text-black  text-[18px] ${className}`}>{price}</p>
            </div>
        </div>
        </Link>
    </div>
    </>
  )
}
