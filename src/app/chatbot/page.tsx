import Chatbot from "@/components/Chatbot";
import { pages } from "@/lib/content";

export const metadata = { title: "Chatbot" };

export default function ChatbotPage() {
  const t = pages.chatbot;
  return (
    <div>
      <h1 className="text-center text-3xl sm:text-4xl font-bold mb-3">
        {t.title} <span className="text-accent-purple">{t.titleAccent}</span>
      </h1>
      <p className="text-center text-base-content/55 mb-10 max-w-lg mx-auto text-sm leading-relaxed">
        {t.subtitle}
      </p>
      <Chatbot />
    </div>
  );
}
