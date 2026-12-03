/**
 * Contact form endpoint.
 *
 * Messages are delivered to your Telegram through a bot. To switch it on,
 * create a bot with @BotFather and set two environment variables
 * (see .env.example):
 *
 *   TELEGRAM_BOT_TOKEN   the bot's token
 *   TELEGRAM_CHAT_ID     your chat id (send /start to the bot first)
 *
 * Until both are set, the endpoint answers "not_configured" and the form
 * falls back to opening the visitor's email app instead.
 */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// `code` is translated by the form (see `form.errors` in src/i18n/ui.ts).
const fail = (status: number, code: string) => Response.json({ ok: false, code }, { status });

export async function POST(request: Request) {
  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return fail(400, "generic");
  }

  const name = String(data.name ?? "").trim();
  const email = String(data.email ?? "").trim();
  const message = String(data.message ?? "").trim();

  // Honeypot field: real visitors never see or fill it.
  if (String(data.company ?? "").trim()) return Response.json({ ok: true });

  if (!name || name.length > 100) return fail(400, "invalid_name");
  if (!EMAIL.test(email) || email.length > 200) return fail(400, "invalid_email");
  if (message.length < 10 || message.length > 4000) return fail(400, "invalid_message");

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  // Answered with 200 on purpose: this is an expected state the form handles, not a failure.
  if (!token || !chatId) return Response.json({ ok: false, code: "not_configured" });

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: `New portfolio message\n\nFrom: ${name}\nEmail: ${email}\n\n${message}`,
        disable_web_page_preview: true,
      }),
    });
    if (!res.ok) return fail(502, "delivery_failed");
  } catch {
    return fail(502, "delivery_failed");
  }

  return Response.json({ ok: true });
}
