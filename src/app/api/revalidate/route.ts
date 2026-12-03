import { revalidateTag } from "next/cache";
import { CONTENT_TAG } from "@/lib/site-data";

/** Called by the Django admin after every save, so changes show up on the site at once. */
export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { secret?: string } | null;
  if (!body || body.secret !== (process.env.REVALIDATE_SECRET ?? "dev-secret")) {
    return Response.json({ ok: false }, { status: 401 });
  }
  revalidateTag(CONTENT_TAG, { expire: 0 });
  return Response.json({ ok: true });
}
