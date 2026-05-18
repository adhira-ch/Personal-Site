import Link from "next/link";

interface PaginationProps {
  currentPage: number;
  lastPage: number;
  basePath: string;
  hasPrev: boolean;
  hasNext: boolean;
  prevPage: number | null;
  nextPage: number | null;
}

export default function Pagination({
  currentPage,
  lastPage,
  basePath,
  hasPrev,
  hasNext,
  prevPage,
  nextPage,
}: PaginationProps) {
  const pageUrl = (page: number) =>
    page === 1 ? `${basePath}/` : `${basePath}/page/${page}/`;

  return (
    <div className="btn-group justify-center mt-12">
      {currentPage !== 1 && currentPage !== 2 && (
        <Link href={pageUrl(1)} className="btn">
          1
        </Link>
      )}

      {hasPrev && prevPage && (
        <Link href={pageUrl(prevPage)} className="btn">
          {prevPage}
        </Link>
      )}

      <span className="btn btn-active btn-disabled">{currentPage}</span>

      {hasNext && nextPage && (
        <Link href={pageUrl(nextPage)} className="btn">
          {nextPage}
        </Link>
      )}

      {currentPage !== lastPage && currentPage + 1 !== lastPage && (
        <Link href={pageUrl(lastPage)} className="btn">
          {lastPage}
        </Link>
      )}
    </div>
  );
}
