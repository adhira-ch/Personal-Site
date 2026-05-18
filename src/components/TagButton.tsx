import Link from "next/link";
import config from "@/lib/config";

interface TagButtonProps {
  tagName: string;
}

export default function TagButton({ tagName }: TagButtonProps) {
  const tagColor = config.tagNames[tagName] ?? "default";
  const color = config.tagColors[tagColor];

  return (
    <Link
      href={`/tags/${tagName}/`}
      className="tag-link p-[clamp(0.25rem,_0.25em,_0.5em)_0.5em] rounded-md text-stone-600 hover:text-stone-800 dark:text-stone-300 dark:hover:text-stone-100"
      style={
        {
          "--tag-bg": `${color}1a`,
          "--tag-prefix": color,
        } as React.CSSProperties
      }
    >
      {tagName}
    </Link>
  );
}
