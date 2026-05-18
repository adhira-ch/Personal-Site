import { about, pages } from "@/lib/content";
import { renderBoldMarkdown } from "@/lib/format";

export default function About() {
  const t = pages.about;
  return (
    <section className="max-w-3xl mx-auto space-y-6">
      <h2 className="text-center text-3xl sm:text-4xl font-bold mb-10">
        {t.title} <span className="text-accent-purple">{t.titleAccent}</span>
      </h2>

      <div className="portfolio-card p-6 sm:p-8">
        <p className="text-base-content/85 leading-relaxed">{about.general}</p>
      </div>

      <div className="portfolio-card p-6 sm:p-8">
        <h3 className="text-lg font-bold mb-3 text-accent-purple">
          {t.sections.currentRole}
        </h3>
        <p className="text-base-content/85 leading-relaxed">
          {renderBoldMarkdown(about.currentRole)}
        </p>
      </div>

      <div className="portfolio-card p-6 sm:p-8">
        <h3 className="text-lg font-bold mb-3 text-accent-purple">
          {t.sections.education}
        </h3>
        <p className="text-base-content/85 leading-relaxed">
          {renderBoldMarkdown(about.education)}
        </p>
      </div>

      <div className="portfolio-card p-6 sm:p-8">
        <h3 className="text-lg font-bold mb-3 text-accent-purple">
          {t.sections.techStack}
        </h3>
        <p className="text-base-content/85 leading-relaxed">{about.techStack}</p>
      </div>
    </section>
  );
}
