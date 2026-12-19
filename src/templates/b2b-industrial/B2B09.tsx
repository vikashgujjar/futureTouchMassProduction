import { Truck, CreditCard, Headset, Boxes, Phone } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { BulkCatalog } from "@/templates/widgets";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";

/* Metro Wholesale Supplies — "Catalog Wholesale": white, signal red, dense catalogue table with tier pricing. Work Sans. */

const p = getPhotos("b2b-09");
const links = [
  { label: "Catalogue", href: "#catalogue" },
  { label: "Categories", href: "#categories" },
  { label: "Why Metro", href: "#why" },
  { label: "Open account", href: "#account" },
];

function Header() {
  return (
    <header className="sticky top-0 z-30 bg-white font-work-sans shadow-sm">
      <div className="bg-[#1b1b1b] px-5 py-2 text-center text-xs text-white md:px-10">Free delivery on orders above ₹15,000 in Delhi NCR · 30-day credit for verified businesses</div>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 md:px-10">
        <a href="#top" className="flex items-baseline gap-1 text-2xl font-extrabold text-[#1b1b1b]"><span className="bg-[#d62828] px-2 text-white">METRO</span> wholesale</a>
        <nav aria-label="Primary" className="hidden items-center gap-7 text-sm font-semibold text-[#1b1b1b]/75 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#d62828]">{l.label}</a>)}
          <a href="tel:+911141205500" className="flex items-center gap-1.5 text-[#d62828]"><Phone className="size-4" aria-hidden /> 011 4120 5500</a>
          <a href="#account" className="bg-[#d62828] px-5 py-2.5 text-white hover:bg-[#1b1b1b]">Open account</a>
        </nav>
        <MobileMenu links={links} variant="dropdown" buttonClassName="text-[#1b1b1b]" panelClassName="bg-white text-[#1b1b1b] shadow-lg" linkClassName="text-xl font-bold" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-[#f6f6f6] px-5 py-14 md:px-10">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
        <Reveal>
          <p className="text-sm font-bold tracking-wider text-[#d62828] uppercase">4,000+ SKUs · 1 invoice · next-day delivery</p>
          <h1 className="mt-4 font-work-sans text-[clamp(2.6rem,5.5vw,4.6rem)] leading-[1.02] font-extrabold text-[#1b1b1b]">Everything your business runs on, at wholesale prices.</h1>
          <p className="mt-5 max-w-lg font-work-sans text-lg text-[#1b1b1b]/65">Safety gear, packaging, housekeeping, tools and office supplies for factories, warehouses and offices. Prices drop automatically at 50 and 200 units.</p>
          <div className="mt-8 flex flex-wrap gap-3 font-work-sans font-bold">
            <a href="#catalogue" className="bg-[#d62828] px-7 py-4 text-white hover:bg-[#1b1b1b]">Browse catalogue</a>
            <a href="#account" className="border-2 border-[#1b1b1b] px-7 py-4 text-[#1b1b1b] hover:bg-[#1b1b1b] hover:text-white">Open a credit account</a>
          </div>
        </Reveal>
        <Reveal variant="clip" className="relative aspect-[4/3] overflow-hidden">
          <Photo photo={p.gallery[0]} priority sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          <div className="absolute bottom-0 left-0 bg-[#d62828] px-5 py-3 font-work-sans text-white">
            <p className="text-xs uppercase">Dispatched today</p><p className="text-2xl font-extrabold">1,842 orders</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Categories() {
  const c = [
    [p.team[2], "Safety & PPE", "640 SKUs"],
    [p.gallery[2], "Packaging", "520 SKUs"],
    [p.gallery[5], "Housekeeping", "410 SKUs"],
    [p.gallery[3], "Tools & welding", "1,120 SKUs"],
    [p.s.machinery, "Pipes & fittings", "870 SKUs"],
  ] as const;
  return (
    <section id="categories" className="bg-white px-5 py-16 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-work-sans text-2xl font-extrabold text-[#1b1b1b]">Shop by category</h2></Reveal>
        <Stagger className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {c.map(([ph, t, n]) => (
            <StaggerItem key={t} as="article" className="group border border-[#1b1b1b]/10 font-work-sans hover:border-[#d62828]">
              <div className="relative aspect-square overflow-hidden"><Photo photo={ph} sizes="(min-width:1024px) 19vw, (min-width:640px) 32vw, 48vw" className="object-cover transition duration-500 group-hover:scale-105" frameClassName="absolute inset-0" /></div>
              <div className="flex items-baseline justify-between gap-2 p-3">
                <h3 className="font-bold text-[#1b1b1b]">{t}</h3>
                <span className="text-xs whitespace-nowrap text-[#1b1b1b]/50">{n}</span>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Catalogue() {
  return (
    <section id="catalogue" className="bg-white px-5 pb-24 md:px-10">
      <div className="mx-auto max-w-7xl border-t-4 border-[#d62828] pt-10">
        <Reveal className="mb-8">
          <h2 className="font-work-sans text-4xl font-extrabold text-[#1b1b1b]">Bulk price list</h2>
          <p className="mt-2 text-[#1b1b1b]/60">Live tier pricing, ex-GST. Add items to build a quote. Bestsellers shown; full catalogue on request.</p>
        </Reveal>
        <BulkCatalog />
      </div>
    </section>
  );
}

function Why() {
  const w = [
    [Truck, "Next-day delivery", "Own fleet across Delhi NCR; 3-day shipping pan-India."],
    [CreditCard, "30-day credit", "For GST-registered businesses after a quick KYC."],
    [Boxes, "Consolidated billing", "One monthly invoice across all your sites and cost centres."],
    [Headset, "Dedicated manager", "A named account manager for buyers above ₹2 lakh a month."],
  ] as const;
  return (
    <section id="why" className="bg-[#1b1b1b] px-5 py-20 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {w.map(([Icon, t, d], i) => (
          <Reveal key={t} delay={i * 0.06} className="font-work-sans">
            <span className="grid size-12 place-items-center bg-[#d62828] text-white"><Icon className="size-6" aria-hidden /></span>
            <h3 className="mt-4 text-lg font-bold text-white">{t}</h3>
            <p className="mt-1 text-sm text-white/60">{d}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Account() {
  return (
    <section id="account" className="bg-[#f6f6f6] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-work-sans text-4xl font-extrabold text-[#1b1b1b]">Open a business account</h2>
          <p className="mt-4 text-[#1b1b1b]/65">Unlock credit terms, contract pricing and your own ordering portal. Approval in 24 hours.</p>
          <div className="relative mt-8 aspect-[16/10] overflow-hidden"><Photo photo={p.tall} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
        </Reveal>
        <ContactForm
          className="border-2 border-[#1b1b1b] bg-white p-6 font-work-sans md:p-8"
          fields={[
            { name: "company", label: "Business name", type: "text", required: true, half: true },
            { name: "gstin", label: "GSTIN", type: "text", required: true, half: true, placeholder: "07AAACM1234A1Z5" },
            { name: "name", label: "Contact person", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true },
            { name: "spend", label: "Expected monthly spend", type: "select", options: ["Under ₹50,000", "₹50,000 – ₹2 lakh", "₹2 – 10 lakh", "Above ₹10 lakh"], required: true },
          ]}
          labelClassName="text-sm font-semibold text-[#1b1b1b]"
          inputClassName="border border-[#1b1b1b]/20 bg-white px-3.5 py-2.5 text-[#1b1b1b] focus:border-[#d62828]"
          buttonClassName="w-full bg-[#d62828] py-4 font-bold text-white hover:bg-[#1b1b1b]"
          submitLabel="Apply for account"
          successClassName="text-[#1b1b1b]"
          successTitle="Application received"
          successMessage="Our credit team will verify your GSTIN and activate your account within 24 hours."
        />
      </div>
    </section>
  );
}

function HowToOrder() {
  const s = [
    ["Open an account", "GST number and a 2-minute form. Approved the same day."],
    ["Build your list", "Search the catalogue, see tier prices and add to your quote list."],
    ["Confirm & pay", "Pay online, or use 30-day credit once your account is verified."],
    ["Next-day delivery", "Orders before 4 p.m. dispatch the same evening across the metro."],
  ];
  return (
    <section id="how-to-order" className="bg-white px-5 py-20 font-work-sans md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-work-sans text-2xl font-extrabold text-[#1b1b1b]">How ordering works</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-4">
          {s.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.08} className="border-t-4 border-[#d62828] bg-[#f6f6f6] p-6">
              <p className="text-sm font-extrabold text-[#d62828]">STEP {i + 1}</p>
              <h3 className="mt-2 text-lg font-bold text-[#1b1b1b]">{t}</h3>
              <p className="mt-2 text-sm text-[#1b1b1b]/70">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-white px-5 pb-24 font-work-sans md:px-10">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-work-sans text-2xl font-extrabold text-[#1b1b1b]">Trade account FAQ</h2>
        <Reveal className="mt-6">
          <Accordion
            items={[
              { title: "Who can open a trade account?", content: "Any registered business with a GST number: offices, retailers, restaurants, schools and contractors." },
              { title: "Do you offer credit terms?", content: "Yes, 30-day credit after three months of regular orders, subject to a simple credit check." },
              { title: "Can I return items?", content: "Unopened stock can be returned within 14 days for a full credit note." },
            ]}
            itemClassName="border-b border-[#1b1b1b]/15"
            buttonClassName="py-4 font-bold text-[#1b1b1b]"
            panelClassName="pb-4 text-[#1b1b1b]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#1b1b1b] px-5 py-10 font-work-sans text-sm text-white/50 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-extrabold text-white"><span className="bg-[#d62828] px-1.5">METRO</span> Wholesale Supplies</p>
        <p>Okhla Industrial Area Phase II, New Delhi 110020</p>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function B2B09() {
  return (
    <div className="bg-white">
      <Header />
      <main>
        <Hero />
        <Categories />
        <Catalogue />
        <Why />
        <HowToOrder />
        <Faq />
        <Account />
      </main>
      <Footer />
    </div>
  );
}
