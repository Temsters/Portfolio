"use client";

import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="w-full bg-[linear-gradient(180deg,_var(--ocean)_0%,_var(--deep-ocean)_100%)] px-6 py-24 text-white"
    >
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="mb-3 text-4xl font-bold">
          Let's Connect
        </h2>

        <div className="mx-auto mb-8 h-1 w-20 rounded-full bg-[var(--surface)]" />

        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-2">
          <div className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-sm font-medium text-emerald-300">
            Open For Work
          </span>
        </div>

        <div className="mb-8 flex flex-wrap justify-center gap-4">
          <a
            href="https://www.linkedin.com/in/temi-bankole-/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-[#071A3D] px-6 py-3 font-medium transition hover:scale-105 hover:bg-[#102F6B]"
          >
            <FaLinkedin size={20} aria-hidden="true" />
            LinkedIn
          </a>

          <a
            href="https://github.com/Temsters"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-[#071A3D] px-6 py-3 font-medium transition hover:scale-105 hover:bg-[#102F6B]"
          >
            <FaGithub size={20} aria-hidden="true" />
            GitHub
          </a>
        </div>

          <p className="mb-2 text-sm uppercase tracking-widest text-white/50">
            Email
          </p>
          <p className="text-lg font-medium text-cyan-300">
            temibankole5@gmail.com
          </p>
        </div>
    </section>
  );
}