"use client";

import ProjectCard from "./ProjectCard";
import { projects } from "../_data/projects";
import { useTheme } from "./ThemeProvider";

export default function Projects() {
  const { theme } = useTheme();

  return (
    <section id="projects" className="relative isolate min-h-screen w-full bg-[linear-gradient(180deg,_var(--deep-blue)_0%,_var(--ocean)_100%)] px-6 py-24 text-white sm:px-10 md:px-14 lg:px-16">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold tracking-tight text-white mb-2">Projects</h2>
        <div className="w-16 h-1 bg-[var(--surface)] rounded-3xl mb-10" />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
              isDark={theme === "dark"}
            />
          ))}
        </div>
      </div>
    </section>
  );
}