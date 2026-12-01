import CopyEmail from "@/components/CopyEmail";
import Marquee from "@/components/Marquee";
import PhotoCard from "@/components/PhotoCard";
import Reveal, { Title } from "@/components/Reveal";
import Sticker from "@/components/Sticker";
import { about, contact, fixations, hero, hustles, nav, receipts, site } from "@/content";

/** Small clear label above each playful title, e.g. "03 — Experience, education & certifications". */
function Eyebrow({ href, className = "" }: { href: string; className?: string }) {
  const label = nav.find((n) => n.href === href)?.eyebrow;
  return label ? (
    <p data-reveal="fade" className={`typewriter mb-3 text-[11px] font-bold opacity-75 ${className}`}>
      {label}
    </p>
  ) : null;
}

const pad = "px-5 sm:px-10 lg:px-16";

export default function Home() {
  return (
    <Reveal>
      {/* ───────────── 1. HERO: welcome to my desk ───────────── */}
      <section id="top" data-theme="light" aria-label="Introduction" className={`grid-paper relative flex min-h-[100svh] flex-col overflow-hidden pt-20 md:pt-24 ${pad}`}>
        {/* phones: the objects area grows to fill the screen, so "About me" only appears after scrolling */}
        <div className="relative min-h-[250px] flex-1 md:h-[50svh] md:min-h-[330px] md:flex-none">
          {/* row 1 */}
          <Sticker art="laptop" x={2} y={14} w={200} rot={-8} label="Laptop with code on screen" delay={0.2} />
          <Sticker art="duck" x={27} y={6} w={104} rot={-6} label="Rubber debugging duck" delay={2.1} />
          <Sticker art="js" x={42} y={4} w={78} rot={9} label="JavaScript badge" delay={1.3} />
          <Sticker art="polaroid" x={54} y={14} w={120} rot={6} label="Polaroid of the desert near Guelmim" delay={0.8} />
          <Sticker art="codeLabel" x={71} y={4} w={140} rot={8} label="Sticker: handle with code" delay={3} />
          <Sticker art="aiChip" x={89} y={10} w={86} rot={-8} label="AI chip" desktopOnly delay={1.7} />
          {/* row 2 */}
          <Sticker art="tea" x={19} y={38} w={86} rot={7} label="Glass of Moroccan mint tea" delay={1.4} />
          <Sticker art="atom" x={32} y={42} w={110} rot={-10} label="Atom icon for React" delay={2.4} />
          <Sticker art="tshirt" x={66} y={42} w={118} rot={8} label="Black OA t-shirt for print on demand" delay={0.6} />
          <Sticker art="notebook" x={86} y={36} w={82} rot={-5} label="Black notebook" desktopOnly delay={1.1} />
          <Sticker art="keyEnter" x={50} y={50} w={66} rot={12} label="Orange enter key" desktopOnly delay={1.8} />
          {/* row 3 */}
          <Sticker art="receipt" x={18} y={66} w={70} rot={4} label="Receipt" desktopOnly delay={0.5} />
          <Sticker art="database" x={3} y={66} w={78} rot={-6} label="SQL database" delay={2.8} />
          <Sticker art="sparkle" x={44} y={74} w={70} rot={0} label="AI sparkle" delay={0.9} />
          <Sticker art="node" x={58} y={72} w={74} rot={-8} label="Node.js hexagon" desktopOnly delay={2.2} />
          <Sticker art="keys" x={74} y={66} w={140} rot={-10} label="House keys with an orange keychain" delay={2.6} />
          <Sticker art="cd" x={90} y={70} w={90} rot={0} label="CD" desktopOnly delay={2.3} />
        </div>

        <div className="relative z-10 grid gap-6 pb-10 pt-2 md:grid-cols-2 md:items-end md:gap-10 md:pb-12">
          <Title as="h1" lines={hero.title} emoji={hero.emoji} className="text-[clamp(2.7rem,7.5vw,7rem)] md:order-2 md:justify-self-end" />
          <p data-reveal="fade" className="typewriter max-w-[30rem] text-[14px] font-bold text-ink md:order-1 md:self-start md:pt-3 md:text-[17px] lg:max-w-[34rem] lg:text-[19px]">
            {hero.blurb}
          </p>
        </div>
      </section>

      {/* ───────────── 2. ABOUT ───────────── */}
      <section id="about" data-theme="light" aria-labelledby="about-t" className={`grid-paper fade-to-blue relative overflow-hidden pb-32 pt-16 md:pb-48 md:pt-24 ${pad}`}>
        <div className="relative z-10 grid gap-12 md:grid-cols-[1.1fr_1fr] md:gap-10">
          <div className="md:pt-16">
            <Eyebrow href="#about" />
            <Title id="about-t" lines={[about.title]} emoji={about.emoji} className="text-[clamp(2.6rem,6vw,5.6rem)]" />
            <p data-reveal="fade" className="typewriter mt-6 max-w-lg text-[12px] md:ml-10 md:mt-10 md:text-[13px]">
              {about.text}
            </p>
            <p data-reveal="fade" className="typewriter mt-8 max-w-sm text-[11px] text-ink/80 md:mt-40">
              {about.note}
            </p>
          </div>
          <div className="relative mx-auto w-full max-w-[340px] md:max-w-[440px]">
            <PhotoCard src={about.photo} alt={`Portrait of ${site.firstName} ${site.lastName}`} />
            <Sticker art="codeLabel" x={64} y={-6} w={130} rot={10} label="Sticker: handle with code" delay={1} />
            <Sticker art="sticky" x={-14} y={70} w={120} rot={-8} label="Sticky note: TODO ship it, drink atay" desktopOnly delay={2} />
          </div>
        </div>
      </section>

      {/* ───────────── 3. SIDE HUSTLES ───────────── */}
      <section id="hustles" data-theme="dark" aria-labelledby="hustles-t" className={`grid-blue relative overflow-hidden pb-20 pt-10 text-white md:pb-28 ${pad}`}>
        <div className="relative">
          <Sticker art="duck" x={2} y={4} w={120} rot={8} label="Rubber debugging duck" desktopOnly delay={0.6} />
          <Eyebrow href="#hustles" className="text-right" />
          <Title id="hustles-t" lines={[hustles.title]} emoji={hustles.emoji} className="ml-auto w-fit text-right text-[clamp(2.6rem,6vw,5.6rem)]" />
        </div>

        <ul className="mt-10 grid gap-10 md:mt-24 md:grid-cols-3 md:gap-10">
          {hustles.items.map((h, i) => (
            <li
              key={h.art}
              className="relative flex items-center gap-5 md:mt-[calc(var(--i)*min(6vw,110px))] md:block"
              style={{ ["--i" as string]: i }}
            >
              <div className="relative h-[100px] w-[120px] shrink-0 md:mb-8 md:h-[170px] md:w-auto">
                <Sticker art={h.art} x={i === 1 ? 8 : 0} y={0} w={i === 0 ? 200 : 170} rot={[-6, 5, -3][i]} label={h.text.split(":")[0]} delay={i} />
              </div>
              <p data-reveal="fade" className="typewriter max-w-[19rem] text-[12px] md:text-[13px]">
                {h.text}
              </p>
            </li>
          ))}
        </ul>

        <p data-reveal="fade" className="typewriter mt-14 max-w-md text-[11px] text-white/85 md:mt-24">
          {hustles.note}
        </p>
      </section>

      {/* ───────────── 4. RECEIPTS: experience, education, certs ───────────── */}
      <section id="receipts" data-theme="dark" aria-labelledby="receipts-t" className={`grid-blue fade-to-black relative overflow-hidden pb-36 pt-12 text-white md:pb-56 md:pt-16 ${pad}`}>
        <div className="relative z-10 grid gap-16 lg:grid-cols-2 lg:gap-12">
          <div>
            <Eyebrow href="#receipts" />
            <Title id="receipts-t" lines={[receipts.title]} emoji={receipts.emoji} className="text-[clamp(2.6rem,6vw,5.6rem)]" />
            <p data-reveal="fade" className="typewriter mt-6 text-[13px]">{receipts.intro}</p>

            {/* the receipt */}
            <div data-reveal="fade" className="mt-12 w-full max-w-[400px] -rotate-2 text-ink drop-shadow-[0_18px_24px_rgba(0,0,0,0.3)]">
              <div className="bg-[#f7f6f1] px-6 pb-6 pt-7 font-mono text-[12.5px] uppercase">
                <p className="text-center font-bold tracking-[0.2em]">*** Omar&apos;s Work Co. ***</p>
                <p className="mt-1 text-center text-[11px] text-ink/60">{site.location} · since 2016</p>
                <div className="my-4 border-t border-dashed border-ink/40" />
                <ul className="space-y-3">
                  {receipts.experience.map((x) => (
                    <li key={x.role}>
                      <div className="flex items-baseline gap-2">
                        <span className="font-bold">{x.role}</span>
                        <span className="flex-1 translate-y-[-3px] border-b border-dotted border-ink/40" />
                        <span className="whitespace-nowrap">{x.year}</span>
                      </div>
                      <span className="text-[11px] text-ink/60">{x.place}</span>
                    </li>
                  ))}
                </ul>
                <div className="my-4 border-t border-dashed border-ink/40" />
                <div className="flex justify-between font-bold"><span>Total experience</span><span>4+ yrs</span></div>
                <div className="flex justify-between"><span>Certifications</span><span>{receipts.certs.length}</span></div>
                <div className="flex justify-between"><span>Online businesses</span><span>3+</span></div>
                <p className="mt-5 text-center text-[11px] tracking-[0.2em]">Thank you, come again!</p>
                <div className="mx-auto mt-3 flex h-10 w-48 items-stretch gap-[2px]" aria-hidden="true">
                  {Array.from({ length: 40 }).map((_, i) => (
                    <span key={i} className="bg-ink" style={{ width: i % 4 === 0 ? 3 : i % 3 === 0 ? 2 : 1 }} />
                  ))}
                </div>
              </div>
              <div
                aria-hidden="true"
                className="h-3"
                style={{
                  background:
                    "linear-gradient(-45deg, transparent 8px, #f7f6f1 0) 0 0 / 16px 16px repeat-x, linear-gradient(45deg, transparent 8px, #f7f6f1 0) 0 0 / 16px 16px repeat-x",
                }}
              />
            </div>
          </div>

          <div className="lg:pt-40">
            <h3 data-reveal="fade" className="title text-[clamp(2rem,4vw,3.4rem)]">
              school <span className="accent">stuff</span> <span aria-hidden="true">🎓</span>
            </h3>
            <ul data-reveal="stagger" className="mt-8 space-y-5">
              {receipts.education.map((e) => (
                <li key={e.title} className="border-b border-white/25 pb-4">
                  <p className="text-[clamp(1.1rem,1.6vw,1.35rem)] font-medium tracking-tight">{e.title}</p>
                  <p className="typewriter text-[11px] text-white/80">
                    {e.place}
                    {e.year && ` · ${e.year}`}
                  </p>
                </li>
              ))}
            </ul>

            <h3 data-reveal="fade" className="title mt-16 text-[clamp(2rem,4vw,3.4rem)]">
              the <span className="accent">badges</span> <span aria-hidden="true">🏅</span>
            </h3>
            <p className="typewriter mt-2 text-[11px] text-white/80">LinkedIn Learning certificates</p>
            <ul className="mt-8 flex flex-wrap gap-3" aria-label="Certifications">
              {receipts.certs.map((c, i) => (
                <li
                  key={c}
                  data-pop
                  className="grid h-[86px] w-[86px] place-items-center rounded-full border-2 border-white/90 p-2 text-center font-mono text-[10.5px] font-bold uppercase leading-tight shadow-[0_8px_16px_rgba(0,0,0,0.25)]"
                  style={{
                    background: ["#c8ff2e", "#ffffff", "#ff5a1f", "#111111"][i % 4],
                    color: i % 4 === 3 ? "#c8ff2e" : "#111",
                    rotate: `${[-8, 5, -3, 9, -6, 4][i % 6]}deg`,
                  }}
                >
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* skills ticker between blue and black */}
      <Marquee items={receipts.skills} />

      {/* ───────────── 5. HYPER-FIXATIONS ───────────── */}
      <section id="fixations" data-theme="dark" aria-labelledby="fix-t" className={`grid-black relative overflow-hidden pb-16 pt-24 text-white md:py-28 ${pad}`}>
        <Sticker art="ethernet" x={2} y={6} w={190} rot={-6} label="Blue ethernet cable" delay={0.3} />
        <Sticker art="keyCmd" x={22} y={22} w={70} rot={-12} label="Lime code key" desktopOnly delay={1.5} />
        <Sticker art="mouse" x={6} y={64} w={70} rot={18} label="Computer mouse" desktopOnly delay={2.2} />
        <Sticker art="floppy" x={14} y={78} w={96} rot={-8} label="Blue floppy disk" desktopOnly delay={0.9} />
        <Sticker art="camera" x={78} y={8} w={140} rot={8} label="Camera" desktopOnly delay={1.9} />
        <Sticker art="usb" x={80} y={40} w={130} rot={-14} label="USB stick" desktopOnly delay={2.7} />
        <Sticker art="star" x={72} y={70} w={64} rot={10} label="Gold star" desktopOnly delay={0.4} />
        <Sticker art="tea" x={86} y={68} w={84} rot={-6} label="Glass of Moroccan mint tea" desktopOnly delay={1.2} />
        <Sticker art="pin" x={60} y={6} w={54} rot={-4} label="Map pin" desktopOnly delay={3.1} />

        <div className="relative z-10 mx-auto max-w-2xl pb-10 pt-20 md:py-24">
          <Eyebrow href="#fixations" />
          <Title id="fix-t" lines={fixations.title} className="text-[clamp(2.8rem,7vw,6.4rem)]" />
          <ul data-reveal="stagger" className="typewriter mt-10 space-y-3 text-[12px] md:ml-8 md:mt-12 md:space-y-2 md:text-[13px]">
            {fixations.items.map((f) => (
              <li key={f} className="flex gap-3">
                <span className="text-lime" aria-hidden="true">●</span>
                {f}
              </li>
            ))}
          </ul>
        </div>
        {/* phones: a small row of stickers under the list instead of around it */}
        <div className="relative z-10 mx-auto mb-8 h-[110px] max-w-[340px] md:hidden">
          <Sticker art="floppy" x={2} y={0} w={130} rot={-8} label="Blue floppy disk" delay={0.9} />
          <Sticker art="usb" x={34} y={34} w={170} rot={-10} label="USB stick" delay={2.7} />
          <Sticker art="tea" x={78} y={-6} w={120} rot={6} label="Glass of Moroccan mint tea" delay={1.2} />
        </div>
        <p data-reveal="fade" className="typewriter relative z-10 text-center text-[11px] text-white/70">
          {fixations.note}
        </p>
      </section>

      {/* ───────────── 6. CONTACT ───────────── */}
      <section id="contact" data-theme="dark" aria-labelledby="contact-t" className={`grid-black relative overflow-hidden border-t border-white/10 pb-10 pt-20 text-white md:pt-28 ${pad}`}>
        <Sticker art="keyEsc" x={82} y={8} w={84} rot={10} label="Escape key" desktopOnly delay={0.7} />
        <Sticker art="sticky" x={70} y={30} w={130} rot={6} label="Sticky note: TODO ship it, drink atay" desktopOnly delay={1.6} />

        <Eyebrow href="#contact" />
        <Title id="contact-t" lines={[contact.title]} emoji={contact.emoji} className="text-[clamp(3rem,8vw,7.4rem)]" />
        <p data-reveal="fade" className="typewriter mt-8 max-w-lg text-[13px] text-white/90">{contact.text}</p>

        <a
          href={`mailto:${contact.email}`}
          data-reveal="fade"
          className="wipe mt-14 inline-block break-all font-display text-[clamp(1.6rem,4.6vw,4rem)] font-extrabold italic tracking-[-0.04em] text-lime"
        >
          {contact.email}
        </a>
        <div className="typewriter mt-6 flex flex-wrap gap-8 text-[12px]">
          <CopyEmail email={contact.email} />
          {contact.socials.map((s) => (
            <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="wipe">
              {s.label} ↗
            </a>
          ))}
        </div>

        <footer className="typewriter mt-20 flex md:mt-32 flex-col justify-between gap-2 border-t border-white/15 pt-6 text-[11px] text-white/60 sm:flex-row">
          <span>© {new Date().getFullYear()} {site.firstName} {site.lastName}</span>
          <span>{contact.footer}</span>
        </footer>
      </section>
    </Reveal>
  );
}
