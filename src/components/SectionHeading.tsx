interface SectionHeadingProps {
  children: React.ReactNode;
}

export default function SectionHeading({ children }: SectionHeadingProps) {
  return (
    <h2 className="mx-auto text-center mb-8 bg-gradient-to-r from-purple-500 via-purple-700 to-purple-900 text-transparent bg-clip-text text-4xl border-b-2 border-purple-600 font-semibold w-fit">
      {children}
    </h2>
  );
}
