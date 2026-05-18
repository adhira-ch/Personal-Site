import Link from "next/link";
import { pages, workExperience } from "@/lib/content";

export default function Experience() {
  const t = pages.experience;
  return (
    <section className="max-w-3xl mx-auto">
      <h2 className="text-center text-3xl sm:text-4xl font-bold mb-12">
        {t.title}{" "}
        <span className="text-accent-purple">{t.titleAccent}</span>
      </h2>

      <div className="relative pl-8">
        <div className="timeline-line" aria-hidden />

        <ol className="space-y-10">
          {workExperience.map((job) => {
            const bullets = job.desc
              .split("\n")
              .map((line) => line.trim())
              .filter(Boolean)
              .map((line) => line.replace(/^-\s*/, ""));

            const isCurrent = /present/i.test(job.endDate);

            return (
              <li key={job.id} className="relative">
                <span
                  className={`timeline-dot ${isCurrent ? "ring-4 ring-primary/25" : ""}`}
                  aria-hidden
                />

                <div className="portfolio-card p-5 sm:p-6 ml-2">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                    <div>
                      <h3 className="font-bold text-lg text-base-content">
                        {job.position}
                      </h3>
                      <p className="text-accent-purple font-semibold">
                        {job.company}
                      </p>
                    </div>
                    <time className="text-xs sm:text-sm text-base-content/55 whitespace-nowrap font-medium">
                      {job.startDate} – {job.endDate}
                    </time>
                  </div>

                  {isCurrent && (
                    <span className="inline-block mt-2 mb-3 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                      Current
                    </span>
                  )}

                  <ul className="mt-3 space-y-2 text-sm text-base-content/80 leading-relaxed">
                    {bullets.map((line, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="text-primary mt-1.5 shrink-0">•</span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <p className="text-center mt-10 text-sm text-base-content/60">
        {t.footer}{" "}
        <Link href={t.footerLink} className="text-primary font-medium hover:underline">
          {t.footerLinkLabel}
        </Link>
      </p>
    </section>
  );
}
