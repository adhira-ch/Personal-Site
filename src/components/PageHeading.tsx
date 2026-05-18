interface PageHeadingProps {
  title: string;
  accent?: string;
}

export default function PageHeading({ title, accent }: PageHeadingProps) {
  if (accent) {
    return (
      <h1 className="text-center text-3xl sm:text-4xl font-bold mb-12">
        {title}{" "}
        <span className="text-accent-purple">{accent}</span>
      </h1>
    );
  }

  return (
    <h1 className="text-center text-3xl sm:text-4xl font-bold mb-12">
      <span className="text-accent-purple">{title}</span>
    </h1>
  );
}
