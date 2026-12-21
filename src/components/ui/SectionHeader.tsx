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
  wide = false,
}: {
  index: string;
  label: string;
  title: string;
  text?: string;
  /** id of the heading, for aria-labelledby on the section. */
  id: string;
  /** For a long title: use the full width with a smaller size, so no empty column is left beside it. */
  wide?: boolean;
}) {
  return (
    <div className="mb-14 grid gap-8 md:mb-20 md:grid-cols-12 md:items-end">
      <Reveal className={wide ? "md:col-span-12" : "md:col-span-7"}>
        <p className="eyebrow mb-5 flex items-center gap-3">
          <span className="text-accent-ink">{index}</span>
          <span className="h-px w-8 bg-line-strong" aria-hidden="true" />
          {label}
        </p>
        <h2
          id={id}
          className={`leading-[1.05] font-semibold tracking-[-0.045em] text-balance ${
            wide ? "max-w-[30ch] text-[clamp(2rem,4.2vw,3.5rem)]" : "text-[clamp(2.25rem,5.5vw,4.25rem)]"
          }`}
        >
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
