import { Bath, Dumbbell, Leaf, Utensils, Waves } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Parallax } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* Summit Fitness Club — "Members Club Luxe": deep green, brushed gold, Prata + Plus Jakarta Sans. */

const p = getPhotos("gym-10");
const links = [
  { label: "The club", href: "#club" },
  { label: "Facilities", href: "#facilities" },
  { label: "Membership", href: "#membership" },
  { label: "Private tour", href: "#tour" },
];
const gold = "bg-gradient-to-r from-[#a8874d] via-[#e2c98f] to-[#a8874d] bg-clip-text text-transparent";

function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-40 font-jakarta">
      <div className="mx-auto flex max-w-7xl items-center justify-between border-b border-[#c8a96a]/25 px-6 py-6">
        <nav aria-label="Primary" className="hidden gap-8 text-xs tracking-[0.3em] text-[#f1ece1]/75 uppercase lg:flex">
          {links.slice(0, 2).map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#c8a96a]">{l.label}</a>
          ))}
        </nav>
        <a href="#top" className="text-center font-prata text-2xl tracking-[0.2em] text-[#f1ece1] uppercase">
          Summit
          <span className="block text-[10px] tracking-[0.5em] text-[#c8a96a]">Fitness club · Est. 2008</span>
        </a>
        <nav aria-label="Secondary" className="hidden gap-8 text-xs tracking-[0.3em] text-[#f1ece1]/75 uppercase lg:flex">
          {links.slice(2).map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#c8a96a]">{l.label}</a>
          ))}
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#c8a96a]" panelClassName="bg-[#0f2a22] text-[#f1ece1]" linkClassName="font-prata text-4xl" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative h-svh min-h-[680px] overflow-hidden bg-[#0f2a22]">
      <Parallax offset={70} className="absolute inset-0">
        <Photo photo={p.hero} priority sizes="100vw" frameClassName="absolute inset-0" className="opacity-60" />
      </Parallax>
      <div className="absolute inset-0 bg-gradient-to-b from-[#0f2a22]/80 via-[#0f2a22]/30 to-[#0f2a22]" />
      <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
        <Reveal variant="fade">
          <p className="font-jakarta text-xs tracking-[0.5em] text-[#c8a96a] uppercase">By invitation & referral</p>
          <h1 className="mt-6 max-w-4xl font-prata text-[clamp(2.6rem,6vw,5.4rem)] leading-[1.1] text-[#f1ece1]">
            Where wellness is a <span className={gold}>way of life.</span>
          </h1>
          <a href="#tour" className="mt-10 inline-block border border-[#c8a96a] px-10 py-4 font-jakarta text-xs tracking-[0.35em] text-[#c8a96a] uppercase hover:bg-[#c8a96a] hover:text-[#0f2a22]">Request a private tour</a>
        </Reveal>
      </div>
    </section>
  );
}

function Club() {
  return (
    <section id="club" className="bg-[#f1ece1] px-6 py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2">
        <div>
          <p className="font-jakarta text-xs tracking-[0.4em] text-[#a8874d] uppercase">The club</p>
          <h2 className="mt-4 font-prata text-4xl leading-snug text-[#0f2a22] md:text-5xl">Forty thousand square feet, capped at 800 members.</h2>
          <p className="mt-6 font-jakarta leading-relaxed text-[#0f2a22]/70">Set amid the old trees of Jubilee Hills, Summit pairs a training floor equipped by Technogym with a hydrotherapy spa, a 25-metre saline pool and a members&apos; kitchen — and never, ever a queue for a machine.</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Reveal variant="clip" className="mt-12">
            <Photo photo={p.about} sizes="25vw" frameClassName="aspect-[3/4]" />
          </Reveal>
          <Reveal variant="clip" delay={0.15}>
            <Photo photo={p.s.strength} sizes="25vw" frameClassName="aspect-[3/4]" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Facilities() {
  const f = [
    { icon: Dumbbell, t: "Training floor", d: "Technogym Artis, Eleiko platforms, private PT studios.", photo: p.s.cardio },
    { icon: Waves, t: "Saline pool", d: "25 m heated lap pool & children's pool.", photo: p.gallery[0] },
    { icon: Bath, t: "Hydro spa", d: "Steam, sauna, cold plunge and treatment rooms.", photo: p.gallery[1] },
    { icon: Leaf, t: "Mind & movement", d: "Yoga, Pilates and breathwork studios.", photo: p.s.yoga },
    { icon: Utensils, t: "Members' lounge", d: "Nutritionist-designed menus, served all day.", photo: p.gallery[5] },
  ];
  return (
    <section id="facilities" className="bg-[#0f2a22] px-6 py-28 text-[#f1ece1]">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center font-prata text-4xl md:text-5xl">Facilities</h2>
        <div className="mx-auto mt-4 h-px w-20 bg-[#c8a96a]" />
        <Stagger className="mt-14 grid gap-6 md:grid-cols-6">
          {f.map((x, i) => (
            <StaggerItem key={x.t} className={`group ${i < 2 ? "md:col-span-3" : "md:col-span-2"}`}>
              <Photo photo={x.photo} sizes="(min-width:768px) 50vw, 100vw" frameClassName={i < 2 ? "aspect-[16/10]" : "aspect-[4/3]"} className="transition duration-1000 group-hover:scale-105" />
              <div className="mt-4 flex items-start gap-3">
                <x.icon className="mt-1 size-5 shrink-0 text-[#c8a96a]" aria-hidden />
                <div>
                  <h3 className="font-prata text-xl">{x.t}</h3>
                  <p className="font-jakarta text-sm text-[#f1ece1]/60">{x.d}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Membership() {
  const m = [
    { n: "Individual", pr: "₹3.6 L", f: "Full club, spa & pool access, 4 PT sessions" },
    { n: "Couple", pr: "₹6.4 L", f: "Two members, 8 PT sessions, guest passes" },
    { n: "Family", pr: "₹8.2 L", f: "Two adults & two children under 18, swim school" },
  ];
  return (
    <section id="membership" className="bg-[#f1ece1] px-6 py-28">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center font-prata text-4xl text-[#0f2a22] md:text-5xl">Membership</h2>
        <p className="mt-3 text-center font-jakarta text-sm text-[#0f2a22]/60">Annual subscription · one-time joining fee ₹1.5 L · subject to committee approval</p>
        <div className="mt-14 divide-y divide-[#0f2a22]/15 border-y border-[#0f2a22]/15">
          {m.map((x, i) => (
            <Reveal key={x.n} variant="fade" delay={i * 0.08} className="grid items-center gap-4 py-8 md:grid-cols-12">
              <h3 className="font-prata text-3xl text-[#0f2a22] md:col-span-4">{x.n}</h3>
              <p className="font-jakarta text-[#0f2a22]/65 md:col-span-5">{x.f}</p>
              <p className="font-prata text-3xl text-[#a8874d] md:col-span-3 md:text-right">{x.pr}<span className="font-jakarta text-xs text-[#0f2a22]/50"> /yr</span></p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Tour() {
  return (
    <section id="tour" className="relative overflow-hidden bg-[#0f2a22] px-6 py-28 text-[#f1ece1]">
      <Photo photo={p.gallery[4]} sizes="100vw" frameClassName="absolute inset-0" className="opacity-25" />
      <div className="relative mx-auto max-w-3xl border border-[#c8a96a]/40 bg-[#0f2a22]/85 p-8 backdrop-blur md:p-14">
        <h2 className="text-center font-prata text-4xl">Request a private tour</h2>
        <p className="mt-3 text-center font-jakarta text-sm text-[#f1ece1]/60">Our membership director will host you personally.</p>
        <ContactForm
          className="mt-10 font-jakarta"
          fields={[
            { name: "name", label: "Full name", type: "text", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "type", label: "Membership", type: "select", options: ["Individual", "Couple", "Family"], required: true, half: true },
            { name: "referral", label: "Referred by (member name, optional)", type: "text" },
          ]}
          labelClassName="text-[11px] tracking-[0.3em] text-[#c8a96a] uppercase"
          inputClassName="border-0 border-b border-[#f1ece1]/25 bg-transparent px-0 py-3 text-[#f1ece1] focus:border-[#c8a96a]"
          buttonClassName="mx-auto block bg-[#c8a96a] px-12 py-4 text-xs tracking-[0.35em] text-[#0f2a22] uppercase hover:bg-[#e2c98f]"
          submitLabel="Request tour"
          successTitle="Thank you."
          successMessage="Our membership director will contact you within one business day."
        />
      </div>
    </section>
  );
}

function Etiquette() {
  const e = [
    ["Dress", "Athletic wear on the floor; smart casual in the lounge and dining room."],
    ["Devices", "Phones on silent. Calls are taken in the library booths."],
    ["Guests", "Four guest visits a year, introduced by the member in person."],
    ["Courts", "Book up to seven days ahead; play in whites on grass weekends."],
  ];
  return (
    <section id="etiquette" className="bg-[#0f2a22] px-6 py-28 font-jakarta text-[#f1ece1]">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs tracking-[0.4em] text-[#c8a96a] uppercase">The house</p>
        <h2 className="mt-4 font-prata text-4xl leading-snug md:text-5xl">Club etiquette</h2>
        <div className="mt-14 grid gap-10 md:grid-cols-2">
          {e.map(([t, d], i) => (
            <Reveal key={t} variant="fade" delay={i * 0.1} className="border-t border-[#c8a96a]/40 pt-6">
              <h3 className="font-prata text-2xl text-[#e2c98f]">{t}</h3>
              <p className="mt-3 text-[#f1ece1]/70">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Hours() {
  const h = [
    ["Gym & pool", "5:30 – 23:00", "Daily"],
    ["Spa & hammam", "8:00 – 21:00", "Tue – Sun"],
    ["Members' dining", "7:00 – 22:30", "Daily"],
    ["Tennis & squash", "6:00 – 22:00", "Daily"],
  ];
  return (
    <section id="hours" className="bg-[#f1ece1] px-6 py-28 font-jakarta">
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-xs tracking-[0.4em] text-[#a8874d] uppercase">Opening hours</p>
        <h2 className="mt-4 font-prata text-4xl leading-snug text-[#0f2a22] md:text-5xl">When the club is yours</h2>
        <div className="mt-12 divide-y divide-[#0f2a22]/15 border-y border-[#0f2a22]/15 text-left">
          {h.map(([n, t, d], i) => (
            <Reveal key={n} delay={i * 0.07} className="grid grid-cols-[1fr_auto] gap-4 py-5 sm:grid-cols-[1fr_auto_120px]">
              <span className="font-prata text-xl text-[#0f2a22]">{n}</span>
              <span className="text-[#0f2a22]">{t}</span>
              <span className="hidden text-right text-sm text-[#0f2a22]/60 sm:block">{d}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#c8a96a]/25 bg-[#0b2019] px-6 py-14 text-center font-jakarta text-xs tracking-[0.25em] text-[#f1ece1]/55 uppercase">
      <p className="font-prata text-3xl tracking-[0.2em] text-[#f1ece1]">Summit</p>
      <p className="mt-4">Road No. 45, Jubilee Hills, Hyderabad 500033</p>
      <p className="mt-2"><a href="tel:+914023541000" className="hover:text-[#c8a96a]">040 2354 1000</a> · <a href="mailto:membership@summitclub.in" className="hover:text-[#c8a96a]">membership@summitclub.in</a></p>
      <p className="mt-8 text-[10px]">© 2026 Summit Fitness Club · Members & guests only</p>
    </footer>
  );
}

export default function Gym10() {
  return (
    <div className="bg-[#0f2a22]">
      <Header />
      <main>
        <Hero />
        <Club />
        <Facilities />
        <Membership />
        <Etiquette />
        <Hours />
        <Tour />
      </main>
      <Footer />
    </div>
  );
}
