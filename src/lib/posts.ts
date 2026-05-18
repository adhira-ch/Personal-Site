import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";
import readingTime from "reading-time";

const postsDirectory = path.join(process.cwd(), "content/blog");

export interface PostFrontmatter {
  title: string;
  date: string;
  image?: string;
  imageDescription?: string;
  tags: string[];
  description?: string;
  draft?: boolean;
}

export interface Post {
  slug: string;
  url: string;
  frontmatter: PostFrontmatter;
  content: string;
  htmlContent: string;
  readingTimeText: string;
}

function getPostSlugs(): string[] {
  if (!fs.existsSync(postsDirectory)) return [];
  return fs
    .readdirSync(postsDirectory)
    .filter((file) => file.endsWith(".md") && file !== "template.md");
}

export function getAllPosts(includeDrafts = false): Post[] {
  const slugs = getPostSlugs();

  const posts = slugs.map((filename) => {
    const slug = filename.replace(/\.md$/, "");
    const fullPath = path.join(postsDirectory, filename);
    const fileContents = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(fileContents);
    const processedContent = remark().use(html).processSync(content);
    const htmlContent = processedContent.toString();
    const stats = readingTime(content);

    return {
      slug,
      url: `/blog/${slug}/`,
      frontmatter: data as PostFrontmatter,
      content,
      htmlContent,
      readingTimeText: stats.text,
    };
  });

  const filtered = includeDrafts
    ? posts
    : posts.filter((post) => post.frontmatter.draft !== true);

  return filtered.sort(
    (a, b) =>
      new Date(b.frontmatter.date).getTime() -
      new Date(a.frontmatter.date).getTime()
  );
}

export function getPostBySlug(slug: string): Post | undefined {
  return getAllPosts(true).find((post) => post.slug === slug);
}

export function getFeaturedPosts(limit = 3): Post[] {
  return getAllPosts().filter((post) =>
    post.frontmatter.tags.includes("featured")
  ).slice(0, limit);
}

export function getPostsByTag(tag: string): Post[] {
  return getAllPosts().filter((post) =>
    post.frontmatter.tags.includes(tag)
  );
}

export function paginate<T>(items: T[], pageSize: number, page: number) {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const start = (currentPage - 1) * pageSize;
  const data = items.slice(start, start + pageSize);

  return {
    data,
    currentPage,
    lastPage: totalPages,
    hasPrev: currentPage > 1,
    hasNext: currentPage < totalPages,
    prevPage: currentPage > 1 ? currentPage - 1 : null,
    nextPage: currentPage < totalPages ? currentPage + 1 : null,
  };
}

export function getSearchIndex() {
  return getAllPosts().map((post) => ({
    title: post.frontmatter.title,
    url: post.url,
    description: post.frontmatter.description,
    tags: post.frontmatter.tags,
  }));
}
