import { Heart } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Accordion } from "@/components/ui/Disclosure";
import { Reveal } from "@/components/animations/Reveal";
import { Float, SplitWords } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* Vivaah Bridal House — "Bridal Grandeur": blush & gold, Playfair + Josefin Sans, trousseau appointment. */

const p = getPhotos("boutique-04");
const links = [
  { label: "Bridal", href: "#bridal" },
  { label: "Brides", href: "#brides" },
  { label: "The journey", href: "#journey" },
  { label: "Book", href: "#book" },
];

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#b98a4b]/30 bg-[#fbf0ee]/95 font-josefin backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#top" className="font-playfair text-2xl text-[#3b1f22] italic">Vivaah</a>
        <nav aria-label="Primary" className="hidden gap-10 text-xs tracking-[0.3em] text-[#3b1f22]/75 uppercase md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#b98a4b]">{l.label}</a>
          ))}
        </nav>
        <MobileMenu links={links} variant="sheet" buttonClassName="text-[#3b1f22]" panelClassName="bg-[#fbf0ee] text-[#3b1f22]" linkClassName="font-playfair text-3xl italic" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#fbf0ee] px-5 pt-14 pb-24">
      <div className="mx-auto max-w-6xl text-center">
        <p className="font-josefin text-xs tracking-[0.5em] text-[#b98a4b] uppercase">Bridal couture · Hyderabad</p>
        <h1 className="mx-auto mt-6 max-w-4xl font-playfair text-[clamp(2.8rem,7vw,6.4rem)] leading-[1] text-[#3b1f22]">
          <SplitWords text="For the day you'll remember forever." />
        </h1>
      </div>
      <div className="relative mx-auto mt-14 grid max-w-6xl grid-cols-12 items-end gap-4">
        <Reveal variant="up" className="col-span-4">
          <Photo photo={p.tall} sizes="30vw" frameClassName="aspect-[3/4] rounded-t-full" />
        </Reveal>
        <Reveal variant="up" delay={0.1} className="col-span-4">
          <Photo photo={p.hero} priority sizes="35vw" frameClassName="aspect-[3/5] rounded-t-full ring-4 ring-[#b98a4b]/40 ring-offset-4 ring-offset-[#fbf0ee]" />
        </Reveal>
        <Reveal variant="up" delay={0.2} className="col-span-4">
          <Photo photo={p.gallery[3]} sizes="30vw" frameClassName="aspect-[3/4] rounded-t-full" />
        </Reveal>
        <Float className="absolute -top-6 left-1/2 -translate-x-1/2">
          <Heart className="size-8 fill-[#b98a4b] text-[#b98a4b]" aria-hidden />
        </Float>
      </div>
    </section>
  );
}

function Bridal() {
  const c = [
    { t: "Lehengas", d: "Hand-embroidered zardozi, dabka and resham.", from: "from ₹2.8 L", photo: p.s.ethnic },
    { t: "Reception gowns", d: "Tulle, crystal and couture corsetry.", from: "from ₹1.6 L", photo: p.s.dresses },
    { t: "Bridal jewellery", d: "Polki, jadau and temple sets.", from: "from ₹85,000", photo: p.gallery[2] },
  ];
  return (
    <section id="bridal" className="bg-white px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-playfair text-5xl text-[#3b1f22] italic">The bridal house</h2>
        <div className="mx-auto mt-4 h-px w-24 bg-[#b98a4b]" />
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {c.map((x, i) => (
            <Reveal key={x.t} delay={i * 0.12} className="text-center">
              <div className="border border-[#b98a4b]/40 p-3">
                <Photo photo={x.photo} sizes="(min-width:768px) 33vw, 100vw" frameClassName="aspect-[4/5]" />
              </div>
              <h3 className="mt-6 font-playfair text-3xl text-[#3b1f22]">{x.t}</h3>
              <p className="mt-2 font-josefin text-[#3b1f22]/65">{x.d}</p>
              <p className="mt-2 font-josefin text-xs tracking-[0.3em] text-[#b98a4b] uppercase">{x.from}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Brides() {
  return (
    <section id="brides" className="bg-[#3b1f22] px-5 py-24 text-[#fbf0ee]">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <Reveal variant="clip">
          <Photo photo={p.gallery[1]} sizes="(min-width:768px) 50vw, 100vw" frameClassName="aspect-[4/5]" />
        </Reveal>
        <div>
          <p className="font-josefin text-xs tracking-[0.4em] text-[#b98a4b] uppercase">Our brides</p>
          <p className="mt-6 font-playfair text-[clamp(1.6rem,3vw,2.6rem)] leading-snug italic">&ldquo;They listened to every little thing — my nani&apos;s colours, my mother&apos;s jewellery, my own crazy ideas — and made it one lehenga. I cried at the final fitting.&rdquo;</p>
          <p className="mt-6 font-josefin text-sm tracking-widest uppercase">— Sanjana Reddy, married Feb 2026</p>
        </div>
      </div>
    </section>
  );
}

function Journey() {
  return (
    <section id="journey" className="bg-[#fbf0ee] px-5 py-24">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        <div>
          <h2 className="font-playfair text-5xl text-[#3b1f22] italic">Your bridal journey</h2>
          <p className="mt-4 font-josefin text-[#3b1f22]/65">Begin 6–8 months before the wedding for fully custom couture.</p>
          <Reveal variant="clip" className="mt-8">
            <Photo photo={p.gallery[5]} sizes="(min-width:768px) 50vw, 100vw" frameClassName="aspect-[16/10]" />
          </Reveal>
        </div>
        <Accordion
          defaultOpen={0}
          items={[
            { title: "First consultation", meta: "2 hours", content: "Meet your stylist, share your story, and try silhouettes from the trunk collection with mood boards for every function." },
            { title: "Design & swatches", meta: "Week 2", content: "Hand-drawn sketches, fabric swatches and embroidery samples. We finalise colours against your jewellery." },
            { title: "Three fittings", meta: "Months 3–6", content: "Muslin toile, first embroidered fitting and final fitting with dupatta draping." },
            { title: "Trousseau styling", meta: "Optional", content: "Mehendi, sangeet, reception and honeymoon wardrobes coordinated as one story." },
            { title: "Delivery & draping", meta: "Wedding week", content: "Steamed, packed in muslin and delivered — with a draping artist on the morning itself." },
          ]}
          itemClassName="border-b border-[#b98a4b]/30"
          buttonClassName="py-5 text-left font-playfair text-2xl text-[#3b1f22]"
          panelClassName="pb-5 font-josefin text-[#3b1f22]/70"
        />
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="bg-white px-5 py-24">
      <div className="mx-auto max-w-3xl border border-[#b98a4b]/50 p-8 md:p-14">
        <h2 className="text-center font-playfair text-4xl text-[#3b1f22] italic">Book a trousseau appointment</h2>
        <p className="mt-3 text-center font-josefin text-sm text-[#3b1f22]/60">Complimentary · Bring up to three family members</p>
        <ContactForm
          className="mt-10 font-josefin"
          fields={[
            { name: "bride", label: "Bride's name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "wedding", label: "Wedding date", type: "date", required: true, half: true },
            { name: "functions", label: "Functions", type: "select", options: ["Wedding only", "Wedding + reception", "Full trousseau (4+ functions)"], required: true, half: true },
            { name: "budget", label: "Budget for bridal outfit", type: "select", options: ["₹2–4 lakh", "₹4–7 lakh", "₹7–12 lakh", "₹12 lakh+"], required: true },
            { name: "vision", label: "Tell us your vision", type: "textarea", rows: 4 },
          ]}
          labelClassName="text-xs tracking-[0.3em] text-[#3b1f22]/70 uppercase"
          inputClassName="border-0 border-b border-[#b98a4b]/50 bg-transparent px-0 py-3 text-[#3b1f22] focus:border-[#b98a4b]"
          buttonClassName="mx-auto block bg-[#b98a4b] px-12 py-4 text-xs tracking-[0.35em] text-white uppercase hover:bg-[#3b1f22]"
          submitLabel="Request appointment"
          successTitle="Congratulations! 💛"
          successMessage="Your stylist will call within 24 hours to plan your first visit."
        />
      </div>
    </section>
  );
}

function Timeline() {
  const t = [
    ["6 months before", "First consultation, mood board and colour story."],
    ["5 months", "Fabric approval and embroidery sampling."],
    ["3 months", "First fitting on a toile, adjusted to your posture."],
    ["6 weeks", "Second fitting with embroidery in place."],
    ["2 weeks", "Final fitting, dupatta draping and accessories."],
    ["Wedding week", "Steamed, packed and delivered, with a stylist on call."],
  ];
  return (
    <section id="timeline" className="bg-[#fbf0ee] px-5 py-24">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-playfair text-5xl text-[#3b1f22] italic">Your bridal timeline</h2>
        <ol className="relative mt-14 border-l border-[#b98a4b]/60 pl-8">
          {t.map(([w, d], i) => (
            <Reveal as="li" key={w} variant="left" delay={i * 0.07} className="relative pb-10 last:pb-0">
              <span className="absolute top-1.5 -left-[37px] size-3 rounded-full border-2 border-[#b98a4b] bg-[#fbf0ee]" />
              <p className="font-josefin text-sm tracking-[0.25em] text-[#b98a4b] uppercase">{w}</p>
              <p className="mt-2 font-playfair text-xl text-[#3b1f22]">{d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-white px-5 py-24">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-playfair text-5xl text-[#3b1f22] italic">Bridal questions</h2>
        <Reveal className="mt-12">
          <Accordion
            items={[
              { title: "Can my family come to the appointment?", content: "Of course. Our private suite seats up to six, with chai and mithai while you try on." },
              { title: "What's the price range?", content: "Bridal lehengas start at ₹1.2 lakh, and couture pieces are quoted after the design consultation." },
              { title: "Do you do the groom's outfit too?", content: "Yes. We coordinate sherwanis and family outfits to the bride's colour story." },
              { title: "Are alterations included?", content: "All three fittings and any alterations until the wedding day are included." },
            ]}
            itemClassName="border-b border-[#b98a4b]/40"
            buttonClassName="py-5 font-playfair text-xl text-[#3b1f22]"
            panelClassName="pb-5 font-josefin text-[#3b1f22]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#3b1f22] px-5 py-14 text-center font-josefin text-xs tracking-[0.25em] text-[#fbf0ee]/60 uppercase">
      <p className="font-playfair text-5xl tracking-normal text-[#fbf0ee] normal-case italic">Vivaah</p>
      <p className="mt-4">Road No. 10, Banjara Hills, Hyderabad · <a href="tel:+914066554433" className="hover:text-[#b98a4b]">040 6655 4433</a></p>
      <p className="mt-6">© 2026 Vivaah Bridal House</p>
    </footer>
  );
}

export default function Boutique04() {
  return (
    <div className="bg-[#fbf0ee]">
      <Header />
      <main>
        <Hero />
        <Bridal />
        <Brides />
        <Journey />
        <Timeline />
        <Faq />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
