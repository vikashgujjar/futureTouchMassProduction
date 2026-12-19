import { Gem, Sparkles } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Tabs, Accordion } from "@/components/ui/Disclosure";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Tilt } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* Kala Accessories — "Jewel Box": emerald velvet, gold leaf, Prata + Manrope. */

const p = getPhotos("boutique-07");
const links = [
  { label: "Jewellery", href: "#vault" },
  { label: "Handbags", href: "#vault" },
  { label: "Craft", href: "#craft" },
  { label: "Private viewing", href: "#viewing" },
];
const velvet = "bg-[#0d3b2e] bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.08),transparent_60%)]";
const leaf = "bg-gradient-to-br from-[#b8913f] via-[#f3dc95] to-[#a77f32]";

function Header() {
  return (
    <header className={`${velvet} font-manrope`}>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-6">
        <a href="#top" className="flex items-center gap-2 font-prata text-2xl text-[#f6f0e2]">
          <Gem className="size-5 text-[#e2c275]" aria-hidden /> Kala
        </a>
        <nav aria-label="Primary" className="hidden gap-8 text-xs tracking-[0.3em] text-[#f6f0e2]/70 uppercase md:flex">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="hover:text-[#e2c275]">{l.label}</a>
          ))}
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#e2c275]" panelClassName={`${velvet} text-[#f6f0e2]`} linkClassName="font-prata text-4xl" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className={`${velvet} px-5 pb-24 text-[#f6f0e2]`}>
      <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2">
        <Reveal variant="up">
          <p className="font-manrope text-xs tracking-[0.4em] text-[#e2c275] uppercase">Fine jewellery & leather · Kolkata</p>
          <h1 className="mt-6 font-prata text-[clamp(2.8rem,6vw,5rem)] leading-[1.05]">
            Small things, <span className={`${leaf} bg-clip-text text-transparent`}>kept forever.</span>
          </h1>
          <p className="mt-6 max-w-md font-manrope text-[#f6f0e2]/70">Polki, temple and contemporary gold alongside hand-stitched leather bags — chosen one piece at a time for our Park Street jewel box.</p>
          <a href="#vault" className={`mt-8 inline-block ${leaf} px-8 py-4 font-manrope text-xs font-bold tracking-[0.3em] text-[#0d3b2e] uppercase`}>Open the vault</a>
        </Reveal>
        <div className="relative">
          <div className={`absolute -inset-3 ${leaf} opacity-80`} aria-hidden />
          <Reveal variant="scale" className="relative">
            <Photo photo={p.gallery[0]} priority sizes="(min-width:768px) 50vw, 100vw" frameClassName="aspect-[4/5]" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Piece({ t, pr, photo }: { t: string; pr: string; photo: typeof p.hero }) {
  return (
    <Tilt className="group bg-[#f6f0e2] p-3 shadow-xl">
      <Photo photo={photo} sizes="(min-width:768px) 33vw, 100vw" frameClassName="aspect-square" />
      <div className="flex items-baseline justify-between px-1 pt-4 pb-1">
        <p className="font-prata text-lg text-[#0d3b2e]">{t}</p>
        <p className="font-manrope text-sm text-[#0d3b2e]/60">{pr}</p>
      </div>
    </Tilt>
  );
}

function Vault() {
  return (
    <section id="vault" className="bg-[#f6f0e2] px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-prata text-5xl text-[#0d3b2e]">The vault</h2>
        <Tabs
          listClassName="mt-10 mb-12 justify-center gap-2"
          tabClassName="px-6 py-2.5 font-manrope text-xs tracking-[0.3em] text-[#0d3b2e] uppercase"
          activeClassName="text-[#f6f0e2]!"
          indicatorClassName="bg-[#0d3b2e]"
          tabs={[
            {
              label: "Jewellery",
              content: (
                <div className="grid gap-6 md:grid-cols-3">
                  <Piece t="Ruby solitaire ring" pr="₹1,12,000" photo={p.gallery[3]} />
                  <Piece t="Sapphire drops" pr="₹68,500" photo={p.gallery[5]} />
                  <Piece t="Gold hoop trio" pr="₹42,000" photo={p.gallery[2]} />
                </div>
              ),
            },
            {
              label: "Handbags",
              content: (
                <div className="grid gap-6 md:grid-cols-3">
                  <Piece t="Quilted chain bag" pr="₹34,000" photo={p.gallery[1]} />
                  <Piece t="Tan doctor bag" pr="₹28,500" photo={p.gallery[4]} />
                  <Piece t="Gold-clasp clutch" pr="₹19,800" photo={p.s.accessories} />
                </div>
              ),
            },
          ]}
        />
      </div>
    </section>
  );
}

function Craft() {
  return (
    <section id="craft" className={`${velvet} px-5 py-24 text-[#f6f0e2]`}>
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <Reveal variant="clip">
          <Photo photo={p.tall} sizes="(min-width:768px) 50vw, 100vw" frameClassName="aspect-[4/5]" />
        </Reveal>
        <div>
          <Sparkles className="size-8 text-[#e2c275]" aria-hidden />
          <h2 className="mt-6 font-prata text-4xl">Hallmarked. Certified. Explained.</h2>
          <p className="mt-6 font-manrope leading-relaxed text-[#f6f0e2]/75">Every stone comes with an IGI or GIA certificate and every gold piece is BIS-hallmarked. We&apos;ll sit with you under the loupe and explain exactly what you&apos;re buying — cut, clarity, carat and karat.</p>
          <ul className="mt-8 grid grid-cols-2 gap-4 font-manrope text-sm">
            {["BIS 916 & 750 hallmark", "IGI / GIA certified", "Lifetime cleaning", "80% buy-back value"].map((x) => (
              <li key={x} className="border-l-2 border-[#e2c275] pl-3">{x}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Viewing() {
  return (
    <section id="viewing" className="bg-[#f6f0e2] px-5 py-24">
      <div className={`mx-auto max-w-3xl ${leaf} p-1`}>
        <div className="bg-[#f6f0e2] p-8 md:p-12">
          <h2 className="text-center font-prata text-4xl text-[#0d3b2e]">Private viewing</h2>
          <p className="mt-3 text-center font-manrope text-sm text-[#0d3b2e]/60">One-to-one in our salon, with champagne or chai.</p>
          <ContactForm
            className="mt-10 font-manrope"
            fields={[
              { name: "name", label: "Name", type: "text", required: true, half: true },
              { name: "phone", label: "Phone", type: "tel", required: true, half: true },
              { name: "interest", label: "Interested in", type: "select", options: ["Engagement & bridal", "Everyday gold", "Handbags", "Gifting"], required: true, half: true },
              { name: "date", label: "Preferred date", type: "date", required: true, half: true },
            ]}
            labelClassName="text-xs tracking-[0.3em] text-[#0d3b2e]/70 uppercase"
            inputClassName="border border-[#0d3b2e]/20 bg-white px-4 py-3 text-[#0d3b2e] focus:border-[#0d3b2e]"
            buttonClassName="w-full bg-[#0d3b2e] py-4 text-xs font-bold tracking-[0.35em] text-[#e2c275] uppercase"
            submitLabel="Reserve viewing"
            successTitle="Your viewing is reserved ✨"
            successMessage="We'll curate a tray before you arrive."
          />
        </div>
      </div>
    </section>
  );
}

function Gifting() {
  const g = [
    ["Engagement", "Solitaires and bands, sized after the proposal for free."],
    ["Anniversary", "Eternity rings and pendants engraved with your date."],
    ["For her", "Everyday gold studs, chains and tennis bracelets."],
    ["For him", "Cufflinks, signet rings and leather card holders."],
  ];
  return (
    <section id="gifting" className="bg-[#0d3b2e] px-5 py-24 font-manrope text-[#f6f0e2]">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-prata text-5xl text-[#e2c275]">The gift guide</h2>
        <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {g.map(([t, d]) => (
            <StaggerItem key={t} className="rounded-t-full border border-[#e2c275]/50 px-6 pt-14 pb-8 text-center">
              <h3 className="font-prata text-2xl text-[#f3dc95]">{t}</h3>
              <p className="mt-3 text-sm text-[#f6f0e2]/75">{d}</p>
            </StaggerItem>
          ))}
        </Stagger>
        <p className="mt-10 text-center text-sm text-[#f6f0e2]/60">Every gift arrives in our emerald box with a handwritten card.</p>
      </div>
    </section>
  );
}

function Care() {
  const c = [
    ["Last on, first off", "Put jewellery on after perfume and lotion, and take it off before bed."],
    ["Store apart", "Keep each piece in its own pouch so stones don't scratch gold."],
    ["Annual check", "Bring pieces in once a year for a free clean and prong check."],
  ];
  return (
    <section id="care" className="bg-[#f6f0e2] px-5 py-24 font-manrope">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-prata text-5xl text-[#0d3b2e]">Caring for your pieces</h2>
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {c.map(([t, d], i) => (
            <Reveal key={t} variant="up" delay={i * 0.1} className="text-center">
              <div className="mx-auto h-px w-16 bg-[#b8913f]" />
              <h3 className="mt-6 font-prata text-2xl text-[#0d3b2e]">{t}</h3>
              <p className="mt-3 text-[#0d3b2e]/70">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#0d3b2e] px-5 py-24 font-manrope text-[#f6f0e2]">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-prata text-5xl text-[#e2c275]">Questions</h2>
        <Reveal className="mt-12">
          <Accordion
            items={[
              { title: "Is your gold hallmarked?", content: "Every gold piece carries a BIS hallmark with purity and a unique ID you can check online." },
              { title: "Can I exchange or resize?", content: "Free resizing within 60 days, and lifetime exchange at the current gold rate." },
              { title: "Do diamonds come certified?", content: "Diamonds over 0.3 carat come with an independent lab certificate." },
            ]}
            itemClassName="border-b border-[#e2c275]/30"
            buttonClassName="py-5 font-prata text-xl text-[#f3dc95]"
            panelClassName="pb-5 text-[#f6f0e2]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className={`${velvet} px-5 py-12 text-center font-manrope text-xs tracking-[0.25em] text-[#f6f0e2]/60 uppercase`}>
      <p className={`font-prata text-5xl tracking-normal normal-case ${leaf} bg-clip-text text-transparent`}>Kala</p>
      <p className="mt-4">22 Park Street, Kolkata 700016 · <a href="tel:+913340112233" className="hover:text-[#e2c275]">033 4011 2233</a></p>
      <p className="mt-6">© 2026 Kala Accessories</p>
    </footer>
  );
}

export default function Boutique07() {
  return (
    <div className="bg-[#0d3b2e]">
      <Header />
      <main>
        <Hero />
        <Vault />
        <Craft />
        <Gifting />
        <Care />
        <Faq />
        <Viewing />
      </main>
      <Footer />
    </div>
  );
}
