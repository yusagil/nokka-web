interface SectionHeadingProps {
  id: string;
  eyebrow: string;
  heading: string;
  intro?: React.ReactNode;
  align?: "left" | "center";
}

export default function SectionHeading({
  id,
  eyebrow,
  heading,
  intro,
  align = "left",
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div className={centered ? "mx-auto max-w-[680px] text-center" : "max-w-[680px]"}>
      <p className="text-sm font-semibold tracking-wide text-nk-accent">{eyebrow}</p>
      <h2
        id={id}
        className="mt-3 text-balance text-[28px] font-semibold leading-[1.25] tracking-[-0.02em] text-nk-ink md:text-[38px] md:leading-[1.2]"
      >
        {heading}
      </h2>
      {intro && <p className="mt-4 text-pretty text-lg leading-relaxed text-nk-secondary">{intro}</p>}
    </div>
  );
}
