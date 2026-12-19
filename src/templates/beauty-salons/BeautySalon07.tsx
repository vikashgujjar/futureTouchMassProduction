import { CalendarCheck, Microscope, ShieldCheck, Sparkles, Stethoscope } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Accordion, Tabs } from "@/components/ui/Disclosure";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { CountUp } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* Lumière Skin & Spa — "Clinical Calm": glass UI, misty blues, quiet science. */

const p = getPhotos("beauty-salon-07");
const glass = "border border-white/60 bg-white/45 backdrop-blur-xl shadow-[0_8px_40px_rgba(24,50,63,0.08)]";
const links = [
  { label: "Concerns", href: "#concerns" },
  { label: "Treatments", href: "#treatments" },
  { label: "Experts", href: "#experts" },
  { label: "Consult", href: "#consult" },
];

function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <div className={`relative mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-5 py-3 ${glass}`}>
        <a href="#top" className="font-tenor text-xl tracking-[0.25em] text-[#18323f] uppercase">
          Lumière
        </a>
        <nav aria-label="Primary" className="hidden gap-8 font-hanken text-sm text-[#18323f]/75 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#18323f]">
              {l.label}
            </a>
          ))}
        </nav>
        <a href="#consult" className="hidden rounded-xl bg-[#18323f] px-4 py-2.5 font-hanken text-sm text-white hover:bg-[#6e94ad] md:inline-block">
          Book skin analysis
        </a>
        <MobileMenu
          links={links}
          variant="dropdown"
          buttonClassName="text-[#18323f]"
          panelClassName={`${glass} bg-white/80 text-[#18323f]`}
          linkClassName="font-tenor text-xl"
        />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#eaf1f5] pt-36 pb-20">
      <div className="pointer-events-none absolute -top-40 -left-40 size-[520px] rounded-full bg-[#b9d3e3] blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute top-20 -right-40 size-[420px] rounded-full bg-[#f3dccf] blur-3xl" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-6 text-center">
        <Reveal variant="blur">
          <p className="font-hanken text-sm tracking-[0.3em] text-[#6e94ad] uppercase">Dermatologist-led skin clinic · Pune</p>
          <h1 className="mt-5 font-tenor text-[clamp(3rem,8vw,7rem)] leading-[0.95] text-[#18323f]">Skin, understood.</h1>
          <p className="mx-auto mt-6 max-w-xl font-hanken text-lg text-[#18323f]/70">
            Clinical facials, medical-grade peels and calm spa therapies — prescribed after a 3D skin analysis, never
            guessed.
          </p>
        </Reveal>
        <div className="relative mt-14">
          <Reveal variant="clip">
            <Photo photo={p.hero} priority sizes="(min-width:1152px) 1100px, 100vw" frameClassName="aspect-[16/9] rounded-[2.5rem] md:aspect-[21/9]" />
          </Reveal>
          <Reveal variant="up" delay={0.4} className={`absolute -bottom-6 left-4 hidden rounded-2xl px-5 py-4 text-left md:block ${glass}`}>
            <p className="font-tenor text-3xl text-[#18323f]">
              <CountUp to={12400} suffix="+" />
            </p>
            <p className="font-hanken text-xs text-[#18323f]/70">Treatments delivered</p>
          </Reveal>
          <Reveal variant="up" delay={0.55} className={`absolute top-6 right-4 hidden items-center gap-3 rounded-2xl px-5 py-4 text-left md:flex ${glass}`}>
            <ShieldCheck className="size-8 text-[#6e94ad]" aria-hidden />
            <div>
              <p className="font-hanken text-sm font-semibold text-[#18323f]">MD Dermatologists</p>
              <p className="font-hanken text-xs text-[#18323f]/70">on every treatment plan</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Concerns() {
  const tab = (photo: (typeof p)["hero"], title: string, text: string, rx: string[]) => (
    <div className="grid items-center gap-10 md:grid-cols-2">
      <Photo photo={photo} sizes="(min-width:768px) 45vw, 100vw" frameClassName="aspect-[4/3] rounded-[2rem]" />
      <div>
        <h3 className="font-tenor text-3xl text-[#18323f]">{title}</h3>
        <p className="mt-4 font-hanken text-[#18323f]/70">{text}</p>
        <p className="mt-6 font-hanken text-xs tracking-[0.25em] text-[#6e94ad] uppercase">Recommended</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {rx.map((r) => (
            <li key={r} className={`rounded-full px-4 py-2 font-hanken text-sm text-[#18323f] ${glass}`}>
              {r}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
  return (
    <section id="concerns" className="bg-[#eaf1f5] py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="mb-10 text-center font-tenor text-4xl text-[#18323f] md:text-5xl">What would you like to work on?</h2>
        <Tabs
          tabs={[
            { label: "Acne & congestion", content: tab(p.s.skin, "Calm, clear and in control", "A combination of salicylic peels, blue-light therapy and barrier repair, adjusted every fortnight.", ["Clarifying peel", "Blue LED", "Extraction facial"]) },
            { label: "Pigmentation", content: tab(p.s.spa, "Even tone, the gentle way", "Melasma and sun spots treated with tranexamic protocols and low-energy lasers safe for Indian skin.", ["Cosmelan", "Q-switch toning", "Vitamin C infusion"]) },
            { label: "Fine lines", content: tab(p.tall, "Firmer skin without freezing", "Collagen-stimulating microneedling and radiofrequency to soften lines while keeping expression.", ["RF microneedling", "Skin boosters", "Peptide facial"]) },
            { label: "Dull & dehydrated", content: tab(p.s.color, "Glow from the inside out", "Deep hydration layering, oxygen therapy and a lymphatic massage that leaves skin plump for days.", ["HydraFacial", "Oxygeneo", "Lymphatic sculpt"]) },
          ]}
          listClassName={`mx-auto mb-12 w-fit justify-center rounded-2xl p-1.5 ${glass}`}
          tabClassName="rounded-xl px-4 py-2.5 font-hanken text-sm text-[#18323f]/70"
          activeClassName="text-white"
          indicatorClassName="rounded-xl bg-[#18323f]"
        />
      </div>
    </section>
  );
}

function Treatments() {
  const rows = [
    ["HydraFacial Signature", "60 min", "₹6,500", "Cleanse, extract and infuse with antioxidants and hyaluronic acid. Zero downtime."],
    ["Chemical Peel (medical)", "30 min", "₹3,800", "Glycolic, mandelic or salicylic peels chosen for your skin type after analysis."],
    ["RF Microneedling", "75 min", "₹12,000", "Fractional radiofrequency for acne scars, pores and texture. Series of three advised."],
    ["Lymphatic Sculpt Massage", "50 min", "₹4,200", "Manual drainage to de-puff and contour the face, neck and décolletage."],
  ];
  return (
    <section id="treatments" className="bg-white py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-12">
        <Reveal className="md:col-span-4">
          <h2 className="font-tenor text-4xl text-[#18323f]">Treatment menu</h2>
          <p className="mt-4 font-hanken text-[#18323f]/70">Every treatment begins with a complimentary 15-minute VISIA skin scan.</p>
          <Photo photo={p.about} sizes="30vw" frameClassName="mt-8 hidden aspect-[3/4] rounded-[2rem] md:block" />
        </Reveal>
        <Accordion
          className="md:col-span-8"
          items={rows.map(([t, d, pr, desc]) => ({
            title: t,
            meta: <span className="hidden font-hanken text-sm text-[#6e94ad] sm:inline">{d} · {pr}</span>,
            content: <p>{desc}</p>,
          }))}
          itemClassName="border-b border-[#18323f]/10"
          buttonClassName="py-7 font-tenor text-xl text-[#18323f] md:text-2xl"
          panelClassName="pb-7 font-hanken text-[#18323f]/70"
        />
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    { icon: Microscope, t: "3D skin analysis", d: "VISIA imaging maps pores, pigment and UV damage." },
    { icon: Stethoscope, t: "Doctor's plan", d: "A dermatologist prescribes a 12-week protocol." },
    { icon: Sparkles, t: "Treatment", d: "Delivered by certified therapists in private suites." },
    { icon: CalendarCheck, t: "Aftercare", d: "Home routine, check-ins and progress photos." },
  ];
  return (
    <section className="bg-[#18323f] py-24 text-white">
      <Stagger className="mx-auto grid max-w-6xl gap-6 px-6 md:grid-cols-4">
        {steps.map((s, i) => (
          <StaggerItem key={s.t} variant="blur" className="rounded-3xl border border-white/15 bg-white/5 p-7">
            <span className="font-hanken text-xs text-[#9cc0d6]">Step {i + 1}</span>
            <s.icon className="mt-5 size-8 text-[#9cc0d6]" aria-hidden />
            <h3 className="mt-5 font-tenor text-xl">{s.t}</h3>
            <p className="mt-2 font-hanken text-sm text-white/65">{s.d}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}

function Experts() {
  const team = [
    { n: "Dr. Neha Deshpande", r: "MD Dermatology · Founder", c: "AIIMS, 14 yrs" },
    { n: "Dr. Aman Joshi", r: "Aesthetic physician", c: "KEM Mumbai, 9 yrs" },
    { n: "Shalini Rao", r: "Lead skin therapist", c: "CIDESCO certified" },
  ];
  return (
    <section id="experts" className="bg-[#eaf1f5] py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="mb-12 font-tenor text-4xl text-[#18323f] md:text-5xl">Your care team</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {team.map((m, i) => (
            <Reveal key={m.n} variant="blur" delay={i * 0.1} className={`overflow-hidden rounded-[2rem] ${glass}`}>
              <Photo photo={p.team[i]} sizes="(min-width:768px) 33vw, 100vw" frameClassName="aspect-[4/4]" />
              <div className="p-6">
                <h3 className="font-tenor text-xl text-[#18323f]">{m.n}</h3>
                <p className="font-hanken text-sm text-[#18323f]/70">{m.r}</p>
                <p className="mt-3 inline-block rounded-full bg-[#6e94ad]/15 px-3 py-1 font-hanken text-xs text-[#18323f]">{m.c}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Consult() {
  return (
    <section id="consult" className="relative overflow-hidden py-24">
      <Photo photo={p.cta} sizes="100vw" frameClassName="absolute inset-0" />
      <div className="absolute inset-0 bg-[#18323f]/40" />
      <div className={`relative mx-auto max-w-xl rounded-[2rem] p-8 md:p-10 ${glass} bg-white/70`}>
        <h2 className="font-tenor text-3xl text-[#18323f]">Book a skin analysis</h2>
        <p className="mt-2 font-hanken text-sm text-[#18323f]/70">₹500, fully adjustable against your first treatment.</p>
        <ContactForm
          className="mt-6 font-hanken text-[#18323f]"
          fields={[
            { name: "name", label: "Full name", type: "text", required: true },
            { name: "phone", label: "Mobile", type: "tel", required: true, half: true },
            { name: "email", label: "Email", type: "email", half: true },
            { name: "concern", label: "Main concern", type: "select", options: ["Acne & congestion", "Pigmentation", "Fine lines", "Dull & dehydrated", "Not sure yet"], required: true },
          ]}
          inputClassName="rounded-xl border border-[#18323f]/15 bg-white/80 px-4 py-3 focus:border-[#6e94ad]"
          buttonClassName="w-full rounded-xl bg-[#18323f] px-6 py-4 text-white hover:bg-[#6e94ad]"
          submitLabel="Request appointment"
          successTitle="Request received"
          successMessage="Our clinic coordinator will call you within 2 hours to confirm a slot."
        />
      </div>
    </section>
  );
}

function Questions() {
  return (
    <section id="faq" className="bg-white py-24">
      <div className="mx-auto max-w-3xl px-6">
        <h2 className="mb-10 text-center font-tenor text-4xl text-[#18323f] md:text-5xl">Questions, answered</h2>
        <Reveal>
          <Accordion
            items={[
              { title: "Do I need a consultation before treatment?", content: "Yes. Every first visit starts with a 20-minute skin assessment under magnification, so the plan suits your skin type and goals." },
              { title: "How many sessions will I need?", content: "Most concerns improve visibly in 3–6 sessions spaced 3–4 weeks apart. We give you a written plan and review progress with photos." },
              { title: "Is there downtime?", content: "Hydrating and LED treatments have none. Peels and microneedling can leave mild redness for 1–3 days; we schedule around your plans." },
              { title: "Are treatments safe for darker skin tones?", content: "Yes. Our protocols and device settings are chosen for Indian skin, with extra care around pigmentation risk." },
            ]}
            itemClassName="mb-3 rounded-2xl border border-[#b9d3e3] bg-[#eaf1f5]/60 px-6 backdrop-blur"
            buttonClassName="py-5 font-tenor text-lg text-[#18323f]"
            panelClassName="pb-5 font-hanken text-[#18323f]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-white px-6 py-14 font-hanken text-sm text-[#18323f]/70">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-4">
        <div>
          <p className="font-tenor text-xl tracking-[0.25em] text-[#18323f] uppercase">Lumière</p>
          <p className="mt-2">Skin clinic & day spa</p>
        </div>
        <p>
          4th floor, Westend Mall
          <br />
          Aundh, Pune 411007
        </p>
        <p>
          Mon – Sat · 10am – 8pm
          <br />
          <a href="tel:+912067112233" className="hover:text-[#18323f]">
            020 6711 2233
          </a>
        </p>
        <nav aria-label="Footer" className="flex flex-col gap-1 md:items-end">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#18323f]">
              {l.label}
            </a>
          ))}
        </nav>
      </div>
      <p className="mx-auto mt-10 max-w-6xl border-t border-[#18323f]/10 pt-6 text-xs">
        © 2026 Lumière Skin Clinic Pvt. Ltd. Results vary by individual. Treatments are performed under medical supervision.
      </p>
    </footer>
  );
}

export default function BeautySalon07() {
  return (
    <div className="bg-[#eaf1f5]">
      <Header />
      <main>
        <Hero />
        <Concerns />
        <Treatments />
        <Process />
        <Experts />
        <Questions />
        <Consult />
      </main>
      <Footer />
    </div>
  );
}
