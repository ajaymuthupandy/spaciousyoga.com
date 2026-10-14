"use client";

import { useActionState, useEffect, useRef } from "react";
import { mailto, site } from "@/lib/site";
import { sendContactMessage, type ContactField, type ContactState } from "./actions";

const initial: ContactState = { status: "idle" };

const fields: { name: ContactField; label: string; type?: string; required: boolean; autoComplete?: string; hint?: string }[] = [
  { name: "name", label: "Your name", required: true, autoComplete: "name" },
  { name: "email", label: "Your email", type: "email", required: true, autoComplete: "email" },
  { name: "subject", label: "Subject", required: false, hint: "Optional, e.g. “First practice on 3 November”" },
];

/**
 * subject presets the subject field; messagePlaceholder suggests what to write
 * (the home page uses both to ask for the first-practice details).
 */
export function ContactForm({ subject, messagePlaceholder }: { subject?: string; messagePlaceholder?: string } = {}) {
  const [state, action, pending] = useActionState(sendContactMessage, initial);
  const statusRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  // Move focus to the first invalid field, or to the status message after sending.
  useEffect(() => {
    if (state.status === "invalid" && state.errors) {
      const first = (["name", "email", "subject", "message"] as ContactField[]).find((f) => state.errors?.[f]);
      if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    } else if (state.status !== "idle") {
      statusRef.current?.focus();
    }
  }, [state]);

  if (state.status === "sent") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="hairline border border-l-success px-8 py-10 outline-none">
        <p className="font-display text-t3">Thank you, your message has been sent.</p>
        <p className="muted mt-3">Iain will reply to the email address you gave.</p>
      </div>
    );
  }

  const v = state.values ?? {};
  const fallbackHref = mailto(site.email, v.subject || `Message from ${v.name ?? "the website"}`, v.message);
  const inputClass = (invalid: boolean) =>
    `mt-2 block w-full border-0 border-b bg-transparent px-0 py-3 text-[1.0625rem] text-ink placeholder:text-ink-muted/70 transition-colors duration-300 focus:border-ink focus:shadow-[0_1px_0_0_var(--color-ink)] focus:outline-none ${
      invalid ? "border-error" : "border-rule-strong hover:border-ink"
    }`;

  return (
    <form ref={formRef} action={action} noValidate className="space-y-8" aria-describedby="form-note">
      {(state.status === "unavailable" || state.status === "error") && (
        <div ref={statusRef} tabIndex={-1} role="alert" className="hairline border border-l-error px-6 py-5 outline-none">
          <p className="font-medium">
            {state.status === "unavailable"
              ? "The contact form isn’t able to send messages right now."
              : "Something went wrong and your message wasn’t sent."}
          </p>
          <p className="muted mt-1">
            Your message is still below.{" "}
            <a href={fallbackHref} className="font-medium text-ink underline underline-offset-4">
              Send it from your email app instead
            </a>{" "}
            (it opens with your message filled in), or write to {site.email}.
          </p>
        </div>
      )}

      <p id="form-note" className="muted text-fine">
        All fields are required unless marked optional.
      </p>

      <div className="grid gap-8 sm:grid-cols-2">
        {fields.map((f) => {
          const error = state.errors?.[f.name];
          return (
            <div key={f.name} className={f.name === "subject" ? "sm:col-span-2" : ""}>
              <label htmlFor={`contact-${f.name}`} className="text-fine font-medium">
                {f.label}
                {!f.required && <span className="muted font-normal"> (optional)</span>}
              </label>
              <input
                id={`contact-${f.name}`}
                name={f.name}
                type={f.type ?? "text"}
                required={f.required}
                autoComplete={f.autoComplete}
                defaultValue={v[f.name] ?? (f.name === "subject" ? subject : undefined)}
                aria-invalid={error ? true : undefined}
                aria-describedby={[error && `contact-${f.name}-error`, f.hint && `contact-${f.name}-hint`].filter(Boolean).join(" ") || undefined}
                className={inputClass(Boolean(error))}
              />
              {f.hint && (
                <p id={`contact-${f.name}-hint`} className="muted mt-2 text-fine">
                  {f.hint}
                </p>
              )}
              {error && (
                <p id={`contact-${f.name}-error`} className="mt-2 text-fine font-medium text-error">
                  {error}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div>
        <label htmlFor="contact-message" className="text-fine font-medium">
          Your message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={7}
          required
          defaultValue={v.message}
          placeholder={messagePlaceholder}
          aria-invalid={state.errors?.message ? true : undefined}
          aria-describedby={state.errors?.message ? "contact-message-error" : undefined}
          className={`${inputClass(Boolean(state.errors?.message))} resize-y`}
        />
        {state.errors?.message && (
          <p id="contact-message-error" className="mt-2 text-fine font-medium text-error">
            {state.errors.message}
          </p>
        )}
      </div>

      {/* Honeypot for bots; hidden from people and assistive technology. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="btn btn-solid disabled:cursor-progress disabled:opacity-70"
      >
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
