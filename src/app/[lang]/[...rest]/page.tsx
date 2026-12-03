import { notFound } from "next/navigation";

// Any address that matches no page lands here, so the 404 keeps the site's
// layout, theme and language.
export const instant = false;

export default async function CatchAll({ params }: PageProps<"/[lang]/[...rest]">) {
  await params;
  notFound();
}
