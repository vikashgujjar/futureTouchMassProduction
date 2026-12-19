import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";

/* Gearhead Collective — "Garage Zine": photocopied concrete grey, red stamps, Archivo Black + JetBrains Mono. */

const p = getPhotos("auto-workshop-10");
const links = [
  { label: "Issue 23", href: "#issue" },
  { label: "The bays", href: "#bays" },
  { label: "Meetups", href: "#meetups" },
  { label: "Join", href: "#join" },
];
const xerox = "grayscale contrast-125";

function Stamp({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`inline-block border-4 border-[#e0301e] px-3 py-1 font-archivo-black text-[#e0301e] uppercase opacity-90 mix-blend-multiply ${className ?? ""}`}>
      {children}
    </span>
  );
}

function Header() {
  return (
    <header className="border-b-4 border-[#151515] bg-[#d9d6d0] font-jetbrains">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <a href="#top" className="font-archivo-black text-2xl leading-none text-[#151515] uppercase">
          Gearhead
          <br />
          <span className="bg-[#151515] px-1 text-[#d9d6d0]">Collective</span>
        </a>
        <nav aria-label="Primary" className="hidden gap-6 text-sm text-[#151515] uppercase md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="underline decoration-2 underline-offset-4 hover:bg-[#e0301e] hover:text-white hover:no-underline">
              {l.label}
            </a>
          ))}
        </nav>
        <MobileMenu links={links} variant="drawer" buttonClassName="text-[#151515]" panelClassName="bg-[#d9d6d0] text-[#151515] border-l-4 border-[#151515]" linkClassName="font-archivo-black text-4xl uppercase" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="grain relative overflow-hidden bg-[#d9d6d0] px-5 py-14 font-jetbrains text-[#151515]">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="text-xs uppercase">Vol. 6 · Issue 23 · Free · Pune</p>
          <h1 className="mt-4 font-archivo-black text-[clamp(3.6rem,10vw,9rem)] leading-[0.92] uppercase">
            Wrench.
            <br />
            Ride.
            <br />
            <span className="mt-2 inline-block bg-[#151515] px-2 pb-1 leading-[0.9] text-[#d9d6d0]">Repeat.</span>
          </h1>
          <p className="mt-8 max-w-md text-sm leading-relaxed">
            A members&apos; garage for people who&apos;d rather fix it themselves. Rent a bay by the hour, borrow 2,000+ tools, and get help from mechanics who actually like explaining things.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#join" className="bg-[#e0301e] px-6 py-3 font-archivo-black text-white uppercase hover:bg-[#151515]">
              Get a bay pass
            </a>
            <Stamp className="-rotate-6 text-sm">Est. 2017 · DIY or die</Stamp>
          </div>
        </div>
        <Reveal variant="rotate" className="relative md:col-span-5">
          <div className="rotate-2 bg-white p-3 pb-12 shadow-[6px_6px_0_#151515]">
            <Photo photo={p.hero} priority sizes="(min-width:768px) 40vw, 100vw" frameClassName="aspect-[4/5]" className={xerox} />
            <p className="mt-3 font-jetbrains text-xs">fig. 1 — saturday night, bay 3</p>
          </div>
          <span aria-hidden className="absolute -top-3 left-1/3 h-8 w-28 -rotate-6 bg-[#f2e9a0]/80" />
          <Stamp className="absolute right-2 -bottom-4 rotate-12 text-2xl">Members only</Stamp>
        </Reveal>
      </div>
    </section>
  );
}

function Ticker() {
  return (
    <Marquee className="border-y-4 border-[#151515] bg-[#e0301e] py-2 font-archivo-black text-2xl text-white uppercase" speed={25}>
      {["Bay hire ₹300/hr", "Tool library", "Welding nights", "Track days", "Swap meets", "Coffee's always on"].map((t) => (
        <span key={t} className="mx-6">
          ✕ {t}
        </span>
      ))}
    </Marquee>
  );
}

function Issue() {
  const items = [
    { n: "01", t: "How to rebuild a Bullet carb in 40 minutes", photo: p.s.repair },
    { n: "02", t: "Member build: Sahil's turbo Gypsy", photo: p.s.paint },
    { n: "03", t: "Oil, explained (without the marketing)", photo: p.s.oil },
  ];
  return (
    <section id="issue" className="bg-[#d9d6d0] px-5 py-20 font-jetbrains text-[#151515]">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-end justify-between border-b-4 border-[#151515] pb-3">
          <h2 className="font-archivo-black text-5xl uppercase">In this issue</h2>
          <p className="text-xs uppercase">p. 01–36</p>
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {items.map((x, i) => (
            <Reveal key={x.n} as="article" delay={i * 0.1} className={i === 1 ? "md:translate-y-10" : ""}>
              <div className={`border-4 border-[#151515] bg-white p-2 ${i % 2 ? "rotate-1" : "-rotate-1"}`}>
                <Photo photo={x.photo} sizes="(min-width:768px) 33vw, 100vw" frameClassName="aspect-[4/3]" className={xerox} />
              </div>
              <p className="mt-4 font-archivo-black text-4xl text-[#e0301e]">{x.n}</p>
              <h3 className="mt-1 font-archivo-black text-xl leading-tight uppercase">{x.t}</h3>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Bays() {
  const r = [
    ["Day pass", "₹300/hr", "Bay + hand tools, 2-hr minimum"],
    ["Weekend warrior", "₹2,500/mo", "8 hrs/month + member nights"],
    ["Lifer", "₹6,000/mo", "Unlimited hours, lift access, locker"],
  ];
  return (
    <section id="bays" className="bg-[#151515] px-5 py-24 font-jetbrains text-[#d9d6d0]">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
        <div>
          <h2 className="font-archivo-black text-5xl uppercase">The bays</h2>
          <p className="mt-4 text-sm leading-relaxed text-[#d9d6d0]/70">Six bays. Two hydraulic lifts. A MIG welder, a lathe, a parts washer and a wall of sockets. Mechanics on the floor 4pm–11pm to help (or judge).</p>
          <ul className="mt-10 border-t-2 border-dashed border-[#d9d6d0]/30">
            {r.map(([n, pr, d]) => (
              <li key={n} className="flex items-baseline justify-between gap-4 border-b-2 border-dashed border-[#d9d6d0]/30 py-5">
                <span>
                  <span className="block font-archivo-black text-xl uppercase">{n}</span>
                  <span className="text-xs text-[#d9d6d0]/60">{d}</span>
                </span>
                <span className="font-archivo-black text-2xl text-[#e0301e]">{pr}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {[p.about, p.s.diagnostics, p.gallery[0], p.s.tyres].map((ph, i) => (
            <Reveal key={ph.id || i} variant="clip" delay={i * 0.08}>
              <Photo photo={ph} sizes="25vw" frameClassName="aspect-square border-2 border-[#d9d6d0]" className={xerox} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Meetups() {
  const m = [
    ["SAT 04 JAN", "Cold-start breakfast run → Lavasa", "Meet 6am at the garage"],
    ["THU 16 JAN", "Welding 101 (bring gloves)", "7pm · 8 seats"],
    ["SUN 26 JAN", "Swap meet + chai", "10am–2pm · free"],
    ["SAT 08 FEB", "Track day — Kari Motor Speedway", "₹4,500 · 20 slots"],
  ];
  return (
    <section id="meetups" className="bg-[#d9d6d0] px-5 py-24 font-jetbrains text-[#151515]">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-archivo-black text-5xl uppercase">
          Meetups <Stamp className="ml-2 -rotate-3 align-middle text-base">Free for members</Stamp>
        </h2>
        <ol className="mt-10 space-y-4">
          {m.map(([d, t, n], i) => (
            <Reveal as="li" key={t} delay={i * 0.06} className="grid items-center gap-2 border-4 border-[#151515] bg-white p-5 md:grid-cols-12">
              <span className="font-archivo-black text-lg text-[#e0301e] md:col-span-3">{d}</span>
              <span className="font-archivo-black text-xl uppercase md:col-span-6">{t}</span>
              <span className="text-xs md:col-span-3 md:text-right">{n}</span>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Join() {
  return (
    <section id="join" className="bg-[#e0301e] px-5 py-24 font-jetbrains">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
        <div className="text-white">
          <h2 className="font-archivo-black text-6xl leading-[0.9] uppercase">Cut here. Join us.</h2>
          <p className="mt-6 text-sm">Fill this in and come by for a free first hour. Closed-toe shoes required. Opinions about carburettors optional.</p>
        </div>
        <ContactForm
          className="border-4 border-dashed border-[#151515] bg-[#d9d6d0] p-6 md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "ride", label: "What do you ride / drive?", type: "text", required: true },
            { name: "pass", label: "Pass", type: "select", options: ["Day pass", "Weekend warrior", "Lifer", "Just curious"], required: true },
          ]}
          labelClassName="text-xs uppercase text-[#151515]"
          inputClassName="border-2 border-[#151515] bg-white px-3 py-2.5 text-[#151515]"
          buttonClassName="w-full bg-[#151515] py-4 font-archivo-black text-[#d9d6d0] uppercase hover:bg-white hover:text-[#151515]"
          submitLabel="Sign me up"
          successTitle="You're in. ✕"
          successMessage="See you in the bay. First hour's on us."
        />
      </div>
    </section>
  );
}

function Membership() {
  const t = [
    ["Lurker", "Free", ["Meetup invites", "Monthly zine (PDF)"]],
    ["Wrench", "₹499/mo", ["Bay time, 4 hrs/month", "Tool library access", "Printed zine"]],
    ["Lifer", "₹4,999/yr", ["Unlimited bay time", "Lift & welder sessions", "Club jacket + stickers"]],
  ] as const;
  return (
    <section id="membership" className="bg-[#151515] px-5 py-24 font-jetbrains text-[#d9d6d0]">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-archivo-black text-5xl uppercase">Pick your patch</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {t.map(([n, pr, f], i) => (
            <Reveal key={n} delay={i * 0.08} className={`relative border-2 border-dashed border-[#d9d6d0]/40 p-6 ${i === 1 ? "rotate-1" : i === 2 ? "-rotate-1" : ""}`}>
              <span className="absolute -top-3 right-4 rotate-6 bg-[#e0301e] px-2 py-0.5 font-archivo-black text-xs text-white uppercase">{["entry", "popular", "hardcore"][i]}</span>
              <h3 className="font-archivo-black text-3xl uppercase">{n}</h3>
              <p className="mt-2 text-xl text-[#f2e9a0]">{pr}</p>
              <ul className="mt-5 space-y-2 text-sm">
                {f.map((x) => (
                  <li key={x}>→ {x}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#d9d6d0] px-5 py-24 font-jetbrains text-[#151515]">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-archivo-black text-5xl uppercase">
          Q&amp;A <span className="text-[#e0301e]">(read before you show up)</span>
        </h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "Do I need to know how to wrench?", content: "Nope. Half our members started by changing their own oil here. Someone's always around to help." },
              { title: "Can I bring any vehicle?", content: "Bikes, cars, scooters, even lawnmowers. If it fits through the shutter and doesn't leak on the floor, it's welcome." },
              { title: "Is it safe?", content: "Lift and welding sessions need a short safety induction first. Fire extinguishers and first aid are on the wall by the door." },
            ]}
            itemClassName="border-b-2 border-dashed border-[#151515]/40"
            buttonClassName="py-5 text-left font-archivo-black text-lg uppercase"
            panelClassName="pb-5 text-[#151515]/75"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t-4 border-[#151515] bg-[#d9d6d0] px-5 py-10 font-jetbrains text-xs text-[#151515]">
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-4">
        <p className="font-archivo-black text-lg uppercase">Gearhead Collective</p>
        <p>Unit 9, Kumar Industrial Estate, Baner Road, Pune 411045</p>
        <p>
          Tue–Sun 10am–11pm
          <br />
          <a href="mailto:bay@gearheadcollective.in" className="underline">bay@gearheadcollective.in</a>
        </p>
        <p className="md:text-right">Printed on recycled pixels · © 2026</p>
      </div>
    </footer>
  );
}

export default function AutoWorkshop10() {
  return (
    <div className="bg-[#d9d6d0]">
      <Header />
      <main>
        <Hero />
        <Ticker />
        <Issue />
        <Bays />
        <Meetups />
        <Membership />
        <Faq />
        <Join />
      </main>
      <Footer />
    </div>
  );
}
