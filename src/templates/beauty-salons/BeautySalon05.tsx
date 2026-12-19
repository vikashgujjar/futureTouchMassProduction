import { ArrowUpRight, Sparkles, Star, Zap } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Tabs } from "@/components/ui/Disclosure";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Float, Tilt } from "@/components/animations/Motion";
import { Marquee } from "@/components/animations/Marquee";
import { getPhotos } from "@/lib/images";

/* Glow Theory — "Gen-Z Pop": neo-brutalist stickers, lilac & acid lime. */

const p = getPhotos("beauty-salon-05");
const ink = "#1b1530";
const card = "border-2 border-[#1b1530] shadow-[6px_6px_0_#1b1530]";

const links = [
  { label: "Menu", href: "#menu" },
  { label: "Glow Club", href: "#club" },
  { label: "The wall", href: "#wall" },
];

const hits = [
  { name: "Glass Skin Facial", price: "₹2,999", tag: "Bestseller", photo: p.s.skin, rot: "-rotate-2" },
  { name: "Copper Glow Colour", price: "₹3,499", tag: "Trending", photo: p.s.color, rot: "rotate-2" },
  { name: "Chrome Nails", price: "₹1,499", tag: "New", photo: p.s.nails, rot: "-rotate-1" },
  { name: "Wolf Cut", price: "₹1,299", tag: "Viral", photo: p.s.hair, rot: "rotate-1" },
];

function Header() {
  return (
    <header className="sticky top-0 z-40 bg-[#e9e1ff] px-4 py-3 font-outfit">
      <div className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl bg-white px-4 py-2 ${card}`}>
        <a href="#top" className="-rotate-3 rounded-lg bg-[#d4ff4f] px-3 py-1 font-unbounded text-sm font-black text-[#1b1530]">
          GLOW THEORY✦
        </a>
        <nav aria-label="Primary" className="hidden gap-2 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="rounded-full px-4 py-2 text-sm font-semibold text-[#1b1530] transition hover:bg-[#e9e1ff]">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#book" className="hidden rounded-xl border-2 border-[#1b1530] bg-[#1b1530] px-4 py-2 text-sm font-bold text-[#d4ff4f] transition hover:-translate-y-0.5 sm:inline-block">
            Book now
          </a>
          <MobileMenu
            links={[...links, { label: "Book now", href: "#book" }]}
            variant="drawer"
            buttonClassName="text-[#1b1530]"
            panelClassName="bg-[#d4ff4f] text-[#1b1530] border-l-2 border-[#1b1530]"
            linkClassName="font-unbounded text-3xl font-black"
          />
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#e9e1ff] px-4 pt-10 pb-6 text-[#1b1530]">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-12">
        <div className="md:col-span-7">
          <h1 className="font-unbounded text-[clamp(3.4rem,10vw,8.5rem)] leading-[0.85] font-black tracking-tight">
            <Reveal variant="rotate" as="span" className="block">GLOW</Reveal>
            <Reveal variant="rotate" as="span" delay={0.1} className="block">
              UP <span className="inline-block -rotate-6 rounded-2xl bg-[#d4ff4f] px-3">IRL</span>
            </Reveal>
          </h1>
          <Reveal delay={0.3} className="mt-8 max-w-md font-outfit text-lg">
            Hair, skin and nails for people who screenshot everything. Walk-ins welcome, vibes guaranteed, ring light
            included.
          </Reveal>
          <Reveal delay={0.4} className="mt-8 flex flex-wrap gap-3 font-outfit">
            <a href="#book" className={`rounded-2xl bg-[#d4ff4f] px-6 py-4 font-bold transition hover:-translate-y-1 ${card}`}>
              Book your glow ✦
            </a>
            <a href="#menu" className={`rounded-2xl bg-white px-6 py-4 font-bold transition hover:-translate-y-1 ${card}`}>
              See the menu
            </a>
          </Reveal>
        </div>
        <div className="relative h-[460px] md:col-span-5">
          <Reveal variant="rotate" className="absolute top-0 right-4 w-[70%] rotate-3">
            <Photo photo={p.hero} priority sizes="40vw" frameClassName={`aspect-[4/5] rounded-[2rem] ${card}`} />
          </Reveal>
          <Reveal variant="rotate" delay={0.2} className="absolute bottom-0 left-0 w-[52%] -rotate-6">
            <Photo photo={p.tall} sizes="30vw" frameClassName={`aspect-square rounded-full ${card}`} />
          </Reveal>
          <Float className="absolute top-8 left-2">
            <span className={`flex items-center gap-1 rounded-full bg-white px-3 py-2 font-outfit text-sm font-bold ${card}`}>
              <Star className="size-4 fill-[#1b1530]" aria-hidden /> 4.9 · 2.3k reviews
            </span>
          </Float>
          <Float className="absolute right-0 bottom-16" amplitude={14} duration={4}>
            <span className={`flex -rotate-6 items-center gap-1 rounded-xl bg-[#d4ff4f] px-3 py-2 font-outfit text-sm font-bold ${card}`}>
              <Zap className="size-4" aria-hidden /> NEW: glass skin
            </span>
          </Float>
        </div>
      </div>
      <Marquee className="mt-12 -mx-4 -rotate-1 border-y-2 border-[#1b1530] bg-[#1b1530] py-3 text-[#d4ff4f]" speed={22}>
        {["NO JUDGEMENT", "✦", "WALK-INS WELCOME", "✦", "OPEN TILL 10PM", "✦", "STUDENT PRICING", "✦", "PET FRIENDLY", "✦"].map((t, i) => (
          <span key={i} className="mx-4 font-unbounded text-lg font-black">
            {t}
          </span>
        ))}
      </Marquee>
    </section>
  );
}

function Hits() {
  return (
    <section className="bg-[#e9e1ff] px-4 py-24 text-[#1b1530]">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-12 font-unbounded text-4xl font-black md:text-6xl">
          The hits <Sparkles className="inline size-10" aria-hidden />
        </h2>
        <Stagger className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {hits.map((h) => (
            <StaggerItem key={h.name} variant="rotate">
              <Tilt className={`${h.rot} rounded-3xl bg-white p-3 ${card}`}>
                <div className="relative">
                  <Photo photo={h.photo} sizes="(min-width:1024px) 25vw, 50vw" frameClassName="aspect-square rounded-2xl" />
                  <span className="absolute top-3 left-3 rounded-full bg-[#d4ff4f] px-3 py-1 font-outfit text-xs font-bold">{h.tag}</span>
                </div>
                <div className="flex items-center justify-between p-3 font-outfit">
                  <h3 className="font-bold">{h.name}</h3>
                  <span className="rounded-lg bg-[#1b1530] px-2 py-1 text-sm font-bold text-[#d4ff4f]">{h.price}</span>
                </div>
              </Tilt>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Menu() {
  const list = (items: [string, string][]) => (
    <ul className="grid gap-3 sm:grid-cols-2">
      {items.map(([n, pr]) => (
        <li key={n} className={`flex items-center justify-between rounded-2xl bg-white px-5 py-4 font-outfit font-semibold ${card}`}>
          {n} <span className="font-unbounded text-sm">{pr}</span>
        </li>
      ))}
    </ul>
  );
  return (
    <section id="menu" className="bg-[#d4ff4f] px-4 py-24 text-[#1b1530]">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-10 font-unbounded text-4xl font-black md:text-6xl">Menu of moods</h2>
        <Tabs
          tabs={[
            { label: "Hair", content: list([["Wolf / butterfly cut", "₹1,299"], ["Copper glow colour", "₹3,499"], ["Money piece", "₹1,999"], ["Silk press", "₹1,799"], ["Bubble braids", "₹999"], ["Scalp detox", "₹899"]]) },
            { label: "Face", content: list([["Glass skin facial", "₹2,999"], ["Brow lamination", "₹1,499"], ["Lash lift & tint", "₹1,799"], ["Event glam", "₹2,499"], ["Hydra-dermabrasion", "₹3,999"], ["Blackhead SOS", "₹999"]]) },
            { label: "Nails", content: list([["Chrome nails", "₹1,499"], ["Gel extensions", "₹1,999"], ["3D nail art (per nail)", "₹199"], ["Builder gel overlay", "₹1,299"], ["Spa pedicure", "₹1,199"], ["Removal & repair", "₹499"]]) },
          ]}
          listClassName="mb-8"
          tabClassName="rounded-2xl border-2 border-[#1b1530] px-6 py-3 font-unbounded text-sm font-black"
          activeClassName="text-[#d4ff4f]"
          indicatorClassName="rounded-[14px] bg-[#1b1530]"
        />
      </div>
    </section>
  );
}

function Club() {
  return (
    <section id="club" className="bg-[#1b1530] px-4 py-24 text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2">
        <Reveal>
          <h2 className="font-unbounded text-4xl font-black md:text-6xl">
            Join the <span className="text-[#d4ff4f]">Glow Club</span>
          </h2>
          <ul className="mt-8 space-y-3 font-outfit text-lg">
            {["15% off every visit", "Free birthday blowout", "Priority weekend slots", "Members-only nail drops"].map((x) => (
              <li key={x} className="flex items-center gap-3">
                <span className="grid size-7 place-items-center rounded-full bg-[#d4ff4f] text-sm font-black text-[#1b1530]">✓</span> {x}
              </li>
            ))}
          </ul>
          <a href="#book" className="mt-10 inline-flex items-center gap-2 rounded-2xl bg-[#d4ff4f] px-6 py-4 font-outfit font-bold text-[#1b1530]">
            Join for ₹499/month <ArrowUpRight className="size-5" aria-hidden />
          </a>
        </Reveal>
        <Tilt>
          <div className="relative aspect-[1.6/1] overflow-hidden rounded-3xl border-2 border-white/20 bg-gradient-to-br from-[#b79cff] via-[#e9e1ff] to-[#d4ff4f] p-8 text-[#1b1530] shadow-2xl">
            <p className="font-unbounded text-lg font-black">GLOW THEORY✦</p>
            <p className="absolute bottom-8 left-8 font-outfit text-sm font-semibold">MEMBER · since 2026</p>
            <p className="absolute right-8 bottom-8 font-unbounded text-3xl font-black">CLUB</p>
            <span className="absolute -top-10 -right-10 size-40 rounded-full bg-white/40 blur-2xl" aria-hidden />
          </div>
        </Tilt>
      </div>
    </section>
  );
}

function Wall() {
  const rot = ["rotate-2", "-rotate-3", "rotate-1", "-rotate-2", "rotate-3", "-rotate-1"];
  return (
    <section id="wall" className="bg-[#e9e1ff] px-4 py-24 text-[#1b1530]">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-12 text-center font-unbounded text-4xl font-black md:text-5xl">#GlowTheoryWall</h2>
        <Stagger className="grid grid-cols-2 gap-6 md:grid-cols-3">
          {p.gallery.map((g, i) => (
            <StaggerItem key={g.id || i} variant="scale" className={`${rot[i]} bg-white p-3 pb-10 transition hover:rotate-0 ${card}`}>
              <Photo photo={g} sizes="(min-width:768px) 30vw, 50vw" frameClassName="aspect-square" />
              <p className="mt-3 text-center font-outfit text-sm font-semibold">@{["tanvi.glows", "its.riaaa", "kavyaxo", "mehak.mua", "nailsbyzoya", "arjun.cuts"][i]}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="bg-[#e9e1ff] px-4 pb-24">
      <div className={`mx-auto max-w-3xl rounded-[2rem] bg-white p-8 md:p-12 ${card}`}>
        <h2 className="font-unbounded text-3xl font-black text-[#1b1530] md:text-5xl">Lock in your glow</h2>
        <ContactForm
          className="mt-8 font-outfit text-[#1b1530]"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "insta", label: "Phone", type: "tel", required: true, half: true },
            { name: "service", label: "What are we doing?", type: "select", options: hits.map((h) => h.name).concat("Surprise me"), required: true, half: true },
            { name: "date", label: "When?", type: "date", required: true, half: true },
          ]}
          labelClassName="font-bold"
          inputClassName="rounded-xl border-2 border-[#1b1530] px-4 py-3 focus:bg-[#e9e1ff]"
          buttonClassName={`rounded-2xl bg-[#d4ff4f] px-8 py-4 font-bold ${card}`}
          submitLabel="Book it ✦"
          successTitle="You're booked, bestie ✦"
          successMessage="Check WhatsApp for your confirmation and a 10% first-visit code."
        />
      </div>
    </section>
  );
}

function Reviews() {
  const r = [
    { t: "my brows have never been this even. i'm obsessed 😭", n: "@tanvi.k", bg: "bg-[#d4ff4f]", rot: "-rotate-2" },
    { t: "glass skin facial = actual glass skin. booked again on the spot", n: "@meher_", bg: "bg-white", rot: "rotate-1" },
    { t: "fun playlist, zero judgement, and they fixed my DIY bleach 🙏", n: "@arjun.v", bg: "bg-[#b79cff]", rot: "-rotate-1" },
    { t: "lash lift lasted 7 weeks. SEVEN.", n: "@riyaaa", bg: "bg-[#d4ff4f]", rot: "rotate-2" },
  ];
  return (
    <section id="reviews" className="bg-[#1b1530] px-4 py-24 text-white">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-4 font-unbounded text-4xl font-black md:text-6xl">
          the <span className="text-[#d4ff4f]">reviews</span> are in
        </h2>
        <p className="mb-12 font-outfit text-white/70">4.9 ★ from 2,300+ glow-ups. no bots, we checked.</p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {r.map((x, i) => (
            <Reveal key={x.n} delay={i * 0.08} variant="scale" className={`${x.bg} ${x.rot} rounded-3xl border-[3px] border-[#1b1530] p-6 font-outfit text-[#1b1530] shadow-[6px_6px_0_#d4ff4f]`}>
              <p className="text-lg tracking-tight" aria-label="5 out of 5 stars">★★★★★</p>
              <p className="mt-3 text-lg font-semibold">{x.t}</p>
              <p className="mt-4 text-sm font-bold">{x.n}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="overflow-hidden bg-gradient-to-br from-[#b79cff] via-[#e9e1ff] to-[#d4ff4f] px-4 pt-16 pb-8 font-outfit text-[#1b1530]">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
        <p className="font-semibold">
          Shop 7, Linking Road
          <br />
          Khar West, Mumbai 400052
        </p>
        <p className="font-semibold">
          Every day, 11am – 10pm
          <br />
          <a href="tel:+919930011223" className="underline">+91 99300 11223</a>
        </p>
        <nav aria-label="Footer" className="flex gap-4 font-semibold md:justify-end">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:underline">
              {l.label}
            </a>
          ))}
        </nav>
      </div>
      <p aria-hidden className="mt-12 text-center font-unbounded text-[15vw] leading-none font-black text-[#1b1530]" style={{ WebkitTextStroke: `2px ${ink}`, color: "transparent" }}>
        GLOW✦
      </p>
      <p className="mt-6 text-center text-xs font-semibold">© 2026 Glow Theory Beauty Bar</p>
    </footer>
  );
}

export default function BeautySalon05() {
  return (
    <div className="bg-[#e9e1ff]">
      <Header />
      <main>
        <Hero />
        <Hits />
        <Menu />
        <Club />
        <Wall />
        <Reviews />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
