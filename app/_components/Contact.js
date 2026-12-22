"use client";

import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="flex min-h-[calc(100vh-4rem)] w-full items-center justify-center bg-[linear-gradient(180deg,_var(--ocean)_0%,_var(--deep-ocean)_100%)] px-6 py-16 text-white"
    >
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center text-center">
        <h2 className="mb-2 text-4xl font-bold">Let&apos;s Connect</h2>

        <div className="mb-6 h-1 w-20 rounded-full bg-[var(--surface)]" />

        <div className="mb-8 flex w-full flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="https://www.linkedin.com/in/temi-bankole-/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full max-w-xs items-center justify-center gap-2 rounded-lg border border-white/20 bg-[#071A3D] px-6 py-3 font-medium transition hover:scale-105 hover:bg-[#102F6B] sm:w-auto"
          >
            <FaLinkedin size={20} aria-hidden="true" />
            LinkedIn
          </a>

          <a
            href="https://github.com/Temsters"
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full max-w-xs items-center justify-center gap-2 rounded-lg border border-white/20 bg-[#071A3D] px-6 py-3 font-medium transition hover:scale-105 hover:bg-[#102F6B] sm:w-auto"
          >
            <FaGithub size={20} aria-hidden="true" />
            GitHub
          </a>
          <a
            href="mailto:temibankole.dev@gmail.com"
            className="flex w-full max-w-xs items-center justify-center gap-2 rounded-lg border border-white/20 bg-[#071A3D] px-6 py-3 font-medium transition hover:scale-105 hover:bg-[#102F6B] sm:w-auto"
          >
            <FaEnvelope size={20} aria-hidden="true" />
            Email
          </a>
        </div>

         <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-2">
          <div className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-sm font-medium text-emerald-300">
            Open For Work
          </span>
        </div>
      </div>
    </section>
  );
}