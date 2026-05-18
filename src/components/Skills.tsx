import { pages, skills } from "@/lib/content";

export default function Skills() {
  const t = pages.skills;
  return (
    <section className="max-w-4xl mx-auto mt-16">
      <h2 className="text-center text-3xl sm:text-4xl font-bold mb-10">
        {t.title}{" "}
        <span className="text-accent-purple">{t.titleAccent}</span>
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {skills.map(({ skill, expertise }) => (
          <div key={skill} className="portfolio-card p-4 flex flex-col gap-2">
            <div className="flex justify-between items-center gap-2">
              <span className="font-medium text-sm">{skill}</span>
              <span className="text-xs text-base-content/50 font-medium">
                {expertise}/5
              </span>
            </div>
            <progress
              className="progress progress-primary w-full h-1.5"
              value={expertise}
              max={5}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
