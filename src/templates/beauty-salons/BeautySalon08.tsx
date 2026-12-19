import { ArrowRight, Droplet, ShieldCheck, Sparkle, Timer } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Tabs } from "@/components/ui/Disclosure";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { getPhotos } from "@/lib/images";

/* Nail Society — "Candy Gallery": peach & cobalt colour blocks, swatch pricing, masonry gallery. */

const p = getPhotos("beauty-salon-08");
const chips = ["bg-[#ffb4a2]", "bg-[#2747d8] text-white", "bg-[#ffd166]", "bg-[#1a1a1a] text-white"];
const links = [
  { label: "Swatches", href: "#swatches" },
  { label: "Shapes", href: "#shapes" },
  { label: "Gallery", href: "#gallery" },
  { label: "Hygiene", href: "#hygiene" },
];

const swatches = [
  { name: "Classic Gel Mani", price: "₹899", time: "45 min", color: "#ffb4a2" },
  { name: "Gel Extensions", price: "₹1,899", time: "90 min", color: "#2747d8" },
  { name: "French Revival", price: "₹1,199", time: "60 min", color: "#f7ede2" },
  { name: "Chrome & Aura", price: "₹1,499", time: "75 min", color: "#c0c7d6" },
  { name: "Hand-painted Art", price: "₹2,299", time: "120 min", color: "#ffd166" },
  { name: "Spa Pedicure", price: "₹1,099", time: "50 min", color: "#06d6a0" },
];

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-[#1a1a1a] bg-[#ffe3d3] font-figtree">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <a href="#top" className="font-syne text-2xl font-extrabold tracking-tight text-[#2747d8]">
          nail/society
        </a>
        <nav aria-label="Primary" className="hidden gap-2 md:flex">
          {links.map((l, i) => (
            <a key={l.href} href={l.href} className={`rounded-full px-4 py-1.5 text-sm font-semibold transition hover:-translate-y-0.5 ${chips[i]}`}>
              {l.label}
            </a>
          ))}
        </nav>
        <a href="#book" className="hidden items-center gap-1 text-sm font-bold text-[#1a1a1a] underline decoration-[#2747d8] decoration-2 underline-offset-4 md:inline-flex">
          Book a set <ArrowRight className="size-4" aria-hidden />
        </a>
        <MobileMenu
          links={[...links, { label: "Book a set", href: "#book" }]}
          variant="drawer"
          buttonClassName="text-[#1a1a1a]"
          panelClassName="bg-[#2747d8] text-white"
          linkClassName="font-syne text-4xl font-extrabold"
        />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="grid bg-[#ffe3d3] md:grid-cols-2">
      <div className="flex min-w-0 flex-col justify-between bg-[#2747d8] p-6 text-white sm:p-8 md:p-14">
        <p className="font-figtree text-sm font-semibold">● Koramangala, Bengaluru — open late Thursdays</p>
        <Reveal variant="up" className="my-16">
          <h1 className="font-syne text-[clamp(2.1rem,4.6vw,4.6rem)] leading-[0.95] font-extrabold tracking-tight">
            Tiny canvases.
            <br />
            <span className="text-[#ffb4a2]">Big statements.</span>
          </h1>
          <p className="mt-6 max-w-md font-figtree text-lg text-white/85">
            A nail studio for art lovers: hand-painted sets, structured gel and the cleanest tools in the city.
          </p>
        </Reveal>
        <div className="flex flex-wrap gap-3 font-figtree">
          <a href="#book" className="rounded-full bg-[#ffb4a2] px-6 py-3.5 font-bold text-[#1a1a1a] transition hover:bg-white">
            Book a set
          </a>
          <a href="#swatches" className="rounded-full border-2 border-white px-6 py-3.5 font-bold">
            See prices
          </a>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 p-3">
        <Reveal variant="scale" className="row-span-2">
          <Photo photo={p.hero} priority sizes="25vw" frameClassName="h-full min-h-[300px] rounded-3xl" />
        </Reveal>
        <Reveal variant="scale" delay={0.1}>
          <Photo photo={p.s.nails} sizes="25vw" frameClassName="aspect-square rounded-[50%_50%_1.5rem_1.5rem]" />
        </Reveal>
        <Reveal variant="scale" delay={0.2}>
          <Photo photo={p.tall} sizes="25vw" frameClassName="aspect-square rounded-3xl" />
        </Reveal>
      </div>
    </section>
  );
}

function Swatches() {
  return (
    <section id="swatches" className="bg-[#fff8f3] px-5 py-24 font-figtree">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-syne text-5xl font-extrabold tracking-tight text-[#1a1a1a] md:text-7xl">Swatch menu</h2>
          <p className="max-w-xs text-[#1a1a1a]/70">Every set includes cuticle care, shaping and a hand massage.</p>
        </Reveal>
        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" stagger={0.07}>
          {swatches.map((s) => (
            <StaggerItem key={s.name} variant="scale" className="group overflow-hidden rounded-3xl border-2 border-[#1a1a1a] bg-white">
              <div className="h-32 transition-all duration-500 group-hover:h-40" style={{ background: s.color }} />
              <div className="flex items-end justify-between p-5">
                <div>
                  <h3 className="font-syne text-xl font-bold">{s.name}</h3>
                  <p className="mt-1 flex items-center gap-1 text-sm text-[#1a1a1a]/60">
                    <Timer className="size-4" aria-hidden /> {s.time}
                  </p>
                </div>
                <span className="rounded-full bg-[#1a1a1a] px-3 py-1.5 text-sm font-bold text-white">{s.price}</span>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Shapes() {
  const shape = (name: string, radius: string, text: string) => (
    <div className="grid items-center gap-10 md:grid-cols-[auto_1fr]">
      <div className="mx-auto flex items-end gap-3" aria-hidden>
        {[0.8, 1, 0.9, 0.75].map((s, i) => (
          <span key={i} className="block w-12 bg-[#ffb4a2] ring-2 ring-[#1a1a1a]" style={{ height: `${s * 120}px`, borderRadius: radius }} />
        ))}
      </div>
      <div>
        <h3 className="font-syne text-3xl font-bold text-white">{name}</h3>
        <p className="mt-3 max-w-md font-figtree text-white/80">{text}</p>
      </div>
    </div>
  );
  return (
    <section id="shapes" className="bg-[#1a1a1a] px-5 py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-10 font-syne text-5xl font-extrabold tracking-tight text-[#ffb4a2] md:text-6xl">Pick your shape</h2>
        <Tabs
          tabs={[
            { label: "Almond", content: shape("Almond", "999px 999px 12px 12px", "Soft, elongating and the most forgiving shape for everyday wear. Our most requested.") },
            { label: "Square", content: shape("Square", "6px 6px 12px 12px", "Clean, graphic and strong — ideal for short nails and minimalist art.") },
            { label: "Coffin", content: shape("Coffin", "30% 30% 12px 12px", "A tapered shape with a flat tip. The canvas for chrome, ombré and gems.") },
            { label: "Stiletto", content: shape("Stiletto", "50% 50% 12px 12px / 90% 90% 12px 12px", "Dramatic and pointed, built with structured gel for strength.") },
          ]}
          listClassName="mb-12"
          tabClassName="rounded-full border-2 border-white/30 px-6 py-2.5 font-figtree font-semibold text-white"
          activeClassName="border-[#ffb4a2] text-[#1a1a1a]"
          indicatorClassName="rounded-full bg-[#ffb4a2]"
        />
      </div>
    </section>
  );
}

function Gallery() {
  const items = [...p.gallery, p.s.nails, p.about];
  return (
    <section id="gallery" className="bg-[#ffe3d3] px-5 py-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-12 font-syne text-5xl font-extrabold tracking-tight text-[#2747d8] md:text-7xl">Fresh sets</h2>
        <div className="columns-2 gap-4 md:columns-4 [&>*]:mb-4">
          {items.map((g, i) => (
            <Reveal key={g.id || i} variant="up" delay={(i % 4) * 0.08} className="break-inside-avoid">
              <Photo
                photo={g}
                sizes="(min-width:768px) 25vw, 50vw"
                frameClassName={`rounded-3xl border-2 border-[#1a1a1a] ${["aspect-[3/4]", "aspect-square", "aspect-[4/5]", "aspect-[3/5]"][i % 4]}`}
                className="transition duration-700 hover:scale-110"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Hygiene() {
  const items = [
    { icon: ShieldCheck, t: "Hospital-grade autoclave", d: "Every metal tool sterilised and sealed per guest." },
    { icon: Droplet, t: "No-soak, no-bowl", d: "Waterless manicures — gentler on skin, zero shared water." },
    { icon: Sparkle, t: "Single-use files & buffers", d: "Yours to take home, never reused." },
  ];
  return (
    <section id="hygiene" className="bg-[#fff8f3] px-5 py-20 font-figtree">
      <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
        {items.map((it, i) => (
          <Reveal key={it.t} delay={i * 0.1} className={`rounded-3xl p-8 ${["bg-[#ffb4a2]", "bg-[#2747d8] text-white", "bg-[#ffd166]"][i]}`}>
            <it.icon className="size-8" aria-hidden />
            <h3 className="mt-6 font-syne text-2xl font-bold">{it.t}</h3>
            <p className="mt-2 opacity-80">{it.d}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="bg-[#2747d8] px-5 py-24 font-figtree text-white">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        <div>
          <h2 className="font-syne text-5xl font-extrabold tracking-tight md:text-6xl">Book a set</h2>
          <p className="mt-4 max-w-sm text-white/80">Bring reference pictures — or let our artists freestyle. Inspiration sessions are free with any set.</p>
          <Photo photo={p.cta} sizes="40vw" frameClassName="mt-8 aspect-[4/3] rounded-3xl border-2 border-white" />
        </div>
        <ContactForm
          fields={[
            { name: "name", label: "Name", type: "text", required: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "date", label: "Date", type: "date", required: true, half: true },
            { name: "set", label: "Set", type: "select", options: swatches.map((s) => s.name), required: true, half: true },
            { name: "shape", label: "Shape", type: "select", options: ["Almond", "Square", "Coffin", "Stiletto", "Undecided"], half: true },
            { name: "idea", label: "Your idea", type: "textarea", rows: 3, placeholder: "Colours, art, inspo links…" },
          ]}
          labelClassName="font-semibold"
          inputClassName="rounded-2xl border-2 border-white bg-white/10 px-4 py-3 text-white placeholder:text-white/60"
          buttonClassName="rounded-full bg-[#ffb4a2] px-8 py-4 font-bold text-[#1a1a1a] hover:bg-white"
          submitLabel="Request my set"
          successTitle="We got your idea 💅"
          successMessage="An artist will DM you a confirmation and a quick mood board."
        />
      </div>
    </section>
  );
}

function NailClub() {
  const plans = [
    { n: "Mini", pr: "₹1,499", per: "/month", f: ["1 gel manicure", "Free cuticle care", "10% off nail art"], bg: "bg-[#ffe3d3]", fg: "text-[#1a1a1a]" },
    { n: "Classic", pr: "₹2,699", per: "/month", f: ["2 gel sets (hands or feet)", "1 simple art upgrade", "Priority weekend slots"], bg: "bg-[#2747d8]", fg: "text-white" },
    { n: "Icon", pr: "₹4,499", per: "/month", f: ["Unlimited refills", "Monthly custom art", "Bring-a-friend pass"], bg: "bg-[#ffd166]", fg: "text-[#1a1a1a]" },
  ];
  return (
    <section id="club" className="bg-[#fff8f3] px-5 py-24 font-figtree">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-12 font-syne text-5xl font-extrabold tracking-tight text-[#1a1a1a] md:text-7xl">Nail Club</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {plans.map((pl, i) => (
            <Reveal key={pl.n} delay={i * 0.08} className={`${pl.bg} ${pl.fg} flex flex-col rounded-[2rem] p-8`}>
              <h3 className="font-syne text-3xl font-extrabold">{pl.n}</h3>
              <p className="mt-6 font-syne text-5xl font-extrabold">
                {pl.pr}
                <span className="font-figtree text-base font-normal opacity-70">{pl.per}</span>
              </p>
              <ul className="mt-6 flex-1 space-y-2">
                {pl.f.map((x) => (
                  <li key={x} className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-current" aria-hidden />
                    {x}
                  </li>
                ))}
              </ul>
              <a href="#book" className="mt-8 rounded-full border-2 border-current px-6 py-3 text-center font-bold transition hover:opacity-80">
                Join {pl.n}
              </a>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-sm text-[#1a1a1a]/60">Cancel anytime after 3 months. Unused sessions roll over once.</p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="font-figtree">
      <div className="grid md:grid-cols-3">
        <div className="bg-[#ffb4a2] p-10">
          <p className="text-xs font-bold uppercase">Visit</p>
          <p className="mt-3">80 Feet Road, 6th Block,<br />Koramangala, Bengaluru 560095</p>
        </div>
        <div className="bg-[#ffd166] p-10">
          <p className="text-xs font-bold uppercase">Hours</p>
          <p className="mt-3">Mon–Wed 11–8 · Thu 11–10<br />Fri–Sun 10–9</p>
        </div>
        <div className="bg-[#1a1a1a] p-10 text-white">
          <p className="text-xs font-bold uppercase">Say hi</p>
          <a href="tel:+919008123456" className="mt-3 block hover:text-[#ffb4a2]">+91 90081 23456</a>
          <a href="mailto:sets@nailsociety.in" className="block hover:text-[#ffb4a2]">sets@nailsociety.in</a>
        </div>
      </div>
      <div className="overflow-hidden bg-[#ffe3d3] px-5 pt-10">
        <p aria-hidden className="font-syne text-[10.5vw] leading-[0.85] font-extrabold tracking-tighter whitespace-nowrap text-[#2747d8]">
          nail/society
        </p>
        <p className="py-6 text-xs text-[#1a1a1a]/60">© 2026 Nail Society Studio</p>
      </div>
    </footer>
  );
}

export default function BeautySalon08() {
  return (
    <div className="bg-[#ffe3d3]">
      <Header />
      <main>
        <Hero />
        <Swatches />
        <Shapes />
        <Gallery />
        <Hygiene />
        <NailClub />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
