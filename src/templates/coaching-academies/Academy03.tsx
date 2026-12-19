import { Music2, CalendarHeart } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Accordion } from "@/components/ui/Disclosure";
import { Reveal } from "@/components/animations/Reveal";
import { Parallax, SplitWords } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* Swara Music School — "Music Editorial": cream, burgundy, staff-line rules, magazine layout. Playfair Display + DM Sans. */

const p = getPhotos("academy-03");
const links = [
  { label: "Courses", href: "#courses" },
  { label: "Faculty", href: "#faculty" },
  { label: "Recitals", href: "#recitals" },
  { label: "Free trial", href: "#trial" },
];
const staff = "[background-image:repeating-linear-gradient(transparent_0,transparent_11px,#7b1e3a26_11px,#7b1e3a26_12px)] [background-size:100%_60px] bg-no-repeat";

const courses = [
  [p.gallery[1], "Piano", "Trinity & ABRSM grades 1–8, plus pop and film-music tracks.", "Ages 6+", "₹4,200/mo"],
  [p.gallery[0], "Guitar", "Acoustic and electric — chords to lead, with a monthly jam night.", "Ages 8+", "₹3,600/mo"],
  [p.gallery[2], "Violin", "Western classical with a Carnatic-violin option.", "Ages 6+", "₹4,000/mo"],
  [p.gallery[3], "Hindustani vocal", "Gandharva Mahavidyalaya syllabus, riyaz and raga study.", "Ages 7+", "₹3,200/mo"],
] as const;

function Header() {
  return (
    <header className="bg-[#f6efe4] font-dm-sans">
      <div className="mx-auto flex max-w-7xl items-center justify-between border-b border-[#24161b]/15 px-5 py-6 md:px-10">
        <a href="#top" className="font-playfair text-3xl font-bold text-[#24161b] italic">Swara<span className="text-[#7b1e3a]">.</span></a>
        <nav aria-label="Primary" className="hidden items-center gap-8 text-sm text-[#24161b]/75 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#7b1e3a]">{l.label}</a>)}
          <a href="#trial" className="rounded-full bg-[#7b1e3a] px-5 py-2.5 text-[#f6efe4] hover:bg-[#24161b]">Book a free trial</a>
        </nav>
        <MobileMenu links={links} variant="drawer" buttonClassName="text-[#24161b]" panelClassName="bg-[#f6efe4] text-[#24161b]" linkClassName="font-playfair text-4xl italic" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-[#f6efe4] px-5 pt-14 pb-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-end gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <Reveal><p className="font-dm-sans text-xs tracking-[0.35em] text-[#7b1e3a] uppercase">Issue No. 18 · Spring term</p></Reveal>
            <h1 className="mt-6 font-playfair text-[clamp(3.2rem,8vw,7.5rem)] leading-[0.92] font-bold text-[#24161b]">
              <SplitWords text="Every great musician was once a beginner." />
            </h1>
          </div>
          <Reveal delay={0.3} className="font-dm-sans text-lg text-[#24161b]/70">
            <p className="first-letter:float-left first-letter:mr-2 first-letter:font-playfair first-letter:text-6xl first-letter:leading-none first-letter:text-[#7b1e3a]">Swara has taught piano, guitar, violin and Indian classical vocal in Pune since 2003. Small classes, patient teachers and two recitals a year, where every student plays on a real stage.</p>
            <a href="#trial" className="mt-6 inline-flex items-center gap-2 font-semibold text-[#7b1e3a] underline-offset-4 hover:underline"><Music2 className="size-4" aria-hidden /> Book a free trial lesson</a>
          </Reveal>
        </div>
        <Reveal variant="clip" className="relative mt-14 aspect-[21/9] overflow-hidden"><Parallax offset={40} className="absolute inset-0"><Photo photo={p.hero} priority sizes="100vw" className="object-cover" frameClassName="absolute -inset-10" /></Parallax></Reveal>
        <p className="mt-3 font-dm-sans text-xs text-[#24161b]/55 italic">Above: a Sunday family guitar class at our Kothrud studio.</p>
      </div>
    </section>
  );
}

function Courses() {
  return (
    <section id="courses" className={`bg-white px-5 py-24 md:px-10 ${staff}`}>
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex items-end justify-between gap-4 border-b-2 border-[#24161b] pb-4">
          <h2 className="font-playfair text-5xl font-bold text-[#24161b] md:text-6xl">Courses</h2>
          <p className="font-dm-sans text-sm text-[#24161b]/60">45-minute weekly lessons · 1:1 or groups of 4</p>
        </Reveal>
        <div className="mt-12 grid gap-x-10 gap-y-14 md:grid-cols-2">
          {courses.map(([ph, t, d, age, fee], i) => (
            <Reveal key={t} delay={i * 0.06} className="grid grid-cols-[1fr_1.2fr] gap-6 font-dm-sans">
              <div className="relative aspect-[3/4] overflow-hidden"><Photo photo={ph} sizes="(min-width:768px) 20vw, 45vw" className="object-cover" frameClassName="absolute inset-0" /></div>
              <div className="self-center">
                <p className="font-playfair text-5xl text-[#7b1e3a] italic">0{i + 1}</p>
                <h3 className="mt-2 font-playfair text-3xl font-bold text-[#24161b]">{t}</h3>
                <p className="mt-2 text-sm text-[#24161b]/65">{d}</p>
                <p className="mt-4 text-xs tracking-widest text-[#24161b]/55 uppercase">{age} · {fee}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faculty() {
  const f = [[p.team[0], "Ronit Fernandes", "Guitar · Berklee online cert."], [p.team[1], "Pt. Anand Kulkarni", "Hindustani vocal · Kirana gharana"], [p.team[2], "Daniel Sequeira", "Piano · LTCL"]] as const;
  return (
    <section id="faculty" className="bg-[#24161b] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-playfair text-5xl font-bold text-[#f6efe4] italic md:text-6xl">The faculty</h2></Reveal>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {f.map(([ph, n, r], i) => (
            <Reveal key={n} delay={i * 0.1} className="font-dm-sans">
              <div className="relative aspect-[4/5] overflow-hidden"><Photo photo={ph} sizes="(min-width:768px) 30vw, 100vw" className="object-cover sepia-[.25]" frameClassName="absolute inset-0" /></div>
              <h3 className="mt-5 font-playfair text-2xl text-[#f6efe4]">{n}</h3>
              <p className="text-sm text-[#f6efe4]/60">{r}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Recitals() {
  return (
    <section id="recitals" className="bg-[#f6efe4] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
        <Reveal>
          <CalendarHeart className="size-9 text-[#7b1e3a]" aria-hidden />
          <h2 className="mt-4 font-playfair text-5xl font-bold text-[#24161b]">Recitals &amp; events</h2>
          <div className="relative mt-8 aspect-[4/3] overflow-hidden"><Photo photo={p.gallery[5]} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
        </Reveal>
        <Reveal delay={0.1} className="self-center">
          <Accordion
            className="font-dm-sans"
            itemClassName="border-b border-[#24161b]/20"
            buttonClassName="py-6 text-left font-playfair text-2xl text-[#24161b]"
            panelClassName="pb-6 text-[#24161b]/70"
            defaultOpen={0}
            items={[
              { title: "Spring Recital", meta: "Sat 18 Apr · Yashwantrao Chavan Auditorium", content: "Every student performs one piece. Free entry for families; doors open 5:30 pm." },
              { title: "Monsoon Raga Baithak", meta: "Sun 26 Jul · Kothrud studio", content: "An intimate evening of Malhar ragas by our vocal and violin students, with chai." },
              { title: "Exam-prep masterclass", meta: "Sat 12 Sep · online", content: "Trinity grade 5–8 candidates play for a visiting examiner and get written feedback." },
              { title: "Winter Showcase", meta: "Sat 12 Dec · Ganesh Kala Krida Manch", content: "Ensembles, bands and soloists — our biggest night of the year." },
            ]}
          />
        </Reveal>
      </div>
    </section>
  );
}

function Trial() {
  return (
    <section id="trial" className="bg-[#7b1e3a] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-playfair text-5xl font-bold text-[#f6efe4] italic">Your first lesson is on us.</h2>
          <p className="mt-4 font-dm-sans text-[#f6efe4]/80">A 30-minute trial with a teacher, to see which instrument — and which teacher — fits.</p>
          <div className="relative mt-8 aspect-[16/10] overflow-hidden"><Photo photo={p.s.music} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
        </Reveal>
        <ContactForm
          className="bg-[#f6efe4] p-6 font-dm-sans md:p-8"
          fields={[
            { name: "name", label: "Student name", type: "text", required: true, half: true },
            { name: "age", label: "Age", type: "number", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "instrument", label: "Instrument", type: "select", options: courses.map((c) => c[1]), required: true, half: true },
            { name: "level", label: "Experience", type: "select", options: ["Complete beginner", "Some lessons before", "Preparing for a grade exam"] },
          ]}
          labelClassName="text-xs tracking-[0.2em] text-[#24161b]/70 uppercase"
          inputClassName="border-b-2 border-[#24161b]/20 bg-transparent px-1 py-2.5 text-[#24161b] focus:border-[#7b1e3a]"
          buttonClassName="w-full rounded-full bg-[#7b1e3a] py-4 font-semibold text-[#f6efe4] hover:bg-[#24161b]"
          submitLabel="Book my free trial"
          successClassName="text-[#24161b]"
          successTitle="See you at the studio 🎵"
          successMessage="We'll call to fix a trial slot that suits you."
        />
      </div>
    </section>
  );
}

function Fees() {
  const f = [
    ["Hindustani vocal", "₹3,200", "8 classes a month, groups of 6"],
    ["Piano", "₹4,800", "4 private lessons a month"],
    ["Guitar", "₹3,600", "8 classes a month, groups of 4"],
    ["Tabla", "₹3,000", "8 classes a month, groups of 6"],
  ];
  return (
    <section id="fees" className="bg-[#f6efe4] px-5 py-24 font-dm-sans md:px-10">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-playfair text-5xl font-bold text-[#24161b] md:text-6xl">Monthly fees</h2>
        <div className="mt-12">
          {f.map(([t, p, d], i) => (
            <Reveal key={t} variant="fade" delay={i * 0.07} className="grid items-baseline gap-2 border-b border-[#24161b]/15 py-5 md:grid-cols-[2fr_1fr_2fr]">
              <h3 className="font-playfair text-2xl text-[#24161b]">{t}</h3>
              <p className="font-playfair text-xl text-[#7b1e3a]">{p}</p>
              <p className="text-sm text-[#24161b]/65">{d}</p>
            </Reveal>
          ))}
        </div>
        <p className="mt-5 text-sm text-[#24161b]/55">One-time registration ₹1,000. Siblings get 10% off.</p>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#24161b] px-5 py-24 font-dm-sans text-[#f6efe4] md:px-10">
      <div className="mx-auto max-w-3xl">
        <h2 className="font-playfair text-5xl font-bold md:text-6xl">Questions</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "What age can my child start?", content: "Vocal and keyboard from 5, guitar and tabla from 7. Adults of any age are welcome." },
              { title: "Do I need my own instrument?", content: "Not for the first month. Practice rooms with instruments are free to book on weekdays." },
              { title: "Do you prepare students for graded exams?", content: "Yes. Our teachers prepare students for international and national graded music exams at every level." },
            ]}
            itemClassName="border-b border-[#f6efe4]/20"
            buttonClassName="py-5 font-playfair text-xl"
            panelClassName="pb-5 text-[#f6efe4]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#24161b] px-5 py-10 font-dm-sans text-sm text-[#f6efe4]/55 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-playfair text-2xl text-[#f6efe4] italic">Swara Music School</p>
        <p>Karve Road, Kothrud, Pune · graded-exam preparation for all levels</p>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function Academy03() {
  return (
    <div className="bg-[#f6efe4]">
      <Header />
      <main>
        <Hero />
        <Courses />
        <Faculty />
        <Recitals />
        <Fees />
        <Faq />
        <Trial />
      </main>
      <Footer />
    </div>
  );
}
