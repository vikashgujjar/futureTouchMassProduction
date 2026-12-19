import { Baby, Gift, Heart, Shirt, Star } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Float } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* Petite Pastel — "Playful Pastel": bubbly pastel blocks, rounded Fredoka + Nunito, kids' boutique. */

const p = getPhotos("boutique-08");
const links = [
  { label: "Shop by age", href: "#ages" },
  { label: "Gift boxes", href: "#gifts" },
  { label: "Visit us", href: "#visit" },
];
const blobs = ["#ffd6e0", "#cdeefe", "#fff1b8", "#d9f5d0"];

function Header() {
  return (
    <header className="sticky top-0 z-40 bg-[#fff4ea]/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#top" className="font-fredoka text-2xl font-semibold text-[#33334d]">
          petite<span className="text-[#7fc8f8]">pastel</span>
        </a>
        <nav aria-label="Primary" className="hidden gap-3 font-nunito font-bold md:flex">
          {links.map((l, i) => (
            <a key={l.href} href={l.href} className="rounded-full px-4 py-2 text-[#33334d] transition hover:-translate-y-0.5" style={{ background: blobs[i] }}>{l.label}</a>
          ))}
        </nav>
        <MobileMenu links={links} variant="sheet" buttonClassName="text-[#33334d]" panelClassName="bg-[#fff4ea] text-[#33334d] rounded-t-[2rem]" linkClassName="font-fredoka text-3xl font-semibold" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#fff4ea] px-5 pt-10 pb-20">
      <Float className="absolute top-10 left-[8%]"><Star className="size-10 fill-[#fff1b8] text-[#ffd76a]" aria-hidden /></Float>
      <Float className="absolute right-[10%] bottom-16" duration={6}><Heart className="size-9 fill-[#ffd6e0] text-[#ff9fb6]" aria-hidden /></Float>
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <Reveal variant="up">
          <p className="inline-block rounded-full bg-[#cdeefe] px-4 py-1.5 font-nunito text-sm font-bold text-[#33334d]">Newborn to 8 years · organic cotton</p>
          <h1 className="mt-6 font-fredoka text-[clamp(3rem,7vw,5.6rem)] leading-[0.98] font-semibold text-[#33334d]">
            Soft clothes for <span className="text-[#7fc8f8]">big</span> little adventures.
          </h1>
          <p className="mt-6 max-w-md font-nunito text-lg text-[#33334d]/70">GOTS-certified cotton, nickel-free snaps and prints our kids actually picked. Made in Tiruppur.</p>
          <div className="mt-8 flex flex-wrap gap-3 font-nunito font-bold">
            <a href="#ages" className="rounded-full bg-[#7fc8f8] px-7 py-4 text-[#33334d] shadow-[0_6px_0_#4ea6dc] transition active:translate-y-1 active:shadow-none">Shop by age</a>
            <a href="#gifts" className="rounded-full bg-[#ffd6e0] px-7 py-4 text-[#33334d] shadow-[0_6px_0_#f2a8bb] transition active:translate-y-1 active:shadow-none">Gift boxes</a>
          </div>
        </Reveal>
        <Reveal variant="scale" delay={0.1}>
          <Photo photo={p.gallery[5]} priority sizes="(min-width:768px) 50vw, 100vw" frameClassName="aspect-square rounded-[40%_60%_55%_45%/50%_45%_55%_50%] border-8 border-white shadow-xl" />
        </Reveal>
      </div>
    </section>
  );
}

function Ages() {
  const a = [
    { icon: Baby, t: "0–12 months", d: "Onesies, swaddles & sleep suits", photo: p.gallery[2] },
    { icon: Shirt, t: "1–3 years", d: "Dungarees, rompers & play sets", photo: p.team[0] },
    { icon: Star, t: "4–8 years", d: "Jackets, dresses & everyday tees", photo: p.gallery[3] },
  ];
  return (
    <section id="ages" className="bg-white px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-fredoka text-5xl font-semibold text-[#33334d]">Shop by age</h2>
        <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
          {a.map((x, i) => (
            <StaggerItem key={x.t} className="transition hover:-translate-y-2 hover:rotate-1">
              <div className="rounded-[2rem] p-4" style={{ background: blobs[i] }}>
                <Photo photo={x.photo} sizes="(min-width:768px) 33vw, 100vw" frameClassName="aspect-square rounded-[1.5rem]" />
                <div className="flex items-center gap-3 p-3">
                  <span className="grid size-11 place-items-center rounded-full bg-white"><x.icon className="size-5 text-[#33334d]" aria-hidden /></span>
                  <div>
                    <h3 className="font-fredoka text-2xl font-semibold text-[#33334d]">{x.t}</h3>
                    <p className="font-nunito text-sm text-[#33334d]/70">{x.d}</p>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Pledge() {
  const items = ["GOTS organic cotton", "Azo-free dyes", "Nickel-free snaps", "Tag-free necklines", "Free exchanges for growth spurts", "Made in Tiruppur"];
  return (
    <section className="bg-[#7fc8f8] px-5 py-16">
      <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-3 font-nunito font-bold text-[#33334d]">
        {items.map((x, i) => (
          <Reveal as="span" key={x} variant="scale" delay={i * 0.05} className="rounded-full bg-white px-5 py-2.5 shadow-sm">{x}</Reveal>
        ))}
      </div>
    </section>
  );
}

function Gifts() {
  const g = [
    { n: "Hello, baby!", pr: "₹2,499", d: "Onesie, swaddle, cap & booties", c: "#ffd6e0" },
    { n: "First birthday", pr: "₹3,299", d: "Party romper, bib & soft toy", c: "#fff1b8" },
    { n: "Big sibling", pr: "₹2,899", d: "Matching tees for both kids", c: "#d9f5d0" },
  ];
  return (
    <section id="gifts" className="bg-[#fff4ea] px-5 py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <div>
          <h2 className="font-fredoka text-5xl font-semibold text-[#33334d]">Gift boxes, wrapped with a bow</h2>
          <div className="mt-8 space-y-4">
            {g.map((x, i) => (
              <Reveal key={x.n} delay={i * 0.08}>
                <div className="flex w-full items-center justify-between rounded-3xl p-5" style={{ background: x.c }}>
                  <div className="flex items-center gap-3">
                    <Gift className="size-6 text-[#33334d]" aria-hidden />
                    <div>
                      <p className="font-fredoka text-xl font-semibold text-[#33334d]">{x.n}</p>
                      <p className="font-nunito text-sm text-[#33334d]/70">{x.d}</p>
                    </div>
                  </div>
                  <p className="font-fredoka text-2xl font-semibold text-[#33334d]">{x.pr}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal variant="rotate">
          <Photo photo={p.team[1]} sizes="(min-width:768px) 50vw, 100vw" frameClassName="aspect-[4/5] rounded-[3rem] border-8 border-white shadow-xl" />
        </Reveal>
      </div>
    </section>
  );
}

function Visit() {
  return (
    <section id="visit" className="bg-white px-5 py-24">
      <div className="mx-auto max-w-3xl rounded-[3rem] bg-[#cdeefe] p-8 md:p-12">
        <h2 className="text-center font-fredoka text-4xl font-semibold text-[#33334d]">Book a play-and-shop visit</h2>
        <p className="mt-2 text-center font-nunito text-[#33334d]/70">Our store has a reading nook and a slide. Yes, really.</p>
        <ContactForm
          className="mt-8 font-nunito"
          fields={[
            { name: "name", label: "Parent's name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "age", label: "Child's age", type: "select", options: ["Expecting!", "0–12 months", "1–3 years", "4–8 years"], required: true, half: true },
            { name: "date", label: "Visit date", type: "date", required: true, half: true },
          ]}
          labelClassName="font-bold text-[#33334d]"
          inputClassName="rounded-2xl border-2 border-white bg-white px-4 py-3 text-[#33334d] focus:border-[#7fc8f8]"
          buttonClassName="w-full rounded-full bg-[#33334d] py-4 font-fredoka text-lg font-semibold text-white"
          submitLabel="See you soon!"
          successTitle="Yay! 🎈"
          successMessage="We'll text you a reminder (and save the slide for you)."
        />
      </div>
    </section>
  );
}

function Sizes() {
  const s = [
    ["0–6 m", "Up to 67 cm", "#ffd6e0"],
    ["6–12 m", "67–76 cm", "#cdeefe"],
    ["1–2 y", "76–92 cm", "#fff1b8"],
    ["3–4 y", "92–104 cm", "#ffd6e0"],
    ["5–6 y", "104–116 cm", "#cdeefe"],
    ["7–8 y", "116–128 cm", "#fff1b8"],
  ];
  return (
    <section id="sizes" className="bg-white px-5 py-24 font-nunito">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-fredoka text-5xl font-semibold text-[#33334d]">Find their size</h2>
        <p className="mx-auto mt-4 max-w-lg text-center text-[#33334d]/70">Go by height, not age. Between sizes? Size up, they grow fast!</p>
        <Stagger className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {s.map(([a, h, c]) => (
            <StaggerItem key={a} className="text-center">
              <div className="rounded-3xl p-6" style={{ background: c }}>
                <p className="font-fredoka text-3xl font-semibold text-[#33334d]">{a}</p>
                <p className="mt-2 text-sm font-bold text-[#33334d]/70">{h}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Parents() {
  const q = [
    ["The organic cotton rompers survived 50 washes and still look new. My daughter refuses to wear anything else.", "Sneha, mum of 2"],
    ["Their gift box arrived wrapped like a present from a fairy tale. The new parents loved it.", "Arjun, uncle"],
    ["Snap buttons that actually line up at 3 a.m. Thank you!", "Kavya, new mum"],
  ];
  return (
    <section id="parents" className="bg-[#fff4ea] px-5 py-24 font-nunito">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-fredoka text-5xl font-semibold text-[#33334d]">Happy parents</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {q.map(([t, n], i) => (
            <Reveal key={n} variant="scale" delay={i * 0.1} className="rounded-[2rem] border-4 border-[#33334d] bg-white p-7 shadow-[6px_6px_0_#7fc8f8]">
              <p className="text-2xl">★★★★★</p>
              <p className="mt-3 text-[#33334d]">&ldquo;{t}&rdquo;</p>
              <p className="mt-4 font-fredoka font-semibold text-[#33334d]/70">{n}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#33334d] px-5 py-12 text-center font-nunito text-sm text-white/70">
      <p className="font-fredoka text-4xl font-semibold text-white">petite<span className="text-[#7fc8f8]">pastel</span></p>
      <p className="mt-3">Shop 6, Ground floor, Phoenix MarketCity, Velachery, Chennai · <a href="tel:+914442223344" className="hover:text-white">044 4222 3344</a></p>
      <p className="mt-4 text-xs">© 2026 Petite Pastel Kidswear</p>
    </footer>
  );
}

export default function Boutique08() {
  return (
    <div className="bg-[#fff4ea]">
      <Header />
      <main>
        <Hero />
        <Ages />
        <Pledge />
        <Gifts />
        <Sizes />
        <Parents />
        <Visit />
      </main>
      <Footer />
    </div>
  );
}
