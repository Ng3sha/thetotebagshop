// import React from 'react'

import Footer from "../components/Footer";
import Herosearch from "../components/HeroSearch";
import Nav from "../components/Nav";
import Shoppingcart from "../components/Shoppingcart";

export default function Cart() {
  return (
    <>
    <header className="w-full min-h-screen">
        <div className="flex flex-col gap-8">
            <Nav />
            <Herosearch />
            <Shoppingcart />
        </div>
    </header>
    <footer>
        <Footer />
    </footer>
    </>
  )
}
