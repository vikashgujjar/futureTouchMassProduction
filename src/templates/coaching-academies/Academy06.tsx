import { ShieldCheck, Camera, Apple, Bus, Star } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Float } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";

/* Little Einsteins — "Kids Playful": primary colours, blobs, chunky rounded cards, bouncy floats. Fredoka + Nunito. */

const p = getPhotos("academy-06");
const links = [
  { label: "Programmes", href: "#programmes" },
  { label: "A day here", href: "#day" },
  { label: "Safety", href: "#safety" },
  { label: "Admissions", href: "#admissions" },
];

const programmes = [
  ["Playgroup", "1.5 – 3 yrs", "Sensory play, music and first friendships. 3 hrs a day.", "#ff4f5e", p.gallery[1]],
  ["Nursery & KG", "3 – 6 yrs", "Phonics, numbers and Montessori materials, at their own pace.", "#ffb703", p.hero],
  ["After-school club", "6 – 10 yrs", "Homework help, STEM tinkering, art and outdoor games.", "#219ebc", p.s.art],
] as const;

function Header() {
  return (
    <header className="bg-[#fffdf5] font-nunito">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 md:px-8">
        <a href="#top" className="flex items-center gap-2 font-fredoka text-2xl font-semibold text-[#1d2b53]">
          <span className="flex -space-x-1.5" aria-hidden><span className="size-5 rounded-full bg-[#ff4f5e]" /><span className="size-5 rounded-full bg-[#ffb703]" /><span className="size-5 rounded-full bg-[#219ebc]" /></span>
          Little Einsteins
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-6 font-bold text-[#1d2b53]/75 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#ff4f5e]">{l.label}</a>)}
          <a href="#admissions" className="rounded-full bg-[#ff4f5e] px-6 py-3 text-white shadow-[0_5px_0_#c73845] hover:translate-y-0.5 hover:shadow-[0_3px_0_#c73845]">Book a visit</a>
        </nav>
        <MobileMenu links={links} variant="sheet" buttonClassName="text-[#1d2b53]" panelClassName="rounded-t-[2.5rem] bg-[#fffdf5] text-[#1d2b53]" linkClassName="font-fredoka text-4xl" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#fffdf5] px-5 pt-8 pb-24 md:px-8">
      <Float className="absolute top-16 left-[8%] size-10 rounded-full bg-[#ffb703]" amplitude={14}><span /></Float>
      <Float className="absolute top-40 right-[6%] size-8 rotate-12 rounded-lg bg-[#219ebc]" amplitude={18} duration={5}><span /></Float>
      <Float className="absolute bottom-16 left-[45%] size-6 rounded-full bg-[#ff4f5e]" amplitude={10} duration={4}><span /></Float>
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <Reveal>
          <p className="inline-block rotate-[-2deg] rounded-full bg-[#ffb703] px-4 py-1.5 font-fredoka font-medium text-[#1d2b53]">Admissions open for June 2026 ✏️</p>
          <h1 className="mt-6 font-fredoka text-[clamp(3rem,7vw,5.5rem)] leading-[1] font-semibold text-[#1d2b53]">Where curious <span className="text-[#ff4f5e]">little</span> minds grow <span className="text-[#219ebc]">big.</span></h1>
          <p className="mt-6 max-w-md font-nunito text-lg text-[#1d2b53]/70">A play-based preschool and after-school centre in Whitefield, Bengaluru, with small groups, trained teachers and lots of mud on the knees.</p>
          <div className="mt-8 flex flex-wrap gap-3 font-nunito font-extrabold">
            <a href="#admissions" className="rounded-full bg-[#219ebc] px-7 py-4 text-white shadow-[0_5px_0_#16708a] hover:translate-y-0.5">Book a school visit</a>
            <a href="#programmes" className="rounded-full border-[3px] border-[#1d2b53] px-7 py-4 text-[#1d2b53]">Our programmes</a>
          </div>
        </Reveal>
        <Reveal variant="scale" className="relative">
          <div className="relative aspect-square overflow-hidden rounded-[45%_55%_50%_50%/55%_45%_55%_45%] border-[6px] border-[#ffb703]"><Photo photo={p.tall} priority sizes="(min-width:768px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
          <Float className="absolute -bottom-2 -left-2 flex items-center gap-2 rounded-3xl bg-white px-4 py-3 font-fredoka text-[#1d2b53] shadow-xl">
            <Star className="size-5 fill-[#ffb703] text-[#ffb703]" aria-hidden /> 4.9 from 380 parents
          </Float>
        </Reveal>
      </div>
    </section>
  );
}

function Programmes() {
  return (
    <section id="programmes" className="bg-[#eaf6fb] px-5 py-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center"><h2 className="font-fredoka text-5xl font-semibold text-[#1d2b53]">Programmes for every age</h2></Reveal>
        <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
          {programmes.map(([t, age, d, col, ph]) => (
            <StaggerItem key={t} as="article" className="overflow-hidden rounded-[2.5rem] bg-white font-nunito shadow-[0_8px_0_rgba(29,43,83,0.08)] transition hover:-translate-y-2">
              <div className="relative aspect-[4/3]"><Photo photo={ph} sizes="(min-width:768px) 32vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
              <div className="p-7">
                <span className="rounded-full px-3 py-1 font-fredoka text-sm text-white" style={{ background: col }}>{age}</span>
                <h3 className="mt-3 font-fredoka text-3xl font-semibold text-[#1d2b53]">{t}</h3>
                <p className="mt-2 text-[#1d2b53]/70">{d}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Day() {
  const d = [["8:30", "Hello circle & songs", "#ff4f5e"], ["9:15", "Discovery corners", "#ffb703"], ["10:30", "Fruit break", "#8ac926"], ["11:00", "Outdoor play", "#219ebc"], ["12:00", "Story time", "#9b5de5"], ["12:30", "Home time hugs", "#ff4f5e"]];
  return (
    <section id="day" className="bg-[#fffdf5] px-5 py-24 md:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <div>
          <Reveal><h2 className="font-fredoka text-5xl font-semibold text-[#1d2b53]">A day at Little Einsteins</h2></Reveal>
          <ol className="mt-10 space-y-3">
            {d.map(([t, a, c], i) => (
              <Reveal as="li" key={t} delay={i * 0.06} className="flex items-center gap-4 rounded-full bg-white p-2 pr-6 font-nunito shadow-sm">
                <span className="grid h-12 w-20 place-items-center rounded-full font-fredoka text-lg text-white" style={{ background: c }}>{t}</span>
                <span className="text-lg font-bold text-[#1d2b53]">{a}</span>
              </Reveal>
            ))}
          </ol>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Reveal className="relative aspect-square -rotate-3 overflow-hidden rounded-[2rem] border-4 border-white shadow-lg"><Photo photo={p.gallery[3]} sizes="(min-width:768px) 22vw, 45vw" className="object-cover" frameClassName="absolute inset-0" /></Reveal>
          <Reveal delay={0.1} className="relative mt-10 aspect-square rotate-3 overflow-hidden rounded-[2rem] border-4 border-white shadow-lg"><Photo photo={p.gallery[0]} sizes="(min-width:768px) 22vw, 45vw" className="object-cover" frameClassName="absolute inset-0" /></Reveal>
          <Reveal delay={0.15} className="relative col-span-2 aspect-[2/1] overflow-hidden rounded-[2rem] border-4 border-white shadow-lg"><Photo photo={p.gallery[5]} sizes="(min-width:768px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></Reveal>
        </div>
      </div>
    </section>
  );
}

function Safety() {
  const s = [[ShieldCheck, "Verified staff", "Police-verified, first-aid trained, 1 adult per 6 children.", "#ff4f5e"], [Camera, "Live CCTV for parents", "Watch the classroom from our parent app.", "#ffb703"], [Apple, "Fresh, nut-free snacks", "Seasonal fruit and home-style meals.", "#8ac926"], [Bus, "GPS-tracked vans", "With a lady attendant on every route.", "#219ebc"]] as const;
  return (
    <section id="safety" className="bg-[#1d2b53] px-5 py-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center"><h2 className="font-fredoka text-5xl font-semibold text-white">Safe, happy, looked after</h2></Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {s.map(([Icon, t, d, c], i) => (
            <Reveal key={t} delay={i * 0.06} className="rounded-[2rem] bg-white/5 p-6 font-nunito ring-1 ring-white/10">
              <span className="grid size-14 place-items-center rounded-2xl" style={{ background: c }}><Icon className="size-7 text-white" aria-hidden /></span>
              <h3 className="mt-4 font-fredoka text-2xl text-white">{t}</h3>
              <p className="mt-1 text-white/70">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Admissions() {
  return (
    <section id="admissions" className="bg-[#ffb703] px-5 py-24 md:px-8">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        <Reveal>
          <h2 className="font-fredoka text-5xl font-semibold text-[#1d2b53]">Come and play with us!</h2>
          <p className="mt-4 font-nunito text-lg text-[#1d2b53]/80">Book a 45-minute visit. Your child joins a class while you meet the head teacher.</p>
          <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-[2rem] border-[6px] border-white"><Photo photo={p.team[2]} sizes="(min-width:768px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
        </Reveal>
        <ContactForm
          className="rounded-[2.5rem] bg-white p-6 font-nunito shadow-[0_10px_0_rgba(29,43,83,0.15)] md:p-8"
          fields={[
            { name: "parent", label: "Parent's name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "child", label: "Child's name", type: "text", required: true, half: true },
            { name: "dob", label: "Child's date of birth", type: "date", required: true, half: true },
            { name: "programme", label: "Programme", type: "select", options: programmes.map((x) => x[0]), required: true },
          ]}
          labelClassName="font-bold text-[#1d2b53]"
          inputClassName="rounded-2xl border-[3px] border-[#1d2b53]/10 bg-[#fffdf5] px-4 py-3 text-[#1d2b53] focus:border-[#219ebc]"
          buttonClassName="w-full rounded-full bg-[#ff4f5e] py-4 font-fredoka text-xl text-white shadow-[0_5px_0_#c73845] hover:translate-y-0.5"
          submitLabel="Book our visit 🎈"
          successClassName="text-[#1d2b53]"
          successTitle="Yay! 🎉"
          successMessage="We'll call to fix a visit time that suits your family."
        />
      </div>
    </section>
  );
}

function Parents() {
  const q = [
    ["My shy daughter now sings at every family dinner. The teachers are magic.", "Shreya, mum of Anaya (4)", "#ff4f5e"],
    ["The daily photo updates make my workday so much easier. I see him laughing every afternoon.", "Rajat, dad of Vihaan (3)", "#219ebc"],
    ["Clean, safe and so much colour. She runs in every morning.", "Pooja, mum of Kiara (5)", "#ffb703"],
  ];
  return (
    <section id="parents" className="bg-[#fffdf5] px-5 py-24 font-nunito md:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-fredoka text-5xl font-semibold text-[#1d2b53]">Happy parents</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {q.map(([t, n, c], i) => (
            <Reveal key={n} variant="scale" delay={i * 0.1} className="h-full">
              <div className="h-full rounded-[2rem] border-4 bg-white p-7" style={{ borderColor: c }}>
                <p className="text-lg text-[#1d2b53]">&ldquo;{t}&rdquo;</p>
                <p className="mt-4 font-fredoka font-semibold" style={{ color: c }}>{n}</p>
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
    <section id="faq" className="bg-[#eaf6fb] px-5 py-24 font-nunito md:px-8">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-fredoka text-5xl font-semibold text-[#1d2b53]">Parent questions</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "What's the teacher-to-child ratio?", content: "One teacher and one helper for every 12 children in pre-nursery, and every 15 in nursery and KG." },
              { title: "Are meals provided?", content: "Yes. A fresh, nut-free morning snack and lunch cooked in our kitchen, with a weekly menu shared on the parent app." },
              { title: "How does settling-in work?", content: "The first week is gradual: one hour on day one, building to the full day, with a parent nearby for the first two days." },
            ]}
            itemClassName="mb-3 rounded-3xl bg-white"
            buttonClassName="px-6 py-4 font-fredoka text-lg font-semibold text-[#1d2b53]"
            panelClassName="px-6 pb-5 text-[#1d2b53]/75"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#1d2b53] px-5 py-10 font-nunito text-sm text-white/60 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-fredoka text-xl text-white">Little Einsteins Learning Centre</p>
        <p>ITPL Main Road, Whitefield, Bengaluru · 080 4123 9900</p>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function Academy06() {
  return (
    <div className="bg-[#fffdf5]">
      <Header />
      <main>
        <Hero />
        <Programmes />
        <Day />
        <Safety />
        <Parents />
        <Faq />
        <Admissions />
      </main>
      <Footer />
    </div>
  );
}
