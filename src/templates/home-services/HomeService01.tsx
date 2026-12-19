import { Leaf, ShieldCheck, Star, Clock, BadgeCheck } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Float } from "@/components/animations/Motion";
import { CleanQuote } from "@/templates/widgets";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";

/* SparkleClean — "Fresh Clean": aqua, white, bubbles, instant quote widget. Poppins. */

const p = getPhotos("home-service-01");
const links = [
  { label: "Quote", href: "#top" },
  { label: "Services", href: "#services" },
  { label: "Why us", href: "#why" },
  { label: "Book", href: "#book" },
];

function Bubbles() {
  return (
    <>
      {[["top-16 left-[6%] size-10", 5], ["top-40 left-[40%] size-6", 4], ["bottom-20 left-[12%] size-14", 7], ["top-10 right-[8%] size-8", 6]].map(([c, d], i) => (
        <Float key={i} duration={d as number} className={`absolute rounded-full border-2 border-[#00b4d8]/30 bg-white/40 ${c}`}><span /></Float>
      ))}
    </>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-30 bg-[#f2fbff]/90 font-poppins backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" className="flex items-center gap-2 text-xl font-bold text-[#03324a]">
          <span className="grid size-9 place-items-center rounded-full bg-[#00b4d8] text-white">✦</span> SparkleClean
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-7 text-sm font-medium text-[#03324a]/70 md:flex">
          {links.slice(1, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#00b4d8]">{l.label}</a>)}
          <a href="tel:+919900112233" className="font-semibold text-[#03324a]">99001 12233</a>
          <a href="#book" className="rounded-full bg-[#00b4d8] px-5 py-2.5 font-semibold text-white hover:bg-[#03324a]">Book a clean</a>
        </nav>
        <MobileMenu links={links} variant="dropdown" buttonClassName="text-[#03324a]" panelClassName="bg-white text-[#03324a] shadow-lg" linkClassName="text-2xl font-semibold" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#f2fbff] px-5 pt-10 pb-24 md:px-10">
      <Bubbles />
      <div className="relative mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <Reveal>
            <p className="flex items-center gap-1.5 font-poppins text-sm font-medium text-[#03324a]"><Star className="size-4 fill-[#ffb703] text-[#ffb703]" aria-hidden /> 4.9 · 18,000 homes cleaned in Bengaluru</p>
            <h1 className="mt-5 font-poppins text-[clamp(2.8rem,6vw,5rem)] leading-[1.05] font-bold text-[#03324a]">Come home to <span className="text-[#00b4d8]">sparkling.</span></h1>
            <p className="mt-5 max-w-lg font-poppins text-lg text-[#03324a]/65">Background-verified cleaners, eco-friendly products and a price you see before you book. Pick a slot — we&apos;ll handle the rest.</p>
          </Reveal>
          <Reveal variant="clip" delay={0.15} className="relative mt-10 aspect-[16/10] overflow-hidden rounded-[2rem]">
            <Photo photo={p.hero} priority sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          </Reveal>
        </div>
        <Reveal delay={0.1} className="lg:sticky lg:top-24"><CleanQuote /></Reveal>
      </div>
    </section>
  );
}

function Services() {
  const s = [
    [p.gallery[0], "Regular home clean", "Dusting, mopping, bathrooms and kitchen surfaces — weekly or fortnightly."],
    [p.gallery[3], "Kitchen deep clean", "Degreasing cabinets, chimney exterior, tiles and appliances."],
    [p.gallery[4], "Bathroom deep clean", "Descaling, grout scrubbing and sanitising fixtures."],
    [p.about, "Move-in / move-out", "An empty-home top-to-bottom clean so you get your deposit back."],
  ] as const;
  return (
    <section id="services" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="text-center"><h2 className="font-poppins text-4xl font-bold text-[#03324a] md:text-5xl">Cleans for every corner</h2></Reveal>
        <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {s.map(([ph, t, d]) => (
            <StaggerItem key={t} as="article" className="group overflow-hidden rounded-[2rem] bg-[#f2fbff]">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Photo photo={ph} sizes="(min-width:1024px) 24vw, (min-width:640px) 48vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" frameClassName="absolute inset-0" />
              </div>
              <div className="p-6 font-poppins">
                <h3 className="text-lg font-semibold text-[#03324a]">{t}</h3>
                <p className="mt-2 text-sm text-[#03324a]/60">{d}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Why() {
  const w = [
    [BadgeCheck, "Verified pros", "Police-verified, trained in-house for 60 hours."],
    [Leaf, "Eco products", "Plant-based, child- and pet-safe cleaners."],
    [ShieldCheck, "Re-clean guarantee", "Not happy? We come back within 24 hours, free."],
    [Clock, "On time, every time", "Arrival window of 30 minutes, tracked live."],
  ] as const;
  return (
    <section id="why" className="bg-[#03324a] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <div>
          <Reveal><h2 className="font-poppins text-4xl font-bold text-white md:text-5xl">Why 18,000 homes trust us</h2></Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {w.map(([Icon, t, d], i) => (
              <Reveal key={t} delay={i * 0.08} className="rounded-3xl bg-white/5 p-6 font-poppins">
                <Icon className="size-7 text-[#00b4d8]" aria-hidden />
                <h3 className="mt-4 font-semibold text-white">{t}</h3>
                <p className="mt-1 text-sm text-white/60">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal variant="clip" className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem]">
          <Photo photo={p.gallery[1]} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
        </Reveal>
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="bg-[#f2fbff] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-poppins text-4xl font-bold text-[#03324a] md:text-5xl">Lock in your slot</h2>
          <p className="mt-4 font-poppins text-[#03324a]/65">Slots from 8am to 6pm, 7 days a week across Bengaluru. Pay after the clean.</p>
          <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-[2rem]">
            <Photo photo={p.gallery[2]} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
        </Reveal>
        <ContactForm
          className="rounded-[2rem] bg-white p-6 font-poppins shadow-sm md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "type", label: "Cleaning type", type: "select", options: ["Regular clean", "Deep clean", "Move-in / out", "Kitchen only", "Bathrooms only"], required: true },
            { name: "date", label: "Date", type: "date", required: true, half: true },
            { name: "time", label: "Start time", type: "time", required: true, half: true },
            { name: "address", label: "Address & landmark", type: "textarea", rows: 3, required: true },
          ]}
          labelClassName="text-sm font-medium text-[#03324a]"
          inputClassName="rounded-2xl border-2 border-[#03324a]/10 bg-[#f2fbff] px-4 py-3 text-[#03324a] focus:border-[#00b4d8]"
          buttonClassName="w-full rounded-full bg-[#00b4d8] py-4 font-semibold text-white hover:bg-[#03324a]"
          submitLabel="Confirm booking"
          successClassName="text-[#03324a]"
          successTitle="Sparkle incoming ✨"
          successMessage="We'll SMS your cleaner's name and photo the evening before."
        />
      </div>
    </section>
  );
}

function Checklist() {
  const c = [
    ["Kitchen", ["Degrease hob and chimney filter", "Inside microwave and fridge", "Cabinet fronts and tiles"]],
    ["Bathrooms", ["Descale taps and showers", "Scrub grout and floor", "Disinfect toilet and basin"]],
    ["Living & bedrooms", ["Dust fans, lights and ledges", "Vacuum sofa and mattress", "Mop and polish floors"]],
  ] as const;
  return (
    <section id="checklist" className="bg-white px-5 py-24 font-poppins md:px-10">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-poppins text-4xl font-bold text-[#03324a] md:text-5xl">What a deep clean covers</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {c.map(([room, items], i) => (
            <Reveal key={room} variant="up" delay={i * 0.1} className="rounded-3xl bg-[#f2fbff] p-7">
              <h3 className="text-xl font-bold text-[#03324a]">{room}</h3>
              <ul className="mt-4 space-y-3">
                {items.map((x) => (
                  <li key={x} className="flex items-start gap-3 text-[#03324a]/75">
                    <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-[#00b4d8] text-xs text-white">✓</span>
                    {x}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  const q = [
    ["Two people, four hours, and our 3BHK looked brand new before Diwali.", "Pallavi · Whitefield"],
    ["They moved every piece of furniture. Found my missing earring under the bed!", "Sameer · Indiranagar"],
    ["Booked at 9, cleaners arrived by 11. Fair price, no add-on surprises.", "Leela · HSR Layout"],
  ];
  return (
    <section id="reviews" className="bg-[#03324a] px-5 py-24 font-poppins text-white md:px-10">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-poppins text-4xl font-bold md:text-5xl">Sparkling reviews</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {q.map(([t, n], i) => (
            <Reveal key={n} variant="scale" delay={i * 0.1} className="rounded-3xl bg-white/10 p-7 backdrop-blur">
              <p className="text-[#ffb703]">★★★★★</p>
              <p className="mt-3">&ldquo;{t}&rdquo;</p>
              <p className="mt-4 text-sm text-white/60">{n}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-white px-5 py-24 font-poppins md:px-10">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-poppins text-4xl font-bold text-[#03324a] md:text-5xl">Questions</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "Do I need to provide cleaning supplies?", content: "No. Our team brings eco-friendly products, machines and microfibre cloths." },
              { title: "Do I need to be home?", content: "Only to let the team in and do a walk-through at the end. Many customers leave a key with security." },
              { title: "Are your cleaners verified?", content: "Every cleaner is police-verified, trained in-house for three weeks and insured." },
            ]}
            itemClassName="mb-3 rounded-3xl bg-[#f2fbff]"
            buttonClassName="px-6 py-5 font-semibold text-[#03324a]"
            panelClassName="px-6 pb-5 text-[#03324a]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-white px-5 py-10 font-poppins text-sm text-[#03324a]/55 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-bold text-[#03324a]">SparkleClean Home Services</p>
        <a href="mailto:hello@sparkleclean.in" className="hover:text-[#00b4d8]">hello@sparkleclean.in</a>
        <p>© 2026 · Bengaluru</p>
      </div>
    </footer>
  );
}

export default function HomeService01() {
  return (
    <div className="bg-[#f2fbff]">
      <Header />
      <main>
        <Hero />
        <Services />
        <Why />
        <Checklist />
        <Reviews />
        <Faq />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
