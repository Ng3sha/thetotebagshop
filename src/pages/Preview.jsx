// import React from 'react'

import Footer from "../components/Footer";
import Herosearch from "../components/HeroSearch";
import Nav from "../components/Nav";
import YourCart from "../components/YourCart";
import Youmaylike from "../components/Youmaylike";


export default function Preview() {
  return (
    <>
    <header className="flex flex-col gap-5">
      <Nav />
      <Herosearch />
    </header>
    <main className="flex  flex-col gap-10 mt-14">
      <YourCart />
      <Youmaylike />
    </main>
      <Footer />
    </>
  )
}
