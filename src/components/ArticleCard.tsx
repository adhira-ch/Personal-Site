import Link from "next/link";
import Image from "next/image";
import TagButton from "./TagButton";
import type { Post } from "@/lib/posts";

interface ArticleCardProps {
  post: Post;
  lazyLoading?: boolean;
}

export default function ArticleCard({ post, lazyLoading }: ArticleCardProps) {
  const { frontmatter, url, readingTimeText, content } = post;
  const description =
    frontmatter.description ||
    content.split("\n").find((line) => line.trim().length > 0)?.trim();

  return (
    <div
      className="card sm:card-side bg-base-200 max-w-[90%] w-[52rem] mx-auto scale-100 hover:scale-105 transition-[transform_250ms]
      shadow-[0px_0px_20px_2px_rgb(0_0_0_/_50%)] dark:shadow-[0px_0px_20px_2px_rgb(255_255_255_/_50%)]
      focus-within:outline focus-within:outline-2 focus-within:outline-secondary"
    >
      {frontmatter.image && (
        <figure className="pt-4 sm:pt-0 rounded">
          <Image
            width={300}
            height={200}
            loading={lazyLoading ? "lazy" : "eager"}
            className="m-2 max-w-[300px] max-h-[200px] aspect-video object-cover"
            src={frontmatter.image}
            alt={frontmatter.imageDescription ?? frontmatter.title}
          />
        </figure>
      )}

      <div className="card-body">
        <h2 className="card-title">{frontmatter.title}</h2>
        <PostTags tags={frontmatter.tags} />
        <p className="line-clamp-4 md:line-clamp-3">{description}</p>
        <div className="card-actions justify-end items-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 stroke-warning"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
            />
          </svg>
          <span>{readingTimeText}</span>
          <Link href={url} className="btn btn-outline btn-primary capitalize">
            Read more…
          </Link>
        </div>
      </div>
    </div>
  );
}

function PostTags({ tags }: { tags: string[] }) {
  return (
    <div className="flex gap-2 flex-wrap">
      {tags.map((tag) => (
        <TagButton key={tag} tagName={tag} />
      ))}
    </div>
  );
}
