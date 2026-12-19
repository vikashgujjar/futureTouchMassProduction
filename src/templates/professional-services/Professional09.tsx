import { BedDouble, Maximize, MapPin, KeyRound, Landmark, LineChart } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Parallax, ScrollZoom } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* Keystone Realty Advisors — "Real Estate Premium": black, champagne gold, high-contrast Didone, slow reveals. Bodoni Moda + Manrope. */

const p = getPhotos("professional-09");
const links = [
  { label: "Residences", href: "#residences" },
  { label: "Advisory", href: "#advisory" },
  { label: "Partners", href: "#partners" },
  { label: "Private viewing", href: "#viewing" },
];

const homes = [
  [p.gallery[0], "Villa Serein", "Alibaug", "5 bed", "9,200 sq ft", "₹28 Cr"],
  [p.gallery[3], "The Glass House", "Lonavala", "4 bed", "6,800 sq ft", "₹16.5 Cr"],
  [p.gallery[2], "Casa Azul", "Assagao, Goa", "4 bed", "7,400 sq ft", "₹19 Cr"],
  [p.gallery[5], "Malabar Heights Duplex", "Mumbai", "5 bed", "6,100 sq ft", "₹64 Cr"],
] as const;

function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-30 font-manrope">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6 md:px-10">
        <a href="#top" className="text-center leading-none">
          <span className="block font-bodoni text-2xl tracking-[0.25em] text-[#f4efe6]">KEYSTONE</span>
          <span className="block text-[9px] tracking-[0.5em] text-[#cfae6e] uppercase">Realty Advisors</span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-9 text-xs tracking-[0.2em] text-[#f4efe6]/80 uppercase md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#cfae6e]">{l.label}</a>)}
          <a href="#viewing" className="border border-[#cfae6e] px-5 py-3 text-[#cfae6e] hover:bg-[#cfae6e] hover:text-[#0f0e0c]">Private viewing</a>
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#cfae6e]" panelClassName="bg-[#0f0e0c] text-[#f4efe6]" linkClassName="font-bodoni text-4xl" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-end overflow-hidden bg-[#0f0e0c]">
      <ScrollZoom from={1.12} to={1} className="absolute inset-0"><Photo photo={p.hero} priority sizes="100vw" className="object-cover" frameClassName="absolute inset-0" /></ScrollZoom>
      <div className="absolute inset-0 bg-gradient-to-t from-[#0f0e0c] via-[#0f0e0c]/40 to-[#0f0e0c]/50" />
      <div className="relative mx-auto w-full max-w-7xl px-5 pb-20 md:px-10">
        <Reveal>
          <p className="font-manrope text-xs tracking-[0.4em] text-[#cfae6e] uppercase">Private property advisory · since 2006</p>
          <h1 className="mt-6 max-w-4xl font-bodoni text-[clamp(3rem,7vw,6.5rem)] leading-[1] text-[#f4efe6]">Homes that are rarely <em className="text-[#cfae6e]">listed.</em></h1>
          <p className="mt-6 max-w-lg font-manrope text-[#f4efe6]/70">We represent buyers and sellers of exceptional residences in Mumbai, Alibaug, Lonavala and Goa — most of them sold off-market, by introduction.</p>
        </Reveal>
      </div>
    </section>
  );
}

function Residences() {
  return (
    <section id="residences" className="bg-[#0f0e0c] px-5 py-28 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-4 border-b border-[#cfae6e]/30 pb-6">
          <h2 className="font-bodoni text-5xl text-[#f4efe6] md:text-6xl">Selected residences</h2>
          <p className="font-manrope text-xs tracking-[0.3em] text-[#cfae6e] uppercase">Details on request</p>
        </Reveal>
        <Stagger className="mt-14 grid gap-x-10 gap-y-16 md:grid-cols-2">
          {homes.map(([ph, n, loc, bed, area, price], i) => (
            <StaggerItem key={n} as="article" className={`group font-manrope ${i % 2 ? "md:mt-24" : ""}`}>
              <div className="relative aspect-[4/5] overflow-hidden"><Photo photo={ph} sizes="(min-width:768px) 45vw, 100vw" className="object-cover transition duration-[1.2s] group-hover:scale-105" frameClassName="absolute inset-0" /></div>
              <div className="mt-6 flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-bodoni text-3xl text-[#f4efe6]">{n}</h3>
                  <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs tracking-wider text-[#f4efe6]/55 uppercase">
                    <span className="flex items-center gap-1"><MapPin className="size-3.5" aria-hidden />{loc}</span>
                    <span className="flex items-center gap-1"><BedDouble className="size-3.5" aria-hidden />{bed}</span>
                    <span className="flex items-center gap-1"><Maximize className="size-3.5" aria-hidden />{area}</span>
                  </p>
                </div>
                <p className="font-bodoni text-2xl whitespace-nowrap text-[#cfae6e]">{price}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Interlude() {
  return (
    <section className="relative h-[70vh] overflow-hidden">
      <Parallax offset={80} className="absolute inset-0"><Photo photo={p.gallery[4]} sizes="100vw" className="object-cover" frameClassName="absolute -inset-24" /></Parallax>
      <div className="absolute inset-0 bg-[#0f0e0c]/45" />
      <Reveal className="relative flex h-full items-center justify-center px-5 text-center">
        <p className="max-w-3xl font-bodoni text-[clamp(2rem,4.5vw,3.8rem)] leading-tight text-[#f4efe6] italic">“The best homes change hands quietly. Our job is to make sure you&apos;re in the room.”</p>
      </Reveal>
    </section>
  );
}

function Advisory() {
  const a = [
    [KeyRound, "Buyer representation", "Off-market search, due diligence and negotiation on your behalf."],
    [Landmark, "Discreet sales", "Private marketing to a vetted circle of 1,800 qualified buyers."],
    [LineChart, "Portfolio advisory", "Yield analysis and exits for family offices and NRIs."],
  ] as const;
  return (
    <section id="advisory" className="bg-[#f4efe6] px-5 py-28 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <h2 className="font-bodoni text-5xl text-[#0f0e0c] md:text-6xl">Advisory, not brokerage.</h2>
          <p className="mt-6 font-manrope text-[#0f0e0c]/65">One advisor, one client, one side of the table. Fees are agreed up front, never split with the other party.</p>
          <div className="relative mt-10 aspect-[4/3] overflow-hidden"><Photo photo={p.tall} sizes="(min-width:1024px) 38vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
        </Reveal>
        <div className="space-y-10 self-center">
          {a.map(([Icon, t, d], i) => (
            <Reveal key={t} delay={i * 0.1} className="flex gap-6 border-t border-[#0f0e0c]/15 pt-8 font-manrope">
              <Icon className="size-8 shrink-0 text-[#a88848]" aria-hidden />
              <div><h3 className="font-bodoni text-3xl text-[#0f0e0c]">{t}</h3><p className="mt-2 text-[#0f0e0c]/65">{d}</p></div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Partners() {
  return (
    <section id="partners" className="bg-[#0f0e0c] px-5 py-28 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="text-center"><h2 className="font-bodoni text-5xl text-[#f4efe6]">Your advisors</h2></Reveal>
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {([[p.team[0], "Raghav Malhotra", "Founding Partner"], [p.team[1], "Karan Shetty", "Partner, Goa & Alibaug"], [p.team[2], "Imran Kazi", "Partner, NRI Desk"]] as const).map(([ph, n, r], i) => (
            <Reveal key={n} delay={i * 0.1} className="text-center font-manrope">
              <div className="relative mx-auto aspect-[3/4] max-w-xs overflow-hidden"><Photo photo={ph} sizes="(min-width:768px) 25vw, 80vw" className="object-cover grayscale" frameClassName="absolute inset-0" /></div>
              <h3 className="mt-6 font-bodoni text-2xl text-[#f4efe6]">{n}</h3>
              <p className="mt-1 text-xs tracking-[0.25em] text-[#cfae6e] uppercase">{r}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Viewing() {
  return (
    <section id="viewing" className="border-t border-[#cfae6e]/25 bg-[#0f0e0c] px-5 py-28 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-bodoni text-5xl text-[#f4efe6] md:text-6xl">Arrange a private viewing</h2>
          <p className="mt-6 font-manrope text-[#f4efe6]/65">All enquiries are handled in confidence by a partner. Viewings are by appointment only.</p>
          <p className="mt-10 font-manrope text-sm leading-7 text-[#f4efe6]/70">Keystone House, Nepean Sea Road, Mumbai<br />+91 22 6655 4400 · private@keystone.in</p>
        </Reveal>
        <ContactForm
          className="font-manrope"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true },
            { name: "interest", label: "Interest", type: "select", options: [...homes.map((h) => h[1] as string), "Buying — off-market search", "Selling my residence"], required: true, half: true },
            { name: "budget", label: "Budget", type: "select", options: ["₹10 – 20 Cr", "₹20 – 50 Cr", "₹50 Cr +"], half: true },
            { name: "note", label: "Note", type: "textarea", rows: 3 },
          ]}
          labelClassName="text-[11px] tracking-[0.25em] text-[#cfae6e] uppercase"
          inputClassName="border-b border-[#f4efe6]/20 bg-transparent px-0 py-3 text-[#f4efe6] focus:border-[#cfae6e]"
          buttonClassName="w-full border border-[#cfae6e] py-4 text-xs tracking-[0.3em] text-[#cfae6e] uppercase hover:bg-[#cfae6e] hover:text-[#0f0e0c]"
          submitLabel="Request appointment"
          successClassName="text-[#f4efe6]"
          successTitle="Thank you"
          successMessage="A partner will contact you personally within one business day."
        />
      </div>
    </section>
  );
}

function Market() {
  const m = [
    ["Worli", "₹62,000", "+8.4%"],
    ["Bandra West", "₹58,500", "+6.1%"],
    ["Juhu", "₹54,000", "+5.7%"],
    ["Lower Parel", "₹47,200", "+9.2%"],
  ];
  return (
    <section id="market" className="bg-[#f4efe6] px-5 py-28 font-manrope md:px-10">
      <div className="mx-auto max-w-5xl">
        <p className="text-xs tracking-[0.4em] text-[#a88848] uppercase">Market note</p>
        <h2 className="mt-4 font-bodoni text-5xl text-[#0f0e0c] md:text-6xl">Prime residential, this quarter</h2>
        <div className="mt-12 border-t border-[#0f0e0c]">
          <div className="grid grid-cols-3 py-3 text-xs tracking-[0.2em] text-[#0f0e0c]/50 uppercase">
            <span>Micro-market</span>
            <span className="text-right">Avg. per sq ft</span>
            <span className="text-right">Year on year</span>
          </div>
          {m.map(([a, p, c], i) => (
            <Reveal key={a} variant="fade" duration={1.1} delay={i * 0.12} className="grid grid-cols-3 border-t border-[#0f0e0c]/15 py-5">
              <span className="font-bodoni text-2xl text-[#0f0e0c]">{a}</span>
              <span className="self-center text-right text-[#0f0e0c]">{p}</span>
              <span className="self-center text-right text-[#a88848]">{c}</span>
            </Reveal>
          ))}
        </div>
        <p className="mt-5 text-xs text-[#0f0e0c]/50">Indicative carpet-area figures from our own transactions and listings. Not investment advice.</p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0f0e0c] px-5 py-10 font-manrope text-xs text-[#f4efe6]/45 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-[#f4efe6]/10 pt-8 md:flex-row">
        <p className="font-bodoni text-lg tracking-[0.25em] text-[#f4efe6]">KEYSTONE</p>
        <p>MahaRERA Agent Reg. No. A51900014422</p>
        <p>© 2026 Keystone Realty Advisors LLP</p>
      </div>
    </footer>
  );
}

export default function Professional09() {
  return (
    <div className="bg-[#0f0e0c]">
      <Header />
      <main>
        <Hero />
        <Residences />
        <Interlude />
        <Advisory />
        <Partners />
        <Market />
        <Viewing />
      </main>
      <Footer />
    </div>
  );
}
