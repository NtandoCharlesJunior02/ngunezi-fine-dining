import { useState } from "react";
import { FaUtensils, FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-yellow-500/20 bg-black/70 backdrop-blur-lg">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3">
          <FaUtensils className="text-2xl text-yellow-500" />

          <h1
            className="text-2xl font-bold text-yellow-500"
            style={{ fontFamily: "Playfair Display" }}
          >
            Ngunezi Fine Dining
          </h1>
        </a>

        {/* Desktop Menu */}
        <ul className="hidden items-center gap-8 font-medium text-white lg:flex">
          <li><a href="#home" className="hover:text-yellow-500 transition">Home</a></li>
          <li><a href="#about" className="hover:text-yellow-500 transition">About</a></li>
          <li><a href="#services" className="hover:text-yellow-500 transition">Services</a></li>
          <li><a href="#menu" className="hover:text-yellow-500 transition">Menu</a></li>
          <li><a href="#gallery" className="hover:text-yellow-500 transition">Gallery</a></li>
          <li><a href="#chef" className="hover:text-yellow-500 transition">Chef</a></li>
          <li><a href="#contact" className="hover:text-yellow-500 transition">Contact</a></li>
        </ul>

        {/* Desktop Button */}
        <a
          href="#contact"
          className="hidden rounded-full bg-yellow-500 px-5 py-2 font-semibold text-black transition hover:bg-yellow-400 lg:block"
        >
          Book Now
        </a>

        {/* Mobile Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-2xl text-yellow-500 lg:hidden"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="bg-black/95 lg:hidden">
          <ul className="flex flex-col items-center gap-6 py-8 text-lg text-white">

            <li><a onClick={() => setMenuOpen(false)} href="#home">Home</a></li>

            <li><a onClick={() => setMenuOpen(false)} href="#about">About</a></li>

            <li><a onClick={() => setMenuOpen(false)} href="#services">Services</a></li>

            <li><a onClick={() => setMenuOpen(false)} href="#menu">Menu</a></li>

            <li><a onClick={() => setMenuOpen(false)} href="#gallery">Gallery</a></li>

            <li><a onClick={() => setMenuOpen(false)} href="#chef">Chef</a></li>

            <li><a onClick={() => setMenuOpen(false)} href="#contact">Contact</a></li>

            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="rounded-full bg-yellow-500 px-6 py-3 font-semibold text-black"
            >
              Book Now
            </a>

          </ul>
        </div>
      )}
    </header>
  );
}

export default Navbar;