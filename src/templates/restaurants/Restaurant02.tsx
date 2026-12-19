import { Crown } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Tabs } from "@/components/ui/Disclosure";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Float } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* Masala Darbar — "Royal Indian": deep teal, antique gold, jali arches, Cormorant Garamond + Mulish. */

const p = getPhotos("restaurant-02");
const links = [
  { label: "Darbar", href: "#darbar" },
  { label: "Menu", href: "#menu" },
  { label: "Thali", href: "#thali" },
  { label: "Reserve", href: "#reserve" },
];

const courses: Record<string, [string, string, string][]> = {
  Shuruaat: [
    ["Galouti kebab", "Lucknowi minced lamb, ulte tawe ka paratha", "₹695"],
    ["Paneer tikka Darbari", "saffron marinade, smoked in clay", "₹545"],
    ["Dahi ke kebab", "hung curd, rose petal, mint", "₹495"],
  ],
  "Shahi mains": [
    ["Nalli nihari", "slow-braised shank, eight-hour gravy", "₹1,195"],
    ["Murgh makhani", "the original Daryaganj recipe", "₹845"],
    ["Dal Darbar", "black lentils simmered overnight on coal", "₹595"],
  ],
  Meetha: [
    ["Shahi tukda", "saffron rabdi, silver leaf", "₹445"],
    ["Gulab-e-gulkand kulfi", "rose, betel, pistachio", "₹395"],
  ],
};

function Arch({ className = "" }: { className?: string }) {
  return <div className={`rounded-t-[999px] ${className}`} />;
}

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#d6aa55]/30 bg-[#0e2f33]/95 font-mulish backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <nav aria-label="Primary" className="hidden gap-8 text-xs tracking-[0.25em] text-[#f7efe0]/80 uppercase md:flex">
          {links.slice(0, 2).map((l) => <a key={l.href} href={l.href} className="hover:text-[#d6aa55]">{l.label}</a>)}
        </nav>
        <a href="#top" className="text-center font-cormorant text-[#f7efe0]">
          <Crown className="mx-auto size-5 text-[#d6aa55]" aria-hidden />
          <span className="block text-2xl tracking-[0.2em]">MASALA DARBAR</span>
        </a>
        <nav aria-label="Secondary" className="hidden gap-8 text-xs tracking-[0.25em] text-[#f7efe0]/80 uppercase md:flex">
          {links.slice(2).map((l) => <a key={l.href} href={l.href} className="hover:text-[#d6aa55]">{l.label}</a>)}
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#d6aa55]" panelClassName="bg-[#0e2f33] text-[#f7efe0]" linkClassName="font-cormorant text-5xl hover:text-[#d6aa55]" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#0e2f33] px-5 pt-16 pb-24 md:px-10">
      <div className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:radial-gradient(#d6aa55_1px,transparent_1px)] [background-size:22px_22px]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        <Reveal>
          <p className="font-mulish text-xs tracking-[0.4em] text-[#d6aa55] uppercase">Since 1987 · Connaught Place, New Delhi</p>
          <h1 className="mt-6 font-cormorant text-[clamp(3rem,7vw,6.5rem)] leading-[0.95] font-light text-[#f7efe0]">
            Recipes from the <span className="italic text-[#d6aa55]">royal kitchens</span> of Awadh.
          </h1>
          <p className="mt-6 max-w-md font-mulish leading-relaxed text-[#f7efe0]/65">Dum-cooked biryanis, kebabs that melt on the tongue and gravies simmered through the night, served beneath hand-carved jali.</p>
          <div className="mt-10 flex flex-wrap gap-4 font-mulish text-sm">
            <a href="#reserve" className="bg-[#d6aa55] px-8 py-3.5 font-bold tracking-wider text-[#0e2f33] uppercase hover:bg-[#f7efe0]">Reserve</a>
            <a href="#menu" className="border border-[#d6aa55] px-8 py-3.5 tracking-wider text-[#d6aa55] uppercase hover:bg-[#d6aa55]/10">Menu</a>
          </div>
        </Reveal>
        <Reveal variant="scale" className="relative mx-auto w-full max-w-md">
          <Arch className="absolute -inset-4 border border-[#d6aa55]/50" />
          <div className="relative aspect-[3/4] overflow-hidden rounded-t-[999px] border-4 border-[#d6aa55]">
            <Photo photo={p.s.interior} priority sizes="(min-width:1024px) 40vw, 90vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
          <Float className="absolute -bottom-6 -left-6 hidden rounded-full bg-[#d6aa55] p-6 text-center font-cormorant text-[#0e2f33] sm:block">
            <span className="block text-4xl leading-none">37</span>
            <span className="text-xs tracking-widest uppercase">years</span>
          </Float>
        </Reveal>
      </div>
    </section>
  );
}

function Darbar() {
  return (
    <section id="darbar" className="bg-[#f7efe0] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-6xl text-center">
        <Reveal>
          <p className="font-mulish text-xs tracking-[0.4em] text-[#0e2f33]/60 uppercase">Our court of cooks</p>
          <h2 className="mt-3 font-cormorant text-5xl text-[#0e2f33] md:text-6xl">Three generations of <em>khansamas</em></h2>
        </Reveal>
        <Stagger className="mt-16 grid gap-8 md:grid-cols-3">
          {[
            [p.s.chef, "Ustad Rafiq Qureshi", "Head khansama, dum & kebabs"],
            [p.s.mains, "The tandoor", "Clay ovens fired with charcoal from 4pm"],
            [p.s.drinks, "The sharbat bar", "Rose, kokum and saffron coolers"],
          ].map(([ph, t, d]) => (
            <StaggerItem key={t as string}>
              <div className="relative aspect-[3/4] overflow-hidden rounded-t-[999px] border-2 border-[#d6aa55]">
                <Photo photo={ph as typeof p.hero} sizes="(min-width:768px) 30vw, 90vw" className="object-cover" frameClassName="absolute inset-0" />
              </div>
              <h3 className="mt-5 font-cormorant text-2xl text-[#0e2f33]">{t as string}</h3>
              <p className="font-mulish text-sm text-[#0e2f33]/60">{d as string}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function MenuSection() {
  return (
    <section id="menu" className="bg-[#0e2f33] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-4xl">
        <Reveal className="text-center">
          <h2 className="font-cormorant text-5xl text-[#f7efe0] md:text-6xl">The Darbar menu</h2>
          <div className="mx-auto mt-4 h-px w-24 bg-[#d6aa55]" />
        </Reveal>
        <Tabs
          listClassName="mt-12 flex justify-center gap-2 font-mulish"
          tabClassName="px-5 py-2.5 text-xs tracking-[0.25em] uppercase text-[#f7efe0]/60"
          activeClassName="text-[#0e2f33]!"
          indicatorClassName="bg-[#d6aa55]"
          panelClassName="mt-10"
          tabs={Object.entries(courses).map(([label, items]) => ({
            label,
            content: (
              <ul className="divide-y divide-[#d6aa55]/20">
                {items.map(([n, d, pr]) => (
                  <li key={n} className="flex items-start justify-between gap-6 py-6">
                    <div>
                      <p className="font-cormorant text-2xl text-[#f7efe0]">{n}</p>
                      <p className="font-mulish text-sm text-[#f7efe0]/55">{d}</p>
                    </div>
                    <span className="font-cormorant text-2xl text-[#d6aa55]">{pr}</span>
                  </li>
                ))}
              </ul>
            ),
          }))}
        />
      </div>
    </section>
  );
}

function Thali() {
  return (
    <section id="thali" className="bg-[#f7efe0] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <Reveal variant="clip" className="relative aspect-square overflow-hidden rounded-full border-8 border-[#d6aa55]/60">
          <Photo photo={p.gallery[3]} sizes="(min-width:768px) 45vw, 90vw" className="object-cover" frameClassName="absolute inset-0" />
        </Reveal>
        <Reveal>
          <p className="font-mulish text-xs tracking-[0.4em] text-[#0e2f33]/60 uppercase">Sunday lunch</p>
          <h2 className="mt-3 font-cormorant text-5xl text-[#0e2f33]">The Nawabi thali</h2>
          <p className="mt-5 font-mulish leading-relaxed text-[#0e2f33]/70">Fourteen small bowls on a beaten-brass platter: two kebabs, three curries, dal, raita, biryani, breads and two sweets. Refilled until you wave the khansama away.</p>
          <p className="mt-8 font-cormorant text-4xl text-[#0e2f33]">₹1,850 <span className="font-mulish text-sm text-[#0e2f33]/60">per guest · Sundays 12 – 4pm</span></p>
        </Reveal>
      </div>
    </section>
  );
}

function Reserve() {
  return (
    <section id="reserve" className="relative isolate overflow-hidden bg-[#0e2f33] px-5 py-24 md:px-10">
      <Photo photo={p.about} sizes="100vw" className="object-cover opacity-20" frameClassName="absolute inset-0 -z-10" />
      <div className="mx-auto max-w-2xl border border-[#d6aa55] bg-[#0e2f33]/90 p-8 md:p-12">
        <Reveal className="text-center">
          <Crown className="mx-auto size-6 text-[#d6aa55]" aria-hidden />
          <h2 className="mt-3 font-cormorant text-5xl text-[#f7efe0]">Reserve your seat at court</h2>
          <p className="mt-3 font-mulish text-sm text-[#f7efe0]/60">N-14 Connaught Place, New Delhi · 12 – 3:30pm, 7 – 11:30pm</p>
        </Reveal>
        <ContactForm
          className="mt-10 font-mulish"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "date", label: "Date", type: "date", required: true, half: true },
            { name: "sitting", label: "Sitting", type: "select", options: ["Lunch", "Early dinner (7pm)", "Late dinner (9:30pm)"], required: true, half: true },
            { name: "guests", label: "Guests", type: "number", required: true },
          ]}
          labelClassName="text-xs tracking-[0.2em] text-[#d6aa55] uppercase"
          inputClassName="border-0 border-b border-[#d6aa55]/40 bg-transparent px-0 py-3 text-[#f7efe0] focus:border-[#d6aa55]"
          buttonClassName="w-full bg-[#d6aa55] py-4 font-bold tracking-[0.3em] text-[#0e2f33] uppercase hover:bg-[#f7efe0]"
          submitLabel="Reserve"
          successClassName="text-center text-[#f7efe0]"
          successTitle="Shukriya!"
          successMessage="Your table is held. A confirmation is on its way by SMS."
        />
      </div>
    </section>
  );
}

function Spices() {
  const s = [
    ["Kashmiri chilli", "Colour and gentle warmth in our rogan josh."],
    ["Green cardamom", "Hand-cracked for the biryani and kulfi."],
    ["Saffron", "From Pampore, steeped overnight in warm milk."],
    ["Black stone flower", "The secret earthiness in our Chettinad masala."],
  ];
  return (
    <section id="spices" className="bg-[#0e2f33] px-5 py-24 font-mulish text-[#f7efe0] md:px-10">
      <div className="mx-auto max-w-6xl text-center">
        <p className="text-xs tracking-[0.35em] text-[#d6aa55] uppercase">The spice room</p>
        <h2 className="mt-3 font-cormorant text-5xl text-[#f7efe0] md:text-6xl">Ground fresh every morning</h2>
        <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {s.map(([t, d]) => (
            <StaggerItem key={t} className="rounded-t-full border border-[#d6aa55]/50 px-6 pt-12 pb-8">
              <h3 className="font-cormorant text-2xl text-[#d6aa55]">{t}</h3>
              <p className="mt-3 text-sm text-[#f7efe0]/70">{d}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Events() {
  const e = [
    ["Private dining", "The Durbar room seats 24 under hand-painted ceilings, with a set royal feast."],
    ["Weddings & sangeets", "Full-service catering for 50 to 800 guests, with live tandoor counters."],
    ["Corporate lunches", "Thali boxes delivered warm across the city, 20 boxes minimum."],
  ];
  return (
    <section id="events" className="bg-[#f7efe0] px-5 py-24 font-mulish md:px-10">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs tracking-[0.35em] text-[#d6aa55] uppercase">Celebrate with us</p>
        <h2 className="mt-3 font-cormorant text-5xl text-[#0e2f33] md:text-6xl">Feasts &amp; occasions</h2>
        <div className="mt-12 divide-y divide-[#0e2f33]/15 border-y border-[#0e2f33]/15">
          {e.map(([t, d], i) => (
            <Reveal key={t} variant="left" delay={i * 0.08} className="grid gap-3 py-8 md:grid-cols-[1fr_2fr]">
              <h3 className="font-cormorant text-3xl text-[#0e2f33]">{t}</h3>
              <p className="self-center text-[#0e2f33]/70">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#d6aa55]/30 bg-[#0a2427] px-5 py-12 text-center font-mulish text-xs tracking-[0.2em] text-[#f7efe0]/50 uppercase md:px-10">
      <p className="font-cormorant text-3xl tracking-[0.2em] text-[#d6aa55] normal-case">Masala Darbar</p>
      <p className="mt-4">N-14 Connaught Place · <a href="tel:+911123415566" className="hover:text-[#d6aa55]">+91 11 2341 5566</a></p>
      <p className="mt-2">© 2026 Masala Darbar</p>
    </footer>
  );
}

export default function Restaurant02() {
  return (
    <div className="bg-[#0e2f33]">
      <Header />
      <main>
        <Hero />
        <Darbar />
        <MenuSection />
        <Thali />
        <Spices />
        <Events />
        <Reserve />
      </main>
      <Footer />
    </div>
  );
}
