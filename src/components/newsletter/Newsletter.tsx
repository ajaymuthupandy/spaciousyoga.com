import Image from "next/image";
import { Reveal } from "@/components/motion/Motion";
import { MailmunchForm } from "./MailmunchForm";

/**
 * Newsletter signup: a garden photograph runs edge to edge and a rice-paper
 * card sits centred on it with the lotus mark, heading, subtitle and form.
 * The photo is a plain file so it can be swapped without touching code.
 */
export function Newsletter() {
  return (
    <section aria-labelledby="newsletter-title" className="compact relative isolate overflow-hidden">
      <Image
        src="/images/home/newsletter-garden.jpg"
        alt=""
        fill
        sizes="100vw"
        quality={80}
        className="-z-10 object-cover"
        style={{ objectPosition: "60% 40%" }}
      />
      <div className="wrap flex justify-center py-16 lg:py-20">
        <Reveal className="w-full max-w-[37rem] bg-canvas/95 px-6 py-8 text-center shadow-[0_24px_60px_-30px_rgb(27_36_31/0.45)] sm:px-14 sm:py-9">
          <span
            aria-hidden
            className="mx-auto block h-10 w-12 bg-clay"
            style={{
              maskImage: "url(/brand/lotus.png)",
              WebkitMaskImage: "url(/brand/lotus.png)",
              maskSize: "contain",
              WebkitMaskSize: "contain",
              maskRepeat: "no-repeat",
              WebkitMaskRepeat: "no-repeat",
              maskPosition: "center",
              WebkitMaskPosition: "center",
            }}
          />
          <h2 id="newsletter-title" className="text-t2 mt-4">
            Join the Newsletter
          </h2>
          <p className="muted mx-auto mt-3 max-w-[42ch] text-base leading-[1.5] font-medium tracking-[0.06em]">
            Stay informed on Iain’s teaching schedule and new articles. Quarterly updates – unsubscribe at any time.
          </p>
          <div className="mt-7 text-left">
            <MailmunchForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
