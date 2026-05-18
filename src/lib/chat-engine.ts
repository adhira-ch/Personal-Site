import Fuse from "fuse.js";
import { buildKnowledgeChunks, type KnowledgeChunk } from "@/lib/portfolio-knowledge";
import { chat, social } from "@/lib/content";

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const chunks = buildKnowledgeChunks();

const fuse = new Fuse(chunks, {
  keys: [
    { name: "keywords", weight: 0.45 },
    { name: "topic", weight: 0.3 },
    { name: "content", weight: 0.25 },
  ],
  threshold: 0.38,
  ignoreLocation: true,
  includeScore: true,
  useExtendedSearch: true,
});

/** Site.json chunks only — used for offline/local search fallback */
export const PORTFOLIO_KNOWLEDGE = buildKnowledgeChunks()
  .map((c) => `## ${c.topic}\n${c.content}`)
  .join("\n\n");

const STOPWORDS = new Set([
  "a",
  "an",
  "the",
  "is",
  "are",
  "was",
  "were",
  "do",
  "does",
  "did",
  "where",
  "what",
  "who",
  "how",
  "when",
  "why",
  "she",
  "her",
  "he",
  "his",
  "they",
  "them",
  "i",
  "me",
  "my",
  "you",
  "your",
  "at",
  "in",
  "on",
  "for",
  "to",
  "of",
  "and",
  "or",
  "right",
  "now",
  "currently",
  "tell",
  "about",
  "adhira",
  "choudhury",
]);

type IntentRule = {
  pattern: RegExp;
  chunkIds: string[];
};

const INTENT_RULES: IntentRule[] = [
  {
    pattern:
      /\b(where|what).*(work|job|employ)|\b(work|job|employ).*(now|today|current|present)|\bcurrent(ly)?\b.*\b(work|role|job)|\bmckinsey\b/i,
    chunkIds: ["about-role", "exp-1"],
  },
  {
    pattern:
      /\b(school|college|university|education|study|studied|graduate|graduated|degree|gatech|georgia tech)\b/i,
    chunkIds: ["about-education"],
  },
  {
    pattern: /\b(skill|programming|tech stack|technologies|languages)\b/i,
    chunkIds: ["skills-all", "about-tech"],
  },
  {
    pattern: /\b(contact|linkedin|github|reach|connect|email)\b/i,
    chunkIds: ["contact"],
  },
  {
    pattern: /\b(project|built|startup|partnr|bloodsight|seed)\b/i,
    chunkIds: [],
  },
];

function tokenize(query: string): string[] {
  return query
    .toLowerCase()
    .replace(/[^\w\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOPWORDS.has(w));
}

function matchIntent(query: string): KnowledgeChunk | null {
  for (const rule of INTENT_RULES) {
    if (!rule.pattern.test(query)) continue;
    for (const id of rule.chunkIds) {
      const chunk = chunks.find((c) => c.id === id);
      if (chunk) return chunk;
    }
  }
  return null;
}

function scoreByKeywords(query: string): KnowledgeChunk | null {
  const tokens = tokenize(query);
  if (tokens.length === 0) return null;

  let best: { chunk: KnowledgeChunk; score: number } | null = null;

  for (const chunk of chunks) {
    const keywordSet = new Set(
      chunk.keywords.flatMap((k) => k.toLowerCase().split(/\s+/))
    );
    let hits = 0;
    for (const token of tokens) {
      if (keywordSet.has(token)) hits += 1;
      else if ([...keywordSet].some((k) => k.includes(token) || token.includes(k))) {
        hits += 0.5;
      }
    }
    const score = hits / tokens.length;
    if (score > 0 && (!best || score > best.score)) {
      best = { chunk, score };
    }
  }

  return best && best.score >= 0.35 ? best.chunk : null;
}

export function getLocalChatReply(query: string): string {
  const trimmed = query.trim();
  if (!trimmed) {
    return "Please ask a question about Adhira's background, work, or projects.";
  }

  const lower = trimmed.toLowerCase();
  if (/^(hi|hello|hey|yo)\b/.test(lower)) {
    return chat.welcome;
  }
  if (/thank/.test(lower)) {
    return "You're welcome! Feel free to ask anything else about Adhira's experience or projects.";
  }
  if (/linkedin|github|contact|reach|connect/.test(lower)) {
    return `You can connect with Adhira on:\n${social.map((s) => `• ${s.label}: ${s.link}`).join("\n")}`;
  }

  const intentChunk = matchIntent(trimmed);
  if (intentChunk) {
    return formatChunkAsReply(intentChunk);
  }

  const keywordChunk = scoreByKeywords(trimmed);
  if (keywordChunk) {
    return formatChunkAsReply(keywordChunk);
  }

  const tokens = tokenize(trimmed);
  const fuseQuery =
    tokens.length > 0
      ? tokens.map((t) => `'${t}`).join(" ")
      : trimmed;

  const results = fuse.search(fuseQuery, { limit: 3 });

  if (results.length === 0 || (results[0].score ?? 1) > 0.5) {
    return "I don't have specific information on that in Adhira's portfolio. Try asking about her roles at McKinsey, Deloitte, or Amazon, her projects (Partnr, BloodSight AI, Seed), education at Georgia Tech, or her skills.";
  }

  const top = results[0].item;
  const related = results
    .slice(1)
    .filter((r) => (r.score ?? 1) < 0.45)
    .map((r) => r.item.topic);

  let reply = formatChunkAsReply(top);

  if (related.length > 0) {
    reply += `\n\nYou might also be interested in: ${related.join(", ")}.`;
  }

  return reply;
}

function formatChunkAsReply(chunk: KnowledgeChunk): string {
  const lines = chunk.content
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length <= 4) {
    return lines.join("\n");
  }

  const summary = lines.slice(0, 4).join("\n");
  return `${summary}\n\n(${chunk.topic} — ask for more details if you'd like.)`;
}

export async function sendChatMessage(
  messages: ChatMessage[]
): Promise<{ reply: string; mode: "gemini" | "local" | "api" }> {
  const lastUser = [...messages].reverse().find((m) => m.role === "user");
  if (!lastUser?.content.trim()) {
    return { reply: "Please enter a message.", mode: "local" };
  }

  const apiUrl =
    process.env.NEXT_PUBLIC_CHAT_API_URL ||
    (typeof window !== "undefined" ? "/api/chat/" : "");

  if (apiUrl) {
    try {
      const res = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages }),
      });

      if (res.ok) {
        const data = await res.json();
        return {
          reply: data.reply ?? getLocalChatReply(lastUser.content),
          mode: data.mode === "gemini" ? "gemini" : "api",
        };
      }

      const errBody = await res.json().catch(() => ({}));
      throw new Error(
        (errBody as { error?: string }).error ?? `API error ${res.status}`
      );
    } catch (err) {
      throw err instanceof Error
        ? err
        : new Error("Could not reach the chat API");
    }
  }

  await new Promise((r) => setTimeout(r, 200 + Math.random() * 150));

  return {
    reply: getLocalChatReply(lastUser.content),
    mode: "local",
  };
}
