import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { CounterSeats } from "@/templates/widgets";
import { getPhotos } from "@/lib/images";

/* Kōji Ramen Bar — "Tokyo Night": black, neon red, vertical Japanese type, Six Caps + Space Grotesk. */

const p = getPhotos("restaurant-04");
const links = [
  { label: "Bowls", href: "#bowls" },
  { label: "Broth", href: "#broth" },
  { label: "Counter", href: "#counter" },
];

const bowls = [
  { jp: "豚骨", n: "Tonkotsu Kuro", d: "18-hour pork bone broth, black garlic oil, chashu, ajitama", pr: "₹690", ph: p.gallery[3] },
  { jp: "醤油", n: "Shoyu Classic", d: "Chicken & dashi, aged soy tare, menma, nori", pr: "₹590", ph: p.gallery[0] },
  { jp: "辛味噌", n: "Spicy Miso", d: "Red miso, chilli oil, minced pork, corn, butter", pr: "₹640", ph: p.s.mains },
  { jp: "野菜", n: "Yasai Shio", d: "Kombu & shiitake broth, charred greens, tofu", pr: "₹540", ph: p.tall },
];

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0b0b0d]/90 font-space-grotesk backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-10">
        <a href="#top" className="flex items-center gap-3">
          <span className="grid size-10 place-items-center bg-[#ff3b30] text-xl font-bold text-[#0b0b0d]">麹</span>
          <span className="font-six-caps text-3xl tracking-widest text-[#f2f2f2]">KŌJI RAMEN</span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-8 text-xs tracking-[0.3em] text-[#f2f2f2]/70 uppercase md:flex">
          {links.map((l) => <a key={l.href} href={l.href} className="hover:text-[#ff3b30]">{l.label}</a>)}
          <a href="#counter" className="border border-[#ff3b30] px-5 py-2 text-[#ff3b30] shadow-[0_0_14px_rgba(255,59,48,0.5)] hover:bg-[#ff3b30] hover:text-[#0b0b0d]">Book a stool</a>
        </nav>
        <MobileMenu links={links} variant="sheet" buttonClassName="text-[#ff3b30]" panelClassName="bg-[#0b0b0d] text-[#f2f2f2] border-t border-[#ff3b30]" linkClassName="font-six-caps text-5xl tracking-widest" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#0b0b0d] px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[auto_1fr_1fr]">
        <p className="hidden font-six-caps text-[9rem] leading-none text-[#ff3b30] [text-shadow:0_0_30px_rgba(255,59,48,0.6)] [writing-mode:vertical-rl] md:block" aria-hidden>
          ラーメン
        </p>
        <Reveal className="flex flex-col justify-center">
          <p className="font-space-grotesk text-xs tracking-[0.4em] text-[#ff3b30] uppercase">Open till 2am · Lower Parel</p>
          <h1 className="mt-4 font-six-caps text-[clamp(5rem,14vw,12rem)] leading-[0.85] text-[#f2f2f2] uppercase">
            Slurp<br />after<br /><span className="text-[#ff3b30] [text-shadow:0_0_24px_rgba(255,59,48,0.7)]">dark.</span>
          </h1>
          <p className="mt-6 max-w-sm font-space-grotesk text-[#f2f2f2]/60">Twelve stools around an open kitchen. Four broths. Noodles pulled to order. No reservations — except the ones you make below.</p>
        </Reveal>
        <Reveal variant="clip" className="relative min-h-[420px] overflow-hidden border border-[#ff3b30]/40">
          <Photo photo={p.hero} priority sizes="(min-width:768px) 40vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px]" aria-hidden />
        </Reveal>
      </div>
    </section>
  );
}

function Ticker() {
  return (
    <div className="border-y border-[#ff3b30] bg-[#ff3b30] py-3 text-[#0b0b0d]">
      <Marquee speed={30}>
        {["豚骨 TONKOTSU", "醤油 SHOYU", "味噌 MISO", "塩 SHIO", "替玉 KAEDAMA +₹90", "餃子 GYOZA"].map((t) => (
          <span key={t} className="mx-8 font-six-caps text-3xl tracking-widest">{t} ●</span>
        ))}
      </Marquee>
    </div>
  );
}

function Bowls() {
  return (
    <section id="bowls" className="bg-[#0b0b0d] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-six-caps text-7xl tracking-wider text-[#f2f2f2] uppercase md:text-8xl">The four bowls</h2></Reveal>
        <Stagger className="mt-12 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {bowls.map((b) => (
            <StaggerItem key={b.n} as="article" className="group relative bg-[#0b0b0d] p-5">
              <span className="absolute top-5 right-5 z-10 font-space-grotesk text-3xl font-bold text-[#ff3b30] [writing-mode:vertical-rl]">{b.jp}</span>
              <div className="relative aspect-square overflow-hidden">
                <Photo photo={b.ph} sizes="(min-width:1024px) 24vw, (min-width:640px) 48vw, 100vw" className="object-cover grayscale-[40%] transition duration-500 group-hover:scale-105 group-hover:grayscale-0" frameClassName="absolute inset-0" />
              </div>
              <h3 className="mt-5 font-space-grotesk text-xl font-bold text-[#f2f2f2]">{b.n}</h3>
              <p className="mt-2 font-space-grotesk text-sm text-[#f2f2f2]/55">{b.d}</p>
              <p className="mt-4 font-six-caps text-4xl text-[#ff3b30]">{b.pr}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Broth() {
  const steps = [
    ["00:00", "Pork trotters & bones blanched, scrubbed"],
    ["02:00", "Rolling boil begins — never a simmer"],
    ["12:00", "Collagen emulsifies; broth turns milk-white"],
    ["18:00", "Strained, seasoned with tare, served"],
  ];
  return (
    <section id="broth" className="relative isolate overflow-hidden bg-[#141418] px-5 py-24 md:px-10">
      <Photo photo={p.s.chef} sizes="100vw" className="object-cover opacity-25" frameClassName="absolute inset-0 -z-10" />
      <div className="mx-auto max-w-5xl">
        <Reveal><h2 className="font-six-caps text-7xl tracking-wider text-[#f2f2f2] uppercase md:text-8xl">18 hours <span className="text-[#ff3b30]">in a pot</span></h2></Reveal>
        <ol className="mt-12 grid gap-6 md:grid-cols-4">
          {steps.map(([t, d], i) => (
            <Reveal key={t} as="li" delay={i * 0.1} className="border-t-2 border-[#ff3b30] pt-4">
              <p className="font-space-grotesk text-3xl font-bold text-[#ff3b30] tabular-nums">{t}</p>
              <p className="mt-2 font-space-grotesk text-sm text-[#f2f2f2]/70">{d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Counter() {
  return (
    <section id="counter" className="bg-[#0b0b0d] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <h2 className="font-six-caps text-7xl tracking-wider text-[#f2f2f2] uppercase md:text-8xl">Hold a <span className="text-[#ff3b30]">stool</span></h2>
          <p className="mt-4 max-w-sm font-space-grotesk text-[#f2f2f2]/60">Twelve seats, one counter, the chefs right in front of you. Choose a time and pick your stools — we hold them for 10 minutes past your slot.</p>
          <div className="relative mt-8 aspect-[4/3] overflow-hidden border border-white/10">
            <Photo photo={p.cta} sizes="(min-width:1024px) 35vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
        </Reveal>
        <Reveal delay={0.1} className="border border-white/10 bg-[#121215] p-6 md:p-10">
          <CounterSeats />
        </Reveal>
      </div>
    </section>
  );
}

function Toppings() {
  const t = [
    ["Ajitama egg", "₹90"],
    ["Chashu (2 slices)", "₹180"],
    ["Menma bamboo", "₹70"],
    ["Extra noodles", "₹110"],
    ["Black garlic oil", "₹60"],
    ["Nori sheets", "₹50"],
  ];
  return (
    <section id="toppings" className="bg-[#0b0b0d] px-5 py-24 font-space-grotesk text-[#f2f2f2] md:px-10">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-six-caps text-7xl tracking-wider uppercase md:text-8xl">
          Add <span className="text-[#ff3b30]">more</span>
        </h2>
        <div className="mt-10 grid gap-x-12 sm:grid-cols-2">
          {t.map(([n, p], i) => (
            <Reveal key={n} variant="left" delay={i * 0.05} className="flex items-baseline justify-between gap-4 border-b border-dashed border-white/15 py-4">
              <span className="text-lg">{n}</span>
              <span className="font-bold text-[#ff3b30]">{p}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Etiquette() {
  const e = [
    ["Slurp", "It cools the noodles and opens up the broth. Loud is polite here."],
    ["Eat fast", "Ramen is best in the first five minutes before the noodles soften."],
    ["Kaedama", "Finished your noodles but not the broth? Order a refill for ₹110."],
    ["Drink the broth", "Twelve hours went into it. Leaving it is a small heartbreak."],
  ];
  return (
    <section id="etiquette" className="relative isolate overflow-hidden bg-[#141418] px-5 py-24 font-space-grotesk text-[#f2f2f2] md:px-10">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-six-caps text-7xl tracking-wider uppercase md:text-8xl">Counter rules</h2>
        <div className="mt-12 grid gap-4 md:grid-cols-4">
          {e.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.08} className="border border-[#ff3b30]/40 bg-[#121215] p-6">
              <p className="text-xs tracking-[0.3em] text-[#ff3b30]">0{i + 1}</p>
              <h3 className="mt-3 text-2xl font-bold uppercase">{t}</h3>
              <p className="mt-2 text-sm text-[#f2f2f2]/65">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Late() {
  return (
    <section id="late" className="bg-[#ff3b30] px-5 py-16 font-space-grotesk text-[#0b0b0d] md:px-10">
      <Reveal className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <h2 className="font-six-caps text-7xl tracking-wider uppercase md:text-8xl">Open till 2 a.m.</h2>
        <p className="max-w-md text-lg font-medium">Thursday to Saturday, the kitchen stays on for late-night bowls, highballs and a vinyl set at the counter.</p>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#ff3b30]/40 bg-[#0b0b0d] px-5 py-10 font-space-grotesk text-xs tracking-[0.2em] text-[#f2f2f2]/50 uppercase md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 md:flex-row md:items-center">
        <p className="font-six-caps text-4xl tracking-widest text-[#ff3b30] normal-case">麹 KŌJI</p>
        <p>Kamala Mills, Lower Parel, Mumbai · 7pm – 2am</p>
        <a href="tel:+912249712233" className="hover:text-[#ff3b30]">+91 22 4971 2233</a>
      </div>
    </footer>
  );
}

export default function Restaurant04() {
  return (
    <div className="bg-[#0b0b0d]">
      <Header />
      <main>
        <Hero />
        <Ticker />
        <Bowls />
        <Broth />
        <Toppings />
        <Etiquette />
        <Late />
        <Counter />
      </main>
      <Footer />
    </div>
  );
}
