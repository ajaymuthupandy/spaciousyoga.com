"use server";

export type ContactField = "name" | "email" | "subject" | "message";

export type ContactState = {
  status: "idle" | "invalid" | "sent" | "unavailable" | "error";
  errors?: Partial<Record<ContactField, string>>;
  values?: Partial<Record<ContactField, string>>;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values: Record<ContactField, string>) {
  const errors: Partial<Record<ContactField, string>> = {};
  if (!values.name) errors.name = "Please enter your name.";
  else if (values.name.length > 120) errors.name = "Please keep your name under 120 characters.";
  if (!values.email) errors.email = "Please enter your email address so Iain can reply.";
  else if (!EMAIL_RE.test(values.email)) errors.email = "That email address doesn’t look complete, for example name@example.com.";
  if (values.subject.length > 200) errors.subject = "Please keep the subject under 200 characters.";
  if (!values.message) errors.message = "Please write a message.";
  else if (values.message.length < 10) errors.message = "Your message is very short. Could you add a little more detail?";
  else if (values.message.length > 5000) errors.message = "Please keep your message under 5,000 characters.";
  return errors;
}

/**
 * Sends the message with Resend (https://resend.com) when RESEND_API_KEY,
 * CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL are configured. Without them the
 * action reports "unavailable" and the form offers a prefilled email instead;
 * it never pretends a message was delivered.
 */
export async function sendContactMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const values = {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    subject: String(formData.get("subject") ?? "").trim(),
    message: String(formData.get("message") ?? "").trim(),
  };

  // Honeypot: real visitors never see or fill this field.
  if (String(formData.get("website") ?? "") !== "") {
    return { status: "sent" };
  }

  const errors = validate(values);
  if (Object.keys(errors).length) return { status: "invalid", errors, values };

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    return { status: "unavailable", values };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: values.email,
        subject: `[spaciousyoga.com] ${values.subject || `Message from ${values.name}`}`,
        text: `Name: ${values.name}\nEmail: ${values.email}\nSubject: ${values.subject || "(none)"}\n\n${values.message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("Contact form: Resend responded", res.status, await res.text().catch(() => ""));
      return { status: "error", values };
    }
    return { status: "sent" };
  } catch (err) {
    console.error("Contact form: send failed", err);
    return { status: "error", values };
  }
}
