import { Droplets, Leaf, Sprout, Star, Sun } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Float } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";

/* Bloom & Bare — "Soft Botanical": arches, sage & blush, a floating pill nav. */

const p = getPhotos("beauty-salon-02");
const links = [
  { label: "Rituals", href: "#rituals" },
  { label: "Philosophy", href: "#philosophy" },
  { label: "Journal", href: "#gallery" },
  { label: "Kind words", href: "#words" },
];

const rituals = [
  { name: "Botanical Cut", desc: "A slow, dry-cut ritual that follows your natural fall.", price: "₹2,200", photo: p.s.hair },
  { name: "Plant Gloss Colour", desc: "Ammonia-free tints and herbal glosses for soft, lived-in tone.", price: "₹4,800", photo: p.s.color },
  { name: "Clean Facial", desc: "Cold-pressed oils, gua sha and a hydrating clay mask.", price: "₹3,400", photo: p.s.skin },
  { name: "Rose & Oud Massage", desc: "Seventy minutes of warm-oil bodywork to quiet the nervous system.", price: "₹4,200", photo: p.s.spa },
];

function Header() {
  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <div className="relative flex w-full max-w-3xl items-center justify-between gap-4 rounded-full border border-[#2f3a2c]/10 bg-[#fbfaf5]/80 py-2 pr-2 pl-5 shadow-lg shadow-[#2f3a2c]/5 backdrop-blur-xl">
        <a href="#top" className="flex items-center gap-1.5 font-fraunces text-lg text-[#2f3a2c] italic">
          <Sprout className="size-4 text-[#d79c8c]" aria-hidden /> Bloom &amp; Bare
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-6 font-dm-sans text-sm text-[#2f3a2c]/75 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition hover:text-[#2f3a2c]">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#book" className="rounded-full bg-[#d79c8c] px-5 py-2.5 font-dm-sans text-sm font-medium text-white transition hover:bg-[#2f3a2c]">
            Book a visit
          </a>
          <div className="md:hidden">
            <MobileMenu
              links={links}
              variant="dropdown"
              always
              buttonClassName="grid size-10 place-items-center rounded-full bg-[#eef0e6] text-[#2f3a2c]"
              panelClassName="bg-[#fbfaf5] text-[#2f3a2c] shadow-xl border border-[#2f3a2c]/10"
              linkClassName="font-fraunces text-2xl italic"
            />
          </div>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#eef0e6] pt-32 pb-20 md:pt-40">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 md:grid-cols-2">
        <Reveal variant="blur">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-1.5 font-dm-sans text-xs text-[#2f3a2c]">
            <Leaf className="size-3.5 text-[#d79c8c]" aria-hidden /> Clean beauty studio · Indiranagar, Bengaluru
          </p>
          <h1 className="font-fraunces text-[clamp(3rem,7vw,6rem)] leading-[0.95] font-light text-[#2f3a2c]">
            Beauty, <em className="text-[#d79c8c]">grown</em> slowly.
          </h1>
          <p className="mt-6 max-w-md font-dm-sans text-lg leading-relaxed text-[#2f3a2c]/75">
            Plant-based colour, unhurried haircuts and facials made from what grows in the Nilgiris. Kind to you, kinder
            to the planet.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 font-dm-sans">
            <a href="#book" className="rounded-full bg-[#2f3a2c] px-7 py-3.5 text-sm text-[#eef0e6] transition hover:bg-[#d79c8c]">
              Reserve a ritual
            </a>
            <a href="#rituals" className="rounded-full border border-[#2f3a2c]/25 px-7 py-3.5 text-sm text-[#2f3a2c] transition hover:border-[#2f3a2c]">
              Explore rituals
            </a>
          </div>
        </Reveal>
        <div className="relative mx-auto w-full max-w-md">
          <Reveal variant="scale" className="relative">
            <Photo photo={p.hero} priority sizes="(min-width:768px) 40vw, 90vw" frameClassName="aspect-[4/5] rounded-t-[999px] rounded-b-[2rem]" />
          </Reveal>
          <Float className="absolute -bottom-8 -left-8 w-40 md:-left-16 md:w-48">
            <Photo photo={p.tall} sizes="200px" frameClassName="aspect-square rounded-full border-[6px] border-[#eef0e6]" />
          </Float>
          <div className="absolute -top-6 -right-6 hidden size-32 animate-spin-slow md:block" aria-hidden>
            <svg viewBox="0 0 100 100" className="size-full fill-[#2f3a2c]">
              <defs>
                <path id="bb-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
              </defs>
              <text className="font-dm-sans text-[9px] tracking-[0.3em] uppercase">
                <textPath href="#bb-circle">Vegan · Cruelty free · Low waste ·</textPath>
              </text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

function Philosophy() {
  const values = [
    { icon: Leaf, t: "Plant-led formulas", d: "92% of our back-bar is botanical, vegan and cruelty-free." },
    { icon: Droplets, t: "Water-wise studio", d: "Low-flow basins and a refill bar for every product we sell." },
    { icon: Sun, t: "Slow appointments", d: "We book fewer guests so nobody is ever rushed out of the chair." },
  ];
  return (
    <section id="philosophy" className="bg-[#fbfaf5] py-24">
      <Stagger className="mx-auto grid max-w-6xl gap-6 px-6 md:grid-cols-3">
        {values.map((v) => (
          <StaggerItem key={v.t} variant="blur" className="rounded-[2rem] bg-[#eef0e6] p-8">
            <v.icon className="size-7 text-[#d79c8c]" aria-hidden />
            <h3 className="mt-6 font-fraunces text-2xl text-[#2f3a2c]">{v.t}</h3>
            <p className="mt-2 font-dm-sans text-sm leading-relaxed text-[#2f3a2c]/70">{v.d}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}

function Rituals() {
  return (
    <section id="rituals" className="bg-[#fbfaf5] pb-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mb-14 text-center">
          <p className="font-dm-sans text-xs tracking-[0.3em] text-[#d79c8c] uppercase">The ritual menu</p>
          <h2 className="mt-3 font-fraunces text-5xl font-light text-[#2f3a2c] md:text-6xl">
            Four ways to <em>slow down</em>
          </h2>
        </Reveal>
        <Stagger className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {rituals.map((r) => (
            <StaggerItem key={r.name} className="group">
              <Photo
                photo={r.photo}
                sizes="(min-width:1024px) 25vw, 50vw"
                frameClassName="aspect-[3/4] rounded-t-[999px] rounded-b-3xl"
                className="transition duration-700 group-hover:scale-105"
              />
              <div className="mt-5 flex items-baseline justify-between gap-3">
                <h3 className="font-fraunces text-xl text-[#2f3a2c]">{r.name}</h3>
                <span className="font-dm-sans text-sm text-[#d79c8c]">{r.price}</span>
              </div>
              <p className="mt-2 font-dm-sans text-sm text-[#2f3a2c]/65">{r.desc}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section className="bg-[#2f3a2c] py-24 text-[#eef0e6]">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 md:grid-cols-12">
        <Reveal variant="scale" className="md:col-span-5">
          <Photo photo={p.about} sizes="(min-width:768px) 40vw, 100vw" frameClassName="aspect-square rounded-full" />
        </Reveal>
        <Reveal className="md:col-span-6 md:col-start-7">
          <h2 className="font-fraunces text-4xl leading-tight font-light md:text-5xl">
            Started on a balcony garden, <em className="text-[#d79c8c]">now a studio of seven.</em>
          </h2>
          <p className="mt-6 font-dm-sans leading-relaxed text-[#eef0e6]/75">
            Meera Krishnan began mixing hibiscus rinses and aloe masks for friends in 2016. Today Bloom &amp; Bare is a
            light-filled studio where every product is chosen for what it leaves out as much as what it puts in.
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-3 font-dm-sans text-sm">
            {["Hibiscus", "Bhringraj", "Cold-pressed coconut", "Kashmiri saffron", "Rose water", "Multani mitti"].map((i) => (
              <li key={i} className="flex items-center gap-2">
                <Sprout className="size-4 text-[#d79c8c]" aria-hidden /> {i}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function Gallery() {
  const shapes = ["rounded-t-[999px]", "rounded-full", "rounded-[2.5rem]", "rounded-b-[999px]", "rounded-full", "rounded-t-[999px]"];
  return (
    <section id="gallery" className="bg-[#eef0e6] py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-fraunces text-5xl font-light text-[#2f3a2c]">From the studio journal</h2>
          <p className="max-w-xs font-dm-sans text-sm text-[#2f3a2c]/70">Real guests, natural light, no filters — shared with permission.</p>
        </Reveal>
        <Stagger className="grid grid-cols-2 gap-5 md:grid-cols-6">
          {p.gallery.map((g, i) => (
            <StaggerItem key={g.id || i} variant="scale" className={i % 2 ? "md:mt-12" : ""}>
              <Photo photo={g} sizes="(min-width:768px) 16vw, 50vw" frameClassName={`aspect-[3/4] ${shapes[i]}`} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Words() {
  const quotes = [
    { q: "The only salon where I've fallen asleep during a haircut. My curls have never looked healthier.", n: "Ritika S.", s: "Botanical Cut" },
    { q: "Finally a colour that doesn't smell like chemicals. The plant gloss gave me the softest brunette.", n: "Ankita M.", s: "Plant Gloss Colour" },
    { q: "The rose & oud massage is the reset button I book every month now.", n: "Farah K.", s: "Rose & Oud Massage" },
  ];
  return (
    <section id="words" className="bg-[#fbfaf5] py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="mb-10 font-fraunces text-4xl font-light text-[#2f3a2c]">Kind words</h2>
        <div className="scrollbar-none -mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4">
          {quotes.map((q) => (
            <figure key={q.n} className="w-[85%] shrink-0 snap-start rounded-[2rem] bg-[#eef0e6] p-8 md:w-[calc(33.333%-14px)]">
              <div className="flex gap-0.5 text-[#d79c8c]" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current" aria-hidden />
                ))}
              </div>
              <blockquote className="mt-5 font-fraunces text-xl leading-snug text-[#2f3a2c] italic">“{q.q}”</blockquote>
              <figcaption className="mt-6 font-dm-sans text-sm text-[#2f3a2c]/70">
                {q.n} · <span className="text-[#d79c8c]">{q.s}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="bg-[#eef0e6] px-4 pb-24">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[3rem] bg-[#d79c8c] md:grid-cols-2">
        <div className="p-10 md:p-14">
          <h2 className="font-fraunces text-5xl leading-none font-light text-white">
            Come as you are, <em>leave a little lighter.</em>
          </h2>
          <p className="mt-5 font-dm-sans text-white/85">Tell us what you&apos;re looking for and we&apos;ll hold a slot for you.</p>
          <ContactForm
            className="mt-8 font-dm-sans text-white"
            fields={[
              { name: "name", label: "Your name", type: "text", required: true, half: true },
              { name: "phone", label: "WhatsApp number", type: "tel", required: true, half: true },
              { name: "ritual", label: "Ritual", type: "select", options: rituals.map((r) => r.name), required: true },
              { name: "date", label: "Preferred day", type: "date", required: true },
            ]}
            labelClassName="text-white/90"
            inputClassName="rounded-full border border-white/50 bg-white/15 px-5 py-3 text-white placeholder:text-white/60 focus:bg-white/25"
            buttonClassName="mt-2 rounded-full bg-[#2f3a2c] px-8 py-4 text-sm text-white transition hover:bg-white hover:text-[#2f3a2c]"
            submitLabel="Hold my slot"
            successTitle="Your slot is held 🌿"
            successMessage="We'll confirm on WhatsApp within the hour."
          />
        </div>
        <Photo photo={p.cta} sizes="(min-width:768px) 50vw, 100vw" frameClassName="min-h-[360px]" />
      </div>
    </section>
  );
}

function BeforeVisit() {
  return (
    <section id="faq" className="bg-[#eef0e6] py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <p className="font-dm-sans text-xs tracking-[0.3em] text-[#d79c8c] uppercase">Before your ritual</p>
          <h2 className="mt-3 font-fraunces text-5xl font-light text-[#2f3a2c] md:text-6xl">
            Gentle <span className="italic">answers</span>
          </h2>
          <p className="mt-6 max-w-sm font-dm-sans text-[#2f3a2c]/70">Everything we&apos;re usually asked before a first visit. Anything else, message us and a therapist will reply the same day.</p>
        </Reveal>
        <Reveal delay={0.1}>
          <Accordion
            items={[
              { title: "What should I do before a facial?", content: "Arrive with clean skin if you can, and skip retinoids and exfoliating acids for 48 hours. We'll cleanse again before we begin." },
              { title: "Are your products vegan?", content: "Our house oils and masks are vegan and fragrance-light. Every ingredient list is on the treatment card, and we patch-test on request." },
              { title: "Can I book a ritual while pregnant?", content: "Yes, from the second trimester. Tell us when you book and we'll switch to our pregnancy-safe ritual with side-lying support." },
              { title: "What is your cancellation policy?", content: "Reschedule or cancel free up to 24 hours before. Later changes are charged at 50% so we can pay the therapist who kept the slot." },
            ]}
            itemClassName="border-b border-[#2f3a2c]/15"
            buttonClassName="py-5 font-fraunces text-xl text-[#2f3a2c]"
            panelClassName="pb-5 font-dm-sans text-[#2f3a2c]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#2f3a2c] px-6 pt-20 pb-10 text-[#eef0e6]">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 border-b border-[#eef0e6]/15 pb-14 md:grid-cols-2">
          <div>
            <h2 className="font-fraunces text-4xl font-light">
              The slow beauty <em className="text-[#d79c8c]">letter</em>
            </h2>
            <p className="mt-3 max-w-sm font-dm-sans text-sm text-[#eef0e6]/70">
              Seasonal rituals, ingredient notes and first access to new appointments. Once a month, never more.
            </p>
          </div>
          <ContactForm
            className="font-dm-sans"
            hideLabels
            fields={[{ name: "email", label: "Email address", type: "email", required: true, placeholder: "you@example.com" }]}
            inputClassName="rounded-full border border-[#eef0e6]/30 px-6 py-4 text-[#eef0e6] placeholder:text-[#eef0e6]/50"
            buttonClassName="rounded-full bg-[#d79c8c] px-8 py-4 text-sm text-white"
            submitLabel="Subscribe"
            successTitle="You're on the list."
            successMessage="Look out for our next letter at the turn of the season."
          />
        </div>
        <div className="grid gap-8 pt-10 font-dm-sans text-sm text-[#eef0e6]/70 md:grid-cols-4">
          <p className="font-fraunces text-2xl text-[#eef0e6] italic">Bloom &amp; Bare</p>
          <p>
            12th Main, HAL 2nd Stage
            <br />
            Indiranagar, Bengaluru 560038
          </p>
          <p>
            Wed – Mon · 10am – 7pm
            <br />
            <a href="tel:+918041237788" className="hover:text-[#d79c8c]">
              +91 80 4123 7788
            </a>
          </p>
          <nav aria-label="Footer" className="flex flex-col gap-1">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-[#d79c8c]">
                {l.label}
              </a>
            ))}
          </nav>
        </div>
        <p className="mt-12 font-dm-sans text-xs text-[#eef0e6]/40">© 2026 Bloom &amp; Bare Studio LLP</p>
      </div>
    </footer>
  );
}

export default function BeautySalon02() {
  return (
    <div className="bg-[#eef0e6] font-dm-sans">
      <Header />
      <main>
        <Hero />
        <Philosophy />
        <Rituals />
        <Story />
        <Gallery />
        <Words />
        <BeforeVisit />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
