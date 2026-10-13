"use client";

import { useState } from "react";
import { site } from "@/lib/site";

/**
 * Native signup form for the existing Mailmunch list (site 654674, widget
 * 896965), so it can be styled with the site rather than an iframe. It posts
 * the same fields the Mailmunch widget does into a hidden frame, which keeps
 * the visitor on the page; Mailmunch then sends its confirmation email.
 */
const ACTION = `https://forms.mailmunch.co/form/${site.mailmunchSiteId}/${site.mailmunchWidgetId}/submit`;
const FIELDS = {
  email: { dataId: "2434948", fieldId: "6383180", label: "Email" },
  name: { dataId: "2434952", fieldId: "6383173", label: "Name" },
};
const FRAME = "mailmunch-submit";

function Hidden({ field }: { field: (typeof FIELDS)[keyof typeof FIELDS] }) {
  const base = `contact[contact_fields_attributes][${field.dataId}]`;
  return (
    <>
      <input type="hidden" name={`${base}[label]`} value={field.label} />
      <input type="hidden" name={`${base}[custom_field_data_id]`} value={field.dataId} />
      <input type="hidden" name={`${base}[custom_field_id]`} value={field.fieldId} />
    </>
  );
}

const input =
  "h-12 w-full border border-rule bg-white px-4 text-[1rem] text-ink placeholder:text-ink-muted/80 transition-colors focus:border-clay focus:outline-none";

export function MailmunchForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <p role="status" className="muted mt-2">
        Thank you for signing up. Please check your email and confirm the subscription link.
      </p>
    );
  }

  return (
    <>
      <form action={ACTION} method="post" target={FRAME} acceptCharset="UTF-8" onSubmit={() => setSent(true)}>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block">
            <span className="sr-only">Email</span>
            <input
              type="email"
              required
              autoComplete="email"
              name={`contact[contact_fields_attributes][${FIELDS.email.dataId}][value]`}
              placeholder="Enter your email"
              className={input}
            />
          </label>
          <label className="block">
            <span className="sr-only">Name</span>
            <input
              type="text"
              autoComplete="name"
              name={`contact[contact_fields_attributes][${FIELDS.name.dataId}][value]`}
              placeholder="Enter name"
              className={input}
            />
          </label>
        </div>
        <Hidden field={FIELDS.email} />
        <Hidden field={FIELDS.name} />
        <button
          type="submit"
          className="mt-3 h-12 w-full bg-clay text-[1rem] text-white transition-colors duration-300 hover:bg-sindoor"
        >
          Subscribe
        </button>
      </form>
      <iframe name={FRAME} title="Newsletter signup" hidden />
    </>
  );
}
