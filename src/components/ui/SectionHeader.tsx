import Accent from "@/components/ui/Accent";
import Reveal from "@/components/ui/Reveal";

/**
 * The opening of every section: a numbered mono caption, a large title
 * and an optional line of text on the right.
 */
export default function SectionHeader({
  index,
  label,
  title,
  text,
  id,
}: {
  index: string;
  label: string;
  title: string;
  text?: string;
  /** id of the heading, for aria-labelledby on the section. */
  id: string;
}) {
  return (
    <div className="mb-14 grid gap-8 md:mb-20 md:grid-cols-12 md:items-end">
      <Reveal className="md:col-span-7">
        <p className="eyebrow mb-5 flex items-center gap-3">
          <span className="text-accent-ink">{index}</span>
          <span className="h-px w-8 bg-line-strong" aria-hidden="true" />
          {label}
        </p>
        <h2 id={id} className="text-[clamp(2.25rem,5.5vw,4.25rem)] leading-[1.02] font-semibold tracking-[-0.045em] text-balance">
          <Accent text={title} />
        </h2>
      </Reveal>
      {text && (
        <Reveal delay={0.1} className="md:col-span-4 md:col-start-9">
          <p className="max-w-[42ch] text-pretty text-muted">{text}</p>
        </Reveal>
      )}
    </div>
  );
}
