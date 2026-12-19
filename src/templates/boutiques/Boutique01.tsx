import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { Parallax } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";

/* Noor Couture — "Haute Editorial": a magazine-cover homepage, Bodoni masthead, cover lines. */

const p = getPhotos("boutique-01");
const links = [
  { label: "Collection", href: "#collection" },
  { label: "Atelier", href: "#atelier" },
  { label: "Lookbook", href: "#lookbook" },
  { label: "Appointments", href: "#appointments" },
];

function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-40 font-jakarta">
      <div className="flex items-center justify-between px-5 py-4 text-[10px] tracking-[0.35em] text-[#f6f2ea] uppercase md:px-10">
        <span>Issue Nº 14 · Winter 2026</span>
        <nav aria-label="Primary" className="hidden gap-8 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#d9c1a0]">{l.label}</a>
          ))}
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#f6f2ea]" panelClassName="bg-[#141414] text-[#f6f2ea]" linkClassName="font-bodoni text-5xl italic" />
      </div>
    </header>
  );
}

function Cover() {
  return (
    <section id="top" className="relative h-svh min-h-[720px] overflow-hidden bg-[#141414] text-[#f6f2ea]">
      <Parallax offset={60} className="absolute inset-0">
        <Photo photo={p.hero} priority sizes="100vw" frameClassName="absolute inset-0" className="opacity-85" />
      </Parallax>
      <div className="absolute inset-0 bg-gradient-to-b from-[#141414]/60 via-transparent to-[#141414]/80" />
      <a href="#top" className="absolute inset-x-0 top-10 text-center font-bodoni text-[clamp(4.5rem,19vw,18rem)] leading-none font-bold tracking-tight">NOOR</a>
      <div className="absolute bottom-10 left-5 max-w-xs md:left-10">
        <Reveal variant="left">
          <p className="font-jakarta text-[10px] tracking-[0.35em] text-[#d9c1a0] uppercase">The cover story</p>
          <p className="mt-2 font-bodoni text-3xl leading-tight italic md:text-4xl">Couture, quietly. The winter collection in 31 looks.</p>
        </Reveal>
      </div>
      <ul className="absolute right-5 bottom-10 hidden max-w-[16rem] space-y-5 text-right font-jakarta md:right-10 md:block">
        {[
          ["p. 12", "Hand-embroidered in Lucknow: inside the chikankari studio"],
          ["p. 28", "The new bridal — ivory, not red"],
          ["p. 44", "Five pieces to own forever"],
        ].map(([pg, t]) => (
          <li key={pg}>
            <span className="text-[10px] tracking-[0.35em] text-[#d9c1a0] uppercase">{pg}</span>
            <p className="text-sm leading-snug">{t}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Collection() {
  const looks = [
    { n: "Look 04", t: "Silk column gown, onyx", pr: "₹1,85,000", photo: p.s.dresses },
    { n: "Look 11", t: "Hand-beaded bridal lehenga", pr: "₹6,40,000", photo: p.s.bridal },
    { n: "Look 19", t: "Velvet anarkali, garnet", pr: "₹2,20,000", photo: p.s.ethnic },
  ];
  return (
    <section id="collection" className="bg-[#f6f2ea] px-5 py-24 md:px-10">
      <div className="flex items-end justify-between border-b border-[#141414] pb-4">
        <h2 className="font-bodoni text-5xl text-[#141414] italic md:text-7xl">The Collection</h2>
        <p className="hidden font-jakarta text-xs tracking-[0.3em] text-[#9b7b56] uppercase md:block">Winter · 31 looks</p>
      </div>
      <div className="mt-12 grid gap-10 md:grid-cols-3">
        {looks.map((l, i) => (
          <Reveal key={l.n} as="article" delay={i * 0.12} className={i === 1 ? "md:mt-24" : ""}>
            <Photo photo={l.photo} sizes="(min-width:768px) 33vw, 100vw" frameClassName="aspect-[3/4]" />
            <p className="mt-4 font-jakarta text-[10px] tracking-[0.35em] text-[#9b7b56] uppercase">{l.n}</p>
            <h3 className="mt-1 font-bodoni text-2xl text-[#141414]">{l.t}</h3>
            <p className="font-jakarta text-sm text-[#141414]/60">{l.pr}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Atelier() {
  return (
    <section id="atelier" className="bg-[#141414] px-5 py-28 text-[#f6f2ea] md:px-10">
      <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <Reveal variant="clip">
            <Photo photo={p.tall} sizes="(min-width:768px) 40vw, 100vw" frameClassName="aspect-[3/4]" />
          </Reveal>
        </div>
        <div className="flex flex-col justify-center md:col-span-7">
          <p className="font-jakarta text-[10px] tracking-[0.35em] text-[#d9c1a0] uppercase">From the editor</p>
          <p className="mt-6 font-bodoni text-[clamp(1.8rem,3.2vw,2.8rem)] leading-snug first-letter:float-left first-letter:mr-3 first-letter:text-8xl first-letter:leading-[0.8] first-letter:text-[#9b7b56]">
            Every Noor piece passes through eleven pairs of hands — pattern master, cutter, karigars, finisher — before it reaches yours. We make fewer than four hundred garments a year, and we know each one by name.
          </p>
          <p className="mt-8 font-jakarta text-sm text-[#f6f2ea]/60">— Noor Siddiqui, founder &amp; creative director</p>
        </div>
      </div>
    </section>
  );
}

function Lookbook() {
  return (
    <section id="lookbook" className="bg-[#f6f2ea] px-5 py-24 md:px-10">
      <h2 className="text-center font-bodoni text-[clamp(3rem,10vw,9rem)] leading-none text-[#141414]">Lookbook</h2>
      <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4">
        {[p.s.jewelry, p.s.menswear, p.gallery[2], p.about].map((ph, i) => (
          <Reveal key={ph.id || i} variant="clip" delay={i * 0.08} className={i % 2 ? "md:mt-16" : ""}>
            <Photo photo={ph} sizes="(min-width:768px) 25vw, 50vw" frameClassName="aspect-[3/4]" />
            <p className="mt-2 font-jakarta text-[10px] tracking-[0.3em] text-[#141414]/60 uppercase">Plate {String(i + 1).padStart(2, "0")}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Appointments() {
  return (
    <section id="appointments" className="border-t border-[#141414] bg-[#f6f2ea] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-2">
        <div>
          <h2 className="font-bodoni text-5xl text-[#141414] italic">By appointment</h2>
          <p className="mt-6 font-jakarta text-[#141414]/70">Private fittings at our Lodhi Colony salon, or at home in Delhi NCR. Bridal consultations last two hours, with tea.</p>
          <p className="mt-8 font-jakarta text-xs tracking-[0.3em] text-[#9b7b56] uppercase">Tuesday – Sunday · 11am – 7pm</p>
        </div>
        <ContactForm
          className="font-jakarta"
          fields={[
            { name: "name", label: "Name", type: "text", required: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "occasion", label: "Occasion", type: "select", options: ["Bridal", "Trousseau", "Evening & occasion", "Private shopping"], required: true, half: true },
            { name: "date", label: "Preferred date", type: "date", required: true, half: true },
          ]}
          labelClassName="text-[10px] tracking-[0.3em] text-[#141414]/60 uppercase"
          inputClassName="border-0 border-b border-[#141414]/30 bg-transparent px-0 py-3 text-[#141414] focus:border-[#141414]"
          buttonClassName="bg-[#141414] px-10 py-4 text-[11px] tracking-[0.35em] text-[#f6f2ea] uppercase hover:bg-[#9b7b56]"
          submitLabel="Request appointment"
          successTitle="Thank you."
          successMessage="Our client advisor will confirm your fitting within the day."
        />
      </div>
    </section>
  );
}

function Contents() {
  const c = [
    ["p. 12", "The Sapphire Lehenga", "Hand-dyed raw silk with zardozi worked over 900 hours."],
    ["p. 28", "Ivory, reconsidered", "Seven pieces for the bride who skips red."],
    ["p. 41", "In the atelier", "Meet the master cutter who drafts every pattern by hand."],
    ["p. 56", "The fitting diaries", "Three brides, three fittings, one perfect drape."],
  ];
  return (
    <section id="contents" className="bg-[#141414] px-5 py-28 text-[#f6f2ea] md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1fr_2fr]">
        <div>
          <p className="font-jakarta text-xs tracking-[0.4em] text-[#d9c1a0] uppercase">In this issue</p>
          <h2 className="mt-4 font-bodoni text-5xl italic md:text-7xl">Contents</h2>
        </div>
        <div className="divide-y divide-[#f6f2ea]/15 border-y border-[#f6f2ea]/15">
          {c.map(([pg, t, d], i) => (
            <Reveal key={t} variant="fade" delay={i * 0.08} className="grid grid-cols-[70px_1fr] gap-6 py-7">
              <span className="font-jakarta text-sm text-[#d9c1a0]">{pg}</span>
              <div>
                <h3 className="font-bodoni text-3xl italic">{t}</h3>
                <p className="mt-2 font-jakarta text-sm text-[#f6f2ea]/65">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#f6f2ea] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-center font-bodoni text-5xl text-[#141414] italic md:text-7xl">Couture questions</h2>
        <Reveal className="mt-12">
          <Accordion
            items={[
              { title: "How far ahead should I order?", content: "Bridal couture takes 12 to 16 weeks with three fittings. For festive wear, six weeks is usually enough." },
              { title: "Can you design from my reference?", content: "Yes. Bring images, fabric swatches or a family heirloom, and our designer sketches a piece that is entirely yours." },
              { title: "Do you ship abroad?", content: "We ship insured to the UK, US, UAE and Singapore, with a virtual final fitting by video." },
              { title: "What does a consultation cost?", content: "The first 60-minute consultation is complimentary and adjusted against your order." },
            ]}
            itemClassName="border-b border-[#141414]/20"
            buttonClassName="py-5 font-bodoni text-2xl text-[#141414] italic"
            panelClassName="pb-5 font-jakarta text-[#141414]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#141414] px-5 pt-16 pb-8 font-jakarta text-xs tracking-[0.2em] text-[#f6f2ea]/55 uppercase md:px-10">
      <p className="font-bodoni text-[clamp(3rem,16vw,14rem)] leading-none font-bold tracking-tight text-[#f6f2ea] normal-case">Noor</p>
      <div className="mt-8 flex flex-col justify-between gap-4 border-t border-[#f6f2ea]/15 pt-6 md:flex-row">
        <p>18 Lodhi Colony Market, New Delhi 110003</p>
        <a href="mailto:atelier@noorcouture.in" className="hover:text-[#d9c1a0]">atelier@noorcouture.in</a>
        <p>© 2026 Noor Couture</p>
      </div>
    </footer>
  );
}

export default function Boutique01() {
  return (
    <div className="bg-[#f6f2ea]">
      <Header />
      <main>
        <Cover />
        <Collection />
        <Atelier />
        <Lookbook />
        <Contents />
        <Faq />
        <Appointments />
      </main>
      <Footer />
    </div>
  );
}
