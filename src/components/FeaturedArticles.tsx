import Link from "next/link";
import { featuredArticles, pages } from "@/lib/content";
import ProjectImage from "./ProjectImage";
import { SendIcon } from "@/components/icons/NavIcons";

export default function FeaturedArticles() {
  const t = pages.press;
  return (
    <section className="max-w-5xl mx-auto mt-16 mb-8">
      <h2 className="text-center text-3xl sm:text-4xl font-bold mb-10">
        {t.title} <span className="text-accent-purple">{t.titleAccent}</span>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {featuredArticles.map((article) => (
          <article
            key={article.link}
            className="portfolio-card overflow-hidden flex flex-col"
          >
            <div className="relative h-44 m-3 mb-0 rounded-2xl overflow-hidden">
              <ProjectImage src={article.image} alt={article.title} />
            </div>
            <div className="p-5 pt-3 flex-1 flex flex-col">
              <p className="text-xs text-accent-purple font-semibold uppercase tracking-wide mb-1">
                {article.publisher}
              </p>
              <h3 className="font-bold text-lg leading-snug mb-2">
                {article.title}
              </h3>
              <p className="text-sm text-base-content/70 line-clamp-3 flex-1">
                {article.description}
              </p>
              <Link
                href={article.link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-purple mt-4 hover:gap-2.5 transition-all w-fit"
              >
                {t.readLabel}
                <SendIcon className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
