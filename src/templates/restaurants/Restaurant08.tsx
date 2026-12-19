import { Anchor, Fish, Waves, Sun } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Parallax } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* Coastal Catch — "Seaside Seafood": sand, navy, rope lines, daily catch board, Playfair Display + DM Sans. */

const p = getPhotos("restaurant-08");
const links = [
  { label: "Today's catch", href: "#catch" },
  { label: "Plates", href: "#plates" },
  { label: "Deck", href: "#deck" },
  { label: "Book", href: "#book" },
];

const catchBoard = [
  ["Pomfret (silver)", "Malvan", "Tawa fry or Goan curry", "₹1,350", "Plenty"],
  ["Tiger prawns", "Ratnagiri", "Butter garlic or koliwada", "₹1,180", "Plenty"],
  ["Lobster", "Vengurla", "Grilled, lime-chilli butter", "₹3,200", "4 left"],
  ["Rock oysters", "Karwar", "Raw, kokum mignonette", "₹180 ea", "Low"],
  ["Kingfish (surmai)", "Malvan", "Rava fry, recheado", "₹980", "Plenty"],
  ["Mud crab", "Alibaug", "Pepper masala", "₹2,400", "2 left"],
];

function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-30 font-dm-sans">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6 md:px-10">
        <a href="#top" className="flex items-center gap-2 font-playfair text-2xl font-bold text-white">
          <Anchor className="size-6" aria-hidden /> Coastal Catch
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-8 text-sm text-white/90 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#f4ede1]">{l.label}</a>)}
          <a href="#book" className="rounded-full bg-[#f4ede1] px-6 py-2.5 font-semibold text-[#123a5a] hover:bg-white">Book a table</a>
        </nav>
        <MobileMenu links={links} variant="drawer" buttonClassName="text-white" panelClassName="bg-[#123a5a] text-[#f4ede1]" linkClassName="font-playfair text-3xl" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[92svh] items-center overflow-hidden bg-[#123a5a] px-5 md:px-10">
      <Parallax offset={90} className="absolute inset-0 -z-10">
        <Photo photo={p.hero} priority sizes="100vw" className="object-cover" frameClassName="absolute inset-0" />
      </Parallax>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0f1d2b]/85 via-[#0f1d2b]/40 to-transparent" />
      <div className="mx-auto w-full max-w-7xl">
        <Reveal className="max-w-2xl">
          <p className="flex items-center gap-2 font-dm-sans text-sm tracking-[0.25em] text-[#f4ede1]/80 uppercase"><Sun className="size-4" aria-hidden /> Off the boats by 6am · Candolim, Goa</p>
          <h1 className="mt-5 font-playfair text-[clamp(3rem,7vw,6.5rem)] leading-[0.98] font-bold text-white">From the Arabian Sea to your plate.</h1>
          <a href="#catch" className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#f4ede1] px-8 py-4 font-dm-sans font-semibold text-[#123a5a] hover:bg-white">
            <Fish className="size-5" aria-hidden /> See today&apos;s catch
          </a>
        </Reveal>
      </div>
      <svg className="absolute inset-x-0 bottom-0 h-16 w-full text-[#f4ede1]" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden>
        <path fill="currentColor" d="M0 40c120 25 240 25 360 0s240-25 360 0 240 25 360 0 240-25 360 0v40H0z" />
      </svg>
    </section>
  );
}

function CatchBoard() {
  return (
    <section id="catch" className="bg-[#f4ede1] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-dm-sans text-sm tracking-[0.25em] text-[#123a5a]/60 uppercase">Updated 6:40am today</p>
            <h2 className="mt-2 font-playfair text-5xl font-bold text-[#0f1d2b] md:text-6xl">The daily catch board</h2>
          </div>
          <p className="max-w-xs font-dm-sans text-sm text-[#0f1d2b]/60">Prices by weight for two. When it&apos;s gone, it&apos;s gone — we never freeze.</p>
        </Reveal>
        <Reveal delay={0.1} className="mt-10 overflow-x-auto rounded-2xl border-4 border-[#123a5a] bg-[#123a5a] p-2">
          <table className="w-full min-w-[640px] font-dm-sans text-sm text-[#f4ede1]">
            <thead>
              <tr className="text-left text-xs tracking-[0.2em] text-[#f4ede1]/60 uppercase">
                <th className="px-4 py-3">Fish</th><th className="px-4">From</th><th className="px-4">How we cook it</th><th className="px-4">Price</th><th className="px-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {catchBoard.map(([f, from, how, pr, st]) => (
                <tr key={f} className="border-t border-dashed border-[#f4ede1]/20">
                  <td className="px-4 py-4 font-playfair text-lg">{f}</td>
                  <td className="px-4 text-[#f4ede1]/70">{from}</td>
                  <td className="px-4 text-[#f4ede1]/70">{how}</td>
                  <td className="px-4 font-semibold">{pr}</td>
                  <td className="px-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${st === "Plenty" ? "bg-[#4fb38a]/20 text-[#7fe0b6]" : "bg-[#f0a54a]/20 text-[#ffc47a]"}`}>{st}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  );
}

function Plates() {
  const plates = [
    [p.gallery[3], "Oysters on ice", "Karwar rock oysters, kokum mignonette"],
    [p.gallery[2], "Tiger prawns", "Butter-garlic or crisp koliwada, your pick"],
    [p.tall, "Whole grilled snapper", "Recheado masala, lime, sea salt"],
    [p.gallery[1], "Fish & lemon", "Line-caught, pan-seared, brown butter"],
  ] as const;
  return (
    <section id="plates" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="text-center font-playfair text-5xl font-bold text-[#0f1d2b]">Plates we&apos;re known for</h2></Reveal>
        <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {plates.map(([ph, t, d], i) => (
            <StaggerItem key={t} className={i % 2 ? "lg:mt-12" : ""}>
              <div className="relative aspect-[3/4] overflow-hidden rounded-t-full">
                <Photo photo={ph} sizes="(min-width:1024px) 24vw, (min-width:640px) 48vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
              </div>
              <h3 className="mt-5 font-playfair text-2xl text-[#0f1d2b]">{t}</h3>
              <p className="mt-1 font-dm-sans text-sm text-[#0f1d2b]/60">{d}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Deck() {
  return (
    <section id="deck" className="bg-[#123a5a] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <Reveal>
          <Waves className="size-8 text-[#f4ede1]/60" aria-hidden />
          <h2 className="mt-4 font-playfair text-5xl font-bold text-[#f4ede1]">Sunset on the deck</h2>
          <p className="mt-5 font-dm-sans leading-relaxed text-[#f4ede1]/75">Forty seats on a teak deck, twenty steps from the waterline. Feni sours, kokum spritzes and a live acoustic set every Friday and Saturday from 6pm.</p>
          <ul className="mt-8 grid grid-cols-2 gap-4 font-dm-sans text-sm text-[#f4ede1]">
            {["Golden hour 6 – 7pm", "Live music Fri & Sat", "Kids welcome till 9pm", "Private deck for 30"].map((x) => (
              <li key={x} className="border-l-2 border-[#f4ede1]/40 pl-3">{x}</li>
            ))}
          </ul>
        </Reveal>
        <Reveal variant="clip" className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
          <Photo photo={p.about} sizes="(min-width:768px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
        </Reveal>
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="bg-[#f4ede1] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <h2 className="font-playfair text-5xl font-bold text-[#0f1d2b]">Book a table by the sea</h2>
          <p className="mt-5 font-dm-sans text-[#0f1d2b]/70">Candolim Beach Road, near Fort Aguada, Goa 403515<br />Open daily, 12pm – 11pm</p>
          <a href="tel:+918322489900" className="mt-6 inline-block font-playfair text-3xl text-[#123a5a] underline decoration-1 underline-offset-8">+91 832 248 9900</a>
        </Reveal>
        <ContactForm
          className="rounded-3xl bg-white p-6 font-dm-sans shadow-lg md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "date", label: "Date", type: "date", required: true, half: true },
            { name: "time", label: "Time", type: "time", required: true, half: true },
            { name: "seating", label: "Seating", type: "select", options: ["Deck (sea view)", "Indoor", "No preference"], required: true, half: true },
            { name: "guests", label: "Guests", type: "number", required: true, half: true },
            { name: "hold", label: "Hold a fish from the board?", type: "textarea", rows: 2 },
          ]}
          labelClassName="text-sm font-medium text-[#0f1d2b]"
          inputClassName="rounded-xl border border-[#0f1d2b]/15 bg-[#f4ede1]/50 px-4 py-3 text-[#0f1d2b] focus:border-[#123a5a]"
          buttonClassName="w-full rounded-full bg-[#123a5a] py-4 font-semibold text-white hover:bg-[#0f1d2b]"
          submitLabel="Book my table"
          successClassName="text-[#0f1d2b]"
          successTitle="See you by the water"
          successMessage="Your table is booked. We'll WhatsApp you a confirmation."
        />
      </div>
    </section>
  );
}

function Tides() {
  const t = [
    ["Sunset seating", "18:30", "The deck faces west: book this one early."],
    ["High tide", "20:10", "Waves come right up to the rope line."],
    ["Low tide", "02:25", "Morning boats leave at first light."],
  ];
  return (
    <section id="tides" className="bg-[#123a5a] px-5 py-24 font-dm-sans text-[#f4ede1] md:px-10">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs tracking-[0.3em] text-[#7fe0b6] uppercase">Today on the water</p>
        <h2 className="mt-2 font-playfair text-5xl font-bold md:text-6xl">Tides &amp; sunset</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {t.map(([n, tm, d], i) => (
            <Reveal key={n} delay={i * 0.1} className="rounded-t-[999px] border border-[#f4ede1]/25 px-8 pt-16 pb-8 text-center">
              <p className="font-playfair text-5xl font-bold text-[#f0a54a]">{tm}</p>
              <h3 className="mt-3 text-lg font-semibold">{n}</h3>
              <p className="mt-2 text-sm text-[#f4ede1]/70">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  const q = [
    ["The pomfret came off a boat that morning, and you could taste it. Sunset on the deck was the cherry on top.", "Neha, Goa"],
    ["Ask for the crab butter-garlic. Messy, glorious, worth every napkin.", "Rahul, Pune"],
    ["The staff told us exactly which fish came in that day. Honest seafood is rare.", "Sana, Mumbai"],
  ];
  return (
    <section id="reviews" className="bg-white px-5 py-24 font-dm-sans md:px-10">
      <div className="mx-auto max-w-6xl">
        <h2 className="mt-2 font-playfair text-5xl font-bold text-[#0f1d2b] md:text-6xl">Washed ashore</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {q.map(([t, n], i) => (
            <Reveal key={n} variant="up" delay={i * 0.1} className="rounded-3xl border-2 border-dashed border-[#123a5a]/30 bg-[#f4ede1] p-7">
              <p className="text-[#f0a54a]">★★★★★</p>
              <p className="mt-3 text-[#0f1d2b]">&ldquo;{t}&rdquo;</p>
              <p className="mt-4 text-sm font-semibold text-[#123a5a]">{n}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0f1d2b] px-5 py-12 font-dm-sans text-sm text-[#f4ede1]/60 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-dashed border-[#f4ede1]/20 pt-8 md:flex-row">
        <p className="flex items-center gap-2 font-playfair text-xl text-[#f4ede1]"><Anchor className="size-5" aria-hidden /> Coastal Catch</p>
        <p>Candolim, Goa · Sustainable catch, no trawler fish</p>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function Restaurant08() {
  return (
    <div className="bg-[#f4ede1]">
      <Header />
      <main>
        <Hero />
        <CatchBoard />
        <Plates />
        <Deck />
        <Tides />
        <Reviews />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
