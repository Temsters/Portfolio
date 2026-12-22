"use client";

import { useState } from "react";
import Link from "next/link";
import { FiMenu, FiMoon, FiSun, FiX } from "react-icons/fi";
import BubbleIcon from "./BubbleIcon";
import { useTheme } from "./ThemeProvider";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const navLinks = [
    { label: "About", href: "/#about" },
    { label: "Skills", href: "/#skills" },
    { label: "Projects", href: "/#projects" },
    { label: "Contact", href: "/#contact" },
  ];

  return (
    <nav
      className={`sticky top-0 z-50 w-full ${
        theme === "dark" ? "bg-[#020812]" : "bg-[#105197]"
      }`}
      style={{
        borderBottom: `3px solid ${theme === "dark" ? "#29B6D1" : "#0A2540"}`,
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="shrink-0">
              <Link href="/">
                <div className="flex items-center text-white font-bold text-xl">
                  <BubbleIcon className="text-white mr-2" />
                  <span>Temi</span>
                </div>
              </Link>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <Link href="/#home" className="px-3 py-2 rounded-md text-sm font-medium bg-[#0E3D6E] text-white">
                  Home
                </Link>
                {navLinks.map(({ label, href }) => (
                  <Link key={label} href={href} className="px-3 py-2 rounded-md text-sm font-medium text-gray-300 hover:bg-gray-700 hover:text-white">
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <div className="-mr-2 flex items-center gap-2">
            <button
              onClick={toggleTheme}
              type="button"
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              aria-pressed={theme === "dark"}
              className={`inline-flex items-center justify-center rounded-md p-2 transition focus:outline-none focus:ring-2 focus:ring-cyan-300 ${
                theme === "dark"
                  ? "text-cyan-200 hover:bg-white/10"
                  : "text-gray-300 hover:bg-gray-700 hover:text-white"
              }`}
            >
              {theme === "dark" ? (
                <FiSun className="h-5 w-5" aria-hidden="true" />
              ) : (
                <FiMoon className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
            <button onClick={toggleMenu} type="button" aria-expanded={isOpen} aria-label="Toggle menu" className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none md:hidden">
              {isOpen ? <FiX className="h-6 w-6" /> : <FiMenu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      <div className={`${isOpen ? "block" : "hidden"} md:hidden`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          <Link href="/#home" onClick={closeMenu} className="block px-3 py-2 rounded-md text-base font-medium bg-[#0E3D6E] text-white">
            Home
          </Link>
          {navLinks.map(({ label, href }) => (
            <Link key={label} href={href} onClick={closeMenu} className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:bg-gray-700 hover:text-white">
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}