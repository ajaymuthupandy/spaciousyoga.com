"use client";

import { useEffect, useRef, useState } from "react";
import { mailto, site } from "@/lib/site";

const SCRIPT_ID = "mailmunch-script";

/**
 * Embeds the existing Mailmunch signup form (site 654674, widget 896965), the
 * same list the WordPress site used. The vendor script is only requested when
 * the form is about to scroll into view. If it cannot load (blocked, offline),
 * a plain email alternative is shown instead of an empty box.
 */
export function MailmunchForm() {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "loading" | "ready" | "failed">("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let timeout: ReturnType<typeof setTimeout>;
    let watcher: MutationObserver | undefined;

    const load = () => {
      setState("loading");
      watcher = new MutationObserver(() => {
        if (el.querySelector("iframe, form")) {
          setState("ready");
          watcher?.disconnect();
          clearTimeout(timeout);
        }
      });
      watcher.observe(el, { childList: true, subtree: true });
      timeout = setTimeout(() => {
        if (!el.querySelector("iframe, form")) setState("failed");
        watcher?.disconnect();
      }, 9000);

      // Re-inject on each mount so the widget is found after client-side navigation.
      document.getElementById(SCRIPT_ID)?.remove();
      const script = document.createElement("script");
      script.id = SCRIPT_ID;
      script.src = "https://a.mailmunch.co/app/v1/site.js";
      script.async = true;
      script.dataset.plugin = "mailmunch";
      script.dataset.mailmunchSiteId = site.mailmunchSiteId;
      script.onerror = () => setState("failed");
      document.body.appendChild(script);
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          load();
        }
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      watcher?.disconnect();
      clearTimeout(timeout);
    };
  }, []);

  return (
    <div>
      <div ref={ref} className="min-h-[7.5rem]" aria-busy={state === "loading"}>
        <div className={`mailmunch-forms-short-code mailmunch-forms-widget-${site.mailmunchWidgetId}`} style={{ display: "none" }} />
        {state === "loading" && <p className="text-small text-on-forest-soft">Loading the signup form…</p>}
      </div>
      {state === "failed" && (
        <p className="text-on-forest-soft" role="status">
          The signup form could not load (sometimes a content blocker prevents it).{" "}
          <a
            className="text-on-forest underline underline-offset-4"
            href={mailto(site.email, "Newsletter signup", "Please add me to the Spacious Yoga newsletter.\n\nName:\n")}
          >
            Email Iain to join the list
          </a>
          .
        </p>
      )}
    </div>
  );
}
