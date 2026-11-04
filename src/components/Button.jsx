// import React from 'react'

export default function Button({btnname, icon = null, className = "", type, href}) {
  return (
    <>
      <button
      href={href}
      type={type}
      className={`${className}`}
      >
        {btnname}
        {icon}
      </button>
    </>
  )
}
