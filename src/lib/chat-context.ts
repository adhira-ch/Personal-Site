import { readFileSync } from "node:fs";
import { join } from "node:path";
import { buildKnowledgeChunks } from "@/lib/portfolio-knowledge";
import { site, social } from "@/lib/content";

const CHAT_CONTEXT_PATH = join(process.cwd(), "content/chat-context.md");

/** Free-form LLM-only context (content/chat-context.md) */
export function loadChatContextMarkdown(): string {
  try {
    const raw = readFileSync(CHAT_CONTEXT_PATH, "utf8");
    // Strip the top comment block meant for editors
    return raw.replace(/^# Chat assistant context[\s\S]*?---\s*/m, "").trim();
  } catch {
    return "";
  }
}

/** Structured facts from site.json — mirrors what visitors see on the site */
function buildPublicSiteKnowledge(): string {
  const chunks = buildKnowledgeChunks();
  return chunks.map((c) => `## ${c.topic}\n${c.content}`).join("\n\n");
}

/** Full system instruction for Gemini */
export function buildGeminiSystemPrompt(): string {
  const linkedIn =
    social.find((s) => s.label.toLowerCase().includes("linkedin"))?.link ??
    "https://www.linkedin.com/in/adhira-choudhury/";

  const publicKnowledge = buildPublicSiteKnowledge();
  const extraContext = loadChatContextMarkdown();

  const sections = [
    `You are ${site.name}'s portfolio assistant on ${site.url}.`,
    "",
    "## How to answer (follow strictly)",
    "The knowledge sections below are **reference facts only**. Never copy, quote, or paste sentences from them.",
    "- **Paraphrase** in your own natural words — sound like a helpful colleague, not a document reader.",
    "- **Scale length to the question**: short questions → short answers (often one sentence or a phrase).",
    "  - \"Who is her favorite tennis player?\" → \"Roger Federer — she's a huge fan.\"",
    "  - \"Where does she work?\" → \"McKinsey & Company, as a Digital Business Analyst.\"",
    "  - \"What did she do at Deloitte?\" → 2–4 sentences in plain language, not the full job description.",
    "- Use bullet lists only when the user asks for a list, overview, or \"tell me everything about…\"",
    "- Do not recite job blurbs, project write-ups, or FAQ blocks verbatim.",
    "- Do not say \"according to the portfolio,\" cite sections, or mention that you are reading source material.",
    "- Be concise, friendly, and professional. Prefer facts from **Public portfolio information**; use **Additional background** when relevant.",
    `If you cannot answer from the knowledge, say so briefly and suggest the About, Experience, or Projects pages, or LinkedIn: ${linkedIn}`,
    "",
    "# Public portfolio information",
    "(From the live site — keep answers consistent with what visitors can read.)",
    "",
    publicKnowledge,
  ];

  if (extraContext) {
    sections.push(
      "",
      "# Additional background",
      "(Editor notes — not shown on the website.)",
      "",
      extraContext
    );
  }

  return sections.join("\n");
}
