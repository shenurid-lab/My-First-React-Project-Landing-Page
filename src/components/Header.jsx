import { useState, useEffect } from "react";
import NavLinkItem from "./NavLinkItem";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#features", label: "Features" },
  { href: "#companies", label: "Companies" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home"); // default active

  // Scroll spy
  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("section");
      let current = null;

      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 120; // adjust with navbar height
        const sectionHeight = section.clientHeight;

        if (
          window.scrollY >= sectionTop &&
          window.scrollY < sectionTop + sectionHeight
        ) {
          current = section.getAttribute("id");
        }
      });

      if (current) setActive(current);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // run once on mount
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth scroll + set active
  const handleNavClick = (e, target) => {
    e.preventDefault();
    const section = document.querySelector(target);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setActive(target.replace("#", "")); // immediate update
      setOpen(false);
    }
  };

  return (
    <>
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-white shadow-sm z-50">
        <div className="max-w-[1536px] mx-auto pl-[32px] pr-[30px] py-4 flex justify-between items-center">
          {/* Logo */}
          <div className="cursor-pointer text-[30px] font-bold text-[#1090CB]">LOGO</div>

          {/* Hamburger button */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setOpen(!open)}
          >
            {open ? <span className="text-xl">✖</span> : <span className="text-xl">☰</span>}
          </button>

          {/* Desktop menu */}
          <div className="hidden md:flex items-center gap-12">
            <ul className="flex items-center gap-10">
              {navLinks.map((link) => (
                <NavLinkItem
                  key={link.href}
                  href={link.href}
                  label={link.label}
                  isActive={active === link.href.replace("#", "")}
                  onClick={(e) => handleNavClick(e, link.href)}
                />
              ))}
            </ul>

            {/* Contact button */}
            <a
              href="#subscribe"
              onClick={(e) => handleNavClick(e, "#subscribe")}
              className="bg-[#1090CB] hover:bg-sky-700 text-white px-6 py-2 rounded-md"
            >
              Contact us
            </a>
          </div>
        </div>
      </nav>

      {/* Mobile menu + Blur effect */}
      {open && (
        <>
          {/* Blur overlay (below navbar, above content) */}
          <div
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
            onClick={() => setOpen(false)}
          ></div>

          {/* Mobile nav (menu) */}
          <div className="md:hidden mt-2 px-6 py-6 bg-white shadow-md fixed top-[50px] left-0 w-full z-50">
            <ul className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <NavLinkItem
                  key={link.href}
                  href={link.href}
                  label={link.label}
                  isActive={active === link.href.replace("#", "")}
                  onClick={(e) => handleNavClick(e, link.href)}
                />
              ))}

              <li>
                <a
                  href="#subscribe"
                  onClick={(e) => handleNavClick(e, "#subscribe")}
                  className="bg-[#1090CB] hover:bg-sky-700 text-white px-4 py-2 rounded-md"
                >
                  Contact us
                </a>
              </li>
            </ul>
          </div>
        </>
      )}
    </>
  );
}
