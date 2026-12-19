import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { CountUp } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* Grandmaster Chess Club — "Strategic Mono": strict black & white, checker borders, notation in mono, a puzzle board. Gloock + IBM Plex Mono. */

const p = getPhotos("academy-09");
const links = [
  { label: "Programmes", href: "#programmes" },
  { label: "Puzzle", href: "#puzzle" },
  { label: "Coaches", href: "#coaches" },
  { label: "Join", href: "#join" },
];
const checker = "[background-image:conic-gradient(#0d0d0d_25%,#f4f4f1_0_50%,#0d0d0d_0_75%,#f4f4f1_0)] [background-size:16px_16px]";

// Position after 1.e4 e5 2.Bc4 Nc6 3.Qh5 Nf6?? — White to play and mate in one.
const FEN = "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR";
const glyph: Record<string, string> = { K: "♔", Q: "♕", R: "♖", B: "♗", N: "♘", P: "♙", k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟" };
const board = FEN.split("/").map((row) => row.replace(/\d/g, (d) => ".".repeat(Number(d))).split(""));

function Header() {
  return (
    <header className="bg-[#f4f4f1] font-plex-mono">
      <div className={`h-4 ${checker}`} aria-hidden />
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-10">
        <a href="#top" className="flex items-center gap-3 font-gloock text-2xl text-[#0d0d0d]"><span className="text-3xl" aria-hidden>♚</span> Grandmaster Chess Club</a>
        <nav aria-label="Primary" className="hidden items-center gap-7 text-xs tracking-widest text-[#0d0d0d]/70 uppercase md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#9c8b6e]">{l.label}</a>)}
          <a href="#join" className="bg-[#0d0d0d] px-5 py-2.5 text-[#f4f4f1] hover:bg-[#9c8b6e]">Join the club</a>
        </nav>
        <MobileMenu links={links} variant="dropdown" buttonClassName="text-[#0d0d0d]" panelClassName="bg-[#f4f4f1] text-[#0d0d0d] border-b-2 border-[#0d0d0d]" linkClassName="font-gloock text-3xl" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-[#f4f4f1] px-5 pt-10 pb-24 md:px-10">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        <Reveal>
          <p className="font-plex-mono text-xs tracking-[0.3em] text-[#9c8b6e] uppercase">1. e4 · est. 1988 · Chennai</p>
          <h1 className="mt-6 font-gloock text-[clamp(3.2rem,7.5vw,6.5rem)] leading-[0.95] text-[#0d0d0d]">Think three moves <em className="text-[#9c8b6e]">ahead.</em></h1>
          <p className="mt-6 max-w-lg font-plex-mono text-sm leading-7 text-[#0d0d0d]/70">Structured chess coaching from first moves to FIDE-rated tournament play. Twelve titled coaches, a 40-board club hall, and rated games every Sunday.</p>
          <div className="mt-8 flex flex-wrap gap-3 font-plex-mono text-sm uppercase">
            <a href="#join" className="bg-[#0d0d0d] px-7 py-4 text-[#f4f4f1] hover:bg-[#9c8b6e]">Book an assessment</a>
            <a href="#puzzle" className="border-2 border-[#0d0d0d] px-7 py-4 text-[#0d0d0d] hover:bg-[#0d0d0d] hover:text-[#f4f4f1]">Solve the puzzle</a>
          </div>
        </Reveal>
        <Reveal variant="scale" className="relative">
          <div className={`p-3 ${checker}`}><div className="relative aspect-square overflow-hidden"><Photo photo={p.hero} priority sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div></div>
        </Reveal>
      </div>
    </section>
  );
}

function Programmes() {
  const pr = [["♙", "Pawn", "Beginners · ages 5+", "Rules, checkmates, opening principles.", "₹2,800 / mo"], ["♘", "Knight", "Rated 800 – 1400", "Tactics, endgames, first tournaments.", "₹3,600 / mo"], ["♖", "Rook", "Rated 1400 – 1900", "Openings repertoire, positional play.", "₹4,800 / mo"], ["♕", "Queen", "Rated 1900+", "Title-norm prep with a GM mentor.", "By selection"]];
  return (
    <section id="programmes" className="bg-[#0d0d0d] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-gloock text-5xl text-[#f4f4f1] md:text-6xl">Programmes by rating</h2></Reveal>
        <Stagger className="mt-12 grid gap-px bg-[#f4f4f1]/20 sm:grid-cols-2 lg:grid-cols-4">
          {pr.map(([g, t, lvl, d, f], i) => (
            <StaggerItem key={t} as="article" className={`p-8 font-plex-mono ${i % 2 ? "bg-[#f4f4f1] text-[#0d0d0d]" : "bg-[#0d0d0d] text-[#f4f4f1]"}`}>
              <p className="text-6xl" aria-hidden>{g}</p>
              <h3 className="mt-6 font-gloock text-3xl">{t}</h3>
              <p className="mt-1 text-xs tracking-widest text-[#9c8b6e] uppercase">{lvl}</p>
              <p className="mt-4 text-sm opacity-70">{d}</p>
              <p className="mt-6 text-sm">{f}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Puzzle() {
  return (
    <section id="puzzle" className="bg-[#f4f4f1] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <div className="mx-auto grid max-w-md grid-cols-8 border-4 border-[#0d0d0d]" role="img" aria-label="Chess position: White queen on h5, bishop on c4. Black king on e8, knights on c6 and f6, pawn on f7. White to move.">
            {board.flatMap((row, r) => row.map((sq, c) => (
              <div key={`${r}-${c}`} className={`grid aspect-square place-items-center text-[clamp(1.2rem,4.5vw,2.4rem)] leading-none ${(r + c) % 2 ? "bg-[#9c8b6e]" : "bg-[#ece6d8]"} ${r === 1 && c === 5 ? "ring-4 ring-[#0d0d0d] ring-inset" : ""}`}>
                {sq !== "." && <span className={sq === sq.toUpperCase() ? "text-white [text-shadow:0_0_2px_#000,0_0_1px_#000]" : "text-[#0d0d0d]"}>{glyph[sq]}</span>}
              </div>
            )))}
          </div>
          <p className="mt-3 text-center font-plex-mono text-xs text-[#0d0d0d]/60">a–h left to right · White to move</p>
        </Reveal>
        <Reveal delay={0.1} className="font-plex-mono">
          <p className="text-xs tracking-[0.3em] text-[#9c8b6e] uppercase">Puzzle of the week · #214</p>
          <h2 className="mt-3 font-gloock text-5xl text-[#0d0d0d]">White to play. Mate in one.</h2>
          <p className="mt-4 text-sm leading-7 text-[#0d0d0d]/70">Moves so far: 1. e4 e5 2. Bc4 Nc6 3. Qh5 Nf6?? — Black has just made a classic beginner&apos;s mistake. Find the finish.</p>
          <details className="group mt-8 border-2 border-[#0d0d0d]">
            <summary className="cursor-pointer list-none bg-[#0d0d0d] px-5 py-4 text-sm tracking-widest text-[#f4f4f1] uppercase">Reveal solution ▸</summary>
            <div className="p-5 text-sm leading-7 text-[#0d0d0d]">
              <p className="font-gloock text-3xl" data-testid="solution">4. Qxf7#</p>
              <p className="mt-2 text-[#0d0d0d]/70">The queen takes on f7, protected by the bishop on c4. The black king has no escape squares — the &ldquo;Scholar&apos;s Mate&rdquo;. Our Pawn programme teaches how to defend it in week one.</p>
            </div>
          </details>
        </Reveal>
      </div>
    </section>
  );
}

function Coaches() {
  return (
    <section id="coaches" className="bg-[#0d0d0d] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <Reveal><h2 className="font-gloock text-5xl text-[#f4f4f1]">Titled coaches</h2></Reveal>
            <div className="mt-10 grid grid-cols-2 gap-6 font-plex-mono">
              {[[12, "", "titled coaches"], [310, "", "FIDE-rated students"], [27, "", "state champions"], [2450, "", "top coach rating"]].map(([n, s, l]) => (
                <Reveal key={l as string} className="border-l-2 border-[#9c8b6e] pl-4">
                  <CountUp to={n as number} suffix={s as string} className="font-gloock text-4xl text-[#f4f4f1]" />
                  <p className="text-xs text-[#f4f4f1]/55 uppercase">{l as string}</p>
                </Reveal>
              ))}
            </div>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {([[p.team[0], "WIM Revathi Sundar", "Head coach · FIDE 2210"], [p.team[2], "IM Karthik Raman", "Openings & tournament prep · FIDE 2450"]] as const).map(([ph, n, r], i) => (
              <Reveal key={n} delay={i * 0.1} className="font-plex-mono">
                <div className="relative aspect-[4/5] overflow-hidden"><Photo photo={ph} sizes="(min-width:640px) 30vw, 100vw" className="object-cover grayscale" frameClassName="absolute inset-0" /></div>
                <h3 className="mt-4 font-gloock text-2xl text-[#f4f4f1]">{n}</h3>
                <p className="text-xs text-[#9c8b6e]">{r}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Join() {
  return (
    <section id="join" className="bg-[#f4f4f1] px-5 pb-24 md:px-10">
      <div className={`mb-24 h-4 ${checker}`} aria-hidden />
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-gloock text-5xl text-[#0d0d0d] md:text-6xl">Book a free assessment game.</h2>
          <p className="mt-4 font-plex-mono text-sm leading-7 text-[#0d0d0d]/70">A 30-minute game with a coach, followed by a written assessment and a recommended programme.</p>
          <div className="relative mt-8 aspect-[16/10] overflow-hidden"><Photo photo={p.gallery[3]} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover grayscale" frameClassName="absolute inset-0" /></div>
        </Reveal>
        <ContactForm
          className="border-4 border-[#0d0d0d] bg-white p-6 font-plex-mono md:p-8"
          fields={[
            { name: "name", label: "Player name", type: "text", required: true, half: true },
            { name: "age", label: "Age", type: "number", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "rating", label: "FIDE / online rating", type: "text", placeholder: "e.g. 1350 or unrated", half: true },
            { name: "mode", label: "Mode", type: "select", options: ["At the club (Mylapore)", "Online"], required: true },
          ]}
          labelClassName="text-[11px] tracking-widest text-[#0d0d0d]/70 uppercase"
          inputClassName="border-2 border-[#0d0d0d]/20 bg-[#f4f4f1] px-3.5 py-2.5 text-[#0d0d0d] focus:border-[#0d0d0d]"
          buttonClassName="w-full bg-[#0d0d0d] py-4 text-sm tracking-widest text-[#f4f4f1] uppercase hover:bg-[#9c8b6e]"
          submitLabel="Your move →"
          successClassName="text-[#0d0d0d]"
          successTitle="Game on. ♟"
          successMessage="A coach will call to schedule your assessment."
        />
      </div>
    </section>
  );
}

function Ladder() {
  const l = [
    ["1", "Arnav K.", "2108", "+42"],
    ["2", "Meera S.", "2051", "+18"],
    ["3", "Kabir J.", "1987", "+55"],
    ["4", "Tara N.", "1940", "−6"],
    ["5", "Ishaan P.", "1902", "+21"],
  ];
  return (
    <section id="ladder" className="bg-[#0d0d0d] px-5 py-24 font-plex-mono text-[#f4f4f1] md:px-10">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-gloock text-5xl text-[#f4f4f1] md:text-6xl">Club ladder</h2>
        <p className="mt-2 text-sm text-[#f4f4f1]/50">Internal rating, updated after every Saturday rapid.</p>
        <div className="mt-10 border-y-4 border-double border-[#f4f4f1]">
          {l.map(([r, n, e, c], i) => (
            <Reveal key={n} variant="fade" delay={i * 0.06} className="grid grid-cols-[40px_1fr_auto_60px] items-center gap-4 border-b border-[#f4f4f1]/10 py-4 last:border-0">
              <span className="text-[#9c8b6e]">{r}.</span>
              <span className="font-gloock text-xl">{n}</span>
              <span>{e}</span>
              <span className={`text-right text-sm ${c.startsWith("+") ? "text-[#ece6d8]" : "text-[#f4f4f1]/40"}`}>{c}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Events() {
  const e = [
    ["Every Sat", "Rapid arena", "10+5 · 7 rounds · all ratings"],
    ["Last Sun", "Classical open", "90+30 · rated · prize fund"],
    ["Quarterly", "Simul vs. head coach", "One coach, 25 boards"],
  ];
  return (
    <section id="events" className="bg-[#f4f4f1] px-5 py-24 font-plex-mono md:px-10">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-gloock text-5xl text-[#0d0d0d] md:text-6xl">Tournaments</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {e.map(([w, t, d], i) => (
            <Reveal key={t} variant="up" delay={i * 0.1} className="border-2 border-[#0d0d0d] p-6">
              <p className="text-xs tracking-widest text-[#9c8b6e] uppercase">{w}</p>
              <h3 className="mt-3 font-gloock text-2xl text-[#0d0d0d]">{t}</h3>
              <p className="mt-2 text-sm text-[#0d0d0d]/65">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0d0d0d] px-5 py-10 font-plex-mono text-xs text-[#f4f4f1]/50 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-gloock text-xl text-[#f4f4f1]">♚ Grandmaster Chess Club</p>
        <p>Luz Church Road, Mylapore, Chennai</p>
        <p>1–0 · © 2026</p>
      </div>
    </footer>
  );
}

export default function Academy09() {
  return (
    <div className="bg-[#f4f4f1]">
      <Header />
      <main>
        <Hero />
        <Programmes />
        <Puzzle />
        <Coaches />
        <Ladder />
        <Events />
        <Join />
      </main>
      <Footer />
    </div>
  );
}
