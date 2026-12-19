import type { ReactNode } from "react";
import { Flame, MapPin, Truck } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { Float, Tilt } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* Smoke Street BBQ — "Street Food Loud": mustard yellow, black, red stickers, chunky borders, Anton + Rubik. */

const p = getPhotos("restaurant-09");
const links = [
  { label: "Combos", href: "#combos" },
  { label: "The pit", href: "#pit" },
  { label: "Find the truck", href: "#truck" },
  { label: "Catering", href: "#catering" },
];

const combos = [
  { n: "The Pitmaster", d: "Half rack pork ribs + brisket + 2 sides + soda", pr: "₹899", was: "₹1,140", ph: p.gallery[3], tag: "BEST SELLER", rot: "-rotate-2" },
  { n: "Burger Bros", d: "2 smash burgers + loaded fries + 2 cold drinks", pr: "₹649", was: "₹820", ph: p.gallery[1], tag: "FOR TWO", rot: "rotate-1" },
  { n: "Rib Riot", d: "Full rack ribs, slaw, pickles, cornbread", pr: "₹1,099", was: "₹1,350", ph: p.gallery[0], tag: "FEEDS 3", rot: "-rotate-1" },
];

function Sticker({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`inline-block border-[3px] border-[#111111] px-3 py-1 font-anton tracking-wider shadow-[4px_4px_0_#111111] ${className}`}>{children}</span>;
}

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b-4 border-[#111111] bg-[#ffcb2f] font-rubik">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-10">
        <a href="#top" className="font-anton text-3xl tracking-wide text-[#111111] uppercase">Smoke<span className="text-[#d7261e]">Street</span></a>
        <nav aria-label="Primary" className="hidden items-center gap-6 text-sm font-bold text-[#111111] uppercase md:flex">
          {links.map((l) => <a key={l.href} href={l.href} className="hover:text-[#d7261e]">{l.label}</a>)}
          <a href="#combos" className="border-[3px] border-[#111111] bg-[#d7261e] px-4 py-2 text-white shadow-[4px_4px_0_#111111] transition hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_#111111]">Order now</a>
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#111111]" panelClassName="bg-[#d7261e] text-white" linkClassName="font-anton text-6xl uppercase" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#ffcb2f] px-5 py-14 md:px-10 md:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
        <Reveal>
          <Sticker className="-rotate-3 bg-white text-lg text-[#111111]">LOW &amp; SLOW SINCE 2019</Sticker>
          <h1 className="mt-6 font-anton text-[clamp(4rem,11vw,9.5rem)] leading-[0.88] text-[#111111] uppercase">
            Smoke.<br />Sauce.<br /><span className="text-[#d7261e]">Sticky fingers.</span>
          </h1>
          <p className="mt-6 max-w-md font-rubik text-lg font-medium text-[#111111]/80">Hyderabad&apos;s loudest BBQ. Meat smoked for 14 hours over hickory and tamarind wood, served from a red truck and a tiny counter.</p>
          <div className="mt-8 flex flex-wrap gap-4 font-rubik font-black uppercase">
            <a href="#combos" className="border-4 border-[#111111] bg-[#111111] px-7 py-4 text-[#ffcb2f] shadow-[6px_6px_0_#d7261e] hover:translate-x-1 hover:translate-y-1 hover:shadow-none">Grab a combo</a>
            <a href="#truck" className="border-4 border-[#111111] bg-white px-7 py-4 text-[#111111] shadow-[6px_6px_0_#111111] hover:translate-x-1 hover:translate-y-1 hover:shadow-none">Where&apos;s the truck?</a>
          </div>
        </Reveal>
        <Reveal variant="scale" className="relative">
          <div className="relative aspect-square rotate-2 overflow-hidden border-[6px] border-[#111111] shadow-[12px_12px_0_#111111]">
            <Photo photo={p.hero} priority sizes="(min-width:1024px) 45vw, 90vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
          <Float className="absolute -top-4 -right-2 md:-right-6">
            <span className="grid size-28 rotate-12 place-items-center rounded-full border-4 border-[#111111] bg-[#d7261e] text-center font-anton text-xl leading-tight text-white">14 HRS<br />SMOKED</span>
          </Float>
        </Reveal>
      </div>
    </section>
  );
}

function Strip() {
  return (
    <div className="-rotate-1 border-y-4 border-[#111111] bg-[#d7261e] py-3 text-white">
      <Marquee speed={25}>
        {["BRISKET", "PULLED PORK", "SMASH BURGERS", "BURNT ENDS", "MAC & CHEESE", "PICKLES", "HOT LINKS", "CORNBREAD"].map((t) => (
          <span key={t} className="mx-6 flex items-center gap-6 font-anton text-3xl tracking-wider">{t} <Flame className="size-6 text-[#ffcb2f]" aria-hidden /></span>
        ))}
      </Marquee>
    </div>
  );
}

function Combos() {
  return (
    <section id="combos" className="bg-[#fff4cc] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="text-center">
          <h2 className="font-anton text-6xl text-[#111111] uppercase md:text-8xl">Combo <span className="text-[#d7261e]">deals</span></h2>
          <p className="mt-2 font-rubik font-semibold text-[#111111]/70">Save up to 25% vs ordering à la carte. All day, every day.</p>
        </Reveal>
        <Stagger className="mt-14 grid gap-10 md:grid-cols-3">
          {combos.map((c) => (
            <StaggerItem key={c.n}>
              <Tilt className={c.rot}>
                <article className="relative border-4 border-[#111111] bg-white shadow-[8px_8px_0_#111111]">
                  <Sticker className="absolute -top-4 left-4 z-10 rotate-[-4deg] bg-[#ffcb2f] text-sm text-[#111111]">{c.tag}</Sticker>
                  <div className="relative aspect-[4/3] border-b-4 border-[#111111]">
                    <Photo photo={c.ph} sizes="(min-width:768px) 30vw, 90vw" className="object-cover" frameClassName="absolute inset-0" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-anton text-3xl text-[#111111] uppercase">{c.n}</h3>
                    <p className="mt-2 font-rubik text-sm text-[#111111]/70">{c.d}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <p className="font-anton text-4xl text-[#d7261e]">{c.pr} <s className="font-rubik text-base text-[#111111]/40">{c.was}</s></p>
                      <a href="#catering" className="border-[3px] border-[#111111] bg-[#111111] px-4 py-2 font-rubik text-sm font-black text-[#ffcb2f] uppercase hover:bg-[#d7261e] hover:text-white">Add</a>
                    </div>
                  </div>
                </article>
              </Tilt>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Pit() {
  return (
    <section id="pit" className="bg-[#111111] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <div className="grid grid-cols-2 gap-4">
          <Reveal variant="clip" className="relative aspect-[3/4] overflow-hidden border-4 border-[#ffcb2f]">
            <Photo photo={p.gallery[2]} sizes="(min-width:1024px) 24vw, 48vw" className="object-cover" frameClassName="absolute inset-0" />
          </Reveal>
          <Reveal variant="clip" delay={0.15} className="relative mt-10 aspect-[3/4] overflow-hidden border-4 border-[#d7261e]">
            <Photo photo={p.tall} sizes="(min-width:1024px) 24vw, 48vw" className="object-cover" frameClassName="absolute inset-0" />
          </Reveal>
        </div>
        <Reveal>
          <h2 className="font-anton text-6xl text-[#ffcb2f] uppercase md:text-7xl">Inside the pit</h2>
          <p className="mt-5 font-rubik text-lg text-white/75">Our 1,000-gallon offset smoker, “Big Bertha”, was welded in Secunderabad from an old propane tank. She runs 24/7 on hickory and tamarind.</p>
          <dl className="mt-10 grid grid-cols-3 gap-4 font-rubik">
            {[["14h", "brisket"], ["6h", "ribs"], ["110°C", "pit temp"]].map(([n, l]) => (
              <div key={l} className="border-4 border-white p-4 text-center">
                <dt className="sr-only">{l}</dt>
                <dd className="font-anton text-4xl text-white">{n}</dd>
                <p className="text-xs font-bold text-white/60 uppercase">{l}</p>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

function TruckSection() {
  const stops = [
    ["Mon – Wed", "Jubilee Hills Rd No. 36", "6pm – 11pm"],
    ["Thu – Fri", "HITEC City, Cyber Towers lane", "12pm – 3pm, 7pm – 11pm"],
    ["Sat – Sun", "Gachibowli Stadium gate 2", "1pm – midnight"],
  ];
  return (
    <section id="truck" className="bg-[#ffcb2f] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-5xl">
        <Reveal className="flex items-center gap-4">
          <Truck className="size-14 text-[#d7261e]" aria-hidden />
          <h2 className="font-anton text-6xl text-[#111111] uppercase md:text-7xl">Find the truck</h2>
        </Reveal>
        <div className="mt-10 grid gap-4">
          {stops.map(([d, w, t], i) => (
            <Reveal key={d} delay={i * 0.08} className="flex flex-col gap-2 border-4 border-[#111111] bg-white p-5 shadow-[6px_6px_0_#111111] sm:flex-row sm:items-center sm:justify-between">
              <span className="font-anton text-2xl text-[#d7261e] uppercase">{d}</span>
              <span className="flex items-center gap-2 font-rubik font-bold text-[#111111]"><MapPin className="size-5" aria-hidden /> {w}</span>
              <span className="font-rubik text-sm font-semibold text-[#111111]/70">{t}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Catering() {
  return (
    <section id="catering" className="border-t-4 border-[#111111] bg-[#d7261e] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-anton text-6xl text-white uppercase md:text-7xl">Order ahead or book the truck</h2>
          <p className="mt-5 font-rubik text-lg text-white/85">Pre-order a combo for pickup, or bring Big Bertha to your office party, wedding sangeet or society event (40 – 400 guests).</p>
        </Reveal>
        <ContactForm
          className="border-4 border-[#111111] bg-white p-6 font-rubik shadow-[10px_10px_0_#111111] md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "type", label: "What do you need?", type: "select", options: ["Pickup order", "Truck catering", "Bulk office order"], required: true, half: true },
            { name: "date", label: "Date", type: "date", required: true, half: true },
            { name: "details", label: "Combos, guest count, location", type: "textarea", rows: 3, required: true },
          ]}
          labelClassName="text-sm font-black text-[#111111] uppercase"
          inputClassName="border-[3px] border-[#111111] bg-[#fff4cc] px-4 py-3 font-semibold text-[#111111] focus:bg-white"
          buttonClassName="w-full border-4 border-[#111111] bg-[#ffcb2f] py-4 font-anton text-2xl tracking-wider text-[#111111] uppercase shadow-[6px_6px_0_#111111] hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
          submitLabel="Send it"
          successClassName="text-[#111111]"
          successTitle="BOOM. Got it."
          successMessage="We'll call you back within 30 minutes."
        />
      </div>
    </section>
  );
}

function Sauces() {
  const s = [
    ["Sweet heat", "Jaggery, tamarind and Kashmiri chilli", 2],
    ["Smoke bomb", "Chipotle, cumin and burnt onion", 3],
    ["Ghost town", "Bhut jolokia and charred lime", 5],
    ["Mustard gold", "Kasundi and wildflower honey", 1],
  ] as const;
  return (
    <section id="sauces" className="bg-[#fff4cc] px-5 py-24 font-rubik md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-anton text-6xl text-[#111111] uppercase md:text-8xl">Sauce wall</h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {s.map(([t, d, heat], i) => (
            <Reveal key={t} variant="scale" delay={i * 0.08} className="border-4 border-[#111111] bg-white p-6 shadow-[6px_6px_0_#111111]">
              <h3 className="font-anton text-3xl text-[#111111] uppercase">{t}</h3>
              <p className="mt-2 text-sm text-[#111111]/70">{d}</p>
              <p className="mt-4 flex gap-1" aria-label={`Heat ${heat} of 5`}>
                {[0, 1, 2, 3, 4].map((n) => (
                  <Flame key={n} className={`size-5 ${n < heat ? "fill-[#d7261e] text-[#d7261e]" : "text-[#111111]/20"}`} />
                ))}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Challenge() {
  return (
    <section id="challenge" className="bg-[#111111] px-5 py-24 font-rubik text-white md:px-10">
      <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <p className="inline-block -rotate-2 bg-[#d7261e] px-3 py-1 font-anton text-xl uppercase">Are you brave?</p>
          <h2 className="mt-4 font-anton text-6xl text-[#ffcb2f] uppercase md:text-8xl">The 2 kg platter</h2>
          <p className="mt-4 max-w-lg text-white/75">Brisket, ribs, pulled pork, wings and fries. Finish it in 30 minutes and it&apos;s free, plus your photo on the wall of fame.</p>
        </Reveal>
        <Reveal variant="right" delay={0.1} className="grid grid-cols-2 gap-4 text-center">
          {[
            ["2 kg", "of meat"],
            ["30", "minutes"],
            ["₹2,499", "if you fail"],
            ["17", "winners so far"],
          ].map(([n, l]) => (
            <div key={l} className="border-4 border-[#ffcb2f] p-5">
              <p className="font-anton text-4xl text-[#ffcb2f]">{n}</p>
              <p className="text-sm uppercase">{l}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#111111] px-5 py-10 font-rubik text-sm font-bold text-white/60 uppercase md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 md:flex-row">
        <p className="font-anton text-4xl text-[#ffcb2f]">SMOKE<span className="text-[#d7261e]">STREET</span></p>
        <a href="tel:+914049001234" className="hover:text-[#ffcb2f]">+91 40 4900 1234</a>
        <p>© 2026 · Hyderabad</p>
      </div>
    </footer>
  );
}

export default function Restaurant09() {
  return (
    <div className="bg-[#ffcb2f]">
      <Header />
      <main>
        <Hero />
        <Strip />
        <Combos />
        <Pit />
        <TruckSection />
        <Sauces />
        <Challenge />
        <Catering />
      </main>
      <Footer />
    </div>
  );
}
