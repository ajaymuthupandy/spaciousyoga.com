import Image from "next/image";
import { MailmunchForm } from "./MailmunchForm";

export function Newsletter() {
  return (
    <section aria-labelledby="newsletter-title" className="on-forest bg-forest text-on-forest">
      <div className="container-site section-tight grid items-center gap-10 md:grid-cols-12">
        <div className="md:col-span-6 lg:col-span-5">
          <Image src="/brand/lotus.png" alt="" width={188} height={134} className="mb-6 h-9 w-auto" />
          <h2 id="newsletter-title" className="text-h2">
            Join the newsletter
          </h2>
          <p className="mt-5 max-w-[42ch] text-lede text-on-forest-soft">
            Stay informed on Iain’s teaching schedule and new articles. Quarterly updates, unsubscribe at any time.
          </p>
        </div>
        <div className="md:col-span-6 lg:col-span-6 lg:col-start-7">
          <MailmunchForm />
        </div>
      </div>
    </section>
  );
}
