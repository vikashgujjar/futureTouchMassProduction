import { Flame, Leaf, Mountain, Phone, Waves, Wind } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Parallax } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* Ojas Ayurvedic Spa — "Earthen Ritual": vertical sidebar nav, terracotta & sand. */

const p = getPhotos("beauty-salon-09");
const links = [
  { label: "Doshas", href: "#doshas" },
  { label: "Therapies", href: "#therapies" },
  { label: "Retreats", href: "#retreats" },
  { label: "Visit", href: "#visit" },
];

const therapies = [
  { n: "Abhyanga", d: "Synchronised four-hand massage with warm herbal oils.", t: "60 min", pr: "₹3,800", photo: p.s.spa },
  { n: "Shirodhara", d: "A continuous stream of warm oil over the forehead to still the mind.", t: "45 min", pr: "₹4,500", photo: p.s.skin },
  { n: "Udvartana", d: "Invigorating dry-powder massage that tones and detoxifies.", t: "50 min", pr: "₹3,200", photo: p.tall },
  { n: "Mukha Lepam", d: "Kumkumadi face ritual with sandalwood and saffron paste.", t: "40 min", pr: "₹2,600", photo: p.s.color },
];

function Sidebar() {
  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-24 flex-col items-center justify-between border-r border-[#3b2a1f]/15 bg-[#efe4d4] py-8 lg:flex">
        <a href="#top" className="font-marcellus text-3xl text-[#b8583a]" aria-label="Ojas home">
          ॐ
        </a>
        <nav aria-label="Primary" className="flex flex-col items-center gap-10">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="rotate-180 font-mulish text-xs tracking-[0.3em] text-[#3b2a1f]/70 uppercase [writing-mode:vertical-rl] hover:text-[#b8583a]">
              {l.label}
            </a>
          ))}
        </nav>
        <a href="#book" className="rotate-180 rounded-full bg-[#b8583a] px-3 py-6 font-mulish text-xs tracking-[0.2em] text-white uppercase [writing-mode:vertical-rl]">
          Book
        </a>
      </aside>
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-[#3b2a1f]/15 bg-[#efe4d4]/95 px-5 py-4 backdrop-blur lg:hidden">
        <a href="#top" className="font-marcellus text-xl text-[#3b2a1f]">
          Ojas <span className="text-[#b8583a]">Ayurveda</span>
        </a>
        <MobileMenu
          links={[...links, { label: "Book a ritual", href: "#book" }]}
          variant="drawer"
          buttonClassName="text-[#3b2a1f]"
          panelClassName="bg-[#3b2a1f] text-[#efe4d4]"
          linkClassName="font-marcellus text-3xl"
        />
      </header>
    </>
  );
}

function Hero() {
  return (
    <section id="top" className="grid min-h-[92vh] items-center gap-10 bg-[#efe4d4] px-6 py-16 md:grid-cols-12 md:px-12">
      <Reveal variant="fade" className="md:col-span-5">
        <p className="font-marcellus text-2xl text-[#b8583a]">ओजस्</p>
        <p className="mt-1 font-mulish text-xs tracking-[0.35em] text-[#3b2a1f]/60 uppercase">Ayurvedic spa · Kochi</p>
        <h1 className="mt-8 font-marcellus text-[clamp(2.8rem,5.5vw,5rem)] leading-[1.02] text-[#3b2a1f]">
          Return to the rhythm of nature.
        </h1>
        <p className="mt-6 max-w-md font-mulish text-lg leading-relaxed text-[#3b2a1f]/70">
          Classical Kerala therapies prescribed by our resident vaidya, in a 90-year-old tharavad restored with lime
          plaster and teak.
        </p>
        <div className="mt-10 flex items-center gap-6 font-mulish">
          <a href="#book" className="rounded-full bg-[#3b2a1f] px-7 py-4 text-sm tracking-wide text-[#efe4d4] hover:bg-[#b8583a]">
            Begin with a consultation
          </a>
          <a href="#therapies" className="text-sm text-[#3b2a1f] underline underline-offset-4">
            Therapies
          </a>
        </div>
      </Reveal>
      <div className="relative md:col-span-7">
        <Reveal variant="clip" className="relative">
          <Photo photo={p.hero} priority sizes="(min-width:768px) 55vw, 100vw" frameClassName="aspect-[5/4] rounded-[3rem_3rem_3rem_12rem]" />
        </Reveal>
        <div className="absolute -bottom-8 -left-6 hidden rounded-full border border-[#b8583a]/40 bg-[#efe4d4] p-6 md:block" aria-hidden>
          <div className="grid size-28 place-items-center rounded-full border border-dashed border-[#b8583a] text-center font-marcellus text-sm text-[#b8583a]">
            Since
            <br />
            1998
          </div>
        </div>
      </div>
    </section>
  );
}

function Doshas() {
  const d = [
    { icon: Wind, n: "Vata", e: "Air & space", t: "Creative, quick, prone to dryness and restlessness. Balanced by warmth and oil." },
    { icon: Flame, n: "Pitta", e: "Fire & water", t: "Driven, sharp, prone to heat and inflammation. Balanced by cooling rituals." },
    { icon: Mountain, n: "Kapha", e: "Earth & water", t: "Steady, nurturing, prone to heaviness. Balanced by stimulation and movement." },
  ];
  return (
    <section id="doshas" className="bg-[#3b2a1f] px-6 py-24 text-[#efe4d4] md:px-12">
      <Reveal className="mx-auto max-w-2xl text-center">
        <h2 className="font-marcellus text-4xl md:text-5xl">Know your dosha</h2>
        <p className="mt-4 font-mulish text-[#efe4d4]/70">Every journey at Ojas begins with nadi pariksha — pulse diagnosis — to understand your constitution.</p>
      </Reveal>
      <Stagger className="mx-auto mt-14 grid max-w-6xl gap-px overflow-hidden rounded-[2rem] bg-[#efe4d4]/15 md:grid-cols-3">
        {d.map((x) => (
          <StaggerItem key={x.n} variant="fade" className="bg-[#3b2a1f] p-10 text-center">
            <x.icon className="mx-auto size-10 text-[#e09a7c]" aria-hidden />
            <h3 className="mt-6 font-marcellus text-3xl">{x.n}</h3>
            <p className="font-mulish text-xs tracking-[0.3em] text-[#e09a7c] uppercase">{x.e}</p>
            <p className="mt-4 font-mulish text-sm leading-relaxed text-[#efe4d4]/70">{x.t}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}

function Therapies() {
  return (
    <section id="therapies" className="bg-[#efe4d4] px-6 py-24 md:px-12">
      <h2 className="mb-14 font-marcellus text-4xl text-[#3b2a1f] md:text-5xl">Signature therapies</h2>
      <div className="space-y-6">
        {therapies.map((t, i) => (
          <Reveal key={t.n} variant="up" className="grid items-center gap-6 rounded-[2rem] bg-[#f7efe4] p-4 md:grid-cols-12 md:p-6">
            <Photo photo={t.photo} sizes="(min-width:768px) 25vw, 100vw" frameClassName="aspect-[4/3] rounded-[1.5rem] md:col-span-3" />
            <div className="md:col-span-6">
              <p className="font-mulish text-xs text-[#b8583a]">0{i + 1}</p>
              <h3 className="font-marcellus text-3xl text-[#3b2a1f]">{t.n}</h3>
              <p className="mt-2 font-mulish text-[#3b2a1f]/70">{t.d}</p>
            </div>
            <div className="flex items-center justify-between gap-4 font-mulish md:col-span-3 md:flex-col md:items-end">
              <span className="text-sm text-[#3b2a1f]/60">{t.t}</span>
              <span className="font-marcellus text-2xl text-[#3b2a1f]">{t.pr}</span>
              <a href="#book" className="rounded-full border border-[#3b2a1f]/30 px-5 py-2 text-sm text-[#3b2a1f] hover:bg-[#3b2a1f] hover:text-[#efe4d4]">
                Reserve
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Quote() {
  return (
    <section className="relative h-[70vh] min-h-[460px] overflow-hidden">
      <Parallax offset={100} className="absolute inset-0">
        <Photo photo={p.about} sizes="100vw" frameClassName="h-full w-full" />
      </Parallax>
      <div className="absolute inset-0 bg-[#3b2a1f]/60" />
      <Reveal variant="fade" className="relative flex h-full items-center justify-center px-6 text-center">
        <blockquote className="max-w-3xl font-marcellus text-3xl leading-snug text-[#efe4d4] md:text-5xl">
          “When diet is right, medicine is of no need. When diet is wrong, medicine is of no use.”
          <footer className="mt-6 font-mulish text-xs tracking-[0.35em] text-[#e09a7c] uppercase">— Charaka Samhita</footer>
        </blockquote>
      </Reveal>
    </section>
  );
}

function Retreats() {
  const r = [
    { d: "3 nights", n: "Rejuvenation", pr: "₹38,000", inc: ["Daily abhyanga", "Sattvic meals", "Morning yoga"] },
    { d: "7 nights", n: "Panchakarma Lite", pr: "₹96,000", inc: ["Vaidya consultations", "Detox therapies", "Herbal medicines"] },
    { d: "14 nights", n: "Complete Panchakarma", pr: "₹1,85,000", inc: ["Full five-action detox", "Personal diet plan", "Post-retreat follow-ups"] },
  ];
  return (
    <section id="retreats" className="bg-[#f7efe4] px-6 py-24 md:px-12">
      <h2 className="font-marcellus text-4xl text-[#3b2a1f] md:text-5xl">Residential retreats</h2>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {r.map((x, i) => (
          <Reveal key={x.n} delay={i * 0.1} className="flex flex-col rounded-t-[999px] border border-[#b8583a]/30 bg-[#efe4d4] px-8 pt-20 pb-10 text-center">
            <Leaf className="mx-auto size-6 text-[#b8583a]" aria-hidden />
            <p className="mt-4 font-mulish text-xs tracking-[0.3em] text-[#b8583a] uppercase">{x.d}</p>
            <h3 className="mt-2 font-marcellus text-3xl text-[#3b2a1f]">{x.n}</h3>
            <ul className="mt-6 flex-1 space-y-2 font-mulish text-sm text-[#3b2a1f]/70">
              {x.inc.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
            <p className="mt-6 font-marcellus text-3xl text-[#3b2a1f]">{x.pr}</p>
            <p className="font-mulish text-xs text-[#3b2a1f]/50">per person, all inclusive</p>
          </Reveal>
        ))}
      </div>
      <div className="scrollbar-none -mx-6 mt-16 flex gap-4 overflow-x-auto px-6 md:-mx-12 md:px-12">
        {p.gallery.map((g, i) => (
          <Photo key={g.id || i} photo={g} sizes="320px" frameClassName="aspect-[4/5] w-64 shrink-0 rounded-[1.5rem] md:w-80" />
        ))}
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="bg-[#b8583a] px-6 py-24 text-[#efe4d4] md:px-12">
      <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-2">
        <div>
          <Waves className="size-8" aria-hidden />
          <h2 className="mt-6 font-marcellus text-4xl md:text-5xl">Book a consultation with our vaidya</h2>
          <p className="mt-4 font-mulish text-[#efe4d4]/85">Thirty minutes of pulse diagnosis and a written therapy plan. ₹800, adjusted against your first therapy.</p>
        </div>
        <ContactForm
          className="font-mulish"
          fields={[
            { name: "name", label: "Name", type: "text", required: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "date", label: "Preferred date", type: "date", required: true, half: true },
            { name: "interest", label: "Interested in", type: "select", options: [...therapies.map((t) => t.n), "Residential retreat"], required: true },
          ]}
          labelClassName="text-[#efe4d4]/85"
          inputClassName="rounded-full border border-[#efe4d4]/50 px-5 py-3 text-[#efe4d4] placeholder:text-[#efe4d4]/60"
          buttonClassName="rounded-full bg-[#3b2a1f] px-8 py-4 text-sm tracking-wide text-[#efe4d4] hover:bg-[#efe4d4] hover:text-[#3b2a1f]"
          submitLabel="Request consultation"
          successTitle="Namaste — we've received your request."
          successMessage="Our front desk will call to confirm a time with Dr. Lakshmi Menon."
        />
      </div>
    </section>
  );
}

function FirstVisit() {
  const steps = [
    ["Nadi pariksha", "A pulse reading and conversation with our vaidya to understand your constitution."],
    ["Oil selection", "Herbal oils warmed and blended for your dosha and the season."],
    ["Your therapy", "60–90 minutes of synchronised four-hand or single-therapist treatment."],
    ["Rest & tea", "Time in the courtyard with a herbal infusion before you step back out."],
  ];
  return (
    <section id="first-visit" className="bg-[#3b2a1f] px-6 py-24 text-[#efe4d4] md:px-12">
      <h2 className="mb-14 font-marcellus text-4xl md:text-5xl">Your first visit</h2>
      <ol className="grid gap-6 md:grid-cols-4">
        {steps.map(([t, d], i) => (
          <Reveal as="li" key={t} delay={i * 0.1} className="rounded-[2rem] border border-[#efe4d4]/15 p-6">
            <span className="grid size-12 place-items-center rounded-full bg-[#b8583a] font-marcellus text-xl">{i + 1}</span>
            <h3 className="mt-6 font-marcellus text-2xl">{t}</h3>
            <p className="mt-2 font-mulish text-sm text-[#efe4d4]/70">{d}</p>
          </Reveal>
        ))}
      </ol>
      <p className="mt-10 font-mulish text-sm text-[#e09a7c]">Please arrive 15 minutes early, and avoid a heavy meal two hours before your therapy.</p>
    </section>
  );
}

function Footer() {
  return (
    <footer id="visit" className="bg-[#3b2a1f] px-6 py-16 text-[#efe4d4] md:px-12">
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="grid size-24 place-items-center rounded-full border border-[#e09a7c]/50" aria-hidden>
            <div className="grid size-16 place-items-center rounded-full border border-dashed border-[#e09a7c] font-marcellus text-2xl text-[#e09a7c]">ॐ</div>
          </div>
          <p className="mt-6 font-marcellus text-3xl">Ojas Ayurvedic Spa</p>
          <p className="mt-2 font-mulish text-sm text-[#efe4d4]/60">Classical Kerala Ayurveda since 1998</p>
        </div>
        <div className="font-mulish text-sm text-[#efe4d4]/75 md:col-span-3">
          <p className="mb-3 text-xs tracking-[0.3em] text-[#e09a7c] uppercase">Find us</p>
          Ojas Tharavad, Princess Street
          <br />
          Fort Kochi, Kerala 682001
        </div>
        <div className="font-mulish text-sm text-[#efe4d4]/75 md:col-span-4">
          <p className="mb-3 text-xs tracking-[0.3em] text-[#e09a7c] uppercase">Contact</p>
          <a href="tel:+914842215566" className="flex items-center gap-2 hover:text-[#e09a7c]">
            <Phone className="size-4" aria-hidden /> 0484 221 5566
          </a>
          <a href="mailto:care@ojasayurveda.in" className="mt-1 block hover:text-[#e09a7c]">
            care@ojasayurveda.in
          </a>
          <p className="mt-3">Daily · 7am – 8pm</p>
        </div>
      </div>
      <p className="mt-14 border-t border-[#efe4d4]/10 pt-6 font-mulish text-xs text-[#efe4d4]/40">© 2026 Ojas Wellness Pvt. Ltd. · Approved by the Dept. of AYUSH</p>
    </footer>
  );
}

export default function BeautySalon09() {
  return (
    <div className="bg-[#efe4d4]">
      <Sidebar />
      <div className="lg:pl-24">
        <main>
          <Hero />
          <Doshas />
          <Therapies />
          <Quote />
          <Retreats />
          <FirstVisit />
          <Book />
        </main>
        <Footer />
      </div>
    </div>
  );
}
