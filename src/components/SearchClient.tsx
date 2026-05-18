"use client";

import { useMemo, useState } from "react";
import Fuse from "fuse.js";
import Link from "next/link";

interface SearchItem {
  title: string;
  url: string;
  description?: string;
  tags: string[];
}

interface SearchClientProps {
  posts: SearchItem[];
}

export default function SearchClient({ posts }: SearchClientProps) {
  const [query, setQuery] = useState("");

  const fuse = useMemo(
    () =>
      new Fuse(posts, {
        ignoreLocation: true,
        keys: ["title", "description"],
      }),
    [posts]
  );

  const results = query ? fuse.search(query) : [];

  return (
    <>
      <input
        id="searchBox"
        aria-label="search box"
        autoFocus
        type="text"
        placeholder="Type here"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="input input-bordered input-info w-full max-w-lg block mx-auto"
      />

      <div className="mt-12 grid grid-cols-[repeat(auto-fit,minmax(375px,1fr))] gap-8 justify-items-center">
        {results.map(({ item }) => (
          <div
            key={item.url}
            className="card w-96 bg-base-100 shadow-[0px_0px_5px_3px_rgb(0_0_0_/_50%)] dark:shadow-[0px_0px_5px_3px_rgb(255_255_255_/_50%)]"
          >
            <div className="card-body">
              <h2 className="card-title">{item.title}</h2>
              {item.description && <p>{item.description}</p>}
              <div className="card-actions justify-end flex-wrap gap-1">
                {item.tags.map((tag) => (
                  <div key={tag} className="badge badge-outline">
                    {tag}
                  </div>
                ))}
              </div>
              <div className="card-actions justify-end">
                <Link href={item.url} className="btn btn-primary">
                  Read more
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
