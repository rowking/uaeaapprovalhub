// Triggered automatically by Netlify whenever the contact form receives a
// verified submission. It emails the inquiry to the business inboxes so the
// team is notified immediately — the submission is always saved in the
// Netlify "Forms" dashboard regardless of whether this email succeeds.
//
// Setup required for email delivery: add a RESEND_API_KEY environment variable
// (Resend free tier works). Optionally set MAIL_FROM to a sender on a domain
// you have verified in Resend (defaults to Resend's shared onboarding sender).

const RECIPIENTS = ["info@uaeapprovalhub.com", "info@megavolt.ae"];

type SubmissionEvent = {
  payload?: {
    form_name?: string;
    data?: Record<string, string>;
    created_at?: string;
  };
};

export default async (req: Request) => {
  let body: SubmissionEvent = {};
  try {
    body = (await req.json()) as SubmissionEvent;
  } catch {
    // Non-JSON invocation (e.g. manual test) — nothing to forward.
    return new Response("No payload", { status: 200 });
  }

  const data = body.payload?.data ?? {};
  const apiKey = process.env.RESEND_API_KEY;

  // Without an email provider key the inquiry is still captured in the Forms
  // dashboard; we just cannot send the notification email yet.
  if (!apiKey) {
    console.warn(
      "submission-created: RESEND_API_KEY is not set — inquiry saved to the " +
        "Forms dashboard but no notification email was sent."
    );
    return new Response("Saved (email not configured)", { status: 200 });
  }

  const name = data.name || "Unknown";
  const rows = Object.entries(data)
    .filter(([key]) => key !== "bot-field" && key !== "form-name" && key !== "subject")
    .map(
      ([key, value]) =>
        `<tr><td style="padding:6px 12px;font-weight:600;text-transform:capitalize">${key}</td>` +
        `<td style="padding:6px 12px">${(value ?? "").toString().replace(/</g, "&lt;")}</td></tr>`
    )
    .join("");

  const html =
    `<h2>New website inquiry</h2>` +
    `<table style="border-collapse:collapse;font-family:sans-serif">${rows}</table>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.MAIL_FROM || "UAE Approval Hub <onboarding@resend.dev>",
      to: RECIPIENTS,
      reply_to: data.email || undefined,
      subject: `New inquiry from ${name} — UAE Approval Hub`,
      html,
    }),
  });

  if (!res.ok) {
    const detail = await res.text();
    console.error("submission-created: email send failed", res.status, detail);
    // Return 200 so Netlify does not retry indefinitely; the submission is safe.
    return new Response("Saved (email send failed)", { status: 200 });
  }

  return new Response("Notified", { status: 200 });
};
