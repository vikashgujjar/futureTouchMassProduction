import { CheckCircle2, Clock, HeartHandshake, MapPin, Phone, Sparkles, Star } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Float } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* Sharma & Sons Plumbing — "Family Trust": warm cream, teal and a friendly serif. */

const p = getPhotos("plumber-03");
const links = [
  { label: "Our story", href: "#story" },
  { label: "Services", href: "#services" },
  { label: "The family", href: "#family" },
  { label: "Neighbours", href: "#neighbours" },
];

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#1f2a2a]/10 bg-[#f8f1e4]/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#top" className="flex items-center gap-3">
          <span className="grid size-12 place-items-center rounded-full bg-[#0f766e] text-center font-young-serif text-[10px] leading-tight text-[#f8f1e4]">
            S&amp;S
            <br />
            1979
          </span>
          <span className="font-young-serif text-xl text-[#1f2a2a]">Sharma &amp; Sons</span>
        </a>
        <nav aria-label="Primary" className="hidden gap-7 font-nunito font-semibold text-[#1f2a2a]/80 lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#0f766e]">
              {l.label}
            </a>
          ))}
        </nav>
        <a href="tel:+911126543210" className="hidden items-center gap-2 rounded-full bg-[#0f766e] px-5 py-2.5 font-nunito font-bold text-white hover:bg-[#1f2a2a] lg:inline-flex">
          <Phone className="size-4" aria-hidden /> 011 2654 3210
        </a>
        <MobileMenu
          links={[...links, { label: "Book a visit", href: "#book" }]}
          variant="sheet"
          buttonClassName="text-[#1f2a2a]"
          panelClassName="bg-[#f8f1e4] text-[#1f2a2a]"
          linkClassName="font-young-serif text-2xl"
          footer={<a href="tel:+911126543210" className="block rounded-full bg-[#0f766e] py-3 text-center font-nunito font-bold text-white">Call 011 2654 3210</a>}
        />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-[#f8f1e4] px-5 py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2">
        <div className="relative">
          <Reveal variant="scale">
            <Photo photo={p.hero} priority sizes="(min-width:768px) 45vw, 100vw" frameClassName="aspect-[4/5] rounded-[2rem]" />
          </Reveal>
          <Float className="absolute -right-4 -bottom-6 w-52 rotate-3 md:-right-10">
            <div className="rounded-xl bg-[#fff7b8] p-4 font-nunito text-sm text-[#1f2a2a] shadow-xl">
              <p className="font-bold">3 generations, 1 promise:</p>
              <p className="mt-1">&ldquo;Fix it like it&apos;s our own home.&rdquo;</p>
              <p className="mt-2 text-right text-xs">— Dadaji, 1979</p>
            </div>
          </Float>
        </div>
        <Reveal variant="up" delay={0.1}>
          <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-nunito text-sm font-semibold text-[#1f2a2a] shadow-sm">
            <Star className="size-4 fill-[#f5b301] text-[#f5b301]" aria-hidden /> 4.9 · 1,640 Google reviews
          </p>
          <h1 className="mt-6 font-young-serif text-[clamp(2.6rem,5.5vw,4.6rem)] leading-[1.05] text-[#1f2a2a]">
            Your family&apos;s plumber <span className="text-[#0f766e]">since 1979.</span>
          </h1>
          <p className="mt-6 font-nunito text-lg leading-relaxed text-[#1f2a2a]/75">
            From a cycle and a toolbag in Lajpat Nagar to twelve vans across South Delhi — we&apos;re still the
            plumbers your parents trusted, just a little faster.
          </p>
          <ul className="mt-8 grid gap-3 font-nunito text-[#1f2a2a] sm:grid-cols-2">
            {["Same-day visits", "No hidden charges", "Shoe covers, always", "Senior-citizen discount"].map((x) => (
              <li key={x} className="flex items-center gap-2">
                <CheckCircle2 className="size-5 text-[#0f766e]" aria-hidden /> {x}
              </li>
            ))}
          </ul>
          <a href="#book" className="mt-10 inline-block rounded-full bg-[#1f2a2a] px-8 py-4 font-nunito font-bold text-[#f8f1e4] hover:bg-[#0f766e]">
            Book a family visit
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function Story() {
  const years = [
    { y: "1979", t: "Ram Prakash Sharma starts out with a bicycle and a toolbag in Lajpat Nagar.", photo: p.tall },
    { y: "1998", t: "Sons Vinod and Sunil join; the first shop opens on Ring Road.", photo: p.about },
    { y: "2015", t: "Granddaughter Pooja brings online booking and our first four vans.", photo: p.gallery[0] },
    { y: "Today", t: "Twelve vans, 34 plumbers, and still answering the phone ourselves.", photo: p.gallery[1] },
  ];
  return (
    <section id="story" className="bg-white px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-young-serif text-4xl text-[#1f2a2a] md:text-5xl">Our story, one decade at a time</h2>
        <Stagger className="mt-14 grid gap-6 md:grid-cols-4">
          {years.map((y) => (
            <StaggerItem key={y.y} className="rounded-3xl bg-[#f8f1e4] p-4">
              <Photo photo={y.photo} sizes="(min-width:768px) 25vw, 100vw" frameClassName="aspect-square rounded-2xl" className="sepia-[0.2]" />
              <p className="mt-4 font-young-serif text-3xl text-[#0f766e]">{y.y}</p>
              <p className="mt-2 font-nunito text-[#1f2a2a]/75">{y.t}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Services() {
  const list = ["Leaking taps & pipes", "Blocked drains & sinks", "Geyser installation", "Bathroom renovation", "RO & water purifier fitting", "Overhead tank cleaning", "Motor & pump repair", "Kitchen sink & dishwasher", "Concealed pipeline", "Annual home check-up"];
  return (
    <section id="services" className="bg-[#0f766e] px-5 py-24 text-[#f8f1e4]">
      <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2">
        <Reveal variant="left">
          <h2 className="font-young-serif text-4xl md:text-5xl">Everything water, under one roof</h2>
          <ul className="mt-10 grid gap-x-8 gap-y-4 font-nunito text-lg sm:grid-cols-2">
            {list.map((x) => (
              <li key={x} className="flex items-start gap-2">
                <CheckCircle2 className="mt-1 size-5 shrink-0 text-[#fff7b8]" aria-hidden /> {x}
              </li>
            ))}
          </ul>
        </Reveal>
        <div className="grid grid-cols-2 gap-4">
          <Reveal variant="up" className="row-span-2">
            <Photo photo={p.s.pipes} sizes="25vw" frameClassName="h-full min-h-[360px] rounded-3xl" />
          </Reveal>
          <Reveal variant="up" delay={0.1}>
            <Photo photo={p.s.bath} sizes="25vw" frameClassName="aspect-square rounded-3xl" />
          </Reveal>
          <Reveal variant="up" delay={0.2}>
            <Photo photo={p.s.fixtures} sizes="25vw" frameClassName="aspect-square rounded-3xl" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Pledge() {
  const pr = [
    { icon: Clock, t: "On time, or ₹200 off", d: "If we're late beyond our 30-minute window, your visit gets cheaper. Simple." },
    { icon: Sparkles, t: "We leave it cleaner", d: "Shoe covers, drop sheets and a full clean-up before we go." },
    { icon: HeartHandshake, t: "Price before work", d: "You approve a written quote first. No surprises on the bill." },
  ];
  return (
    <section className="bg-[#f8f1e4] px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-young-serif text-4xl text-[#1f2a2a]">The Sharma promise</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {pr.map((x, i) => (
            <Reveal key={x.t} delay={i * 0.1} className="rounded-3xl border-2 border-dashed border-[#0f766e]/40 bg-white p-8">
              <x.icon className="size-9 text-[#0f766e]" aria-hidden />
              <h3 className="mt-5 font-young-serif text-2xl text-[#1f2a2a]">{x.t}</h3>
              <p className="mt-2 font-nunito text-[#1f2a2a]/70">{x.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Family() {
  const f = [
    { n: "Vinod Sharma", r: "Second generation · 28 years" },
    { n: "Pooja Sharma", r: "Third generation · Operations" },
    { n: "Sunil Sharma", r: "Second generation · Head plumber" },
  ];
  return (
    <section id="family" className="bg-white px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-young-serif text-4xl text-[#1f2a2a] md:text-5xl">Meet the family</h2>
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {f.map((m, i) => (
            <Reveal key={m.n} variant="up" delay={i * 0.12} className="text-center">
              <Photo photo={p.team[i]} sizes="(min-width:768px) 30vw, 80vw" frameClassName="mx-auto aspect-square w-4/5 rounded-full border-8 border-[#f8f1e4]" />
              <h3 className="mt-5 font-young-serif text-2xl text-[#1f2a2a]">{m.n}</h3>
              <p className="font-nunito text-[#1f2a2a]/60">{m.r}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Neighbours() {
  const q = [
    { n: "Mrs. Kapoor, Defence Colony", t: "Three generations of Sharmas have fixed three generations of our bathrooms. Wouldn't call anyone else." },
    { n: "Arjun M., Greater Kailash", t: "Pooja sorted a booking on WhatsApp at 9pm and Sunil-ji was here by 10am. Polite, neat and fair." },
  ];
  return (
    <section id="neighbours" className="bg-[#f8f1e4] px-5 py-24">
      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
        {q.map((x, i) => (
          <Reveal key={x.n} variant={i ? "right" : "left"} className="rounded-[2rem] bg-white p-10 shadow-sm">
            <p className="font-young-serif text-6xl leading-none text-[#0f766e]">&ldquo;</p>
            <p className="font-young-serif text-2xl leading-snug text-[#1f2a2a]">{x.t}</p>
            <p className="mt-6 font-nunito font-semibold text-[#1f2a2a]/60">{x.n}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="bg-white px-5 py-24">
      <div className="mx-auto grid max-w-6xl gap-10 rounded-[2.5rem] bg-[#1f2a2a] p-8 text-[#f8f1e4] md:grid-cols-2 md:p-14">
        <div>
          <h2 className="font-young-serif text-4xl">Book a visit</h2>
          <p className="mt-4 font-nunito text-[#f8f1e4]/75">Tell us what&apos;s wrong and when suits you. We&apos;ll call back within 30 minutes (8am–9pm).</p>
          <div className="mt-8 rounded-2xl bg-[#f8f1e4]/10 p-6 font-nunito">
            <p className="flex items-center gap-2 font-bold">
              <MapPin className="size-5 text-[#fff7b8]" aria-hidden /> Our shop
            </p>
            <p className="mt-2 text-[#f8f1e4]/75">B-14, Ring Road Market, Lajpat Nagar IV, New Delhi 110024</p>
            <p className="mt-2 text-[#f8f1e4]/75">Mon – Sun · 8:00 am – 9:00 pm</p>
          </div>
        </div>
        <ContactForm
          className="font-nunito"
          fields={[
            { name: "name", label: "Your name", type: "text", required: true },
            { name: "phone", label: "Phone number", type: "tel", required: true, half: true },
            { name: "area", label: "Colony / area", type: "text", required: true, half: true },
            { name: "problem", label: "What needs fixing?", type: "textarea", rows: 3, required: true },
          ]}
          labelClassName="font-semibold"
          inputClassName="rounded-xl border border-[#f8f1e4]/20 bg-[#f8f1e4]/5 px-4 py-3 text-[#f8f1e4]"
          buttonClassName="rounded-full bg-[#fff7b8] px-8 py-4 font-bold text-[#1f2a2a] hover:bg-white"
          submitLabel="Request a call-back"
          successTitle="Thank you! 🙏"
          successMessage="Pooja will call you back within 30 minutes to fix a time."
        />
      </div>
    </section>
  );
}

function Areas() {
  const areas = ["Lajpat Nagar", "Defence Colony", "Greater Kailash", "Malviya Nagar", "Hauz Khas", "Saket", "Kalkaji", "Green Park", "Jangpura", "South Extension"];
  return (
    <section id="areas" className="bg-white px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-young-serif text-4xl text-[#1f2a2a] md:text-5xl">Where we work</h2>
        <p className="mt-3 text-center font-caveat text-2xl text-[#0f766e]">same neighbourhoods since 1992!</p>
        <Reveal className="mt-10 flex flex-wrap justify-center gap-3">
          {areas.map((a) => (
            <span key={a} className="rounded-full border-2 border-[#0f766e]/20 bg-[#f8f1e4] px-5 py-2 font-nunito font-semibold text-[#1f2a2a]">
              {a}
            </span>
          ))}
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            ["Mon – Sat", "8 am – 8 pm", "Regular visits and fittings"],
            ["Sunday", "9 am – 2 pm", "Repairs only"],
            ["Emergencies", "Any time", "Leaks, bursts and blockages"],
          ].map(([d, h, n], i) => (
            <Reveal key={d} delay={i * 0.08} className="rounded-3xl bg-[#f8f1e4] p-6 text-center font-nunito">
              <p className="font-young-serif text-2xl text-[#1f2a2a]">{d}</p>
              <p className="mt-1 text-xl font-bold text-[#0f766e]">{h}</p>
              <p className="mt-1 text-sm text-[#1f2a2a]/65">{n}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#f8f1e4] px-5 py-14 font-nunito text-[#1f2a2a]/70">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
        <div>
          <p className="font-young-serif text-2xl text-[#1f2a2a]">Sharma &amp; Sons Plumbing</p>
          <p className="mt-1 text-sm">Serving South Delhi families since 1979</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-5 text-sm font-semibold">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#0f766e]">
              {l.label}
            </a>
          ))}
        </nav>
        <p className="font-caveat text-2xl text-[#0f766e]">With love, the Sharmas</p>
      </div>
      <p className="mx-auto mt-10 max-w-6xl text-center text-xs md:text-left">© 2026 Sharma &amp; Sons Sanitary Works · GSTIN 07ABCDS1979F1Z5</p>
    </footer>
  );
}

export default function Plumber03() {
  return (
    <div className="bg-[#f8f1e4]">
      <Header />
      <main>
        <Hero />
        <Story />
        <Services />
        <Pledge />
        <Family />
        <Neighbours />
        <Areas />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
