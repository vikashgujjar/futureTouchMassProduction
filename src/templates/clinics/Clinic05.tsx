import { Star, Sun, Cloud, Heart, Syringe, Baby, Smile } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Float } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";

/* Little Sprouts Pediatrics — "Playful Pediatric": sunny yellow, sky blue, floating shapes, chunky rounded cards. Fredoka. */

const p = getPhotos("clinic-05");
const links = [
  { label: "Care", href: "#care" },
  { label: "Vaccines", href: "#vaccines" },
  { label: "Our team", href: "#team" },
  { label: "Book", href: "#book" },
];

const vaccines = [
  ["Birth", "BCG, OPV-0, Hep B-1", "bg-[#ffe27a]"],
  ["6 weeks", "DTaP, IPV, Hib, Hep B, PCV, Rotavirus", "bg-[#bfe3ff]"],
  ["10 weeks", "DTaP, IPV, Hib, PCV, Rotavirus", "bg-[#ffd0dc]"],
  ["14 weeks", "DTaP, IPV, Hib, PCV, Rotavirus", "bg-[#c9f2c7]"],
  ["9 months", "MMR-1, Typhoid conjugate", "bg-[#ffe27a]"],
  ["12 – 15 months", "Hep A, Varicella, MMR-2, PCV booster", "bg-[#bfe3ff]"],
];

function Header() {
  return (
    <header className="bg-[#fffbea] font-fredoka">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 md:px-8">
        <a href="#top" className="flex items-center gap-2 text-2xl font-semibold text-[#1f2d4d]">
          <span className="grid size-11 rotate-[-8deg] place-items-center rounded-2xl bg-[#3aa0ff] text-white"><Baby className="size-6" aria-hidden /></span>
          Little <span className="text-[#3aa0ff]">Sprouts</span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-6 text-lg font-medium text-[#1f2d4d] md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#3aa0ff]">{l.label}</a>)}
          <a href="#book" className="rounded-full border-b-4 border-[#1f6fc0] bg-[#3aa0ff] px-6 py-2.5 text-white hover:translate-y-0.5 hover:border-b-2">Book a visit</a>
        </nav>
        <MobileMenu links={links} variant="sheet" buttonClassName="text-[#1f2d4d]" panelClassName="rounded-t-[2.5rem] bg-[#fffbea] text-[#1f2d4d]" linkClassName="text-3xl font-semibold" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#fffbea] px-5 pt-8 pb-24 md:px-8">
      <Float className="absolute top-10 left-[8%] text-[#ffcc33]" amplitude={14}><Sun className="size-14" aria-hidden /></Float>
      <Float className="absolute top-24 right-[10%] text-[#bfe3ff]" duration={6}><Cloud className="size-20 fill-current" aria-hidden /></Float>
      <Float className="absolute bottom-16 left-[45%] text-[#ff8fab]" duration={4}><Heart className="size-8 fill-current" aria-hidden /></Float>
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <Reveal>
          <h1 className="font-fredoka text-[clamp(3rem,7vw,5.5rem)] leading-[1] font-semibold text-[#1f2d4d]">
            Growing up <span className="inline-block rotate-[-3deg] rounded-2xl bg-[#ffcc33] px-3">happy</span> &amp; <span className="text-[#3aa0ff]">healthy.</span>
          </h1>
          <p className="mt-6 max-w-md font-fredoka text-xl text-[#1f2d4d]/70">A children&apos;s clinic where the waiting room is a playroom and the doctors speak fluent dinosaur.</p>
          <div className="mt-8 flex flex-wrap gap-3 font-fredoka text-lg font-medium">
            <a href="#book" className="rounded-full border-b-4 border-[#1f6fc0] bg-[#3aa0ff] px-7 py-3.5 text-white hover:translate-y-0.5 hover:border-b-2">Book an appointment</a>
            <a href="#vaccines" className="rounded-full border-b-4 border-[#e0a800] bg-[#ffcc33] px-7 py-3.5 text-[#1f2d4d] hover:translate-y-0.5 hover:border-b-2">Vaccine chart</a>
          </div>
        </Reveal>
        <Reveal variant="scale" className="relative">
          <div className="relative aspect-square rotate-2 overflow-hidden rounded-[3rem] border-8 border-white shadow-[0_20px_0_#3aa0ff]">
            <Photo photo={p.hero} priority sizes="(min-width:768px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
          <span className="absolute -top-4 -right-2 rotate-12 rounded-2xl bg-[#ff8fab] px-4 py-2 font-fredoka text-lg font-semibold text-white">Play area! 🧸</span>
        </Reveal>
      </div>
    </section>
  );
}

function Care() {
  const items = [
    [Baby, "Newborn care", "Weight checks, jaundice, feeding support and 24/7 nurse line for new parents.", "bg-[#bfe3ff]", p.gallery[0]],
    [Syringe, "Vaccinations", "Painless options, numbing patches and a sticker for every brave arm.", "bg-[#ffe27a]", p.s.pediatrics],
    [Smile, "Growth & development", "Milestone checks, speech and nutrition guidance, from 0 to 16 years.", "bg-[#ffd0dc]", p.gallery[5]],
    [Heart, "Sick visits", "Same-day appointments for fevers, coughs, tummy bugs and rashes.", "bg-[#c9f2c7]", p.gallery[2]],
  ] as const;
  return (
    <section id="care" className="bg-white px-5 py-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center"><h2 className="font-fredoka text-5xl font-semibold text-[#1f2d4d]">How we care for your little ones</h2></Reveal>
        <Stagger className="mt-14 grid gap-6 sm:grid-cols-2">
          {items.map(([Icon, t, d, bg, ph], i) => (
            <StaggerItem key={t} as="article" className={`grid grid-cols-[1fr_7rem] items-center gap-4 rounded-[2rem] p-6 sm:grid-cols-[1fr_9rem] ${bg} ${i % 2 ? "sm:rotate-1" : "sm:-rotate-1"}`}>
              <div className="font-fredoka">
                <Icon className="size-8 text-[#1f2d4d]" aria-hidden />
                <h3 className="mt-3 text-2xl font-semibold text-[#1f2d4d]">{t}</h3>
                <p className="mt-1 text-[#1f2d4d]/75">{d}</p>
              </div>
              <div className="relative aspect-square overflow-hidden rounded-full border-4 border-white">
                <Photo photo={ph} sizes="144px" className="object-cover" frameClassName="absolute inset-0" />
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Vaccines() {
  return (
    <section id="vaccines" className="bg-[#eaf5ff] px-5 py-24 md:px-8">
      <div className="mx-auto max-w-5xl">
        <Reveal className="text-center">
          <h2 className="font-fredoka text-5xl font-semibold text-[#1f2d4d]">First-year vaccine chart</h2>
          <p className="mt-3 font-fredoka text-lg text-[#1f2d4d]/65">As per IAP schedule. We&apos;ll send WhatsApp reminders before every due date.</p>
        </Reveal>
        <ol className="relative mt-12 space-y-4 before:absolute before:top-4 before:bottom-4 before:left-6 before:w-1 before:rounded-full before:bg-[#3aa0ff]/30">
          {vaccines.map(([age, v, bg], i) => (
            <Reveal as="li" key={age} delay={i * 0.06} className="relative flex items-center gap-5 font-fredoka">
              <span className={`z-10 grid size-12 shrink-0 place-items-center rounded-full border-4 border-white text-lg font-semibold text-[#1f2d4d] ${bg}`}>{i + 1}</span>
              <div className="flex-1 rounded-3xl bg-white px-5 py-4 sm:flex sm:items-center sm:justify-between sm:gap-4">
                <p className="text-xl font-semibold text-[#3aa0ff]">{age}</p>
                <p className="text-[#1f2d4d]/75">{v}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Team() {
  const docs = [
    [p.team[0], "Dr. Pooja Nair", "Paediatrician · loves dinosaurs"],
    [p.team[1], "Dr. Karan Bhatia", "Neonatologist · magic-trick expert"],
    [p.team[2], "Dr. Shaan Rao", "Child nutrition · smoothie scientist"],
  ] as const;
  return (
    <section id="team" className="bg-white px-5 py-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center"><h2 className="font-fredoka text-5xl font-semibold text-[#1f2d4d]">Say hello to our doctors</h2></Reveal>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {docs.map(([ph, n, d], i) => (
            <Reveal key={n} delay={i * 0.1} className="text-center font-fredoka">
              <div className={`relative mx-auto aspect-square w-56 overflow-hidden rounded-[2.5rem] border-8 ${["border-[#ffcc33]", "border-[#3aa0ff]", "border-[#ff8fab]"][i]}`}>
                <Photo photo={ph} sizes="224px" className="object-cover" frameClassName="absolute inset-0" />
              </div>
              <h3 className="mt-5 text-2xl font-semibold text-[#1f2d4d]">{n}</h3>
              <p className="text-[#1f2d4d]/65">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="bg-[#ffcc33] px-5 py-24 md:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <Reveal>
          <h2 className="font-fredoka text-5xl font-semibold text-[#1f2d4d]">Book a visit</h2>
          <p className="mt-4 font-fredoka text-xl text-[#1f2d4d]/80">Mon – Sat 9am – 8pm · Sun 10am – 1pm<br />Koregaon Park, Pune</p>
          <p className="mt-6 flex items-center gap-2 font-fredoka text-lg text-[#1f2d4d]"><Star className="size-5 fill-[#1f2d4d]" aria-hidden /> Night fever? Our doctor-on-call line is open till midnight.</p>
        </Reveal>
        <ContactForm
          className="rounded-[2.5rem] border-b-8 border-[#1f6fc0] bg-white p-6 font-fredoka md:p-8"
          fields={[
            { name: "child", label: "Child's name", type: "text", required: true, half: true },
            { name: "age", label: "Age", type: "text", required: true, half: true, placeholder: "e.g. 18 months" },
            { name: "parent", label: "Parent's phone", type: "tel", required: true },
            { name: "reason", label: "Visit for", type: "select", options: ["Vaccination", "Sick visit", "Growth check", "Newborn visit"], required: true, half: true },
            { name: "date", label: "Date", type: "date", required: true, half: true },
          ]}
          labelClassName="text-base font-medium text-[#1f2d4d]"
          inputClassName="rounded-2xl border-2 border-[#1f2d4d]/10 bg-[#fffbea] px-4 py-3 text-[#1f2d4d] focus:border-[#3aa0ff]"
          buttonClassName="w-full rounded-full border-b-4 border-[#1f6fc0] bg-[#3aa0ff] py-4 text-lg font-semibold text-white hover:translate-y-0.5 hover:border-b-2"
          submitLabel="Book it! 🎈"
          successClassName="text-[#1f2d4d]"
          successTitle="Yay, you're booked!"
          successMessage="We'll send a reminder (and a colouring sheet) on WhatsApp."
        />
      </div>
    </section>
  );
}

function Comfort() {
  const c = [
    ["Play corner", "Blocks, books and a fish tank to make the wait fly by.", "#ffcc33"],
    ["Brave stickers", "Every vaccine earns a sticker and a spot on the brave wall.", "#3aa0ff"],
    ["Feeding room", "A quiet, private room for nursing and changing.", "#bfe3ff"],
    ["Sick & well rooms", "Separate waiting areas so healthy babies stay healthy.", "#ffcc33"],
  ];
  return (
    <section id="comfort" className="bg-white px-5 py-24 font-fredoka md:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-fredoka text-5xl font-semibold text-[#1f2d4d]">Made for little ones</h2>
        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {c.map(([t, d, col]) => (
            <StaggerItem key={t} className="rounded-[2rem] border-4 border-[#1f2d4d] bg-white p-6 shadow-[6px_6px_0_#1f2d4d]">
              <div className="size-12 rounded-2xl" style={{ background: col }} />
              <h3 className="mt-4 text-2xl font-semibold text-[#1f2d4d]">{t}</h3>
              <p className="mt-2 text-[#1f2d4d]/70">{d}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#eaf5ff] px-5 py-24 font-fredoka md:px-8">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-fredoka text-5xl font-semibold text-[#1f2d4d]">Parent questions</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "What if my child gets sick at night?", content: "Call our 24-hour paediatric helpline. A doctor will advise you and, if needed, meet you at our partner hospital's emergency." },
              { title: "Do you follow the national vaccine schedule?", content: "Yes, along with the Indian Academy of Pediatrics recommendations. We send reminders a week before each dose." },
              { title: "Can we book a newborn home visit?", content: "Yes, for babies in their first two weeks, within 8 km of the clinic." },
            ]}
            itemClassName="mb-3 rounded-3xl border-4 border-[#1f2d4d] bg-white"
            buttonClassName="px-6 py-4 text-lg font-semibold text-[#1f2d4d]"
            panelClassName="px-6 pb-5 text-[#1f2d4d]/75"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#1f2d4d] px-5 py-10 font-fredoka text-white/65 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="text-2xl font-semibold text-white">Little <span className="text-[#3aa0ff]">Sprouts</span></p>
        <a href="tel:+912026154455" className="hover:text-[#ffcc33]">020 2615 4455</a>
        <p>© 2026 · Made with 💛 in Pune</p>
      </div>
    </footer>
  );
}

export default function Clinic05() {
  return (
    <div className="bg-[#fffbea]">
      <Header />
      <main>
        <Hero />
        <Care />
        <Vaccines />
        <Team />
        <Comfort />
        <Faq />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
