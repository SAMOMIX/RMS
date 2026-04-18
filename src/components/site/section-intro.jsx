export function SectionIntro({ eyebrow, title, description, align = "left" }) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="text-xs uppercase tracking-[0.4em] text-[#5d82a7]">{eyebrow}</p>
      <h2 className="mt-4 text-4xl font-bold text-black sm:text-5xl">{title}</h2>
      <p className="mt-5 text-base leading-8 text-black sm:text-lg">{description}</p>
    </div>
  );
}
