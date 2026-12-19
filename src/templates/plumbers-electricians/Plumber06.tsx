import { Blinds, Cpu, Lightbulb, Lock, Smartphone, Thermometer, Wifi } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Tabs } from "@/components/ui/Disclosure";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Tilt } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* Circuit House — "Smart Home": soft off-white, indigo, app-like UI cards and toggles. */

const p = getPhotos("plumber-06");
const links = [
  { label: "Solutions", href: "#solutions" },
  { label: "Scenes", href: "#scenes" },
  { label: "Packages", href: "#packages" },
  { label: "Consult", href: "#consult" },
];

function Toggle({ on }: { on?: boolean }) {
  return (
    <span aria-hidden className={`flex h-6 w-11 items-center rounded-full p-0.5 ${on ? "justify-end bg-[#4338ca]" : "bg-[#16153a]/15"}`}>
      <span className="size-5 rounded-full bg-white shadow" />
    </span>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 bg-[#f5f4f0]/80 font-red-hat backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <a href="#top" className="flex items-center gap-2 text-lg font-bold text-[#16153a]">
          <span className="grid size-8 place-items-center rounded-xl bg-[#4338ca] text-white">
            <Cpu className="size-4" aria-hidden />
          </span>
          circuit house
        </a>
        <nav aria-label="Primary" className="hidden rounded-full bg-white p-1 shadow-sm md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="rounded-full px-5 py-2 text-sm font-medium text-[#16153a]/70 hover:bg-[#4338ca] hover:text-white">
              {l.label}
            </a>
          ))}
        </nav>
        <a href="#consult" className="hidden rounded-full bg-[#16153a] px-5 py-2.5 text-sm font-semibold text-white md:inline-block">
          Free home audit
        </a>
        <MobileMenu
          links={links}
          variant="sheet"
          buttonClassName="text-[#16153a]"
          panelClassName="bg-white text-[#16153a] rounded-t-3xl"
          linkClassName="font-red-hat text-2xl font-semibold"
        />
      </div>
    </header>
  );
}

function Hero() {
  const devices = [
    { icon: Lightbulb, t: "Living room", s: "Warm 40%", on: true },
    { icon: Thermometer, t: "Bedroom AC", s: "24°C · Eco", on: true },
    { icon: Blinds, t: "Curtains", s: "Closed", on: false },
    { icon: Lock, t: "Main door", s: "Locked", on: true },
  ];
  return (
    <section id="top" className="bg-[#f5f4f0] px-5 pt-10 pb-24 font-red-hat">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-12">
        <Reveal variant="up" className="lg:col-span-5">
          <p className="inline-flex items-center gap-2 rounded-full bg-[#4338ca]/10 px-4 py-1.5 text-sm font-semibold text-[#4338ca]">
            <Wifi className="size-4" aria-hidden /> Works with Alexa, Google & Apple Home
          </p>
          <h1 className="mt-6 text-[clamp(2.6rem,5vw,4.4rem)] leading-[1.02] font-black tracking-tight text-[#16153a]">
            A home that knows you&apos;re home.
          </h1>
          <p className="mt-6 text-lg text-[#16153a]/65">
            Circuit House designs and installs smart lighting, climate, security and automation — wired properly,
            behind the walls, by certified electricians in Hyderabad.
          </p>
          <div className="mt-8 flex gap-3">
            <a href="#consult" className="rounded-2xl bg-[#4338ca] px-7 py-4 font-semibold text-white shadow-lg shadow-[#4338ca]/30">
              Book a free audit
            </a>
            <a href="#scenes" className="rounded-2xl bg-white px-7 py-4 font-semibold text-[#16153a] shadow-sm">
              See it in action
            </a>
          </div>
        </Reveal>
        <div className="relative lg:col-span-7">
          <Reveal variant="scale">
            <Photo photo={p.hero} priority sizes="(min-width:1024px) 58vw, 100vw" frameClassName="aspect-[4/3] rounded-[2rem]" />
          </Reveal>
          <Reveal variant="up" delay={0.3} className="absolute right-4 -bottom-10 w-72 rounded-3xl bg-white/90 p-4 shadow-2xl backdrop-blur md:-right-4">
            <p className="flex items-center justify-between px-1 text-sm font-bold text-[#16153a]">
              Good evening, Priya <Smartphone className="size-4 text-[#4338ca]" aria-hidden />
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-2">
              {devices.map((d) => (
                <li key={d.t} className={`rounded-2xl p-3 ${d.on ? "bg-[#4338ca] text-white" : "bg-[#f5f4f0] text-[#16153a]"}`}>
                  <d.icon className="size-5" aria-hidden />
                  <p className="mt-3 text-xs font-bold">{d.t}</p>
                  <p className="text-[11px] opacity-70">{d.s}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Solutions() {
  const s = [
    { icon: Lightbulb, t: "Lighting & scenes", d: "Tunable-white LEDs and one-tap scenes for every mood.", photo: p.s.lights },
    { icon: Thermometer, t: "Climate control", d: "Smart IR and VRV integration, schedules and energy reports.", photo: p.s.panel },
    { icon: Lock, t: "Security & access", d: "Video doorbells, smart locks and sensor alerts on your phone.", photo: p.gallery[0] },
    { icon: Cpu, t: "Structured wiring", d: "Cat-6 backbone, mesh Wi-Fi and a neat rack for every device.", photo: p.s.wiring },
  ];
  return (
    <section id="solutions" className="bg-white px-5 py-24 font-red-hat">
      <div className="mx-auto max-w-7xl">
        <h2 className="max-w-xl text-4xl font-black tracking-tight text-[#16153a] md:text-5xl">One system. Every room.</h2>
        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {s.map((x, i) => (
            <StaggerItem key={x.t}>
              <Tilt className="h-full rounded-3xl bg-[#f5f4f0] p-3">
                <Photo photo={x.photo} sizes="(min-width:1024px) 25vw, 50vw" frameClassName="aspect-square rounded-2xl" />
                <div className="p-3">
                  <div className="flex items-center justify-between">
                    <x.icon className="size-6 text-[#4338ca]" aria-hidden />
                    <Toggle on={i !== 2} />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#16153a]">{x.t}</h3>
                  <p className="mt-1 text-sm text-[#16153a]/60">{x.d}</p>
                </div>
              </Tilt>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Scenes() {
  const scene = (photo: typeof p.hero, title: string, steps: string[]) => (
    <div className="grid items-center gap-10 md:grid-cols-2">
      <Photo photo={photo} sizes="(min-width:768px) 50vw, 100vw" frameClassName="aspect-[4/3] rounded-3xl" />
      <div>
        <h3 className="text-3xl font-black text-white">{title}</h3>
        <ol className="mt-6 space-y-3">
          {steps.map((s, i) => (
            <li key={s} className="flex items-center gap-4 rounded-2xl bg-white/10 p-4 text-white/85">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-sm font-bold text-[#4338ca]">{i + 1}</span>
              {s}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
  return (
    <section id="scenes" className="bg-[#16153a] px-5 py-24 font-red-hat">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-4xl font-black tracking-tight text-white md:text-5xl">Scenes that run your day</h2>
        <Tabs
          listClassName="mt-10 mb-10 inline-flex rounded-full bg-white/10 p-1"
          tabClassName="rounded-full px-5 py-2.5 text-sm font-semibold text-white/70"
          activeClassName="text-[#16153a]!"
          indicatorClassName="rounded-full bg-white"
          tabs={[
            { label: "Good morning", content: scene(p.about, "6:30 am — Good morning", ["Curtains open to 60%", "Geyser switches on for 20 minutes", "Kitchen lights fade up to warm white", "Weather & traffic read out on the speaker"]) },
            { label: "Away", content: scene(p.gallery[1], "Leaving home", ["All lights & ACs switch off", "Door locks and cameras arm", "Water pump cuts out", "Random lights simulate presence at night"]) },
            { label: "Movie night", content: scene(p.gallery[2], "Movie night", ["Ceiling lights off, cove lights to 10%", "Blinds close", "Projector & soundbar power on", "Doorbell goes to phone-only"]) },
          ]}
        />
      </div>
    </section>
  );
}

function Packages() {
  const k = [
    { n: "Starter", pr: "₹85,000", d: "2BHK lighting & climate", f: ["12 smart switches", "2 AC controllers", "App & voice setup"] },
    { n: "Complete", pr: "₹2.4 L", d: "3BHK full automation", f: ["Lighting, climate & curtains", "Smart lock + video doorbell", "Mesh Wi-Fi & Cat-6", "Scene programming"], hot: true },
    { n: "Villa", pr: "Custom", d: "Independent homes", f: ["KNX / wired backbone", "Multi-zone audio", "CCTV & perimeter", "Annual service"] },
  ];
  return (
    <section id="packages" className="bg-[#f5f4f0] px-5 py-24 font-red-hat">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center text-4xl font-black tracking-tight text-[#16153a] md:text-5xl">Packages</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {k.map((x, i) => (
            <Reveal key={x.n} delay={i * 0.1} className={`flex flex-col rounded-3xl p-8 ${x.hot ? "bg-[#4338ca] text-white" : "bg-white text-[#16153a]"}`}>
              <p className="text-sm font-semibold opacity-70">{x.d}</p>
              <h3 className="mt-2 text-2xl font-black">{x.n}</h3>
              <p className="mt-4 text-4xl font-black">{x.pr}</p>
              <ul className="mt-6 flex-1 space-y-3 text-sm">
                {x.f.map((f) => (
                  <li key={f} className="flex items-center justify-between gap-3">
                    {f} <Toggle on />
                  </li>
                ))}
              </ul>
              <a href="#consult" className={`mt-8 rounded-2xl py-3 text-center font-semibold ${x.hot ? "bg-white text-[#4338ca]" : "bg-[#16153a] text-white"}`}>
                Get a quote
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Consult() {
  return (
    <section id="consult" className="bg-white px-5 py-24 font-red-hat">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
        <div>
          <h2 className="text-4xl font-black tracking-tight text-[#16153a] md:text-5xl">Free 45-minute home audit</h2>
          <p className="mt-4 text-[#16153a]/65">An engineer walks your home, checks your wiring readiness and leaves you with a written plan and fixed quote.</p>
          <Reveal variant="clip" className="mt-8">
            <Photo photo={p.cta} sizes="(min-width:1024px) 50vw, 100vw" frameClassName="aspect-[16/10] rounded-3xl" />
          </Reveal>
        </div>
        <ContactForm
          className="self-center rounded-3xl bg-[#f5f4f0] p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true },
            { name: "home", label: "Home type", type: "select", options: ["2BHK apartment", "3BHK apartment", "4BHK+ / penthouse", "Independent villa", "Office"], required: true, half: true },
            { name: "stage", label: "Stage", type: "select", options: ["Under construction", "Interiors in progress", "Already living in"], required: true, half: true },
          ]}
          inputClassName="rounded-2xl border-0 bg-white px-4 py-3 text-[#16153a] shadow-sm"
          labelClassName="text-sm font-semibold text-[#16153a]"
          buttonClassName="w-full rounded-2xl bg-[#4338ca] py-4 font-semibold text-white"
          submitLabel="Book my audit"
          successTitle="Audit requested ✓"
          successMessage="Our team will message you on WhatsApp to pick a slot."
        />
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    ["Walkthrough", "A 45-minute home visit to map rooms, switches and what you want automated."],
    ["Design", "A room-by-room plan in the app, with a fixed price before anything is drilled."],
    ["Install", "Retrofit smart switches into existing boxes. No re-plastering in most homes."],
    ["Handover", "We set up scenes, voice control and family access, then train everyone."],
  ];
  return (
    <section id="how" className="bg-white px-5 py-24 font-red-hat">
      <div className="mx-auto max-w-7xl">
        <h2 className="max-w-xl text-4xl font-black tracking-tight text-[#16153a] md:text-5xl">From walkthrough to “lights off” in a week</h2>
        <div className="mt-12 grid gap-5 md:grid-cols-4">
          {steps.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.08} className="rounded-3xl border border-[#16153a]/10 bg-[#f5f4f0] p-6">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#4338ca] px-3 py-1 text-xs font-bold text-white">Day {[1, 2, 4, 6][i]}</span>
                <span className="text-sm font-bold text-[#16153a]/30">0{i + 1}</span>
              </div>
              <h3 className="mt-8 text-2xl font-black text-[#16153a]">{t}</h3>
              <p className="mt-2 text-sm text-[#16153a]/65">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Voices() {
  return (
    <section id="voices" className="bg-[#16153a] px-5 py-24 font-red-hat text-white">
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
        {[
          ["“Goodnight” turns off 23 lights, locks the door and sets the AC to 26°. My dad uses it more than I do.", "Ritika & Sameer", "3BHK, Wakad"],
          ["They kept our old switch plates and made them smart. Nobody can tell, except the electricity bill.", "Farhan Q.", "Villa, Baner"],
        ].map(([q, n, h], i) => (
          <Reveal key={n} delay={i * 0.1} as="figure" className="rounded-3xl bg-white/5 p-8 ring-1 ring-white/10">
            <div className="flex items-center gap-2 text-xs text-white/60">
              <span className="size-2 rounded-full bg-[#4ade80]" aria-hidden /> Scene active
            </div>
            <blockquote className="mt-5 text-2xl font-bold leading-snug">{q}</blockquote>
            <figcaption className="mt-6 text-sm text-white/60">
              {n} · {h}
            </figcaption>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#16153a] px-5 py-14 font-red-hat text-white/60">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
        <div>
          <p className="text-xl font-bold text-white">circuit house</p>
          <p className="mt-2 text-sm">Smart homes, wired right. Experience centre open Tue–Sun.</p>
        </div>
        <p className="text-sm">Plot 22, Road No. 36, Jubilee Hills, Hyderabad 500033</p>
        <div className="flex items-start gap-3 text-sm md:justify-end">
          <a href="tel:+914048881122" className="rounded-full bg-white/10 px-4 py-2 hover:bg-white/20">040 4888 1122</a>
          <a href="mailto:hello@circuithouse.in" className="rounded-full bg-white/10 px-4 py-2 hover:bg-white/20">Email us</a>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-7xl text-xs text-white/40">© 2026 Circuit House Automation Pvt. Ltd.</p>
    </footer>
  );
}

export default function Plumber06() {
  return (
    <div className="bg-[#f5f4f0]">
      <Header />
      <main>
        <Hero />
        <Solutions />
        <Scenes />
        <Packages />
        <HowItWorks />
        <Voices />
        <Consult />
      </main>
      <Footer />
    </div>
  );
}
