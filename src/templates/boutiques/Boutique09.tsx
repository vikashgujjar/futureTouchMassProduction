import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";

/* Atelier Rue — "Parisian Minimal": white space, navy hairlines, asymmetric lookbook, Italiana + Montserrat. */

const p = getPhotos("boutique-09");
const links = [
  { label: "Lookbook", href: "#lookbook" },
  { label: "Essentials", href: "#essentials" },
  { label: "Maison", href: "#maison" },
  { label: "Contact", href: "#contact" },
];

function Header() {
  return (
    <header className="bg-white font-montserrat">
      <div className="mx-auto flex max-w-7xl items-center justify-between border-b border-[#1c2b4a] px-5 py-6 md:px-10">
        <a href="#top" className="font-italiana text-3xl tracking-[0.15em] text-[#111]">ATELIER RUE</a>
        <nav aria-label="Primary" className="hidden gap-10 text-[11px] tracking-[0.3em] text-[#1c2b4a] uppercase md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="border-b border-transparent pb-1 hover:border-[#1c2b4a]">{l.label}</a>
          ))}
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#1c2b4a]" panelClassName="bg-white text-[#111]" linkClassName="font-italiana text-5xl" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-white px-5 py-16 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-12">
        <div className="flex flex-col justify-between md:col-span-4">
          <p className="font-montserrat text-[11px] tracking-[0.35em] text-[#1c2b4a] uppercase">Automne – Hiver 2026</p>
          <h1 className="my-10 font-italiana text-[clamp(3rem,4.6vw,4.6rem)] leading-[0.95] text-[#111]">L&apos;élégance, sans effort.</h1>
          <p className="max-w-xs font-montserrat text-sm leading-relaxed text-[#111]/60">Parisian essentials, cut in Pune. Trench coats, Breton stripes and the perfect white shirt.</p>
        </div>
        <Reveal variant="clip" className="md:col-span-5">
          <Photo photo={p.hero} priority sizes="(min-width:768px) 42vw, 100vw" frameClassName="aspect-[3/4]" />
        </Reveal>
        <div className="flex flex-col justify-end gap-3 md:col-span-3">
          <Reveal variant="clip" delay={0.1}>
            <Photo photo={p.tall} sizes="25vw" frameClassName="aspect-[3/4]" />
          </Reveal>
          <p className="font-montserrat text-[10px] tracking-[0.3em] text-[#1c2b4a] uppercase">Look 07 — the green shirt</p>
        </div>
      </div>
    </section>
  );
}

function Lookbook() {
  const looks = [
    { ph: p.s.dresses, span: "md:col-span-5", a: "aspect-[4/5]", n: "01", t: "Le t-shirt blanc" },
    { ph: p.gallery[2], span: "md:col-span-4 md:mt-32", a: "aspect-[3/4]", n: "02", t: "Robe fleurie" },
    { ph: p.gallery[1], span: "md:col-span-3 md:mt-12", a: "aspect-[3/4]", n: "03", t: "Chemise camel" },
    { ph: p.gallery[0], span: "md:col-span-4 md:col-start-2", a: "aspect-[3/4]", n: "04", t: "Résille noire" },
    { ph: p.s.menswear, span: "md:col-span-6 md:mt-24", a: "aspect-[4/3]", n: "05", t: "L'homme" },
  ];
  return (
    <section id="lookbook" className="border-t border-[#1c2b4a] bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-italiana text-6xl text-[#111]">Lookbook</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-12">
          {looks.map((l, i) => (
            <Reveal key={l.n} variant="fade" delay={i * 0.06} className={l.span}>
              <Photo photo={l.ph} sizes="(min-width:768px) 40vw, 100vw" frameClassName={l.a} />
              <p className="mt-3 flex justify-between border-t border-[#1c2b4a] pt-2 font-montserrat text-[11px] tracking-[0.25em] text-[#1c2b4a] uppercase">
                <span>{l.n}</span>
                <span>{l.t}</span>
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Essentials() {
  const e = [
    ["Trench « Rive Gauche »", "Cotton gabardine", "₹14,500"],
    ["Marinière", "Breton stripe, heavy jersey", "₹3,900"],
    ["Chemise blanche", "Poplin, mother-of-pearl buttons", "₹5,200"],
    ["Pantalon droit", "Wool crepe, high waist", "₹6,800"],
    ["Ballerines", "Nappa leather, Agra-made", "₹7,400"],
  ];
  return (
    <section id="essentials" className="bg-[#f5f6f9] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-12">
        <h2 className="font-italiana text-6xl text-[#111] md:col-span-4">Les essentiels</h2>
        <ul className="divide-y divide-[#1c2b4a]/30 border-y border-[#1c2b4a] font-montserrat md:col-span-8">
          {e.map(([n, d, pr]) => (
            <li key={n} className="grid grid-cols-12 items-baseline gap-2 py-5">
              <span className="col-span-12 font-italiana text-2xl text-[#111] md:col-span-5">{n}</span>
              <span className="col-span-8 text-xs tracking-wider text-[#111]/55 uppercase md:col-span-5">{d}</span>
              <span className="col-span-4 text-right text-sm text-[#1c2b4a] md:col-span-2">{pr}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Maison() {
  return (
    <section id="maison" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
        <Reveal variant="clip">
          <Photo photo={p.about} sizes="(min-width:768px) 50vw, 100vw" frameClassName="aspect-[4/3]" />
        </Reveal>
        <div className="md:pl-12">
          <p className="font-montserrat text-[11px] tracking-[0.35em] text-[#1c2b4a] uppercase">La maison</p>
          <p className="mt-6 font-italiana text-4xl leading-snug text-[#111]">After a decade in Paris ateliers, Céline D&apos;Mello came home to Koregaon Park to make the clothes she couldn&apos;t find here: quiet, precise, and meant to be worn for twenty years.</p>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="border-t border-[#1c2b4a] bg-white px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-2">
        <div>
          <h2 className="font-italiana text-5xl text-[#111]">Rendez-vous</h2>
          <p className="mt-4 font-montserrat text-sm leading-relaxed text-[#111]/60">Lane 6, Koregaon Park, Pune 411001<br />Mardi – Dimanche, 11h – 20h</p>
        </div>
        <ContactForm
          className="font-montserrat"
          fields={[
            { name: "name", label: "Nom", type: "text", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "message", label: "Message", type: "textarea", rows: 4, required: true },
          ]}
          labelClassName="text-[10px] tracking-[0.3em] text-[#1c2b4a] uppercase"
          inputClassName="border-0 border-b border-[#1c2b4a]/40 bg-transparent px-0 py-3 text-[#111] focus:border-[#1c2b4a]"
          buttonClassName="border border-[#1c2b4a] px-10 py-3.5 text-[11px] tracking-[0.35em] text-[#1c2b4a] uppercase hover:bg-[#1c2b4a] hover:text-white"
          submitLabel="Envoyer"
          successTitle="Merci."
          successMessage="Nous vous répondrons sous 24 heures."
        />
      </div>
    </section>
  );
}

function Saisons() {
  const s = [
    ["Printemps", "Mars", "Trench coats, striped marinières and soft cotton shirts."],
    ["Été", "Juin", "Linen dresses, wide trousers and woven espadrilles."],
    ["Automne", "Septembre", "Camel wool, cashmere knits and the perfect blazer."],
    ["Hiver", "Décembre", "Double-faced coats, merino rollnecks and black tailoring."],
  ];
  return (
    <section id="saisons" className="border-t border-[#1c2b4a] bg-white px-5 py-24 font-montserrat md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-italiana text-6xl text-[#111]">Les saisons</h2>
        <p className="mt-3 max-w-md text-sm text-[#111]/60">Four small collections a year, released on the first of the month.</p>
        <div className="mt-14 grid border-t border-[#1c2b4a] md:grid-cols-4">
          {s.map(([n, m, d], i) => (
            <Reveal key={n} variant="fade" delay={i * 0.1} className="border-b border-[#1c2b4a] py-8 md:border-r md:border-b-0 md:px-6 md:last:border-r-0">
              <p className="text-[10px] tracking-[0.4em] text-[#1c2b4a] uppercase">{m}</p>
              <h3 className="mt-3 font-italiana text-4xl text-[#111]">{n}</h3>
              <p className="mt-3 text-sm text-[#111]/65">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#f5f6f9] px-5 py-24 font-montserrat md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1fr_2fr]">
        <h2 className="font-italiana text-6xl text-[#111]">Questions</h2>
        <Reveal>
          <Accordion
            items={[
              { title: "Do you ship across India?", content: "Yes, free shipping over ₹5,000, delivered in 3–5 working days in a reusable garment bag." },
              { title: "How do your sizes run?", content: "French sizing, true to size. Each product page lists flat measurements in centimetres." },
              { title: "Can I book a private styling?", content: "Our boutique offers one-hour private sessions on weekday mornings, free with any purchase." },
            ]}
            itemClassName="border-b border-[#1c2b4a]/30"
            buttonClassName="py-5 text-sm tracking-[0.15em] text-[#1c2b4a] uppercase"
            panelClassName="pb-5 text-sm text-[#111]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-white px-5 pb-10 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 border-t border-[#1c2b4a] pt-6 font-montserrat text-[10px] tracking-[0.3em] text-[#1c2b4a] uppercase md:flex-row">
        <p className="font-italiana text-xl tracking-[0.15em] text-[#111]">ATELIER RUE</p>
        <a href="mailto:bonjour@atelierrue.in" className="hover:underline">bonjour@atelierrue.in</a>
        <p>© 2026 Atelier Rue · Pune</p>
      </div>
    </footer>
  );
}

export default function Boutique09() {
  return (
    <div className="bg-white">
      <Header />
      <main>
        <Hero />
        <Lookbook />
        <Essentials />
        <Maison />
        <Saisons />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
