import { BatteryCharging, Leaf, PlugZap, Zap, MapPin } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { CountUp, Float } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";

/* GreenMile EV Rentals — "EV Clean": white, electric green, range bars and charge stats. Urbanist. */

const p = getPhotos("car-rental-07");
const links = [
  { label: "Cars", href: "#cars" },
  { label: "Charging", href: "#charging" },
  { label: "Impact", href: "#impact" },
  { label: "Reserve", href: "#reserve" },
];

const evs = [
  { n: "Tata Nexon EV Max", range: 437, fast: "56 min", day: "₹2,600", ph: p.s.suv },
  { n: "MG ZS EV", range: 461, fast: "60 min", day: "₹3,200", ph: p.cta },
  { n: "Mercedes-Benz EQE", range: 550, fast: "32 min", day: "₹9,900", ph: p.s.chauffeur },
  { n: "BYD Seal", range: 650, fast: "26 min", day: "₹8,400", ph: p.s.luxury },
];
const MAX = 700;

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#0c1f16]/5 bg-white/90 font-urbanist backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" className="flex items-center gap-2 text-2xl font-extrabold text-[#0c1f16]">
          <Zap className="size-6 fill-[#00c46a] text-[#00c46a]" aria-hidden /> greenmile
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-8 text-sm font-semibold text-[#0c1f16]/70 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#00c46a]">{l.label}</a>)}
          <a href="#reserve" className="rounded-full bg-[#0c1f16] px-5 py-2.5 text-white hover:bg-[#00c46a]">Reserve an EV</a>
        </nav>
        <MobileMenu links={links} variant="dropdown" buttonClassName="text-[#0c1f16]" panelClassName="bg-white text-[#0c1f16] border-b border-[#0c1f16]/10" linkClassName="text-2xl font-bold" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-white px-5 pt-14 pb-24 md:px-10">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#00c46a]/10 px-4 py-1.5 font-urbanist text-sm font-bold text-[#0a8f4e]"><Leaf className="size-4" aria-hidden /> 100% electric fleet · Pune &amp; Mumbai</span>
          <h1 className="mt-6 font-urbanist text-[clamp(3rem,7vw,6rem)] leading-[0.95] font-extrabold tracking-tight text-[#0c1f16]">
            Rent quiet.<br />Drive <span className="text-[#00c46a]">clean.</span>
          </h1>
          <p className="mt-6 max-w-md font-urbanist text-lg text-[#0c1f16]/65">Every car leaves fully charged with a free fast-charging card. Range anxiety? We&apos;ll plan your stops for you.</p>
          <div className="mt-8 flex flex-wrap gap-3 font-urbanist font-bold">
            <a href="#cars" className="rounded-full bg-[#00c46a] px-7 py-4 text-[#0c1f16] hover:bg-[#0c1f16] hover:text-white">See the EVs</a>
            <a href="#charging" className="rounded-full border-2 border-[#0c1f16]/15 px-7 py-4 text-[#0c1f16] hover:border-[#00c46a]">How charging works</a>
          </div>
        </Reveal>
        <Reveal variant="clip" className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
            <Photo photo={p.hero} priority sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
          <Float className="absolute -bottom-6 left-6 w-60 rounded-2xl bg-white p-4 font-urbanist shadow-[0_20px_50px_rgba(12,31,22,0.15)]">
            <p className="flex items-center justify-between text-sm font-bold text-[#0c1f16]"><span className="flex items-center gap-2"><BatteryCharging className="size-5 text-[#00c46a]" aria-hidden /> Charging</span> 82%</p>
            <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-[#0c1f16]/10"><div className="h-full w-[82%] rounded-full bg-gradient-to-r from-[#00c46a] to-[#7dffb8]" /></div>
            <p className="mt-2 text-xs text-[#0c1f16]/55">≈ 12 min to 100% · 150 kW</p>
          </Float>
        </Reveal>
      </div>
    </section>
  );
}

function Cars() {
  return (
    <section id="cars" className="bg-[#f3faf6] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-urbanist text-5xl font-extrabold text-[#0c1f16]">Choose by range</h2>
          <p className="font-urbanist text-[#0c1f16]/60">Certified range (ARAI/WLTP). Real-world is ~80%.</p>
        </Reveal>
        <Stagger className="mt-12 grid gap-5 md:grid-cols-2">
          {evs.map((e) => (
            <StaggerItem key={e.n} as="article" className="grid grid-cols-[8rem_1fr] gap-5 rounded-3xl bg-white p-4 sm:grid-cols-[11rem_1fr]">
              <div className="relative aspect-square overflow-hidden rounded-2xl">
                <Photo photo={e.ph} sizes="180px" className="object-cover" frameClassName="absolute inset-0" />
              </div>
              <div className="flex flex-col justify-center font-urbanist">
                <h3 className="text-xl font-extrabold text-[#0c1f16]">{e.n}</h3>
                <div className="mt-3 flex items-center gap-3">
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#0c1f16]/10">
                    <div className="h-full rounded-full bg-[#00c46a]" style={{ width: `${(e.range / MAX) * 100}%` }} />
                  </div>
                  <span className="text-sm font-bold text-[#0c1f16] tabular-nums">{e.range} km</span>
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm">
                  <span className="flex items-center gap-1.5 text-[#0c1f16]/60"><PlugZap className="size-4" aria-hidden /> 10–80% in {e.fast}</span>
                  <span className="font-extrabold text-[#0a8f4e]">{e.day}/day</span>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Charging() {
  return (
    <section id="charging" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <Reveal variant="clip" className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
          <Photo photo={p.gallery[4]} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
        </Reveal>
        <div>
          <Reveal><h2 className="font-urbanist text-5xl font-extrabold text-[#0c1f16]">Charging, handled.</h2></Reveal>
          <ol className="mt-10 space-y-6">
            {[
              ["Free charging card", "Works at 1,800+ Tata Power, Statiq and Zeon fast chargers."],
              ["Route planned for you", "Tell us where you're going; we send stops with café and toilet info."],
              ["Return at any charge", "No need to bring it back full. We charge it — no extra fee above 20%."],
            ].map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 0.1} className="flex gap-5 font-urbanist">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#00c46a] font-extrabold text-[#0c1f16]">{i + 1}</span>
                <div>
                  <h3 className="text-lg font-extrabold text-[#0c1f16]">{t}</h3>
                  <p className="text-[#0c1f16]/60">{d}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Impact() {
  return (
    <section id="impact" className="bg-[#0c1f16] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="max-w-2xl font-urbanist text-5xl font-extrabold text-white">Every kilometre our renters drove last year</h2></Reveal>
        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-white/10 sm:grid-cols-3">
          {[
            [41, "lakh km", "driven on electricity"],
            [612, " tonnes", "CO₂ not emitted"],
            [74, "%", "charged on renewable power"],
          ].map(([n, suf, l]) => (
            <Reveal key={l as string} className="bg-[#0c1f16] p-8 font-urbanist">
              <CountUp to={n as number} suffix={suf as string} className="text-5xl font-extrabold text-[#00c46a]" />
              <p className="mt-2 text-white/60">{l as string}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ReserveSection() {
  return (
    <section id="reserve" className="bg-[#f3faf6] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-urbanist text-5xl font-extrabold text-[#0c1f16]">Reserve an EV</h2>
          <p className="mt-4 font-urbanist text-[#0c1f16]/65">First time in an EV? A 10-minute handover covers regen braking, charging and the app.</p>
          <p className="mt-8 flex items-center gap-2 font-urbanist font-semibold text-[#0c1f16]"><MapPin className="size-5 text-[#00c46a]" aria-hidden /> Hubs: Baner, Kalyani Nagar (Pune) · BKC, Powai (Mumbai)</p>
          <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-3xl">
            <Photo photo={p.about} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
        </Reveal>
        <ContactForm
          className="rounded-3xl bg-white p-6 font-urbanist shadow-sm md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "car", label: "EV", type: "select", options: evs.map((e) => e.n), required: true },
            { name: "hub", label: "Hub", type: "select", options: ["Baner, Pune", "Kalyani Nagar, Pune", "BKC, Mumbai", "Powai, Mumbai"], required: true },
            { name: "from", label: "From", type: "date", required: true, half: true },
            { name: "to", label: "To", type: "date", required: true, half: true },
          ]}
          labelClassName="text-sm font-bold text-[#0c1f16]"
          inputClassName="rounded-xl border-2 border-[#0c1f16]/10 bg-[#f3faf6] px-4 py-3 text-[#0c1f16] focus:border-[#00c46a]"
          buttonClassName="w-full rounded-full bg-[#00c46a] py-4 font-extrabold text-[#0c1f16] hover:bg-[#0c1f16] hover:text-white"
          submitLabel="Reserve"
          successClassName="text-[#0c1f16]"
          successTitle="Charged and waiting ⚡"
          successMessage="Your booking details are on their way by email."
        />
      </div>
    </section>
  );
}

function FirstEv() {
  const t = [
    ["Charge overnight", "Plug into any 15 A socket for a full charge by morning. Cable in the boot."],
    ["Use fast chargers on trips", "20 to 80% in about 40 minutes. Our app shows chargers on your route."],
    ["Drive in Eco mode", "Regenerative braking adds range every time you slow down."],
    ["Return at 20% or more", "No need to bring it back full, just above 20%."],
  ];
  return (
    <section id="first-ev" className="bg-white px-5 py-24 font-urbanist md:px-10">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-urbanist text-5xl font-extrabold text-[#0c1f16]">First time in an EV?</h2>
        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2">
          {t.map(([h, d], i) => (
            <StaggerItem key={h} className="flex gap-5 rounded-3xl bg-[#f3faf6] p-7">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#00c46a] text-xl font-extrabold text-[#0c1f16]">{i + 1}</span>
              <div>
                <h3 className="text-xl font-bold text-[#0c1f16]">{h}</h3>
                <p className="mt-1 text-[#0c1f16]/70">{d}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#f3faf6] px-5 py-24 font-urbanist md:px-10">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-urbanist text-5xl font-extrabold text-[#0c1f16]">EV questions</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "Who pays for charging?", content: "Charging at our hubs is free. Public fast charging is billed at cost through the app." },
              { title: "How far can I go on one charge?", content: "Between 250 and 450 km depending on the car, the speed and how much you use the AC." },
              { title: "Can I take it out of the city?", content: "Yes. Pune–Mumbai, Bengaluru–Mysuru and Delhi–Jaipur all have fast chargers every 50 km." },
            ]}
            itemClassName="mb-3 rounded-3xl bg-white"
            buttonClassName="px-6 py-5 text-lg font-bold text-[#0c1f16]"
            panelClassName="px-6 pb-5 text-[#0c1f16]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-white px-5 py-10 font-urbanist text-sm text-[#0c1f16]/55 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="flex items-center gap-2 text-xl font-extrabold text-[#0c1f16]"><Zap className="size-5 fill-[#00c46a] text-[#00c46a]" aria-hidden /> greenmile</p>
        <a href="mailto:drive@greenmile.in" className="hover:text-[#00c46a]">drive@greenmile.in</a>
        <p>© 2026 GreenMile EV Rentals</p>
      </div>
    </footer>
  );
}

export default function CarRental07() {
  return (
    <div className="bg-white">
      <Header />
      <main>
        <Hero />
        <Cars />
        <Charging />
        <Impact />
        <FirstEv />
        <Faq />
        <ReserveSection />
      </main>
      <Footer />
    </div>
  );
}
