import { ArrowUpRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { getPhotos } from "@/lib/images";
import { DropCountdown } from "@/templates/widgets";
import { Accordion } from "@/components/ui/Disclosure";

/* Thread & Theory — "Streetwear Drop": brutalist white grid, orange tags, live drop countdown. */

const p = getPhotos("boutique-03");
const links = [
  { label: "Drop 017", href: "#drop" },
  { label: "Archive", href: "#archive" },
  { label: "Raffle", href: "#raffle" },
];

const pieces = [
  { code: "TT-017-01", t: "Boxy tee 'Noise'", pr: "₹2,499", photo: p.gallery[0], tag: "Low stock" },
  { code: "TT-017-02", t: "Distressed denim set", pr: "₹6,999", photo: p.gallery[2], tag: "New" },
  { code: "TT-017-03", t: "Six-panel cap", pr: "₹1,499", photo: p.gallery[3], tag: "New" },
  { code: "TT-017-04", t: "Heavy hoodie, onyx", pr: "₹4,999", photo: p.gallery[5], tag: "Raffle" },
  { code: "TT-017-05", t: "Court sneaker collab", pr: "₹9,499", photo: p.gallery[4], tag: "Raffle" },
  { code: "TT-017-06", t: "Signal red runner", pr: "₹8,999", photo: p.gallery[1], tag: "Low stock" },
];

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b-4 border-[#0a0a0a] bg-white font-space-grotesk">
      <div className="flex items-stretch justify-between">
        <a href="#top" className="flex items-center border-r-4 border-[#0a0a0a] px-5 py-3 font-archivo-black text-xl uppercase">T&amp;T</a>
        <p className="hidden flex-1 items-center px-5 text-sm font-bold uppercase md:flex">Next drop Saturday 18:00 IST — online &amp; Bandra store</p>
        <nav aria-label="Primary" className="hidden md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="flex items-center border-l-4 border-[#0a0a0a] px-6 font-bold uppercase hover:bg-[#ff4d00]">{l.label}</a>
          ))}
        </nav>
        <MobileMenu links={links} variant="dropdown" buttonClassName="mr-4 text-[#0a0a0a]" panelClassName="bg-white text-[#0a0a0a] border-b-4 border-[#0a0a0a]" linkClassName="font-archivo-black text-3xl uppercase" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-white font-space-grotesk text-[#0a0a0a]">
      <div className="grid border-b-4 border-[#0a0a0a] lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-10 p-5 md:p-10 lg:col-span-7 lg:border-r-4 lg:border-[#0a0a0a]">
          <p className="inline-block self-start bg-[#ff4d00] px-3 py-1 text-sm font-bold uppercase">Drop 017 / &ldquo;Signal&rdquo;</p>
          <h1 className="font-archivo-black text-[clamp(3.6rem,11vw,10rem)] leading-[0.82] uppercase">
            Made in
            <br />
            small
            <br />
            batches.
          </h1>
          <div>
            <p className="mb-4 font-bold uppercase">Drops in</p>
            <DropCountdown />
          </div>
        </div>
        <div className="relative min-h-[460px] lg:col-span-5">
          <Photo photo={p.hero} priority sizes="(min-width:1024px) 42vw, 100vw" frameClassName="absolute inset-0" className="grayscale contrast-125" />
          <span className="absolute top-5 right-5 rotate-6 bg-[#ff4d00] px-3 py-2 font-archivo-black text-lg uppercase">200 pcs only</span>
        </div>
      </div>
      <Marquee className="border-b-4 border-[#0a0a0a] bg-[#0a0a0a] py-3 font-archivo-black text-2xl text-white uppercase" speed={20}>
        {["No restocks", "Made in Mumbai", "Raffle for sneakers", "Bandra store + online", "Free shipping over ₹3k"].map((t) => (
          <span key={t} className="mx-6">{t} <span className="text-[#ff4d00]">■</span></span>
        ))}
      </Marquee>
    </section>
  );
}

function Drop() {
  return (
    <section id="drop" className="bg-white font-space-grotesk">
      <h2 className="border-b-4 border-[#0a0a0a] p-5 font-archivo-black text-5xl uppercase md:p-10 md:text-7xl">The pieces</h2>
      <Stagger className="grid sm:grid-cols-2 lg:grid-cols-3">
        {pieces.map((x) => (
          <StaggerItem key={x.code} className="group border-b-4 border-[#0a0a0a] sm:border-r-4 lg:[&:nth-child(3n)]:border-r-0">
            <div className="relative">
              <Photo photo={x.photo} sizes="(min-width:1024px) 33vw, 50vw" frameClassName="aspect-square" className="transition duration-500 group-hover:scale-105" />
              <span className={`absolute top-3 left-3 px-2 py-1 text-xs font-bold uppercase ${x.tag === "Raffle" ? "bg-[#0a0a0a] text-white" : "bg-[#ff4d00]"}`}>{x.tag}</span>
            </div>
            <div className="flex items-end justify-between border-t-4 border-[#0a0a0a] p-4">
              <div>
                <p className="text-xs text-[#0a0a0a]/50">{x.code}</p>
                <h3 className="font-archivo-black text-lg uppercase">{x.t}</h3>
              </div>
              <p className="font-archivo-black text-lg">{x.pr}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}

function Archive() {
  return (
    <section id="archive" className="grid bg-[#0a0a0a] font-space-grotesk text-white md:grid-cols-2">
      <div className="p-5 md:p-10">
        <h2 className="font-archivo-black text-5xl uppercase">Archive</h2>
        <ul className="mt-8 divide-y divide-white/20 border-y border-white/20">
          {[["016", "Static", "Sold out in 4 min"], ["015", "Concrete", "Sold out in 11 min"], ["014", "Monsoon", "Sold out in 9 min"], ["013", "Late Train", "Sold out in 22 min"]].map(([n, t, s]) => (
            <li key={n} className="flex items-center justify-between py-4">
              <span className="font-archivo-black text-2xl">{n} / {t}</span>
              <span className="text-sm text-[#ff4d00]">{s}</span>
            </li>
          ))}
        </ul>
      </div>
      <Reveal variant="clip" className="min-h-[360px]">
        <Photo photo={p.about} sizes="(min-width:768px) 50vw, 100vw" frameClassName="h-full min-h-[360px]" className="grayscale" />
      </Reveal>
    </section>
  );
}

function Raffle() {
  return (
    <section id="raffle" className="bg-[#ff4d00] px-5 py-20 font-space-grotesk md:px-10">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
        <div>
          <h2 className="font-archivo-black text-5xl leading-none uppercase md:text-6xl">Enter the sneaker raffle</h2>
          <p className="mt-4 font-bold">40 pairs. One entry per person. Winners drawn Friday 20:00 and notified by SMS.</p>
          <a href="#drop" className="mt-6 inline-flex items-center gap-2 font-bold uppercase underline">See the pieces <ArrowUpRight className="size-4" aria-hidden /></a>
        </div>
        <ContactForm
          className="border-4 border-[#0a0a0a] bg-white p-6"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Mobile", type: "tel", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true },
            { name: "size", label: "UK size", type: "select", options: ["6", "7", "8", "9", "10", "11"], required: true },
          ]}
          labelClassName="text-xs font-bold uppercase"
          inputClassName="border-4 border-[#0a0a0a] px-3 py-2.5 text-[#0a0a0a]"
          buttonClassName="w-full bg-[#0a0a0a] py-4 font-archivo-black text-white uppercase hover:bg-[#ff4d00] hover:text-[#0a0a0a]"
          submitLabel="Enter raffle"
          successTitle="You're in the draw."
          successMessage="Good luck. Winners get an SMS Friday at 20:00."
        />
      </div>
    </section>
  );
}

function Rules() {
  const r = [
    ["01", "One per person", "Every drop is limited to one pair or piece per account."],
    ["02", "No bots", "Orders from scripts or duplicate addresses are cancelled and refunded."],
    ["03", "15-min cart", "Items sit in your cart for 15 minutes, then go back to the pool."],
    ["04", "No resale", "Resold pieces get the account banned from future raffles."],
  ];
  return (
    <section id="drop-rules" className="bg-white font-space-grotesk text-[#0a0a0a]">
      <h2 className="border-b-4 border-[#0a0a0a] p-5 font-archivo-black text-5xl uppercase md:p-10 md:text-7xl">Drop rules</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4">
        {r.map(([n, t, d], i) => (
          <Reveal key={n} variant="up" delay={i * 0.06} className="border-b-4 border-[#0a0a0a] p-6 sm:border-r-4 md:p-8">
            <span className="bg-[#ff4d00] px-2 py-1 font-archivo-black text-sm text-white">{n}</span>
            <h3 className="mt-5 font-archivo-black text-2xl uppercase">{t}</h3>
            <p className="mt-2 text-[#0a0a0a]/70">{d}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function SizeGuide() {
  const rows = [
    ["S", "96", "68", "Slim fit"],
    ["M", "104", "71", "Relaxed"],
    ["L", "112", "74", "Relaxed"],
    ["XL", "120", "76", "Boxy"],
  ];
  return (
    <section id="sizes" className="bg-[#0a0a0a] px-5 py-20 font-space-grotesk text-white md:px-10">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-archivo-black text-5xl uppercase md:text-6xl">
          Size <span className="text-[#ff4d00]">guide</span>
        </h2>
        <p className="mt-3 text-white/60">Heavyweight 320 GSM hoodies, measured flat in cm. We cut oversized, so size down for a regular fit.</p>
        <Reveal className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[480px] border-4 border-white text-left">
            <thead className="bg-[#ff4d00] font-archivo-black uppercase">
              <tr>
                {["Size", "Chest", "Length", "Fit"].map((h) => (
                  <th key={h} className="border-r-4 border-white p-4 last:border-r-0">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r[0]} className="border-t-4 border-white">
                  {r.map((c, j) => (
                    <td key={j} className="border-r-4 border-white p-4 last:border-r-0">{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-white font-space-grotesk text-[#0a0a0a]">
      <h2 className="border-b-4 border-[#0a0a0a] p-5 font-archivo-black text-5xl uppercase md:p-10 md:text-7xl">FAQ</h2>
      <Reveal className="p-5 md:p-10">
        <Accordion
          items={[
            { title: "When do drops go live?", content: "Every other Saturday at 18:00 IST. Turn on alerts in your account to get a 10-minute warning." },
            { title: "Can I return a drop item?", content: "Exchanges for size within 7 days if unworn with tags. Limited pieces aren't refundable." },
            { title: "Do you restock?", content: "Never. When a drop sells out it goes to the archive for good." },
          ]}
          itemClassName="mb-4 border-4 border-[#0a0a0a]"
          buttonClassName="px-5 py-4 font-archivo-black text-lg uppercase"
          panelClassName="px-5 pb-5 text-[#0a0a0a]/70"
        />
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t-4 border-[#0a0a0a] bg-white font-space-grotesk text-sm font-bold uppercase">
      <div className="grid md:grid-cols-3">
        <p className="border-b-4 border-[#0a0a0a] p-5 md:border-r-4 md:border-b-0">Store: 7 Chapel Road, Bandra West</p>
        <a href="mailto:drops@threadandtheory.in" className="border-b-4 border-[#0a0a0a] p-5 hover:bg-[#ff4d00] md:border-r-4 md:border-b-0">drops@threadandtheory.in</a>
        <p className="p-5">© 2026 Thread &amp; Theory</p>
      </div>
    </footer>
  );
}

export default function Boutique03() {
  return (
    <div className="bg-white text-[#0a0a0a]">
      <Header />
      <main>
        <Hero />
        <Drop />
        <Archive />
        <Rules />
        <SizeGuide />
        <Faq />
        <Raffle />
      </main>
      <Footer />
    </div>
  );
}
