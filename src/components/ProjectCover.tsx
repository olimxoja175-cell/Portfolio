import Image from "next/image";
import type { Project } from "@/data/site";

/** Small deterministic random generator, so the same project always gets the same artwork. */
function seeded(seed: number) {
  let s = seed * 9301 + 49297;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

/**
 * A project's cover. Shows the real image or video when one is set; otherwise draws an abstract cover from the project's `tone`.
 */
export default function ProjectCover({
  project,
  index,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
}: {
  project: Project;
  index: number;
  sizes?: string;
  priority?: boolean;
}) {
  if (project.cover?.type === "video") {
    return (
      <video
        src={project.cover.src}
        autoPlay
        muted
        loop
        playsInline
        aria-label={project.name}
        className="h-full w-full object-cover"
      />
    );
  }

  if (project.cover?.type === "image") {
    // A second picture for light backgrounds; CSS shows the one that matches the surface.
    const light = project.cover.srcLight && project.cover.srcLight !== project.cover.src ? project.cover.srcLight : null;
    return (
      <>
        {[
          { src: project.cover.src, theme: light ? "cover-on-dark" : "" },
          ...(light ? [{ src: light, theme: "cover-on-light" }] : []),
        ].map((image) => (
          <Image
            key={image.src}
            src={image.src}
            alt={project.name}
            fill
            sizes={sizes}
            priority={priority}
            // Pictures uploaded in the admin are served as they are.
            unoptimized={image.src.includes("/media/")}
            className={`object-cover object-top ${image.theme}`}
          />
        ))}
      </>
    );
  }

  const rand = seeded(index + 3);
  const cx = 260 + rand() * 280;
  const cy = 180 + rand() * 240;
  const rings = Array.from({ length: 9 }, (_, i) => 60 + i * (38 + rand() * 14));
  const tilt = -18 + rand() * 36;

  return (
    <svg
      viewBox="0 0 800 600"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={project.name}
      className="h-full w-full"
    >
      <defs>
        <radialGradient id={`glow-${project.slug}`} cx={cx / 800} cy={cy / 600} r="0.9">
          <stop offset="0" stopColor={project.tone} stopOpacity="1" />
          <stop offset="1" stopColor="#12151b" stopOpacity="1" />
        </radialGradient>
      </defs>
      <rect width="800" height="600" fill={`url(#glow-${project.slug})`} />
      <g fill="none" stroke="#eceef2" strokeWidth="1" transform={`rotate(${tilt} ${cx} ${cy})`}>
        {rings.map((r, i) => (
          <ellipse key={i} cx={cx} cy={cy} rx={r} ry={r * 0.62} opacity={0.34 - i * 0.03} />
        ))}
      </g>
      <circle cx={cx} cy={cy} r="7" fill="#9db4dd" />
      <text
        x="72"
        y="530"
        fill="#eceef2"
        fillOpacity="0.92"
        fontSize="150"
        fontWeight="600"
        letterSpacing="-8"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {String(index + 1).padStart(2, "0")}
      </text>
    </svg>
  );
}
