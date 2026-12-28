import { ORIGINS } from "@/data/origins";

/** Says at a glance whether a project comes from ORANTIR or from school, and how it was made. */
export function OriginLabel({ slug, className = "" }: { slug: string; className?: string }) {
  const origin = ORIGINS[slug];
  if (!origin) return null;
  return (
    <p className={`flex flex-wrap items-center gap-x-4 gap-y-2 text-[17px] font-bold md:text-[20px] ${className}`}>
      <span className={`rounded-full px-4 py-1.5 text-[#121411] ${origin.from === "ORANTIR" ? "bg-[#E6E1D6] font-[family-name:var(--font-manrope)] tracking-[-0.02em]" : "bg-white"}`}>{origin.from}</span>
      {origin.note}
    </p>
  );
}
