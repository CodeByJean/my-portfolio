import { useState, useEffect } from "react";

export function useScrollPosition() {
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      const navbar = document.querySelector(".navbar");
      if (!navbar) return;

      const navbarHeight = navbar.getBoundingClientRect().height;
      setIsSticky(offset > navbarHeight);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    // Llamada inicial para establecer el estado correcto
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return isSticky;
}
