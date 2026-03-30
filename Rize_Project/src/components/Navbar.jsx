import { useEffect, useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // change this value based on your hero height
      if (window.scrollY > 550) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "navbar--scrolled" : "navbar--white"}`}>
      <ul className="navbar__links">
        <li><a className="navbar__link" href="#">Home</a></li>
        <li><a className="navbar__link" href="#">Blogs</a></li>
        <li><a className="navbar__link" href="#">Services</a></li>
        <li><a className="navbar__link" href="#">Contact</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;