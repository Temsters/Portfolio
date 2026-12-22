"use client";

import Navbar from "./_components/Navbar";
import About from "./_components/About";
import Skills from "./_components/Skills";
import Projects from "./_components/Projects";
import Contact from "./_components/Contact";
import RotatingWords from "./_components/RotatingWords";
import { useTheme } from "./_components/ThemeProvider";

export default function Home() {
  const { theme } = useTheme();

  return (
    <div className="flex min-h-screen w-full flex-col bg-zinc-50 font-sans dark:bg-black">
      <Navbar />

      <main
        id="home"
        className={`relative isolate flex min-h-screen w-full flex-1 items-center justify-center overflow-hidden px-6 py-16 text-white sm:px-10 md:px-14 lg:px-16 lg:py-24 ${
          theme === "dark"
            ? "bg-[linear-gradient(180deg,_#07519A_0%,_#071A3D_48%,_#020812_100%)]"
            : "bg-[linear-gradient(180deg,_var(--surface)_0%,_var(--turquoise)_28%,_var(--ocean)_58%,_var(--deep-blue)_78%,_var(--midnight)_100%)]"
        }`}
      >
        <div className="hero-light-rays" data-theme={theme} aria-hidden="true">
          {Array.from({ length: 4 }, (_, index) => (
            <span key={index} />
          ))}
        </div>
        <div className="landing-bubbles" aria-hidden="true">
          {Array.from({ length: 12 }, (_, index) => (
            <span key={index} />
          ))}
        </div>
        <div className="relative z-10 flex w-full max-w-2xl flex-col items-center justify-center gap-6 text-center">
          <h1
            className={`hero-title flex flex-col items-center tracking-tight drop-shadow-[0_2px_12px_rgba(2,8,18,0.25)] ${
              theme === "dark" ? "text-white" : "text-[#071A3D]"
            }`}
          >
            <span className="text-base font-medium leading-6 sm:text-lg">Hi, I&apos;m</span>
            <span className="whitespace-nowrap text-[clamp(2rem,10vw,3rem)] font-bold leading-tight sm:text-6xl md:text-7xl">
              Temi Bankole
            </span>
          </h1>
          <RotatingWords />
          <p className="max-w-xs text-lg leading-7 text-white/80">
            A software development student, varsity athlete, and builder creating solutions that make a positive impact. Always chasing the next challenge.
          </p>
          <div className="flex w-full max-w-xs flex-col gap-4 sm:flex-row">
            <a
              href="#projects"
              className={`flex w-full items-center justify-center rounded-lg px-6 py-3 text-sm font-medium shadow-md transition duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#7FE7E3] focus:ring-offset-2 ${
                theme === "dark"
                  ? "bg-[#7FE7E3] text-[#071A3D] hover:bg-[#a4f3ef]"
                  : "bg-white text-[#071A3D] hover:bg-[#29B6D1]"
              }`}
            >
              Dive In
            </a>
            <a
              href="#contact"
              className={`flex w-full items-center justify-center rounded-lg px-6 py-3 text-sm font-medium text-white shadow-md transition duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#29B6D1] focus:ring-offset-2 ${
                theme === "dark"
                  ? "bg-[#102F6B] hover:bg-[#0E3D6E]"
                  : "bg-[#071A3D] hover:bg-[#102F6B]"
              }`}
            >
              Contact Me
            </a>
          </div>
        </div>
      </main>
      <About />
      <Skills />
      <Projects />
      <Contact />

    </div>
  );
}
