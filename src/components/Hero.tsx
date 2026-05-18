import Image from "next/image";
import Link from "next/link";
import { hero, site } from "@/lib/content";
import { renderBoldMarkdown } from "@/lib/format";
import { SendIcon } from "@/components/icons/NavIcons";

export default function Hero() {
  return (
    <section className="flex flex-col items-center text-center max-w-3xl mx-auto mb-14 pt-4">
      <div className="relative mb-6">
        <div className="absolute inset-0 rounded-full bg-primary/20 blur-2xl scale-110" />
        <Image
          width={140}
          height={140}
          src={hero.photo}
          alt={site.name}
          className="relative rounded-full h-[140px] w-[140px] object-cover ring-4 ring-base-100 shadow-xl"
          priority
        />
      </div>

      <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-5">
        <span className="text-base-content">{site.firstName} </span>
        <span className="text-accent-purple">{site.lastName}</span>
      </h1>

      <p className="text-base sm:text-lg text-base-content/75 leading-relaxed max-w-2xl mb-8">
        {renderBoldMarkdown(hero.bio)}
      </p>

      <Link
        href={hero.ctaLink}
        className="inline-flex items-center gap-2 rounded-full bg-portfolio-navy px-7 py-3 text-sm font-medium text-white shadow-lg transition hover:opacity-90 hover:shadow-xl"
      >
        {hero.ctaLabel}
        <SendIcon className="w-4 h-4 text-violet-300" />
      </Link>
    </section>
  );
}
