import Image from "next/image";
import { Reveal } from "@/components/motion/Motion";
import { Photo } from "@/components/ui/Photo";
import { MailmunchForm } from "./MailmunchForm";

/**
 * Newsletter signup as a split panel on the light canvas: the stone sage with
 * palms joined runs to the screen edge on the left, and the heading, subtitle
 * and Mailmunch form sit beside it, aligned to the page edge on the right.
 */
export function Newsletter() {
  return (
    <section aria-labelledby="newsletter-title" className="split split-left hairline border-t">
      <div className="split-media">
        <Photo
          src="2020/03/bali-spirits-2.jpg"
          alt="Stone statue of a bearded sage with palms joined, at a Balinese shrine"
          ratio="fill"
          position="50% 35%"
          motion="parallax"
          sizes="(min-width: 1024px) 50vw, 100vw"
        />
      </div>
      <Reveal className="split-text">
        <div className="max-w-[34rem]">
          <Image src="/brand/lotus.png" alt="" width={188} height={134} className="h-10 w-auto" />
          <h2 id="newsletter-title" className="text-t2 mt-6">
            Join the Newsletter
          </h2>
          <p className="muted mt-4 max-w-[42ch] text-base leading-[1.5] font-medium tracking-[0.06em]">
            Stay informed on Iain’s teaching schedule and new articles. Quarterly updates – unsubscribe at any time.
          </p>
          <div className="mt-6 border-t border-sindoor/40 pt-2">
            <MailmunchForm />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
