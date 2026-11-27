// import App from "../App";
import { useState, useEffect, useCallback } from "react";
import { useLocation, useNavigate } from "react-router";
import Toast from "../components/Toast";

import AvailableStock from "../components/AvailableStock";
import Explore from "../components/Explore";
import Filter from "../components/Filter";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import Herosearch from "../components/HeroSearch";
import Nav from "../components/Nav";
import Notitle from "../components/Notitle";

export default function Shop() {
    const location = useLocation();
  const navigate = useNavigate();

  const [toast, setToast] = useState(() =>
    location.state?.message
      ? { id: Date.now(), type: "success", message: location.state.message }
      : null
  );

  const closeToast = useCallback(() => setToast(null), []);
  useEffect(() => {
    if (location.state?.message) {
      navigate(location.pathname, { replace: true, state: null });
    }
  }, );
    return (
        <>
        {toast && (
        <Toast
          key={toast.id}
          type={toast.type}
          message={toast.message}
          onClose={closeToast}
          duration={4000}
        />
      )}
        <header className="w-full min-h-screen">
            <div className="flex flex-col gap-8">
                <Nav />
                <Herosearch />
                <Filter />
                <Hero />
            </div>
        </header>
        <main className="flex flex-col gap-16 mt-16 max-w-329.5 mx-auto">
            <AvailableStock />
            <Explore />
            <Notitle />
        </main>
        <footer>
            <Footer />
        </footer>
        </>
    )
    
}


