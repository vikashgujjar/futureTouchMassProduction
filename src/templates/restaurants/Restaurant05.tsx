import { Coffee, Mountain, Droplets, Thermometer } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Tilt, SplitWords } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* Brew Theory Coffee — "Third-Wave Café": oat paper, espresso brown, lab-notebook data, Fraunces + Space Grotesk. */

const p = getPhotos("restaurant-05");
const links = [
  { label: "Origins", href: "#origins" },
  { label: "Brew bar", href: "#brew" },
  { label: "Café", href: "#cafe" },
  { label: "Subscribe", href: "#subscribe" },
];

const origins = [
  { n: "Baba Budangiri", r: "Chikmagalur, Karnataka", alt: "1,450 m", proc: "Natural", notes: ["Jaggery", "Fig", "Cacao"], score: 86, ph: p.gallery[2] },
  { n: "Ratnagiri Estate", r: "Bababudan Hills", alt: "1,500 m", proc: "Washed", notes: ["Orange", "Black tea", "Honey"], score: 87, ph: p.gallery[4] },
  { n: "Araku Valley", r: "Andhra Pradesh", alt: "1,100 m", proc: "Honey", notes: ["Red apple", "Caramel", "Spice"], score: 85, ph: p.gallery[1] },
];

function Header() {
  return (
    <header className="bg-[#f1e7da] font-space-grotesk">
      <div className="mx-auto flex max-w-7xl items-center justify-between border-b-2 border-[#1f150f] px-5 py-4 md:px-10">
        <a href="#top" className="flex items-center gap-2 font-fraunces text-2xl font-semibold text-[#1f150f]">
          <Coffee className="size-6 text-[#6b3e26]" aria-hidden /> brew theory
        </a>
        <nav aria-label="Primary" className="hidden gap-1 text-sm md:flex">
          {links.map((l, i) => (
            <a key={l.href} href={l.href} className="rounded-full px-4 py-2 text-[#1f150f] hover:bg-[#1f150f] hover:text-[#f1e7da]">
              <span className="mr-1 text-[#6b3e26]">0{i + 1}</span>{l.label}
            </a>
          ))}
        </nav>
        <MobileMenu links={links} variant="dropdown" buttonClassName="text-[#1f150f]" panelClassName="bg-[#f1e7da] text-[#1f150f] border-b-2 border-[#1f150f]" linkClassName="font-fraunces text-2xl" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-[#f1e7da] px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="font-space-grotesk text-xs tracking-[0.3em] text-[#6b3e26] uppercase">Specialty roaster &amp; café · Koramangala</p>
          <h1 className="mt-5 font-fraunces text-[clamp(3rem,7.5vw,7rem)] leading-[0.95] font-light text-[#1f150f]">
            <SplitWords text="Coffee is chemistry you can drink." />
          </h1>
          <Reveal delay={0.3} className="mt-10 grid max-w-xl grid-cols-3 border-2 border-[#1f150f] font-space-grotesk">
            {[
              [Thermometer, "93°C", "brew temp"],
              [Droplets, "1 : 16", "ratio"],
              [Mountain, "1,450m", "avg altitude"],
            ].map(([Icon, v, l], i) => {
              const I = Icon as typeof Coffee;
              return (
                <div key={l as string} className={`p-4 ${i ? "border-l-2 border-[#1f150f]" : ""}`}>
                  <I className="size-5 text-[#6b3e26]" aria-hidden />
                  <p className="mt-2 text-xl font-bold text-[#1f150f] sm:text-2xl">{v as string}</p>
                  <p className="text-xs text-[#1f150f]/60">{l as string}</p>
                </div>
              );
            })}
          </Reveal>
        </div>
        <Reveal variant="clip" className="relative aspect-[4/5] overflow-hidden rounded-[2rem] lg:col-span-5">
          <Photo photo={p.hero} priority sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
        </Reveal>
      </div>
    </section>
  );
}

function Origins() {
  return (
    <section id="origins" className="bg-[#1f150f] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-fraunces text-5xl text-[#f1e7da] md:text-6xl">Single origins, <em className="text-[#d9a273]">this month</em></h2>
          <p className="font-space-grotesk text-sm text-[#f1e7da]/60">Roasted Tuesdays · 250g bags from ₹650</p>
        </Reveal>
        <Stagger className="mt-14 grid gap-6 md:grid-cols-3">
          {origins.map((o) => (
            <StaggerItem key={o.n}>
              <Tilt>
                <article className="overflow-hidden rounded-2xl bg-[#f1e7da] font-space-grotesk text-[#1f150f]">
                  <div className="relative aspect-[16/10]">
                    <Photo photo={o.ph} sizes="(min-width:768px) 32vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
                    <span className="absolute top-3 right-3 rounded-full bg-[#1f150f] px-3 py-1 text-xs text-[#f1e7da]">SCA {o.score}</span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-fraunces text-2xl">{o.n}</h3>
                    <p className="text-sm text-[#1f150f]/60">{o.r}</p>
                    <dl className="mt-4 grid grid-cols-2 gap-2 text-sm">
                      <div className="rounded-lg bg-[#1f150f]/5 p-2"><dt className="text-xs text-[#1f150f]/50">Altitude</dt><dd className="font-bold">{o.alt}</dd></div>
                      <div className="rounded-lg bg-[#1f150f]/5 p-2"><dt className="text-xs text-[#1f150f]/50">Process</dt><dd className="font-bold">{o.proc}</dd></div>
                    </dl>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {o.notes.map((n) => <span key={n} className="rounded-full border border-[#6b3e26] px-3 py-1 text-xs text-[#6b3e26]">{n}</span>)}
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

function Brew() {
  const methods = [
    ["V60", "Clean, bright, tea-like", "3:00", "₹260"],
    ["AeroPress", "Full body, low acidity", "2:00", "₹240"],
    ["Chemex", "Sweet, for two", "4:30", "₹420"],
    ["Cold brew", "18-hour steep, on tap", "18h", "₹280"],
  ];
  return (
    <section id="brew" className="bg-[#f1e7da] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-fraunces text-5xl text-[#1f150f]">The brew bar</h2>
          <p className="mt-4 max-w-md font-space-grotesk text-[#1f150f]/70">Pick a bean, pick a method. Our baristas weigh every dose to a tenth of a gram and time every pour.</p>
          <table className="mt-10 w-full font-space-grotesk text-sm">
            <thead>
              <tr className="border-b-2 border-[#1f150f] text-left text-xs tracking-wider text-[#1f150f]/60 uppercase">
                <th className="py-2">Method</th><th>Cup</th><th>Time</th><th className="text-right">Price</th>
              </tr>
            </thead>
            <tbody>
              {methods.map(([m, c, t, pr]) => (
                <tr key={m} className="border-b border-[#1f150f]/15 text-[#1f150f]">
                  <td className="py-4 font-fraunces text-lg">{m}</td>
                  <td className="text-[#1f150f]/70">{c}</td>
                  <td className="tabular-nums">{t}</td>
                  <td className="text-right font-bold">{pr}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
        <div className="grid grid-cols-2 gap-4">
          <Reveal variant="clip" className="relative mt-12 aspect-[3/4] overflow-hidden rounded-2xl">
            <Photo photo={p.tall} sizes="(min-width:1024px) 24vw, 48vw" className="object-cover" frameClassName="absolute inset-0" />
          </Reveal>
          <Reveal variant="clip" delay={0.15} className="relative aspect-[3/4] overflow-hidden rounded-2xl">
            <Photo photo={p.s.coffee} sizes="(min-width:1024px) 24vw, 48vw" className="object-cover" frameClassName="absolute inset-0" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Cafe() {
  return (
    <section id="cafe" className="bg-[#e7d8c4] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
        {[
          [p.about, "The room", "Long tables, fast Wi-Fi, plugs at every seat. Laptops welcome till 5pm."],
          [p.s.dessert, "From the oven", "Banana bread, cardamom buns and a basque cheesecake that sells out by 2."],
          [p.gallery[3], "Latte art Fridays", "Watch our baristas throw down — free cortado for the best rosetta."],
        ].map(([ph, t, d], i) => (
          <Reveal key={t as string} delay={i * 0.1} className="rounded-2xl bg-[#f1e7da] p-4">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
              <Photo photo={ph as typeof p.hero} sizes="(min-width:768px) 32vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
            </div>
            <h3 className="mt-5 font-fraunces text-2xl text-[#1f150f]">{t as string}</h3>
            <p className="mt-2 font-space-grotesk text-sm text-[#1f150f]/70">{d as string}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Subscribe() {
  return (
    <section id="subscribe" className="bg-[#6b3e26] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        <Reveal>
          <h2 className="font-fraunces text-5xl text-[#f1e7da]">Fresh beans, every fortnight.</h2>
          <p className="mt-5 font-space-grotesk text-[#f1e7da]/75">Roasted to order and shipped within 48 hours anywhere in India. Pause or skip anytime. From ₹1,100 / month.</p>
        </Reveal>
        <ContactForm
          className="font-space-grotesk"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "brew", label: "How do you brew?", type: "select", options: ["Espresso machine", "Pour-over", "AeroPress", "French press", "Moka pot"], required: true, half: true },
            { name: "grind", label: "Grind", type: "select", options: ["Whole bean", "Ground for my method"], required: true, half: true },
          ]}
          labelClassName="text-xs tracking-wider text-[#f1e7da]/70 uppercase"
          inputClassName="rounded-xl border-2 border-[#f1e7da]/30 bg-transparent px-4 py-3 text-[#f1e7da] focus:border-[#f1e7da] [&_option]:text-[#1f150f]"
          buttonClassName="w-full rounded-xl bg-[#f1e7da] py-4 font-bold text-[#1f150f] hover:bg-white"
          submitLabel="Start my subscription"
          successClassName="text-[#f1e7da]"
          successTitle="You're on the list"
          successMessage="We'll email your first roast date and payment link."
        />
      </div>
    </section>
  );
}

function Recipe() {
  const r = [
    ["Dose", "18 g"],
    ["Yield", "36 g"],
    ["Time", "28 s"],
    ["Temp", "93 °C"],
    ["Grind", "Fine, 2.4"],
    ["Ratio", "1 : 2"],
  ];
  return (
    <section id="recipe" className="bg-[#e7d8c4] px-5 py-24 font-space-grotesk md:px-10">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <div>
          <p className="text-xs tracking-[0.3em] text-[#6b3e26] uppercase">Lab note #047</p>
          <h2 className="mt-3 font-fraunces text-5xl text-[#1f150f] md:text-6xl">Today&apos;s espresso recipe</h2>
          <p className="mt-4 text-[#1f150f]/70">Our house blend, dialled in at 7 a.m. Ethiopia Guji for brightness, Chikmagalur for body.</p>
        </div>
        <Reveal variant="right" className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[#1f150f]/15 bg-[#1f150f]/15 sm:grid-cols-3">
          {r.map(([k, v]) => (
            <div key={k} className="bg-[#f1e7da] p-5">
              <p className="text-xs tracking-widest text-[#6b3e26] uppercase">{k}</p>
              <p className="mt-2 font-fraunces text-2xl text-[#1f150f]">{v}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function Workshops() {
  const w = [
    ["Home espresso 101", "Sat 10:00", "₹2,200", "Dialling in, milk texture and cleaning your machine."],
    ["Pour-over clinic", "Sun 11:00", "₹1,500", "V60, Kalita and Chemex side by side."],
    ["Cupping session", "First Fri 18:00", "₹900", "Taste six origins blind and score them like a buyer."],
  ];
  return (
    <section id="workshops" className="bg-[#1f150f] px-5 py-24 font-space-grotesk text-[#f1e7da] md:px-10">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-fraunces text-5xl text-[#f1e7da] md:text-6xl">Brew workshops</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {w.map(([t, d, p, s], i) => (
            <Reveal key={t} delay={i * 0.1} className="rounded-2xl border border-[#d9a273]/30 p-7">
              <div className="flex justify-between text-xs tracking-widest text-[#d9a273] uppercase">
                <span>{d}</span>
                <span>{p}</span>
              </div>
              <h3 className="mt-4 font-fraunces text-2xl">{t}</h3>
              <p className="mt-2 text-sm text-[#f1e7da]/65">{s}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#1f150f] px-5 py-10 font-space-grotesk text-sm text-[#f1e7da]/60 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 md:flex-row">
        <p className="font-fraunces text-xl text-[#f1e7da]">brew theory</p>
        <p>80 Feet Rd, Koramangala 4th Block, Bengaluru · 7am – 9pm</p>
        <a href="mailto:hello@brewtheory.in" className="hover:text-[#d9a273]">hello@brewtheory.in</a>
      </div>
    </footer>
  );
}

export default function Restaurant05() {
  return (
    <div className="bg-[#f1e7da]">
      <Header />
      <main>
        <Hero />
        <Origins />
        <Brew />
        <Cafe />
        <Recipe />
        <Workshops />
        <Subscribe />
      </main>
      <Footer />
    </div>
  );
}
