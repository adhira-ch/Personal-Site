import { pages } from "@/lib/content";
import { getAllPosts } from "@/lib/posts";
import ArticleCard from "@/components/ArticleCard";

export const metadata = { title: "Blog" };

export default function BlogPage() {
  const posts = getAllPosts();
  const t = pages.blog;

  return (
    <div>
      <h1 className="text-center text-3xl sm:text-4xl font-bold mb-12">
        <span className="text-accent-purple">{t.title}</span>
      </h1>
      {posts.length === 0 ? (
        <div className="portfolio-card text-center py-16 px-6">
          <p className="text-lg text-base-content/70 mb-2">{t.emptyTitle}</p>
          <p className="text-sm text-base-content/50">{t.emptySubtitle}</p>
        </div>
      ) : (
        <div className="flex flex-col gap-12">
          {posts.map((post) => (
            <ArticleCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
