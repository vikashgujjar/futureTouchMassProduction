import { Paintbrush, Droplets, Shield, Sparkles } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { SwatchWall } from "@/templates/widgets";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";

/* PaintPerfect — "Colour Swatch": off-white canvas, a living swatch palette, paint-chip cards, Syne + Figtree. */

const p = getPhotos("home-service-09");
const links = [
  { label: "Colours", href: "#colours" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Quote", href: "#quote" },
];
const chips = ["#ef476f", "#ffd166", "#06d6a0", "#118ab2", "#073b4c", "#f78c6b", "#b388eb", "#8ac926"];

function Header() {
  return (
    <header className="bg-[#fbfaf7] font-figtree">
      <div className="flex h-2" aria-hidden>{chips.map((c) => <span key={c} className="flex-1" style={{ background: c }} />)}</div>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-10">
        <a href="#top" className="font-syne text-2xl font-extrabold text-[#1a1a2e]">Paint<span className="text-[#ef476f]">Perfect</span></a>
        <nav aria-label="Primary" className="hidden items-center gap-7 text-sm font-semibold text-[#1a1a2e]/70 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#ef476f]">{l.label}</a>)}
          <a href="#quote" className="rounded-full bg-[#1a1a2e] px-5 py-2.5 text-white hover:bg-[#ef476f]">Free colour consult</a>
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#1a1a2e]" panelClassName="bg-[#fbfaf7] text-[#1a1a2e]" linkClassName="font-syne text-5xl font-extrabold" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-[#fbfaf7] px-5 pt-8 pb-20 md:px-10">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-[1.2fr_1fr] [&>*]:min-w-0">
        <Reveal>
          <h1 className="font-syne text-[clamp(2.6rem,8vw,7rem)] break-words leading-[0.92] font-extrabold text-[#1a1a2e]">
            Your walls,<br />in <span className="bg-gradient-to-r from-[#ef476f] via-[#ffd166] to-[#06d6a0] bg-clip-text text-transparent">any colour</span><br />you dream up.
          </h1>
          <p className="mt-6 max-w-md font-figtree text-lg text-[#1a1a2e]/65">Interior and exterior painting for homes and offices in Kochi — with dust-free sanding, furniture covering and a colour consultant who visits first.</p>
          <a href="#colours" className="mt-8 inline-block rounded-full bg-[#ef476f] px-8 py-4 font-figtree font-bold text-white hover:bg-[#1a1a2e]">Try colours on a wall</a>
        </Reveal>
        <Reveal variant="clip" className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
            <Photo photo={p.tall} priority sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
          <div className="absolute -bottom-5 left-5 flex gap-2">
            {chips.slice(0, 5).map((c, i) => <span key={c} className="size-12 rounded-xl border-4 border-white shadow-md" style={{ background: c, transform: `rotate(${(i - 2) * 6}deg)` }} />)}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Colours() {
  return (
    <section id="colours" className="bg-[#f1eee8] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-12 max-w-2xl">
          <h2 className="font-syne text-5xl font-extrabold text-[#1a1a2e]">Paint the room before we do</h2>
          <p className="mt-3 font-figtree text-[#1a1a2e]/65">Tap a swatch to see it on the wall. Our consultant will bring real samples to test in your light.</p>
        </Reveal>
        <SwatchWall />
      </div>
    </section>
  );
}

function Ticker() {
  return (
    <div className="bg-[#1a1a2e] py-4">
      <Marquee speed={30}>
        {chips.map((c, i) => (
          <span key={c} className="mx-6 flex items-center gap-3 font-syne text-2xl font-extrabold text-white">
            <span className="size-6 rounded-full" style={{ background: c }} />
            {["Interiors", "Exteriors", "Textures", "Waterproofing", "Wood polish", "Wallpaper", "Stencils", "Metal enamel"][i]}
          </span>
        ))}
      </Marquee>
    </div>
  );
}

function Services() {
  const s = [
    [Paintbrush, "Interior painting", "Putty, primer and two coats. Low-VOC, odour-free paints.", "₹22 / sq ft", "#ef476f", p.about],
    [Droplets, "Exterior & waterproofing", "Elastomeric coatings rated for Kerala monsoons.", "₹34 / sq ft", "#118ab2", p.cta],
    [Sparkles, "Textures & accent walls", "Lime plaster, Venetian and stencilled feature walls.", "₹90 / sq ft", "#ffd166", p.gallery[1]],
    [Shield, "Wood & metal finishes", "PU polish for doors, enamel for grilles and gates.", "₹45 / sq ft", "#06d6a0", p.gallery[3]],
  ] as const;
  return (
    <section id="services" className="bg-[#fbfaf7] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-syne text-5xl font-extrabold text-[#1a1a2e]">Services</h2></Reveal>
        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {s.map(([Icon, t, d, pr, c, ph]) => (
            <StaggerItem key={t} as="article" className="overflow-hidden rounded-3xl bg-white shadow-sm">
              <div className="h-3" style={{ background: c }} />
              <div className="relative aspect-[4/3]"><Photo photo={ph} sizes="(min-width:1024px) 24vw, (min-width:640px) 48vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
              <div className="p-6 font-figtree">
                <Icon className="size-6" style={{ color: c }} aria-hidden />
                <h3 className="mt-3 font-syne text-xl font-bold text-[#1a1a2e]">{t}</h3>
                <p className="mt-2 text-sm text-[#1a1a2e]/60">{d}</p>
                <p className="mt-4 font-mono text-sm font-bold text-[#1a1a2e]">{pr}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Process() {
  const s = [
    ["Colour consult", "A consultant visits with 40 sample pots and tests your shortlist on the wall.", "#ef476f"],
    ["Prep & protect", "Furniture moved and wrapped, floors covered, cracks filled and sanded dust-free.", "#ffd166"],
    ["Paint", "Primer plus two finish coats by a trained crew, with a daily supervisor check.", "#06d6a0"],
    ["Clean & inspect", "We clean up, put furniture back and walk the rooms with you before we leave.", "#118ab2"],
  ];
  return (
    <section id="process" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2 [&>*]:min-w-0">
        <div>
          <Reveal><h2 className="font-syne text-4xl font-extrabold break-words text-[#1a1a2e] sm:text-5xl">The PaintPerfect way</h2></Reveal>
          <ol className="mt-10 space-y-5">
            {s.map(([t, d, c], i) => (
              <Reveal as="li" key={t} delay={i * 0.08} className="flex gap-5 font-figtree">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl font-syne text-xl font-extrabold text-[#1a1a2e]" style={{ background: c }}>{i + 1}</span>
                <div><h3 className="font-syne text-xl font-bold text-[#1a1a2e]">{t}</h3><p className="text-[#1a1a2e]/65">{d}</p></div>
              </Reveal>
            ))}
          </ol>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Reveal variant="clip" className="relative aspect-[3/4] overflow-hidden rounded-3xl"><Photo photo={p.hero} sizes="(min-width:1024px) 24vw, 48vw" className="object-cover" frameClassName="absolute inset-0" /></Reveal>
          <Reveal variant="clip" delay={0.1} className="relative mt-12 aspect-[3/4] overflow-hidden rounded-3xl"><Photo photo={p.gallery[2]} sizes="(min-width:1024px) 24vw, 48vw" className="object-cover" frameClassName="absolute inset-0" /></Reveal>
        </div>
      </div>
    </section>
  );
}

function Quote() {
  return (
    <section id="quote" className="bg-[#1a1a2e] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-syne text-5xl font-extrabold text-white">Book a free colour consult</h2>
          <p className="mt-4 font-figtree text-white/70">Fixed quote after the visit. 1-year warranty on interiors, 5 years on exterior waterproofing.</p>
          <div className="mt-8 flex flex-wrap gap-2">{chips.map((c) => <span key={c} className="size-10 rounded-full" style={{ background: c }} />)}</div>
        </Reveal>
        <ContactForm
          className="rounded-3xl bg-[#fbfaf7] p-6 font-figtree md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "job", label: "Job", type: "select", options: ["Full home interior", "A few rooms", "Exterior & waterproofing", "Accent / texture wall", "Office or shop"], required: true, half: true },
            { name: "bhk", label: "Home size", type: "select", options: ["1 BHK", "2 BHK", "3 BHK", "4 BHK+", "Villa"], half: true },
            { name: "colours", label: "Colours you love (from the swatch wall or anywhere)", type: "textarea", rows: 3 },
          ]}
          labelClassName="text-sm font-semibold text-[#1a1a2e]"
          inputClassName="rounded-2xl border-2 border-[#1a1a2e]/10 bg-white px-4 py-3 text-[#1a1a2e] focus:border-[#ef476f]"
          buttonClassName="w-full rounded-full bg-[#ef476f] py-4 font-bold text-white hover:bg-[#1a1a2e]"
          submitLabel="Book consult"
          successClassName="text-[#1a1a2e]"
          successTitle="Colour us excited 🎨"
          successMessage="Your consultant will call to fix a visit within 24 hours."
        />
      </div>
    </section>
  );
}

function Finishes() {
  const f = [
    ["Matte", "Hides wall flaws, perfect for bedrooms.", "₹18 / sq ft", "#ef476f"],
    ["Eggshell", "Soft sheen that wipes clean easily.", "₹22 / sq ft", "#ffd166"],
    ["Satin", "Durable for kitchens and kids' rooms.", "₹26 / sq ft", "#06d6a0"],
    ["Texture", "Hand-trowelled feature walls.", "₹65 / sq ft", "#118ab2"],
  ];
  return (
    <section id="finishes" className="bg-white px-5 py-24 font-figtree md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-syne text-4xl sm:text-5xl font-extrabold text-[#1a1a2e]">Pick your finish</h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {f.map(([t, d, p, c], i) => (
            <Reveal key={t} variant="up" delay={i * 0.08} className="overflow-hidden rounded-2xl border border-[#1a1a2e]/10 bg-white shadow-sm">
              <div className="h-28" style={{ background: c }} />
              <div className="p-5">
                <h3 className="font-syne text-2xl font-extrabold text-[#1a1a2e]">{t}</h3>
                <p className="mt-1 text-sm text-[#1a1a2e]/70">{d}</p>
                <p className="mt-3 text-sm font-semibold text-[#1a1a2e]">{p}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-5 text-sm text-[#1a1a2e]/55">Labour and two coats of premium emulsion, with putty touch-ups. Furniture covering included.</p>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#fbfaf7] px-5 py-24 font-figtree md:px-10">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-syne text-4xl sm:text-5xl font-extrabold text-[#1a1a2e]">Paint questions</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "How long does a 2BHK repaint take?", content: "Four to five days, including masking, putty, primer and two coats." },
              { title: "Is the paint low-odour?", content: "Yes. We use low-VOC emulsions, so most families stay home during the work." },
              { title: "Can I see colours on my wall first?", content: "Our team paints free sample patches of up to three shades before you decide." },
            ]}
            itemClassName="mb-3 rounded-2xl border border-[#1a1a2e]/10 bg-white"
            buttonClassName="px-6 py-5 font-syne font-bold text-[#1a1a2e]"
            panelClassName="px-6 pb-5 text-[#1a1a2e]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#fbfaf7] px-5 py-10 font-figtree text-sm text-[#1a1a2e]/55 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-syne text-xl font-extrabold text-[#1a1a2e]">Paint<span className="text-[#ef476f]">Perfect</span></p>
        <p>MG Road, Ernakulam, Kochi · <a href="tel:+914843005566" className="hover:text-[#ef476f]">0484 300 5566</a></p>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function HomeService09() {
  return (
    <div className="bg-[#fbfaf7]">
      <Header />
      <main>
        <Hero />
        <Colours />
        <Ticker />
        <Services />
        <Process />
        <Finishes />
        <Faq />
        <Quote />
      </main>
      <Footer />
    </div>
  );
}
