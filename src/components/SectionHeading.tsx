export default function SectionHeading({
  title,
  accent,
  subtitle,
  wide = false,
}: {
  title: string;
  accent: string;
  subtitle?: string;
  wide?: boolean;
}) {
  return (
    <div
      className={`mx-auto mb-12 text-center sm:mb-16 ${
        wide ? "max-w-3xl" : "max-w-2xl"
      }`}
    >
      <h2 className="text-3xl font-bold tracking-tight text-strong sm:text-4xl">
        {title} <span className="text-accent-text">{accent}</span>
      </h2>
      <div
        className="mx-auto mt-4 h-1 w-12 rounded-full bg-accent"
        aria-hidden="true"
      />
      {subtitle ? (
        <p className="mt-4 text-base leading-relaxed text-muted">{subtitle}</p>
      ) : null}
    </div>
  );
}
