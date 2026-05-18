import {
  about,
  companies,
  featuredArticles,
  projects,
  skills,
  social,
  workExperience,
} from "@/lib/content";

export interface KnowledgeChunk {
  id: string;
  topic: string;
  content: string;
  keywords: string[];
}

export function buildKnowledgeChunks(): KnowledgeChunk[] {
  const chunks: KnowledgeChunk[] = [
    {
      id: "about-general",
      topic: "About",
      content: about.general,
      keywords: ["about", "background", "who", "adhira", "intro", "tell me about"],
    },
    {
      id: "about-role",
      topic: "Current role",
      content: about.currentRole.replace(/\*\*/g, ""),
      keywords: [
        "current", "role", "job", "work", "works", "working", "employer", "company",
        "now", "today", "present", "mckinsey", "where does she work", "where does adhira work",
      ],
    },
    {
      id: "about-education",
      topic: "Education",
      content: about.education.replace(/\*\*/g, ""),
      keywords: [
        "education", "school", "college", "university", "study", "studied", "degree",
        "graduate", "graduated", "georgia", "gatech", "tech", "honors", "aims",
        "where did she go", "where did adhira go",
      ],
    },
    {
      id: "about-tech",
      topic: "Tech stack",
      content: about.techStack,
      keywords: ["tech", "stack", "python", "react", "aws", "skills", "tools", "technologies", "programming"],
    },
    {
      id: "contact",
      topic: "Contact",
      content: social.map((s) => `${s.label}: ${s.link}`).join("\n"),
      keywords: ["contact", "linkedin", "github", "twitter", "reach", "email", "connect", "message"],
    },
  ];

  workExperience.forEach((job) => {
    const isCurrent = /present/i.test(job.endDate);
    chunks.push({
      id: `exp-${job.id}`,
      topic: `${job.position} at ${job.company}`,
      content: `${job.position} at ${job.company} (${job.startDate} – ${job.endDate})\n${job.desc}`,
      keywords: [
        job.company.toLowerCase(),
        job.position.toLowerCase(),
        ...job.company.split(/\s+/).map((w) => w.toLowerCase()),
        ...(isCurrent ? ["current", "now", "present", "today", "works", "working"] : []),
      ],
    });
  });

  projects.forEach((p) => {
    chunks.push({
      id: `proj-${p.id}`,
      topic: p.title,
      content: `${p.title}\n${p.des}\nLink: ${p.link}`,
      keywords: p.title.toLowerCase().split(/[\s:.-]+/),
    });
  });

  featuredArticles.forEach((a, i) => {
    chunks.push({
      id: `press-${i}`,
      topic: a.title,
      content: `${a.title} (${a.publisher})\n${a.description}`,
      keywords: [a.publisher.toLowerCase(), "press", "news", "article", "media"],
    });
  });

  chunks.push({
    id: "skills-all",
    topic: "Skills",
    content: skills.map((s) => `${s.skill} (${s.expertise}/5)`).join(", "),
    keywords: ["skills", "programming", "languages", "expertise", "knows"],
  });

  return chunks;
}

