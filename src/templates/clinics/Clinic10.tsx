import { Leaf, Feather, Lock, Video } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Accordion } from "@/components/ui/Disclosure";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Float } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* MindSpace Therapy — "Calm Wellbeing": lavender, sage, soft blobs, slow fades, gentle serif. Newsreader + DM Sans. */

const p = getPhotos("clinic-10");
const links = [
  { label: "How we help", href: "#help" },
  { label: "Approach", href: "#approach" },
  { label: "Fees", href: "#fees" },
  { label: "Reach out", href: "#reach" },
];

function Header() {
  return (
    <header className="bg-[#f3f0f8] font-dm-sans">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-6 md:px-10">
        <a href="#top" className="flex items-center gap-2 font-newsreader text-2xl text-[#2d2838] italic">
          <Leaf className="size-5 text-[#7d9b76]" aria-hidden /> MindSpace
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-8 text-sm text-[#2d2838]/70 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#7d9b76]">{l.label}</a>)}
          <a href="#reach" className="rounded-full bg-[#7d9b76] px-5 py-2.5 text-white hover:bg-[#2d2838]">Book a first session</a>
        </nav>
        <MobileMenu links={links} variant="sheet" buttonClassName="text-[#2d2838]" panelClassName="rounded-t-[2rem] bg-[#f3f0f8] text-[#2d2838]" linkClassName="font-newsreader text-4xl italic" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#f3f0f8] px-5 pt-10 pb-28 md:px-10">
      <Float className="absolute -top-20 right-[-10%] size-[420px] rounded-full bg-[#d9d0ea] blur-3xl" duration={9} amplitude={20}><span /></Float>
      <Float className="absolute bottom-0 left-[-8%] size-[320px] rounded-full bg-[#cfe0cb] blur-3xl" duration={11} amplitude={16}><span /></Float>
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-[1.1fr_1fr]">
        <Reveal variant="fade" duration={1.4}>
          <h1 className="font-newsreader text-[clamp(3rem,6.5vw,5.6rem)] leading-[1.02] font-light text-[#2d2838]">
            A gentle place to <em className="text-[#7d9b76]">put things down</em> for a while.
          </h1>
          <p className="mt-6 max-w-md font-dm-sans text-lg leading-relaxed text-[#2d2838]/65">Individual and couples therapy with licensed clinical psychologists — in our Pune studio or online, in English, Hindi and Marathi.</p>
          <a href="#reach" className="mt-10 inline-block rounded-full bg-[#2d2838] px-8 py-4 font-dm-sans text-white hover:bg-[#7d9b76]">Find a time that suits you</a>
        </Reveal>
        <Reveal variant="fade" duration={1.6} delay={0.2} className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[48%_52%_44%_56%/40%_40%_60%_60%]">
            <Photo photo={p.hero} priority sizes="(min-width:768px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Help() {
  const areas = ["Anxiety & overthinking", "Low mood & depression", "Relationships & couples", "Grief and loss", "Burnout & work stress", "Life transitions"];
  return (
    <section id="help" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-2">
        <Reveal variant="fade" duration={1.2}>
          <h2 className="font-newsreader text-5xl font-light text-[#2d2838]">You don&apos;t need a reason that feels <em>big enough.</em></h2>
          <p className="mt-6 font-dm-sans leading-relaxed text-[#2d2838]/65">People come to us for all sorts of things — and sometimes for no single thing at all. Here are some of the places we often start.</p>
          <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-[2rem]">
            <Photo photo={p.gallery[1]} sizes="(min-width:768px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
        </Reveal>
        <Stagger className="flex flex-wrap content-start gap-3">
          {areas.map((a, i) => (
            <StaggerItem key={a} className={`rounded-full px-6 py-4 font-newsreader text-2xl text-[#2d2838] ${i % 2 ? "bg-[#e7eee4]" : "bg-[#ece7f5]"}`}>{a}</StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Approach() {
  return (
    <section id="approach" className="bg-[#e7eee4] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal variant="fade" duration={1.2} className="max-w-2xl">
          <h2 className="font-newsreader text-5xl font-light text-[#2d2838]">How it works</h2>
        </Reveal>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {[
            [Feather, "A free 15-minute call", "Tell us a little about what's going on. We'll match you with the therapist who fits best."],
            [Leaf, "Your first session", "50 minutes, at your pace. You don't have to know where to begin — that's our job."],
            [Lock, "Ongoing, confidential", "Usually weekly to begin with. Everything stays between you and your therapist."],
          ].map(([Icon, t, d], i) => {
            const I = Icon as typeof Leaf;
            return (
              <Reveal key={t as string} variant="fade" duration={1.2} delay={i * 0.15} className="rounded-[2rem] bg-white/70 p-8">
                <I className="size-7 text-[#7d9b76]" aria-hidden />
                <h3 className="mt-6 font-newsreader text-2xl text-[#2d2838]">{t as string}</h3>
                <p className="mt-3 font-dm-sans text-[#2d2838]/65">{d as string}</p>
              </Reveal>
            );
          })}
        </div>
        <Reveal variant="fade" duration={1.4} className="relative mt-14 aspect-[21/9] overflow-hidden rounded-[2rem]">
          <Photo photo={p.gallery[3]} sizes="(min-width:1152px) 1152px, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          <p className="absolute bottom-5 left-5 rounded-full bg-white/85 px-5 py-2 font-dm-sans text-sm text-[#2d2838]">Our therapy room in Aundh — soft light, no clinic smell.</p>
        </Reveal>
      </div>
    </section>
  );
}

function Fees() {
  return (
    <section id="fees" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-2">
        <Reveal variant="fade" duration={1.2}>
          <h2 className="font-newsreader text-5xl font-light text-[#2d2838]">Fees &amp; gentle answers</h2>
          <dl className="mt-10 space-y-4 font-dm-sans">
            {[["Individual session · 50 min", "₹2,200"], ["Couples session · 75 min", "₹3,400"], ["Online session", "₹2,000"], ["Sliding scale (students, NGO staff)", "from ₹900"]].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 border-b border-[#2d2838]/10 pb-4">
                <dt className="text-[#2d2838]/75">{k}</dt>
                <dd className="font-newsreader text-xl text-[#2d2838]">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 flex items-center gap-2 font-dm-sans text-sm text-[#2d2838]/60"><Video className="size-4" aria-hidden /> Online sessions run on an encrypted, no-download video link.</p>
        </Reveal>
        <Accordion
          className="font-dm-sans"
          itemClassName="mb-3 rounded-3xl bg-[#f3f0f8] px-6"
          buttonClassName="py-5 text-left font-newsreader text-xl text-[#2d2838]"
          panelClassName="pb-5 text-[#2d2838]/70"
          items={[
            { title: "Is therapy confidential?", content: "Yes. We only break confidentiality if there's a serious risk to your safety or someone else's — and we'd talk with you first wherever possible." },
            { title: "How many sessions will I need?", content: "It varies. Some people find 6–8 sessions enough; others prefer longer-term work. You can stop whenever you like." },
            { title: "What if my therapist isn't the right fit?", content: "Tell us — no awkwardness. We'll match you with someone else at no extra cost." },
            { title: "Is this a crisis service?", content: "No. If you're in immediate danger, please call 112 or the Tele-MANAS helpline 14416, available 24×7." },
          ]}
        />
      </div>
    </section>
  );
}

function Reach() {
  return (
    <section id="reach" className="bg-[#f3f0f8] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal variant="fade" duration={1.2}>
          <h2 className="font-newsreader text-5xl font-light text-[#2d2838]">Reach out, whenever you&apos;re ready.</h2>
          <p className="mt-4 font-dm-sans text-[#2d2838]/65">Share only what feels comfortable. We reply within one working day.</p>
        </Reveal>
        <ContactForm
          className="mt-12 rounded-[2.5rem] bg-white p-6 text-left font-dm-sans md:p-10"
          fields={[
            { name: "name", label: "First name (or a name you'd like us to use)", type: "text", required: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "phone", label: "Phone (optional)", type: "tel", half: true },
            { name: "format", label: "Preferred format", type: "select", options: ["In person — Aundh, Pune", "Online", "Either is fine"], required: true, half: true },
            { name: "type", label: "Session type", type: "select", options: ["Individual", "Couples", "Not sure"], half: true },
            { name: "note", label: "Anything you'd like us to know (optional)", type: "textarea", rows: 4 },
          ]}
          labelClassName="text-sm text-[#2d2838]/70"
          inputClassName="rounded-2xl border border-[#2d2838]/10 bg-[#f3f0f8]/60 px-4 py-3 text-[#2d2838] focus:border-[#7d9b76]"
          buttonClassName="w-full rounded-full bg-[#7d9b76] py-4 text-white hover:bg-[#2d2838]"
          submitLabel="Send gently"
          successClassName="text-center text-[#2d2838]"
          successTitle="Thank you for reaching out."
          successMessage="That took courage. We'll be in touch within one working day."
        />
      </div>
    </section>
  );
}

function FirstSession() {
  const s = [
    ["Before", "A short form about what's bringing you here. Share only what you're comfortable with."],
    ["During", "Fifty minutes to talk, at your pace. Your therapist listens more than they speak."],
    ["After", "Together you decide whether to continue, how often, and what you'd like to work on."],
  ];
  return (
    <section id="first-session" className="bg-white px-5 py-24 font-dm-sans md:px-10">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center font-newsreader text-5xl font-light text-[#2d2838]">What a first session feels like</h2>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {s.map(([t, d], i) => (
            <Reveal key={t} variant="fade" duration={1.2} delay={i * 0.2} className="rounded-[3rem] bg-[#f3f0f8] p-8 text-center">
              <h3 className="font-newsreader text-3xl text-[#7d9b76] italic">{t}</h3>
              <p className="mt-4 text-[#2d2838]/75">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#e7eee4] px-5 py-24 font-dm-sans md:px-10">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-newsreader text-5xl font-light text-[#2d2838]">Gentle answers</h2>
        <Reveal variant="fade" duration={1.2} className="mt-10">
          <Accordion
            items={[
              { title: "Is what I share confidential?", content: "Yes. Everything stays between you and your therapist, except in the rare case of a serious risk to your safety or someone else's, which we'd discuss with you first." },
              { title: "Online or in person?", content: "Both. Many clients start online and visit the studio when they feel ready." },
              { title: "How do I know therapy is working?", content: "We check in every few sessions about how you're feeling and what's changed. You're always free to pause or switch therapists." },
            ]}
            itemClassName="mb-3 rounded-3xl bg-white/70"
            buttonClassName="px-6 py-5 font-newsreader text-xl text-[#2d2838]"
            panelClassName="px-6 pb-5 text-[#2d2838]/75"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#2d2838] px-5 py-12 font-dm-sans text-sm text-white/55 md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
        <p className="font-newsreader text-2xl text-white italic">MindSpace Therapy</p>
        <p>In crisis? Call Tele-MANAS <a href="tel:14416" className="font-semibold text-[#cfe0cb]">14416</a> (24×7, free)</p>
        <p>© 2026 · Aundh, Pune</p>
      </div>
    </footer>
  );
}

export default function Clinic10() {
  return (
    <div className="bg-[#f3f0f8]">
      <Header />
      <main>
        <Hero />
        <Help />
        <Approach />
        <Fees />
        <FirstSession />
        <Faq />
        <Reach />
      </main>
      <Footer />
    </div>
  );
}
