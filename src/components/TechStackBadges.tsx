const COLORS: Record<string, string> = {
  Python: "bg-[#3776ab] text-white",
  React: "bg-[#61dafb] text-slate-900",
  JavaScript: "bg-[#f7df1e] text-slate-900",
  TypeScript: "bg-[#3178c6] text-white",
  AWS: "bg-[#ff9900] text-slate-900",
  "Node.js": "bg-[#339933] text-white",
  PyTorch: "bg-[#ee4c2c] text-white",
  Flask: "bg-[#000000] text-white",
  AI: "bg-violet-500 text-white",
  ML: "bg-indigo-500 text-white",
  default: "bg-slate-200 text-slate-700",
};

export default function TechStackBadges({ stack }: { stack: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {stack.map((tech) => (
        <span
          key={tech}
          title={tech}
          className={`inline-flex h-7 min-w-[1.75rem] items-center justify-center rounded-full px-2 text-[10px] font-semibold ${COLORS[tech] ?? COLORS.default}`}
        >
          {tech.slice(0, 2).toUpperCase()}
        </span>
      ))}
    </div>
  );
}
