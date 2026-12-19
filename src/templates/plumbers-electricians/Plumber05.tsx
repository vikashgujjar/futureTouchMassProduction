import { Droplet, Leaf, ShieldCheck, Timer, Waves } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Accordion } from "@/components/ui/Disclosure";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Float } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* AquaFix Pro — "Clean Water": airy aqua, wave dividers, rounded bubble shapes, Sora throughout. */

const p = getPhotos("plumber-05");
const links = [
  { label: "Services", href: "#services" },
  { label: "Plans", href: "#plans" },
  { label: "FAQ", href: "#faq" },
  { label: "Book", href: "#book" },
];

function Wave({ fill, flip }: { fill: string; flip?: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 1440 80" preserveAspectRatio="none" className={`block h-12 w-full md:h-20 ${flip ? "rotate-180" : ""}`}>
      <path fill={fill} d="M0,48 C240,90 480,0 720,32 C960,64 1200,16 1440,40 L1440,80 L0,80 Z" />
    </svg>
  );
}

function Header() {
  return (
    <header className="fixed inset-x-0 top-4 z-40 px-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full bg-white/85 px-5 py-3 font-sora shadow-lg shadow-[#00a6d6]/10 backdrop-blur">
        <a href="#top" className="flex items-center gap-2 font-bold text-[#06344a]">
          <span className="grid size-9 place-items-center rounded-full bg-gradient-to-br from-[#5fd8f7] to-[#00a6d6] text-white">
            <Droplet className="size-5 fill-white" aria-hidden />
          </span>
          AquaFix<span className="font-light text-[#00a6d6]">Pro</span>
        </a>
        <nav aria-label="Primary" className="hidden gap-8 text-sm text-[#06344a]/75 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#00a6d6]">
              {l.label}
            </a>
          ))}
        </nav>
        <a href="#book" className="hidden rounded-full bg-[#00a6d6] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#06344a] md:inline-block">
          Book a visit
        </a>
        <MobileMenu
          links={links}
          variant="dropdown"
          buttonClassName="text-[#06344a]"
          panelClassName="bg-white text-[#06344a] rounded-3xl shadow-xl"
          linkClassName="font-sora text-xl"
        />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-gradient-to-b from-[#d9f5ff] to-[#effaff] px-5 pt-36 font-sora">
      <div aria-hidden className="absolute -top-20 -left-20 size-80 rounded-full bg-[#00a6d6]/10 blur-2xl" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 pb-10 md:grid-cols-2">
        <Reveal variant="up">
          <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm text-[#00a6d6] shadow-sm">
            <Leaf className="size-4" aria-hidden /> Water-saving repairs, Chennai
          </p>
          <h1 className="mt-6 text-[clamp(2.6rem,5.5vw,4.4rem)] leading-[1.05] font-semibold tracking-tight text-[#06344a]">
            Every drop counts.
            <br />
            <span className="bg-gradient-to-r from-[#00a6d6] to-[#45c9b0] bg-clip-text text-transparent">So does every leak.</span>
          </h1>
          <p className="mt-6 max-w-md text-lg font-light text-[#06344a]/70">
            A dripping tap wastes 5,500 litres a year. Our acoustic leak detection finds hidden leaks fast — and fixes
            them without tearing up your floors.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#book" className="rounded-full bg-[#00a6d6] px-7 py-4 font-semibold text-white shadow-lg shadow-[#00a6d6]/30 hover:bg-[#06344a]">
              Book leak detection
            </a>
            <a href="#plans" className="rounded-full bg-white px-7 py-4 font-semibold text-[#06344a] hover:bg-[#d9f5ff]">
              See care plans
            </a>
          </div>
        </Reveal>
        <div className="relative">
          <Reveal variant="scale">
            <Photo photo={p.hero} priority sizes="(min-width:768px) 50vw, 100vw" frameClassName="aspect-square rounded-[45%_55%_50%_50%/55%_45%_55%_45%]" />
          </Reveal>
          <Float className="absolute bottom-6 -left-4 md:-left-10">
            <div className="rounded-2xl bg-white p-4 shadow-xl">
              <p className="text-3xl font-semibold text-[#00a6d6]">1.2M L</p>
              <p className="text-xs text-[#06344a]/60">water saved for customers in 2025</p>
            </div>
          </Float>
        </div>
      </div>
      <Wave fill="#ffffff" />
    </section>
  );
}

function Services() {
  const s = [
    { icon: Waves, t: "Acoustic leak detection", d: "Pinpoint hidden leaks in walls and floors to within 10 cm.", photo: p.s.pipes },
    { icon: Droplet, t: "Tap & mixer repair", d: "Cartridges, washers and aerators — low-flow upgrades on request.", photo: p.s.fixtures },
    { icon: ShieldCheck, t: "Bathroom waterproofing", d: "Crystalline treatments that stop seepage for good.", photo: p.s.bath },
    { icon: Timer, t: "Water-tank cleaning", d: "6-stage mechanised cleaning with UV disinfection.", photo: p.gallery[0] },
  ];
  return (
    <section id="services" className="bg-white px-5 py-20 font-sora">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl font-semibold text-[#06344a] md:text-5xl">Gentle fixes, lasting results</h2>
          <p className="mt-4 font-light text-[#06344a]/65">Non-invasive diagnostics first. Only open what needs opening.</p>
        </Reveal>
        <Stagger className="mt-14 grid gap-6 md:grid-cols-2">
          {s.map((x) => (
            <StaggerItem key={x.t} className="flex gap-5 rounded-[2rem] bg-[#effaff] p-5 transition hover:bg-[#d9f5ff]">
              <Photo photo={x.photo} sizes="160px" frameClassName="size-32 shrink-0 rounded-[1.5rem] md:size-40" />
              <div className="py-2">
                <x.icon className="size-6 text-[#00a6d6]" aria-hidden />
                <h3 className="mt-3 text-xl font-semibold text-[#06344a]">{x.t}</h3>
                <p className="mt-2 text-sm font-light text-[#06344a]/70">{x.d}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Plans() {
  const plans = [
    { n: "Drop", pr: "₹1,499", per: "/year", f: ["1 inspection visit", "Tap & flush tune-up", "10% off repairs"] },
    { n: "Stream", pr: "₹3,999", per: "/year", f: ["2 inspection visits", "Tank cleaning ×1", "Leak scan of 2 bathrooms", "20% off repairs"], hot: true },
    { n: "Ocean", pr: "₹7,499", per: "/year", f: ["4 inspection visits", "Tank cleaning ×2", "Whole-home leak scan", "Free minor parts", "Priority 4-hour response"] },
  ];
  return (
    <section id="plans" className="bg-white font-sora">
      <Wave fill="#06344a" />
      <div className="bg-[#06344a] px-5 py-20 text-white">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-4xl font-semibold md:text-5xl">Home water care plans</h2>
          <div className="mt-14 grid items-center gap-6 md:grid-cols-3">
            {plans.map((x, i) => (
              <Reveal key={x.n} delay={i * 0.1} className={`rounded-[2rem] p-8 ${x.hot ? "bg-gradient-to-br from-[#00a6d6] to-[#45c9b0] md:py-12" : "bg-white/5 ring-1 ring-white/15"}`}>
                {x.hot && <p className="mb-3 inline-block rounded-full bg-white/25 px-3 py-1 text-xs">Most popular</p>}
                <h3 className="text-2xl font-semibold">{x.n}</h3>
                <p className="mt-4">
                  <span className="text-5xl font-semibold">{x.pr}</span>
                  <span className="text-white/70">{x.per}</span>
                </p>
                <ul className="mt-6 space-y-2 text-sm font-light">
                  {x.f.map((f) => (
                    <li key={f} className="flex gap-2">
                      <Droplet className="size-4 shrink-0 fill-current" aria-hidden /> {f}
                    </li>
                  ))}
                </ul>
                <a href="#book" className={`mt-8 block rounded-full py-3 text-center font-semibold ${x.hot ? "bg-white text-[#06344a]" : "bg-[#00a6d6] text-white"}`}>
                  Choose {x.n}
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
      <Wave fill="#06344a" flip />
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-white px-5 py-20 font-sora">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-5">
        <div className="md:col-span-2">
          <h2 className="text-4xl font-semibold text-[#06344a]">Questions, answered</h2>
          <Reveal variant="clip" className="mt-8">
            <Photo photo={p.about} sizes="(min-width:768px) 40vw, 100vw" frameClassName="aspect-[4/3] rounded-[2rem]" />
          </Reveal>
        </div>
        <div className="md:col-span-3">
          <Accordion
            items={[
              { title: "How does acoustic leak detection work?", content: "Sensitive ground microphones and thermal cameras pick up the sound and temperature signature of escaping water, so we can mark the leak before opening anything." },
              { title: "Will you break my tiles?", content: "Usually only one or two tiles directly over the leak. We carry matching grout and offer tile-matching from our partner store." },
              { title: "How long does tank cleaning take?", content: "About 2–3 hours for a typical 1,000–2,000 litre overhead tank, including UV disinfection." },
              { title: "Do you serve apartments and gated communities?", content: "Yes — we hold annual contracts with 40+ Chennai RWAs and handle building-wide riser leak audits." },
            ]}
            itemClassName="border-b border-[#06344a]/10"
            buttonClassName="py-5 text-left text-lg font-medium text-[#06344a]"
            panelClassName="pb-5 font-light text-[#06344a]/70"
            defaultOpen={0}
          />
        </div>
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="bg-gradient-to-b from-white to-[#d9f5ff] px-5 py-20 font-sora">
      <div className="mx-auto max-w-3xl rounded-[2.5rem] bg-white p-8 shadow-2xl shadow-[#00a6d6]/15 md:p-12">
        <h2 className="text-center text-3xl font-semibold text-[#06344a] md:text-4xl">Book a visit</h2>
        <p className="mt-2 text-center font-light text-[#06344a]/60">Slots available today across Chennai.</p>
        <ContactForm
          className="mt-8"
          fields={[
            { name: "name", label: "Full name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "service", label: "Service", type: "select", options: ["Leak detection", "Tap & mixer repair", "Waterproofing", "Tank cleaning", "Care plan enquiry"], required: true, half: true },
            { name: "date", label: "Preferred date", type: "date", required: true, half: true },
            { name: "notes", label: "Anything we should know?", type: "textarea", rows: 3 },
          ]}
          inputClassName="rounded-2xl border border-[#06344a]/10 bg-[#effaff] px-4 py-3 text-[#06344a] focus:border-[#00a6d6]"
          labelClassName="text-sm text-[#06344a]/70"
          buttonClassName="w-full rounded-full bg-[#00a6d6] py-4 font-semibold text-white hover:bg-[#06344a]"
          submitLabel="Confirm booking"
          successTitle="You're booked in 💧"
          successMessage="We'll send a WhatsApp confirmation with your technician's name and arrival window."
        />
      </div>
    </section>
  );
}

function AquaPromise() {
  const items = [
    ["⏱", "On time or ₹200 off", "If we're more than 15 minutes late, it comes off your bill."],
    ["🧾", "Price before work", "A fixed quote you approve on your phone before we start."],
    ["🧼", "Clean as we found it", "Shoe covers, drop sheets and a wipe-down after every job."],
    ["🛡", "90-day guarantee", "If the same fault comes back, we fix it free."],
  ];
  return (
    <section id="promise" className="bg-white px-5 py-20 font-sora">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-4xl font-semibold text-[#06344a] md:text-5xl">The AquaFix promise</h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(([e, t, d], i) => (
            <Reveal key={t} delay={i * 0.08} className="rounded-[2rem] bg-[#effaff] p-6 text-center">
              <span className="mx-auto grid size-16 place-items-center rounded-full bg-gradient-to-br from-[#5fd8f7] to-[#00a6d6] text-2xl" aria-hidden>{e}</span>
              <h3 className="mt-4 text-lg font-semibold text-[#06344a]">{t}</h3>
              <p className="mt-2 text-sm text-[#06344a]/65">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  const r = [
    ["The geyser was fixed in under an hour and they explained exactly what had failed.", "Pooja N.", "Indiranagar"],
    ["Booked the annual care plan after the first visit. Two tank cleanings and a leak fix, no extra cost.", "Harish R.", "HSR Layout"],
    ["Polite, quick and the price on the app was exactly what I paid.", "Leena D.", "Koramangala"],
  ];
  return (
    <section id="reviews" className="bg-gradient-to-b from-[#d9f5ff] to-white px-5 py-20 font-sora">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-4xl font-semibold text-[#06344a] md:text-5xl">Happy taps, happy homes</h2>
        <p className="mt-2 text-[#06344a]/65">4.8 ★ from 1,900 verified bookings</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {r.map(([q, n, a], i) => (
            <Reveal key={n} delay={i * 0.08} as="figure" className="rounded-[2rem] bg-white p-7 shadow-[0_20px_40px_-20px_rgba(6,52,74,0.25)]">
              <p className="text-[#00a6d6]" aria-label="5 out of 5 stars">★★★★★</p>
              <blockquote className="mt-3 text-[#06344a]">“{q}”</blockquote>
              <figcaption className="mt-5 text-sm font-semibold text-[#06344a]">
                {n} <span className="font-normal text-[#06344a]/55">· {a}</span>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#d9f5ff] font-sora">
      <Wave fill="#06344a" />
      <div className="bg-[#06344a] px-5 pt-6 pb-10 text-white/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="text-lg font-semibold text-white">
            AquaFix<span className="font-light text-[#5fd8f7]">Pro</span>
          </p>
          <p className="text-sm">42, 3rd Main Road, Besant Nagar, Chennai 600090</p>
          <div className="flex gap-6 text-sm">
            <a href="tel:+914442113300" className="hover:text-white">044 4211 3300</a>
            <a href="mailto:care@aquafixpro.in" className="hover:text-white">care@aquafixpro.in</a>
          </div>
        </div>
        <p className="mx-auto mt-8 max-w-6xl text-xs text-white/40">© 2026 AquaFix Pro Services. Saving water, one fix at a time.</p>
      </div>
    </footer>
  );
}

export default function Plumber05() {
  return (
    <div className="bg-white">
      <Header />
      <main>
        <Hero />
        <Services />
        <Plans />
        <Faq />
        <AquaPromise />
        <Reviews />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
