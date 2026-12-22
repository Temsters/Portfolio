import Image from "next/image";

export default function ProjectCard({ project, isDark }) {
  return (
    <div
      className={`flex flex-col rounded-2xl p-4 backdrop-blur transition duration-300 ${
        isDark
          ? "border border-cyan-200/20 bg-gradient-to-br from-[#0B2548] via-[#071A3D] to-[#020812] shadow-[0_12px_36px_rgba(2,8,18,0.5)] hover:border-cyan-200/40 hover:shadow-[0_14px_36px_rgba(41,182,209,0.14)]"
          : "border border-white/10 bg-white/10"
      }`}
    >
      <a
        href={project.image.src}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open full-size ${project.title} image in a new tab`}
        className="group relative block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
      >
        <div
          className={`relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/15 ${project.imageBackground}`}
        >
          <Image
            src={project.image}
            alt={`${project.title} preview`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-contain transition-transform duration-300 ease-out group-hover:scale-110 group-focus-visible:scale-110 motion-reduce:transition-none"
          />
          <span className="pointer-events-none absolute bottom-3 right-3 rounded-md bg-slate-950/75 px-2 py-1 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none">
            Open full image
          </span>
        </div>
      </a>
      <h3 className="mt-4 text-lg font-semibold text-white">{project.title}</h3>
      <p className="mt-2 flex-1 text-sm text-blue-100">{project.description}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.links.map((l) => (
          <a
            key={l.label}
            href={l.url}
            target="_blank"
            rel="noreferrer"
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-all duration-150 hover:scale-105 hover:shadow-lg active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 ${
              isDark
                ? "bg-[#7FE7E3] text-[#071A3D] hover:bg-[#a4f3ef]"
                : "bg-white text-slate-900 hover:bg-[#29B6D1]"
            }`}
          >
            {l.label}
          </a>
        ))}
      </div>
    </div>
  );
}