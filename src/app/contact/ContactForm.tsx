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

export function ContactForm() {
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
      <div ref={statusRef} tabIndex={-1} role="status" className="border-l-2 border-success bg-paper-raised px-6 py-8 outline-none">
        <p className="font-display text-[1.75rem] leading-tight">Thank you, your message has been sent.</p>
        <p className="mt-3 text-ink-soft">Iain will reply to the email address you gave.</p>
      </div>
    );
  }

  const v = state.values ?? {};
  const fallbackHref = mailto(site.email, v.subject || `Message from ${v.name ?? "the website"}`, v.message);
  const inputClass = (invalid: boolean) =>
    `mt-2 block w-full rounded-[2px] border bg-paper-raised px-4 py-3 text-[1rem] text-ink transition-colors placeholder:text-ink-soft/60 focus:border-forest focus:outline-2 focus:outline-offset-2 focus:outline-ochre ${
      invalid ? "border-error" : "border-line-strong hover:border-ink-soft"
    }`;

  return (
    <form ref={formRef} action={action} noValidate className="space-y-6" aria-describedby="form-note">
      {(state.status === "unavailable" || state.status === "error") && (
        <div ref={statusRef} tabIndex={-1} role="alert" className="border-l-2 border-error bg-paper-raised px-5 py-4 outline-none">
          <p className="font-semibold">
            {state.status === "unavailable"
              ? "The contact form isn’t able to send messages right now."
              : "Something went wrong and your message wasn’t sent."}
          </p>
          <p className="mt-1 text-ink-soft">
            Your message is still below.{" "}
            <a href={fallbackHref} className="font-semibold text-ink underline underline-offset-4">
              Send it from your email app instead
            </a>{" "}
            (it opens with your message filled in), or write to {site.email}.
          </p>
        </div>
      )}

      <p id="form-note" className="text-small text-ink-soft">
        All fields are required unless marked optional.
      </p>

      <div className="grid gap-6 sm:grid-cols-2">
        {fields.map((f) => {
          const error = state.errors?.[f.name];
          return (
            <div key={f.name} className={f.name === "subject" ? "sm:col-span-2" : ""}>
              <label htmlFor={`contact-${f.name}`} className="font-semibold">
                {f.label}
                {!f.required && <span className="font-normal text-ink-soft"> (optional)</span>}
              </label>
              <input
                id={`contact-${f.name}`}
                name={f.name}
                type={f.type ?? "text"}
                required={f.required}
                autoComplete={f.autoComplete}
                defaultValue={v[f.name]}
                aria-invalid={error ? true : undefined}
                aria-describedby={[error && `contact-${f.name}-error`, f.hint && `contact-${f.name}-hint`].filter(Boolean).join(" ") || undefined}
                className={inputClass(Boolean(error))}
              />
              {f.hint && (
                <p id={`contact-${f.name}-hint`} className="mt-1.5 text-small text-ink-soft">
                  {f.hint}
                </p>
              )}
              {error && (
                <p id={`contact-${f.name}-error`} className="mt-1.5 text-small font-medium text-error">
                  {error}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div>
        <label htmlFor="contact-message" className="font-semibold">
          Your message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={7}
          required
          defaultValue={v.message}
          aria-invalid={state.errors?.message ? true : undefined}
          aria-describedby={state.errors?.message ? "contact-message-error" : undefined}
          className={`${inputClass(Boolean(state.errors?.message))} resize-y`}
        />
        {state.errors?.message && (
          <p id="contact-message-error" className="mt-1.5 text-small font-medium text-error">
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
        className="inline-flex min-h-12 items-center justify-center bg-forest px-7 font-semibold text-on-forest transition-colors hover:bg-forest-deep disabled:cursor-progress disabled:opacity-70"
      >
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
