import { Clock, MapPin, Phone, Scissors } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { getPhotos } from "@/lib/images";

/* The Barber Guild — "Heritage Barbershop": poster type, oxblood & cream, barber-pole stripe. */

const p = getPhotos("beauty-salon-06");
const links = [
  { label: "Price board", href: "#prices" },
  { label: "The ritual", href: "#ritual" },
  { label: "Barbers", href: "#barbers" },
  { label: "Visit", href: "#visit" },
];

const prices: [string, string][] = [
  ["Classic scissor cut", "₹450"],
  ["Skin fade", "₹550"],
  ["Hot towel shave", "₹400"],
  ["Beard sculpt & line-up", "₹350"],
  ["The Guild (cut + shave + facial)", "₹1,250"],
  ["Father & son", "₹750"],
  ["Grey blending", "₹900"],
  ["Head & shoulder massage", "₹500"],
];

function Header() {
  return (
    <header className="relative z-30 bg-[#1d1714] text-[#efe6d6]">
      <div className="hidden justify-between px-6 py-2 font-work-sans text-xs tracking-wider md:flex">
        <span className="flex items-center gap-2">
          <Clock className="size-3.5" aria-hidden /> Mon – Sat 9:00 – 21:00 · Sun 10:00 – 16:00
        </span>
        <a href="tel:+914023456789" className="flex items-center gap-2 hover:text-[#d9b98a]">
          <Phone className="size-3.5" aria-hidden /> 040 2345 6789
        </a>
      </div>
      <div className="flex items-center justify-between border-y border-[#efe6d6]/15 px-6 py-4">
        <a href="#top" className="flex items-center gap-3">
          <span className="grid size-14 place-items-center rounded-full border-2 border-[#efe6d6] text-center font-abril text-[9px] leading-tight">
            EST.
            <br />
            1987
          </span>
          <span className="font-abril text-2xl tracking-wide">The Barber Guild</span>
        </a>
        <nav aria-label="Primary" className="hidden gap-8 font-work-sans text-sm tracking-[0.15em] uppercase lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#d9b98a]">
              {l.label}
            </a>
          ))}
        </nav>
        <a href="#book" className="hidden bg-[#7a1f1f] px-5 py-3 font-work-sans text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#efe6d6] hover:text-[#1d1714] lg:inline-block">
          Book a chair
        </a>
        <MobileMenu
          links={[...links, { label: "Book a chair", href: "#book" }]}
          variant="drawer"
          buttonClassName="text-[#efe6d6]"
          panelClassName="bg-[#1d1714] text-[#efe6d6]"
          linkClassName="font-abril text-3xl"
        />
      </div>
      <div className="h-3 bg-[repeating-linear-gradient(135deg,#7a1f1f_0_14px,#efe6d6_14px_28px,#1f3b73_28px_42px,#efe6d6_42px_56px)]" aria-hidden />
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-[#efe6d6] px-4 py-16 text-[#1d1714] md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 border-4 border-double border-[#1d1714] p-6 md:grid-cols-2 md:p-10">
        <Reveal variant="left">
          <div className="border-2 border-[#1d1714] p-2">
            <Photo photo={p.hero} priority sizes="(min-width:768px) 45vw, 100vw" frameClassName="aspect-[4/5] sepia-[0.35]" />
          </div>
        </Reveal>
        <Reveal variant="right" className="text-center">
          <p className="font-work-sans text-xs tracking-[0.4em] text-[#7a1f1f] uppercase">★ Banjara Hills · Hyderabad ★</p>
          <h1 className="mt-5 font-abril text-[clamp(3.2rem,7vw,6.5rem)] leading-[0.9]">
            Sharp
            <br />
            <span className="text-[#7a1f1f]">since</span> 1987
          </h1>
          <div className="mx-auto my-6 flex max-w-xs items-center gap-3" aria-hidden>
            <span className="h-px flex-1 bg-[#1d1714]" />
            <Scissors className="size-5" />
            <span className="h-px flex-1 bg-[#1d1714]" />
          </div>
          <p className="font-work-sans text-sm tracking-[0.25em] uppercase">Classic cuts · Hot towel shaves · Beard work</p>
          <p className="mx-auto mt-6 max-w-sm font-work-sans text-[#1d1714]/75">
            Three generations of barbers, the same leather chairs, and a straight razor that has never once been in a
            hurry.
          </p>
          <a href="#book" className="mt-8 inline-block bg-[#1d1714] px-8 py-4 font-work-sans text-xs font-semibold tracking-[0.3em] text-[#efe6d6] uppercase hover:bg-[#7a1f1f]">
            Reserve your chair
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function Prices() {
  return (
    <section id="prices" className="bg-[#1d1714] px-4 py-24 text-[#efe6d6]">
      <div className="mx-auto max-w-4xl">
        <Reveal className="text-center">
          <h2 className="font-abril text-5xl md:text-7xl">The Price Board</h2>
          <p className="mt-3 font-work-sans text-sm tracking-[0.3em] text-[#d9b98a] uppercase">Cash, card & UPI accepted</p>
        </Reveal>
        <Stagger className="mt-14 border-y border-[#efe6d6]/20 py-6" stagger={0.06}>
          {prices.map(([n, pr]) => (
            <StaggerItem key={n} variant="fade" className="flex items-baseline gap-3 py-3 font-work-sans text-lg">
              <span>{n}</span>
              <span className="flex-1 border-b-2 border-dotted border-[#efe6d6]/30" aria-hidden />
              <span className="font-abril text-2xl text-[#d9b98a]">{pr}</span>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Ritual() {
  const steps = [
    { t: "Hot towel", d: "Eucalyptus-steamed towels open the pores and soften the beard.", photo: p.s.spa },
    { t: "Lather", d: "Badger-brush lather, whipped by hand from sandalwood shaving soap.", photo: p.s.skin },
    { t: "The razor", d: "Two passes with a straight razor — with the grain, then across.", photo: p.s.hair },
    { t: "Cold finish", d: "Alum block, cold towel and a bay rum splash to close it all down.", photo: p.about },
  ];
  return (
    <section id="ritual" className="bg-[#efe6d6] px-4 py-24 text-[#1d1714]">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-abril text-5xl md:text-6xl">
            The Hot Towel <span className="text-[#7a1f1f]">Ritual</span>
          </h2>
          <p className="max-w-sm font-work-sans text-[#1d1714]/70">Forty-five minutes. No phones. Our most requested service since the day we opened.</p>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.t} variant="up" delay={i * 0.1} className="border-2 border-[#1d1714] bg-white p-3">
              <Photo photo={s.photo} sizes="(min-width:768px) 25vw, 100vw" frameClassName="aspect-square sepia-[0.25]" />
              <p className="mt-4 font-abril text-4xl text-[#7a1f1f]">{i + 1}.</p>
              <h3 className="font-abril text-2xl">{s.t}</h3>
              <p className="mt-2 font-work-sans text-sm text-[#1d1714]/70">{s.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Barbers() {
  const team = [
    { n: "Ustad Rafiq Khan", r: "Master barber · Chair 1", y: "Since 1987" },
    { n: "Imran Khan", r: "Fades & beard work · Chair 2", y: "Since 2004" },
    { n: "Zaid Khan", r: "Modern cuts · Chair 3", y: "Since 2018" },
  ];
  return (
    <section id="barbers" className="bg-[#7a1f1f] px-4 py-24 text-[#efe6d6]">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-14 text-center font-abril text-5xl md:text-6xl">Three generations, three chairs</h2>
        <div className="grid gap-8 md:grid-cols-3">
          {team.map((m, i) => (
            <Reveal key={m.n} variant={i === 0 ? "left" : i === 2 ? "right" : "up"} className="text-center">
              <div className="mx-auto w-4/5 rounded-t-full border-4 border-[#efe6d6] p-2">
                <Photo photo={p.team[i]} sizes="(min-width:768px) 25vw, 80vw" frameClassName="aspect-[3/4] rounded-t-full sepia-[0.4]" />
              </div>
              <h3 className="mt-5 font-abril text-2xl">{m.n}</h3>
              <p className="font-work-sans text-sm text-[#efe6d6]/75">{m.r}</p>
              <p className="mt-1 font-work-sans text-xs tracking-[0.3em] text-[#d9b98a] uppercase">{m.y}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="bg-[#efe6d6] px-4 py-24 text-[#1d1714]">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-5">
        <div className="md:col-span-2">
          <h2 className="font-abril text-5xl">Book a chair</h2>
          <p className="mt-4 font-work-sans text-[#1d1714]/75">
            Walk-ins are always welcome — average wait on weekdays is under 15 minutes. Weekends, we recommend booking.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4">
            {p.gallery.slice(0, 4).map((g, i) => (
              <Photo key={g.id || i} photo={g} sizes="20vw" frameClassName="aspect-square border-2 border-[#1d1714] sepia-[0.3]" />
            ))}
          </div>
        </div>
        <div className="border-4 border-double border-[#1d1714] bg-white p-6 md:col-span-3 md:p-10">
          <ContactForm
            className="font-work-sans"
            fields={[
              { name: "name", label: "Name", type: "text", required: true, half: true },
              { name: "phone", label: "Phone", type: "tel", required: true, half: true },
              { name: "service", label: "Service", type: "select", options: prices.map(([n]) => n), required: true },
              { name: "barber", label: "Barber", type: "select", options: ["Ustad Rafiq Khan", "Imran Khan", "Zaid Khan", "Whoever's free"], half: true },
              { name: "date", label: "Day", type: "date", required: true, half: true },
              { name: "time", label: "Time", type: "time", half: true },
            ]}
            labelClassName="text-xs font-semibold tracking-[0.2em] uppercase"
            inputClassName="border-2 border-[#1d1714] px-3 py-3"
            buttonClassName="w-full bg-[#7a1f1f] px-6 py-4 text-xs font-semibold tracking-[0.3em] text-[#efe6d6] uppercase hover:bg-[#1d1714]"
            submitLabel="Reserve my chair"
            successTitle="Your chair is reserved."
            successMessage="We'll text you a reminder an hour before. Bring nothing but your face."
          />
        </div>
      </div>
    </section>
  );
}

function Heritage() {
  const years = [
    ["1987", "Ustad Rafiq opens a two-chair shop on Mohammed Ali Road with a borrowed razor kit."],
    ["1999", "The shop moves to its corner on Colaba Causeway. The barber pole goes up and never comes down."],
    ["2011", "Imran takes the second chair and adds the hot-towel beard ritual to the menu."],
    ["2024", "Zaid joins: fades, skin tapes and the shop's first online booking."],
  ];
  return (
    <section id="heritage" className="bg-[#1d1714] px-4 py-24 text-[#efe6d6]">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-14 text-center font-abril text-5xl md:text-7xl">Since 1987</h2>
        <ol className="border-l-4 border-[#7a1f1f] pl-8">
          {years.map(([y, d], i) => (
            <Reveal as="li" key={y} delay={i * 0.08} variant="left" className="relative pb-12 last:pb-0">
              <span className="absolute top-2 -left-[2.6rem] size-4 rounded-full border-4 border-[#1d1714] bg-[#d9b98a]" aria-hidden />
              <p className="font-abril text-4xl text-[#d9b98a]">{y}</p>
              <p className="mt-2 max-w-xl font-work-sans text-[#efe6d6]/80">{d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function HouseRules() {
  const hours = [
    ["Tue – Fri", "10:00 – 20:30"],
    ["Saturday", "09:00 – 21:00"],
    ["Sunday", "09:00 – 14:00"],
    ["Monday", "Closed"],
  ];
  return (
    <section id="rules" className="bg-[#efe6d6] px-4 py-24 text-[#1d1714]">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
        <Reveal className="border-4 border-[#1d1714] p-8">
          <h2 className="font-abril text-4xl md:text-5xl">House rules</h2>
          <ul className="mt-6 space-y-4 font-work-sans">
            {["Walk-ins welcome, appointments go first.", "Fresh blade and hot towel for every shave.", "Kids under 10 cut free with a parent's shave on Sundays.", "Phones on silent. This is a conversation shop."].map((r) => (
              <li key={r} className="flex gap-3">
                <span className="mt-2 block h-0.5 w-5 shrink-0 bg-[#7a1f1f]" aria-hidden />
                {r}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1} className="bg-[#1f3b73] p-8 text-[#efe6d6]">
          <h2 className="font-abril text-4xl md:text-5xl">Opening hours</h2>
          <dl className="mt-6 divide-y divide-[#efe6d6]/20 font-work-sans">
            {hours.map(([d, h]) => (
              <div key={d} className="flex justify-between py-3">
                <dt>{d}</dt>
                <dd className="tracking-wider text-[#d9b98a]">{h}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="visit" className="grid text-[#efe6d6] md:grid-cols-2">
      <div className="bg-[#7a1f1f] px-8 py-16 md:px-14">
        <p className="font-abril text-4xl">The Barber Guild</p>
        <p className="mt-6 flex gap-3 font-work-sans">
          <MapPin className="mt-1 size-5 shrink-0" aria-hidden /> Road No. 12, Banjara Hills,
          <br />
          Hyderabad 500034
        </p>
        <a href="tel:+914023456789" className="mt-4 flex gap-3 font-work-sans hover:text-[#d9b98a]">
          <Phone className="size-5" aria-hidden /> 040 2345 6789
        </a>
      </div>
      <div className="bg-[#1d1714] px-8 py-16 md:px-14">
        <p className="font-work-sans text-xs tracking-[0.3em] text-[#d9b98a] uppercase">Opening hours</p>
        <dl className="mt-6 space-y-2 font-work-sans">
          {[
            ["Monday – Friday", "9:00 – 21:00"],
            ["Saturday", "8:00 – 21:00"],
            ["Sunday", "10:00 – 16:00"],
          ].map(([d, h]) => (
            <div key={d} className="flex justify-between border-b border-[#efe6d6]/15 pb-2">
              <dt>{d}</dt>
              <dd>{h}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-10 font-work-sans text-xs text-[#efe6d6]/50">© 2026 The Barber Guild. Gentlemen of all ages welcome.</p>
      </div>
    </footer>
  );
}

export default function BeautySalon06() {
  return (
    <div className="bg-[#efe6d6]">
      <Header />
      <main>
        <Hero />
        <Prices />
        <Ritual />
        <Barbers />
        <Heritage />
        <HouseRules />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
