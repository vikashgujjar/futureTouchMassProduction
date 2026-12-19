import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Accordion } from "@/components/ui/Disclosure";
import { Reveal } from "@/components/animations/Reveal";
import { Parallax } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* The Saffron Table — "Tasting Menu Minimal": ivory, hairlines, gold accents, Instrument Serif + Inter Tight. */

const p = getPhotos("restaurant-07");
const links = [
  { label: "Menu", href: "#menu" },
  { label: "Kitchen", href: "#kitchen" },
  { label: "Pairing", href: "#pairing" },
  { label: "Reservations", href: "#reservations" },
];

const courses = [
  ["I", "Kashmiri saffron", "Saffron consommé, morel, toasted walnut"],
  ["II", "Coastal", "Kokum-cured kingfish, coconut, curry leaf ash"],
  ["III", "Garden", "Heirloom carrot, smoked yoghurt, nigella"],
  ["IV", "Clay", "Duck, black lime, jamun glaze, kohlrabi"],
  ["V", "Monsoon", "Rice kheer, jaggery foam, sea salt"],
  ["VI", "Mignardise", "Saffron pâte de fruit, cardamom truffle"],
];

function Header() {
  return (
    <header className="bg-[#faf8f4] font-inter-tight">
      <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto_1fr] items-center px-5 py-8 md:px-10">
        <p className="hidden text-[11px] tracking-[0.3em] text-[#151412]/60 uppercase md:block">Est. 2021 · Mumbai</p>
        <a href="#top" className="col-start-2 font-instrument-serif text-3xl text-[#151412] italic md:text-4xl">The Saffron Table</a>
        <div className="col-start-3 flex justify-end">
          <nav aria-label="Primary" className="hidden gap-6 text-[11px] tracking-[0.3em] text-[#151412] uppercase md:flex">
            {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#b0852c]">{l.label}</a>)}
          </nav>
          <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#151412]" panelClassName="bg-[#faf8f4] text-[#151412]" linkClassName="font-instrument-serif text-5xl italic" />
        </div>
      </div>
      <div className="mx-auto h-px max-w-6xl bg-[#151412]/15" />
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-[#faf8f4] px-5 pt-16 pb-24 text-center md:px-10">
      <Reveal variant="blur">
        <p className="font-inter-tight text-[11px] tracking-[0.4em] text-[#b0852c] uppercase">Six courses · Twenty guests · One sitting</p>
        <h1 className="mx-auto mt-6 max-w-4xl font-instrument-serif text-[clamp(3rem,8vw,7rem)] leading-[0.95] text-[#151412]">
          An evening, told in <em className="text-[#b0852c]">six</em> chapters.
        </h1>
      </Reveal>
      <Reveal variant="clip" delay={0.2} className="relative mx-auto mt-16 aspect-[21/9] max-w-6xl overflow-hidden">
        <Parallax offset={60} className="absolute -inset-y-16 inset-x-0">
          <Photo photo={p.s.mains} priority sizes="(min-width:1152px) 1152px, 100vw" className="object-cover" frameClassName="absolute inset-0" />
        </Parallax>
      </Reveal>
    </section>
  );
}

function Menu() {
  return (
    <section id="menu" className="bg-[#faf8f4] px-5 pb-24 md:px-10">
      <div className="mx-auto max-w-3xl">
        <Reveal className="text-center">
          <p className="font-inter-tight text-[11px] tracking-[0.4em] text-[#151412]/50 uppercase">Winter menu · ₹7,500 per guest</p>
          <h2 className="mt-3 font-instrument-serif text-5xl text-[#151412]">The menu</h2>
        </Reveal>
        <ol className="mt-14 border-t border-[#151412]/15">
          {courses.map(([n, t, d], i) => (
            <Reveal as="li" key={n} delay={i * 0.06} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-[#151412]/15 py-7 md:grid-cols-[4rem_12rem_1fr] md:items-baseline">
              <span className="font-instrument-serif text-2xl text-[#b0852c] italic">{n}</span>
              <span className="font-instrument-serif text-2xl text-[#151412]">{t}</span>
              <span className="col-start-2 font-inter-tight text-sm text-[#151412]/60 md:col-start-3">{d}</span>
            </Reveal>
          ))}
        </ol>
        <p className="mt-6 text-center font-inter-tight text-xs text-[#151412]/50">Vegetarian menu available with 48 hours&apos; notice.</p>
      </div>
    </section>
  );
}

function Kitchen() {
  return (
    <section id="kitchen" className="bg-[#151412] px-5 py-24 text-[#faf8f4] md:px-10">
      <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2">
        <Reveal variant="clip" className="relative aspect-[4/5] overflow-hidden">
          <Photo photo={p.s.chef} sizes="(min-width:768px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
        </Reveal>
        <Reveal>
          <p className="font-inter-tight text-[11px] tracking-[0.4em] text-[#b0852c] uppercase">The kitchen</p>
          <blockquote className="mt-6 font-instrument-serif text-4xl leading-tight md:text-5xl">“I cook the India I remember from train windows — one region per course, nothing wasted.”</blockquote>
          <p className="mt-6 font-inter-tight text-sm text-[#faf8f4]/60">— Chef Meera Iyer, formerly of Gaggan &amp; Indian Accent</p>
          <div className="mt-10 grid grid-cols-3 gap-6 border-t border-[#faf8f4]/15 pt-8 font-inter-tight">
            {[["20", "seats"], ["6", "courses"], ["1", "sitting, 8pm"]].map(([n, l]) => (
              <div key={l}><p className="font-instrument-serif text-4xl text-[#b0852c]">{n}</p><p className="text-xs text-[#faf8f4]/60">{l}</p></div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Pairing() {
  return (
    <section id="pairing" className="bg-[#faf8f4] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-[1fr_1.2fr]">
        <div>
          <Reveal>
            <h2 className="font-instrument-serif text-5xl text-[#151412]">Pairings &amp; questions</h2>
          </Reveal>
          <Reveal variant="clip" delay={0.1} className="relative mt-10 aspect-[4/3] overflow-hidden">
            <Photo photo={p.gallery[4]} sizes="(min-width:768px) 40vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          </Reveal>
        </div>
        <Accordion
          className="font-inter-tight"
          itemClassName="border-b border-[#151412]/15"
          buttonClassName="py-6 text-left font-instrument-serif text-2xl text-[#151412]"
          panelClassName="pb-6 text-sm leading-relaxed text-[#151412]/65"
          defaultOpen={0}
          items={[
            { title: "Wine pairing", meta: "₹4,200", content: "Six pours from small Indian and Old World producers, chosen by our sommelier Rhea Fernandes." },
            { title: "Temperance pairing", meta: "₹2,400", content: "House ferments, cold-pressed juices and tea infusions — as considered as the wine." },
            { title: "Dietary requirements", content: "We adapt for vegetarian, pescatarian, gluten-free and nut allergies. Please tell us when booking." },
            { title: "Dress code & timing", content: "Smart casual. The single sitting begins at 8pm sharp and runs about two and a half hours." },
            { title: "Cancellation", content: "Tickets are refundable up to 72 hours before your date, or transferable to a friend anytime." },
          ]}
        />
      </div>
    </section>
  );
}

function Reservations() {
  return (
    <section id="reservations" className="border-t border-[#151412]/15 bg-[#f3efe6] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-2xl text-center">
        <Reveal>
          <h2 className="font-instrument-serif text-5xl text-[#151412] md:text-6xl">Request a seat</h2>
          <p className="mt-4 font-inter-tight text-sm text-[#151412]/60">Bookings open on the 1st for the following month. Wednesday – Sunday.</p>
        </Reveal>
        <ContactForm
          className="mt-12 text-left font-inter-tight"
          fields={[
            { name: "name", label: "Full name", type: "text", required: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "date", label: "Preferred date", type: "date", required: true, half: true },
            { name: "guests", label: "Guests", type: "select", options: ["1", "2", "3", "4"], required: true, half: true },
            { name: "pairing", label: "Pairing", type: "select", options: ["Wine pairing", "Temperance pairing", "Decide on the night"] },
          ]}
          labelClassName="text-[11px] tracking-[0.3em] text-[#151412]/60 uppercase"
          inputClassName="border-0 border-b border-[#151412]/30 bg-transparent px-0 py-3 text-[#151412] focus:border-[#b0852c]"
          buttonClassName="mx-auto block border border-[#151412] px-12 py-4 text-[11px] tracking-[0.35em] text-[#151412] uppercase hover:bg-[#151412] hover:text-[#faf8f4]"
          submitLabel="Request"
          successClassName="text-center text-[#151412]"
          successTitle="Thank you"
          successMessage="We'll email to confirm your seat and send a payment link."
        />
      </div>
    </section>
  );
}

function Producers() {
  const p = [
    ["Saffron", "Pampore, Kashmir", "Picked by hand in a three-week autumn window."],
    ["Heirloom rice", "Wayanad, Kerala", "Gandhakasala, grown by a farming co-operative."],
    ["Goat cheese", "Kodaikanal hills", "From a two-person dairy, aged for six weeks."],
    ["Sea salt", "Marakkanam", "Raked from pans on the Coromandel coast."],
  ];
  return (
    <section id="producers" className="bg-[#faf8f4] px-5 py-24 font-inter-tight md:px-10">
      <div className="mx-auto max-w-5xl">
        <p className="text-center text-xs tracking-[0.35em] text-[#b0852c] uppercase">Our producers</p>
        <h2 className="mt-3 text-center font-instrument-serif text-5xl text-[#151412]">Where each course begins</h2>
        <div className="mt-14 border-t border-[#151412]/15">
          {p.map(([t, l, d], i) => (
            <Reveal key={t} variant="fade" delay={i * 0.08} className="grid gap-2 border-b border-[#151412]/15 py-6 md:grid-cols-[1fr_1fr_2fr]">
              <h3 className="font-instrument-serif text-2xl text-[#151412]">{t}</h3>
              <p className="text-sm text-[#b0852c]">{l}</p>
              <p className="text-sm text-[#151412]/65">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Notes() {
  const n = [
    ["Duration", "About 2 hours 30 minutes"],
    ["Dietary needs", "Vegetarian menu always available; tell us of allergies when booking"],
    ["Dress", "Smart casual"],
    ["Children", "Guests aged 12 and over"],
  ];
  return (
    <section id="notes" className="bg-[#151412] px-5 py-24 font-inter-tight text-[#faf8f4] md:px-10">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center font-instrument-serif text-5xl">Before you dine</h2>
        <dl className="mt-14 grid gap-x-12 gap-y-8 md:grid-cols-2">
          {n.map(([k, v], i) => (
            <Reveal key={k} delay={i * 0.08} className="border-t border-[#b0852c]/40 pt-5">
              <dt className="text-xs tracking-[0.3em] text-[#b0852c] uppercase">{k}</dt>
              <dd className="mt-2 font-instrument-serif text-xl">{v}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#faf8f4] px-5 py-12 text-center font-inter-tight text-[11px] tracking-[0.3em] text-[#151412]/50 uppercase md:px-10">
      <p className="font-instrument-serif text-2xl tracking-normal text-[#151412] normal-case italic">The Saffron Table</p>
      <p className="mt-4">Khotachiwadi, Girgaon, Mumbai · <a href="mailto:table@saffrontable.in" className="hover:text-[#b0852c]">table@saffrontable.in</a></p>
    </footer>
  );
}

export default function Restaurant07() {
  return (
    <div className="bg-[#faf8f4]">
      <Header />
      <main>
        <Hero />
        <Menu />
        <Kitchen />
        <Pairing />
        <Producers />
        <Notes />
        <Reservations />
      </main>
      <Footer />
    </div>
  );
}
