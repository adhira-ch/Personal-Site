import Link from "next/link";

interface NavListItemProps {
  navLink: string;
  label: string;
  activeLink?: string | null;
}

export default function NavListItem({
  navLink,
  label,
  activeLink,
}: NavListItemProps) {
  const url = navLink === "home" ? "/" : `/${navLink}/`;
  const isActive = navLink === activeLink;

  return (
    <li
      className={`after:block after:mx-auto after:h-[0.15em] after:bottom-0 after:w-0 after:bg-green-700 dark:after:bg-amber-400 after:transition-[all_ease_in_out_300ms] after:mt-1 hover:after:w-full ${
        isActive ? "nav-current" : ""
      }`}
    >
      <Link
        href={url}
        tabIndex={isActive ? -1 : undefined}
        className={`flex hover:text-black dark:hover:text-white p-1 text-sm md:text-base ${
          isActive ? "nav-current font-medium" : ""
        }`}
      >
        {label}
      </Link>
    </li>
  );
}
