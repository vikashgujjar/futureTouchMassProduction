import { Smartphone, ShieldCheck, Clock, Star, Download } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Accordion } from "@/components/ui/Disclosure";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Float, CountUp } from "@/components/animations/Motion";
import { InstantQuote } from "@/templates/widgets";
import { getPhotos } from "@/lib/images";

/* CityHop — "App-like Booking": lavender canvas, violet UI, rounded cards, a live booking widget. Plus Jakarta Sans. */

const p = getPhotos("car-rental-03");
const links = [
  { label: "Book", href: "#top" },
  { label: "How it works", href: "#how" },
  { label: "Fleet", href: "#fleet" },
  { label: "FAQ", href: "#faq" },
];

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#16123a]/5 bg-[#f6f5ff]/85 font-jakarta backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 md:px-10">
        <a href="#top" className="flex items-center gap-2 text-xl font-extrabold text-[#16123a]">
          <span className="grid size-9 place-items-center rounded-xl bg-[#6d4aff] text-sm text-white">CH</span> CityHop
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-1 text-sm font-semibold text-[#16123a]/70 md:flex">
          {links.slice(1).map((l) => <a key={l.href} href={l.href} className="rounded-full px-4 py-2 hover:bg-white hover:text-[#16123a]">{l.label}</a>)}
          <a href="#app" className="ml-2 flex items-center gap-2 rounded-full bg-[#16123a] px-5 py-2.5 text-white hover:bg-[#6d4aff]"><Download className="size-4" aria-hidden /> Get the app</a>
        </nav>
        <MobileMenu links={links} variant="sheet" buttonClassName="text-[#16123a]" panelClassName="rounded-t-3xl bg-white text-[#16123a]" linkClassName="text-2xl font-bold" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#f6f5ff] px-5 pt-12 pb-24 md:px-10">
      <div className="absolute top-20 -left-40 size-96 rounded-full bg-[#6d4aff]/15 blur-3xl" aria-hidden />
      <div className="relative mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 font-jakarta text-sm font-semibold text-[#16123a] shadow-sm">
              <Star className="size-4 fill-[#ffb800] text-[#ffb800]" aria-hidden /> 4.8 · 52,000 rentals in Bengaluru
            </span>
            <h1 className="mt-6 font-jakarta text-[clamp(2.8rem,6vw,5.2rem)] leading-[1.02] font-extrabold tracking-tight text-[#16123a]">
              A car in <span className="text-[#6d4aff]">60 seconds.</span> No counters, no queues.
            </h1>
            <p className="mt-5 max-w-lg font-jakarta text-lg text-[#16123a]/65">Pick a car, see the exact price, unlock it with your phone. Hourly, daily or weekly — fuel and insurance sorted.</p>
          </Reveal>
          <Reveal variant="clip" delay={0.15} className="relative mt-10 aspect-[16/10] overflow-hidden rounded-[2rem]">
            <Photo photo={p.hero} priority sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
            <Float className="absolute bottom-4 left-4 flex items-center gap-3 rounded-2xl bg-white/95 p-3 pr-5 font-jakarta shadow-lg">
              <span className="grid size-10 place-items-center rounded-xl bg-[#0b9e6a] text-white"><Smartphone className="size-5" aria-hidden /></span>
              <span><span className="block text-xs text-[#16123a]/60">Unlocked via app</span><span className="font-bold text-[#16123a]">KA 03 · Honda City</span></span>
            </Float>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="lg:sticky lg:top-24">
          <InstantQuote />
        </Reveal>
      </div>
    </section>
  );
}

function How() {
  const steps = [
    [Smartphone, "Pick & pay", "Choose a car and hub, pay by UPI or card. Your licence is verified once."],
    [Clock, "Walk up & unlock", "Find the car at your hub. Tap Unlock — the key is inside."],
    [ShieldCheck, "Drive & drop", "Fuel and cover included. Park back at any CityHop hub."],
  ] as const;
  return (
    <section id="how" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="text-center"><h2 className="font-jakarta text-4xl font-extrabold text-[#16123a] md:text-5xl">How it works</h2></Reveal>
        <Stagger className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map(([Icon, t, d], i) => (
            <StaggerItem key={t} className="rounded-3xl bg-[#f6f5ff] p-8 font-jakarta">
              <div className="flex items-center justify-between">
                <span className="grid size-14 place-items-center rounded-2xl bg-[#6d4aff] text-white"><Icon className="size-7" aria-hidden /></span>
                <span className="text-5xl font-extrabold text-[#6d4aff]/15">0{i + 1}</span>
              </div>
              <h3 className="mt-6 text-xl font-bold text-[#16123a]">{t}</h3>
              <p className="mt-2 text-[#16123a]/60">{d}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Fleet() {
  const items = [
    [p.s.sedan, "Sedans", "from ₹2,199/day"],
    [p.s.suv, "SUVs", "from ₹2,899/day"],
    [p.tall, "Premium", "from ₹6,500/day"],
    [p.gallery[5], "Weekend coupés", "from ₹9,900/day"],
  ] as const;
  return (
    <section id="fleet" className="bg-[#f6f5ff] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-jakarta text-4xl font-extrabold text-[#16123a] md:text-5xl">1,200 cars across 38 hubs</h2>
          <p className="font-jakarta text-[#16123a]/60"><CountUp to={38} className="font-bold text-[#6d4aff]" /> hubs · open 24/7</p>
        </Reveal>
        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {items.map(([ph, t, pr], i) => (
            <Reveal key={t} delay={i * 0.08} className="group overflow-hidden rounded-3xl bg-white p-3 font-jakarta">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Photo photo={ph} sizes="(min-width:1024px) 24vw, 48vw" className="object-cover transition duration-500 group-hover:scale-105" frameClassName="absolute inset-0" />
              </div>
              <p className="mt-3 px-1 font-bold text-[#16123a]">{t}</p>
              <p className="px-1 pb-1 text-sm text-[#6d4aff]">{pr}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <h2 className="font-jakarta text-4xl font-extrabold text-[#16123a]">Questions, answered</h2>
          <p className="mt-3 font-jakarta text-[#16123a]/60">Still stuck? Chat with us in the app — median reply 2 minutes.</p>
        </Reveal>
        <Accordion
          className="font-jakarta"
          itemClassName="mb-3 rounded-2xl bg-[#f6f5ff] px-5"
          buttonClassName="py-5 text-left font-bold text-[#16123a]"
          panelClassName="pb-5 text-[#16123a]/65"
          defaultOpen={0}
          items={[
            { title: "What documents do I need?", content: "A valid Indian driving licence (held 1+ year) and Aadhaar or passport. Verification takes about 3 minutes in the app." },
            { title: "Is fuel included?", content: "Yes on daily and weekly plans. Return with at least the same level, or we top up at pump price plus ₹100." },
            { title: "Is there a security deposit?", content: "₹2,000 for hatchbacks and sedans, ₹5,000 for SUVs — refunded to source within 48 hours." },
            { title: "Can I take the car out of Karnataka?", content: "Yes. Interstate permits are paid by you at the border; we'll show the amount in the app." },
          ]}
        />
      </div>
    </section>
  );
}

function App() {
  return (
    <section id="app" className="bg-[#f6f5ff] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl items-center gap-10 overflow-hidden rounded-[2.5rem] bg-[#16123a] p-8 md:grid-cols-2 md:p-14">
        <Reveal>
          <h2 className="font-jakarta text-4xl font-extrabold text-white md:text-5xl">Get ₹500 off your first trip</h2>
          <p className="mt-4 font-jakarta text-white/65">Leave your number and we&apos;ll text you the app link plus a first-ride code.</p>
        </Reveal>
        <ContactForm
          className="font-jakarta"
          hideLabels
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true, placeholder: "Your name" },
            { name: "phone", label: "Mobile number", type: "tel", required: true, half: true, placeholder: "Mobile number" },
          ]}
          inputClassName="rounded-2xl border-0 bg-white/10 px-5 py-4 text-white placeholder:text-white/40 focus:bg-white/15"
          buttonClassName="w-full rounded-2xl bg-[#6d4aff] py-4 font-bold text-white hover:bg-white hover:text-[#16123a]"
          submitLabel="Text me the link"
          successClassName="text-white"
          successTitle="Check your phone"
          successMessage="Your code CITYHOP500 is on its way."
        />
      </div>
    </section>
  );
}

function Cities() {
  const c = [
    ["Bengaluru", 420, "Koramangala, Whitefield, HSR"],
    ["Mumbai", 380, "Andheri, Powai, Lower Parel"],
    ["Pune", 210, "Baner, Kharadi, Viman Nagar"],
    ["Hyderabad", 260, "HITEC City, Gachibowli"],
    ["Delhi NCR", 340, "Gurugram, Noida, Saket"],
    ["Chennai", 150, "OMR, Anna Nagar, T. Nagar"],
  ] as const;
  return (
    <section id="cities" className="bg-white px-5 py-24 font-jakarta md:px-10">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-jakarta text-4xl font-extrabold text-[#16123a] md:text-5xl">Hop in, in 6 cities</h2>
        <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {c.map(([city, cars, areas]) => (
            <StaggerItem key={city} className="flex items-center justify-between rounded-3xl bg-[#f6f5ff] p-6">
              <div>
                <h3 className="text-xl font-bold text-[#16123a]">{city}</h3>
                <p className="mt-1 text-sm text-[#16123a]/60">{areas}</p>
              </div>
              <span className="rounded-full bg-[#6d4aff] px-3 py-1 text-sm font-bold text-white">{cars}+ cars</span>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Reviews() {
  const q = [
    ["Unlocked the car with the app in 20 seconds. No counter, no paperwork.", "Divya · App Store"],
    ["Hourly pricing is perfect for IKEA runs. ₹249 and done.", "Kunal · Play Store"],
    ["Fuel's included and the cars are always clean. My go-to for weekend trips.", "Aisha · App Store"],
  ];
  return (
    <section id="reviews" className="bg-[#16123a] px-5 py-24 font-jakarta text-white md:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-4xl font-extrabold md:text-5xl">4.8 ★ from 52,000 riders</h2>
          <p className="text-white/60">Rated on the app stores</p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {q.map(([t, n], i) => (
            <Reveal key={n} variant="up" delay={i * 0.1} className="rounded-3xl bg-white/5 p-7">
              <p className="text-[#ffb800]">★★★★★</p>
              <p className="mt-3 text-lg">&ldquo;{t}&rdquo;</p>
              <p className="mt-4 text-sm text-white/50">{n}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#f6f5ff] px-5 pb-10 font-jakarta text-sm text-[#16123a]/55 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-[#16123a]/10 pt-8 md:flex-row">
        <p className="font-extrabold text-[#16123a]">CityHop Mobility Pvt. Ltd.</p>
        <a href="mailto:support@cityhop.in" className="hover:text-[#6d4aff]">support@cityhop.in</a>
        <p>© 2026 · Bengaluru</p>
      </div>
    </footer>
  );
}

export default function CarRental03() {
  return (
    <div className="bg-[#f6f5ff]">
      <Header />
      <main>
        <Hero />
        <How />
        <Fleet />
        <Cities />
        <Reviews />
        <Faq />
        <App />
      </main>
      <Footer />
    </div>
  );
}
