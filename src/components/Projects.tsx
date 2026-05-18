import Link from "next/link";
import { pages, projects } from "@/lib/content";
import ProjectImage from "./ProjectImage";
import TechStackBadges from "./TechStackBadges";
import { SendIcon } from "@/components/icons/NavIcons";

export default function Projects() {
  const t = pages.projects;
  return (
    <section className="max-w-5xl mx-auto">
      <h2 className="text-center text-3xl sm:text-4xl font-bold mb-12">
        {t.title}{" "}
        <span className="text-accent-purple">{t.titleAccent}</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {projects.map((project) => (
          <article
            key={project.id}
            className="portfolio-card overflow-hidden flex flex-col group hover:shadow-[0_12px_48px_-12px_rgba(88,28,135,0.22)] transition-shadow duration-300"
          >
            <div className="relative h-52 sm:h-56 overflow-hidden m-3 mb-0 rounded-2xl">
              <ProjectImage
                src={project.img}
                alt={project.title}
                className="group-hover:scale-[1.02] transition-transform duration-500"
              />
            </div>

            <div className="flex flex-1 flex-col p-5 pt-4">
              <h3 className="font-bold text-lg leading-snug mb-2">
                {project.title}
              </h3>
              <p className="text-sm text-base-content/70 leading-relaxed flex-1 line-clamp-3">
                {project.des}
              </p>

              <div className="flex items-center justify-between mt-5 pt-4 border-t border-base-content/5">
                <TechStackBadges stack={project.stack} />
                <Link
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-purple hover:gap-2.5 transition-all shrink-0"
                >
                  {t.checkSiteLabel}
                  <SendIcon className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
