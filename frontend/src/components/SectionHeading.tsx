type Props = {
  eyebrow: string;
  title: string;
  description: string;
};

export default function SectionHeading({ eyebrow, title, description }: Props) {
  return (
    <div className="max-w-2xl">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-cyanGlow">{eyebrow}</p>
      <h2 className="font-display text-3xl font-bold text-white md:text-5xl">{title}</h2>
      <p className="mt-4 text-base leading-8 text-haze/80">{description}</p>
    </div>
  );
}
