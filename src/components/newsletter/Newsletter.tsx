import Image from "next/image";
import { Reveal } from "@/components/motion/Motion";
import { MailmunchForm } from "./MailmunchForm";

/**
 * Mirrors the newsletter panel on the original site: a centred heading, subtitle,
 * the Mailmunch form and the Spacious Yoga mark underneath, set on the light
 * canvas so the site keeps to its two surfaces.
 */
export function Newsletter() {
  return (
    <section aria-labelledby="newsletter-title" className="hairline border-t">
      <Reveal className="wrap block-y-sm mx-auto flex max-w-[44rem] flex-col items-center text-center">
        <h2 id="newsletter-title" className="text-t2">
          Join the Newsletter
        </h2>
        <p className="muted mt-4 max-w-[42ch] text-base leading-[1.5] font-medium tracking-[0.06em]">
          Stay informed on Iain’s teaching schedule and new articles. Quarterly updates – unsubscribe at any time.
        </p>
        {/* The Mailmunch iframe carries its own padding above and below the fields, so no extra margin here. */}
        <div className="mt-2 w-full">
          <MailmunchForm />
        </div>
        <Image
          src="/images/wp/2020/05/spaciousyoga-logo-04@2.png"
          alt="Spacious Yoga"
          width={330}
          height={200}
          sizes="168px"
          className="mt-2 h-auto w-[168px]"
        />
      </Reveal>
    </section>
  );
}
