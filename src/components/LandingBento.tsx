"use client";

import Link from "next/link";
import { companies, gridItems } from "@/lib/content";
import ProjectImage from "./ProjectImage";
import { SendIcon } from "@/components/icons/NavIcons";

export default function LandingBento() {
  return (
    <section className="max-w-6xl mx-auto mb-8">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 auto-rows-min">
        {gridItems.map((item) => {
          if (item.id === 1) {
            return (
              <div
                key={item.id}
                className="portfolio-card overflow-hidden p-0 lg:col-span-3 lg:row-span-2 min-h-[320px] lg:min-h-[420px]"
              >
                <div className="relative w-full h-full min-h-[280px] lg:min-h-[420px]">
                  <ProjectImage src={item.img} alt={item.title} />
                  <div className="absolute inset-0 bg-gradient-to-t from-base-100/90 via-transparent to-transparent lg:hidden" />
                  <p className="absolute bottom-4 left-5 right-5 text-lg font-semibold leading-snug lg:hidden">
                    {item.title}
                  </p>
                </div>
              </div>
            );
          }

          if (item.id === 3) {
            return (
              <Link
                key={item.id}
                href="/experience/"
                className="portfolio-card-dark flex flex-col justify-between p-6 lg:col-span-2 min-h-[200px]"
              >
                <p className="text-xs font-medium uppercase tracking-wider text-white/50 mb-2">
                  {item.description}
                </p>
                <p className="text-xl sm:text-2xl font-semibold leading-snug mb-5">
                  {item.title}
                </p>
                <div className="flex flex-wrap gap-2">
                  {companies.map((c) => (
                    <span
                      key={c}
                      className="rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-white/90 backdrop-blur-sm"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </Link>
            );
          }

          if (item.id === 6) {
            const link = "link" in item && item.link ? item.link : "/chatbot/";
            const linkLabel =
              "linkLabel" in item && item.linkLabel ? item.linkLabel : "Reach out";
            return (
              <Link
                key={item.id}
                href={link}
                className="portfolio-card-gradient flex flex-col justify-center p-6 lg:col-span-2 min-h-[140px] group"
              >
                <p className="text-lg sm:text-xl font-semibold leading-snug pr-8">
                  {item.title}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-white/90 group-hover:gap-3 transition-all">
                  {linkLabel}
                  <SendIcon className="w-4 h-4" />
                </span>
              </Link>
            );
          }

          return null;
        })}
      </div>
    </section>
  );
}
