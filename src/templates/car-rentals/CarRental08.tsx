import { Heart, Flower2, Sparkles } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Accordion } from "@/components/ui/Disclosure";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Float } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* Royal Wedding Cars — "Wedding Vintage": ivory, burgundy, ornamental rules, invitation-card layouts. Prata + Lora. */

const p = getPhotos("car-rental-08");
const links = [
  { label: "Collection", href: "#collection" },
  { label: "Packages", href: "#packages" },
  { label: "Questions", href: "#questions" },
  { label: "Enquire", href: "#enquire" },
];

function Ornament({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 text-[#7a1e33] ${className}`} aria-hidden>
      <span className="h-px w-16 bg-[#7a1e33]/40" />
      <Flower2 className="size-4" />
      <span className="h-px w-16 bg-[#7a1e33]/40" />
    </div>
  );
}

function Header() {
  return (
    <header className="bg-[#fbf6ee] font-lora">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-6 md:px-10">
        <nav aria-label="Primary" className="hidden gap-8 text-sm text-[#2e1a1d] italic md:flex">
          {links.slice(0, 2).map((l) => <a key={l.href} href={l.href} className="hover:text-[#7a1e33]">{l.label}</a>)}
        </nav>
        <a href="#top" className="text-center font-prata text-[#2e1a1d]">
          <span className="block text-2xl md:text-3xl">Royal Wedding Cars</span>
          <span className="block font-lora text-[11px] tracking-[0.4em] text-[#7a1e33] uppercase">Est. 1998 · Jaipur</span>
        </a>
        <nav aria-label="Secondary" className="hidden gap-8 text-sm text-[#2e1a1d] italic md:flex">
          {links.slice(2).map((l) => <a key={l.href} href={l.href} className="hover:text-[#7a1e33]">{l.label}</a>)}
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#7a1e33]" panelClassName="bg-[#fbf6ee] text-[#2e1a1d]" linkClassName="font-prata text-4xl" />
      </div>
      <Ornament />
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-[#fbf6ee] px-5 pt-10 pb-24 md:px-10">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[1fr_1.1fr]">
        <Reveal className="text-center md:text-left">
          <p className="font-lora text-sm tracking-[0.3em] text-[#7a1e33] uppercase italic">Your grand arrival</p>
          <h1 className="mt-5 font-prata text-[clamp(2.8rem,6vw,5.2rem)] leading-[1.05] text-[#2e1a1d]">Vintage cars for the day you&apos;ll always remember.</h1>
          <p className="mt-6 font-lora text-lg leading-relaxed text-[#2e1a1d]/70">Hand-restored classics, a uniformed chauffeur, ribbons and fresh florals — from the baraat to the vidaai.</p>
          <a href="#enquire" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#7a1e33] px-8 py-4 font-lora text-[#fbf6ee] hover:bg-[#2e1a1d]">
            <Heart className="size-4 fill-current" aria-hidden /> Check your date
          </a>
        </Reveal>
        <Reveal variant="scale" className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] border-[10px] border-white shadow-[0_30px_70px_rgba(122,30,51,0.18)]">
            <Photo photo={p.hero} priority sizes="(min-width:768px) 50vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
          <Float className="absolute -bottom-4 -left-2 rounded-full border-2 border-[#7a1e33] bg-[#fbf6ee] px-6 py-4 text-center font-prata text-[#7a1e33] md:-left-8">
            <span className="block text-3xl">2,400+</span>
            <span className="font-lora text-xs tracking-widest uppercase">weddings</span>
          </Float>
        </Reveal>
      </div>
    </section>
  );
}

function Collection() {
  const cars = [
    [p.tall, "1967 Ford Mustang", "Candy-apple red · seats 2", "The couple's favourite for photographs."],
    [p.gallery[1], "1966 Mustang Fastback", "Wimbledon white, blue stripes", "For the groom who wants a little drama."],
    [p.gallery[5], "1959 Classic Cruiser", "Ruby red · chrome fins", "Perfect for a sunset vidaai."],
  ] as const;
  return (
    <section id="collection" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center">
          <h2 className="font-prata text-5xl text-[#2e1a1d]">The collection</h2>
          <Ornament className="mt-5" />
        </Reveal>
        <Stagger className="mt-14 grid gap-10 md:grid-cols-3">
          {cars.map(([ph, n, d, q]) => (
            <StaggerItem key={n} className="text-center">
              <div className="relative aspect-[3/4] overflow-hidden rounded-t-[999px] border border-[#7a1e33]/30 p-2">
                <div className="relative h-full overflow-hidden rounded-t-[999px]">
                  <Photo photo={ph} sizes="(min-width:768px) 30vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
                </div>
              </div>
              <h3 className="mt-6 font-prata text-2xl text-[#2e1a1d]">{n}</h3>
              <p className="mt-1 font-lora text-sm text-[#7a1e33]">{d}</p>
              <p className="mt-2 font-lora text-sm text-[#2e1a1d]/60 italic">{q}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Packages() {
  const pk = [
    ["Shagun", "₹35,000", ["One vintage car, 4 hours", "Ribbon & rose décor", "Uniformed chauffeur"]],
    ["Maharaja", "₹85,000", ["Couple car + 2 family cars", "Full fresh-flower décor", "Champagne toast at vidaai", "Photographer stop on route"]],
    ["Rajwada", "₹1,60,000", ["Three-day convoy", "Mehendi, baraat & reception", "Custom décor to your theme", "Dedicated coordinator"]],
  ] as const;
  return (
    <section id="packages" className="bg-[#fbf6ee] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center">
          <h2 className="font-prata text-5xl text-[#2e1a1d]">Ceremony packages</h2>
          <Ornament className="mt-5" />
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {pk.map(([n, pr, items], i) => (
            <Reveal key={n} delay={i * 0.1} className={`relative border p-2 ${i === 1 ? "border-[#7a1e33] md:-translate-y-4" : "border-[#7a1e33]/25"}`}>
              <div className={`h-full border px-7 py-10 text-center ${i === 1 ? "border-[#7a1e33] bg-[#7a1e33] text-[#fbf6ee]" : "border-[#7a1e33]/25 bg-white text-[#2e1a1d]"}`}>
                {i === 1 && <Sparkles className="mx-auto mb-3 size-5" aria-hidden />}
                <h3 className="font-prata text-3xl">{n}</h3>
                <p className={`mt-2 font-lora text-xl italic ${i === 1 ? "text-[#fbf6ee]/85" : "text-[#7a1e33]"}`}>{pr}</p>
                <ul className="mt-8 space-y-3 font-lora text-sm">
                  {items.map((x) => <li key={x} className={`border-b pb-3 ${i === 1 ? "border-white/20" : "border-[#7a1e33]/15"}`}>{x}</li>)}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Questions() {
  return (
    <section id="questions" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <Reveal variant="clip" className="relative aspect-square overflow-hidden rounded-full border-8 border-[#fbf6ee]">
          <Photo photo={p.gallery[3]} sizes="(min-width:768px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
        </Reveal>
        <div>
          <Reveal><h2 className="font-prata text-4xl text-[#2e1a1d]">Before you book</h2></Reveal>
          <Accordion
            className="mt-8 font-lora"
            itemClassName="border-b border-[#7a1e33]/20"
            buttonClassName="py-5 text-left font-prata text-xl text-[#2e1a1d]"
            panelClassName="pb-5 text-[#2e1a1d]/70"
            defaultOpen={0}
            items={[
              { title: "How far ahead should we book?", content: "Wedding season (Nov – Feb) books 6–9 months ahead. Off-season dates are often available within a month." },
              { title: "Do you travel outside Jaipur?", content: "Yes — Udaipur, Jodhpur and Delhi NCR on covered transporters. Transit is charged at cost." },
              { title: "Can the décor match our theme?", content: "Absolutely. Our florist works from your colour palette; Maharaja and Rajwada include custom décor." },
              { title: "What happens if a car breaks down?", content: "A backup classic and mechanic follow every convoy. In 26 years we've never missed an arrival." },
            ]}
          />
        </div>
      </div>
    </section>
  );
}

function Enquire() {
  return (
    <section id="enquire" className="bg-[#7a1e33] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-3xl bg-[#fbf6ee] p-3">
        <div className="border border-[#7a1e33]/40 px-6 py-12 md:px-12">
          <Reveal className="text-center">
            <p className="font-lora text-sm tracking-[0.35em] text-[#7a1e33] uppercase italic">The pleasure of your enquiry</p>
            <h2 className="mt-3 font-prata text-4xl text-[#2e1a1d] md:text-5xl">Is your date available?</h2>
            <Ornament className="mt-5" />
          </Reveal>
          <ContactForm
            className="mt-10 font-lora"
            fields={[
              { name: "names", label: "Couple's names", type: "text", required: true },
              { name: "phone", label: "Phone", type: "tel", required: true, half: true },
              { name: "date", label: "Wedding date", type: "date", required: true, half: true },
              { name: "city", label: "City / venue", type: "text", required: true, half: true },
              { name: "package", label: "Package", type: "select", options: ["Shagun", "Maharaja", "Rajwada", "Not sure yet"], half: true },
              { name: "notes", label: "Your dream arrival", type: "textarea", rows: 3 },
            ]}
            labelClassName="text-sm text-[#7a1e33] italic"
            inputClassName="border-0 border-b border-[#7a1e33]/30 bg-transparent px-0 py-3 text-[#2e1a1d] focus:border-[#7a1e33]"
            buttonClassName="mx-auto block rounded-full bg-[#7a1e33] px-12 py-4 text-[#fbf6ee] hover:bg-[#2e1a1d]"
            submitLabel="Send enquiry"
            successClassName="text-center text-[#2e1a1d]"
            successTitle="Congratulations!"
            successMessage="We'll check your date and call you within a day."
          />
        </div>
      </div>
    </section>
  );
}

function Day() {
  const d = [
    ["9:00", "Car arrives at the bride's home, decorated with fresh flowers"],
    ["11:30", "Baraat procession, with the chauffeur at walking pace"],
    ["16:00", "Couple portraits with the car at your photographer's location"],
    ["21:00", "The vidaai: a grand exit from the venue to your new home"],
  ];
  return (
    <section id="day" className="bg-[#fbf6ee] px-5 py-24 font-lora md:px-10">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-prata text-5xl text-[#2e1a1d]">Your wedding day, by car</h2>
        <ol className="mt-14 space-y-8">
          {d.map(([t, x], i) => (
            <Reveal as="li" key={t} variant="fade" delay={i * 0.08} className="grid grid-cols-[90px_1fr] items-baseline gap-6 border-b border-[#7a1e33]/20 pb-6">
              <span className="font-prata text-2xl text-[#7a1e33]">{t}</span>
              <span className="text-lg text-[#2e1a1d]">{x}</span>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Couples() {
  const q = [
    ["The vintage convertible was the talk of the wedding. Our chauffeur even helped with my lehenga.", "Ishita & Varun"],
    ["Flowers matched our mandap perfectly, and the car arrived 20 minutes early.", "Neha & Kabir"],
  ];
  return (
    <section id="couples" className="bg-white px-5 py-24 font-lora md:px-10">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center font-prata text-5xl text-[#2e1a1d]">With love, from our couples</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {q.map(([t, n], i) => (
            <Reveal key={n} delay={i * 0.12} className="border border-[#7a1e33]/30 p-2">
              <div className="border border-[#7a1e33]/20 p-8 text-center">
                <p className="text-lg text-[#2e1a1d] italic">&ldquo;{t}&rdquo;</p>
                <p className="mt-5 font-prata text-[#7a1e33]">{n}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#2e1a1d] px-5 py-12 text-center font-lora text-sm text-[#fbf6ee]/60 md:px-10">
      <p className="font-prata text-2xl text-[#fbf6ee]">Royal Wedding Cars</p>
      <p className="mt-3">C-Scheme, Jaipur, Rajasthan · <a href="tel:+911412378899" className="hover:text-white">+91 141 237 8899</a></p>
      <p className="mt-2 italic">© 2026 · With love, since 1998</p>
    </footer>
  );
}

export default function CarRental08() {
  return (
    <div className="bg-[#fbf6ee]">
      <Header />
      <main>
        <Hero />
        <Collection />
        <Packages />
        <Day />
        <Couples />
        <Questions />
        <Enquire />
      </main>
      <Footer />
    </div>
  );
}
