"use client";
import { useEffect, useRef, useState } from "react";
import type { Film, FilmCut } from "./data";

/* ── A client's own site, played like someone visiting it for the first time.

   The address bar is clicked, the domain types in, the page loads, scrolls
   through their work to the services, and a service opens and gets booked.
   Real captures of the site do the work: one tall page (its header slides away
   on scroll, just like the real one) and the open service sheet. A browser window on wide screens,
   an iPhone on narrow ones. Plays only while on screen; still for anyone who
   prefers reduced motion. */

const PHASES = [
  ["blank", 1000],
  ["focus", 420],
  ["type", 1450],
  ["go", 760],
  ["hero", 1500],
  ["scroll1", 1450],
  ["work", 1050],
  ["scroll2", 1450],
  ["aim", 850],
  ["click", 420],
  ["sheet", 1250],
  ["book", 1150],
  ["outro", 900],
] as const;
type Phase = (typeof PHASES)[number][0];
const I = (p: Phase) => PHASES.findIndex(([n]) => n === p);

function useReduced() {
  const [r, setR] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    setR(m.matches);
    const on = () => setR(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return r;
}

function useFilm(domain: string, ref: React.RefObject<HTMLElement>, ready: boolean) {
  const reduce = useReduced();
  const [inView, setInView] = useState(false);
  const [i, setI] = useState(0);
  const [typed, setTyped] = useState(0);
  const [taps, setTaps] = useState(0);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);

  const playing = inView && !reduce && ready;
  useEffect(() => {
    if (!playing) return;
    const name = PHASES[i][0];
    const ts: ReturnType<typeof setTimeout>[] = [];
    let iv: ReturnType<typeof setInterval> | undefined;
    const at = (ms: number, fn: () => void) => ts.push(setTimeout(fn, ms));
    const press = () => {
      setTaps((t) => t + 1);
      setPressed(true);
      at(170, () => setPressed(false));
    };
    if (name === "blank") setTyped(0);
    if (name === "focus") at(80, press);
    if (name === "type")
      at(140, () => {
        iv = setInterval(() => setTyped((n) => Math.min(domain.length, n + 1)), 62);
      });
    if (name === "go") setTyped(domain.length);
    if (name === "click") at(90, press);
    if (name === "book") at(140, press);
    ts.push(setTimeout(() => setI((n) => (n + 1) % PHASES.length), PHASES[i][1]));
    return () => {
      ts.forEach(clearTimeout);
      if (iv) clearInterval(iv);
    };
  }, [i, playing, domain]);

  const p = reduce ? I("hero") : i;
  return { p, typed: reduce ? domain.length : typed, taps, pressed };
}

// Fixed-size canvas, scaled to whatever width it is given.
function useScale(w: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / w));
    ro.observe(el);
    return () => ro.disconnect();
  }, [w]);
  return { ref, scale };
}

function state(p: number, typed: number, domain: string, cut: FilmCut) {
  const after = (n: Phase) => p >= I(n);
  return {
    after,
    url: after("focus") ? (after("go") ? domain : domain.slice(0, typed)) : "",
    focused: after("focus") && !after("go"),
    loading: p === I("go"),
    start: !after("go") || p === I("outro"),
    resetting: !after("go"),
    scroll: after("scroll2") ? cut.stops.end : after("scroll1") ? cut.stops.work : 0,
    sheet: after("sheet"),
  };
}

// Counts the film's captures as they finish loading, including any already cached.
function useLoaded(n: number) {
  const [done, setDone] = useState<Set<string>>(() => new Set());
  const onLoad = (e: React.SyntheticEvent<HTMLImageElement> | HTMLImageElement) => {
    const img = "currentTarget" in e ? e.currentTarget : e;
    if (img.complete && img.naturalWidth) setDone((d) => (d.has(img.src) ? d : new Set(d).add(img.src)));
  };
  return { ready: done.size >= n, onLoad };
}

function Page({ cut, s, top, onLoad }: { cut: FilmCut; s: ReturnType<typeof state>; top: number; onLoad: (e: React.SyntheticEvent<HTMLImageElement> | HTMLImageElement) => void }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    box.current?.querySelectorAll("img").forEach((img) => onLoad(img));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const ease = "cubic-bezier(0.65, 0, 0.35, 1)";
  return (
    <div className="fzf-view" ref={box} style={{ top, width: cut.w, height: cut.h }}>
      <img
        className="fzf-page"
        src={`${cut.src}-page.jpg`}
        alt=""
        loading="lazy"
        decoding="async"
        width={cut.w}
        height={cut.pageH}
        onLoad={onLoad}
        style={{ transform: `translateY(${-s.scroll}px)`, transition: s.resetting ? "none" : `transform 1.4s ${ease}` }}
      />
      <img
        className="fzf-layer fzf-sheet"
        src={`${cut.src}-sheet.jpg`}
        alt=""
        loading="lazy"
        decoding="async"
        onLoad={onLoad}
        style={{
          height: cut.h,
          opacity: s.sheet ? 1 : 0,
          transform: s.sheet ? "none" : "translateY(18px)",
          transition: s.resetting ? "none" : "opacity .45s ease, transform .55s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      />
    </div>
  );
}

function StartPage({ on, mobile }: { on: boolean; mobile?: boolean }) {
  return (
    <div className={`fzf-start${mobile ? " m" : ""}`} style={{ opacity: on ? 1 : 0, transitionDelay: on ? "0s" : ".32s" }}>
      <p>Favorites</p>
      <div>
        {Array.from({ length: 8 }, (_, k) => (
          <i key={k} />
        ))}
      </div>
    </div>
  );
}

function Lock() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden>
      <path d="M4.5 7V5.2a3.5 3.5 0 0 1 7 0V7" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <rect x="3" y="7" width="10" height="7.5" rx="1.8" fill="currentColor" />
    </svg>
  );
}

/* ── Browser window, for wide screens ───────────────────────────────────────── */

const BAR = 64;

function DesktopCut({ film }: { film: Film }) {
  const cut = film.desktop;
  const W = cut.w;
  const H = BAR + cut.h;
  const { ref, scale } = useScale(W);
  const { ready, onLoad } = useLoaded(2);
  const { p, typed, taps, pressed } = useFilm(film.domain, ref, ready);
  const s = state(p, typed, film.domain, cut);

  const url = { x: 600, y: 34 };
  const card = { x: cut.card.x + 470, y: BAR + cut.card.y + cut.card.h / 2 };
  const book = { x: cut.book.x + cut.book.w / 2, y: BAR + cut.book.y + cut.book.h / 2 };
  const rest = { x: 860, y: 520 };
  const aim = s.after("sheet") ? book : s.after("aim") ? card : s.after("go") ? rest : url;

  return (
    <div className="fzf-desk" ref={ref} style={{ aspectRatio: `${W} / ${H}` }}>
      <div className="fzf-canvas fzf-window" style={{ width: W, height: H, transform: `scale(${scale})`, opacity: scale ? 1 : 0 }}>
        <div className="fzf-bar" style={{ height: BAR }}>
          <span className="fzf-lights">
            <i />
            <i />
            <i />
          </span>
          <span className="fzf-arrows">
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="M15 5l-7 7 7 7" />
            </svg>
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="M9 5l7 7-7 7" />
            </svg>
          </span>
          <span className={`fzf-url${s.focused ? " on" : ""}`}>
            {s.url ? (
              <>
                {s.after("go") ? <Lock /> : null}
                <b>{s.url}</b>
                {s.focused ? <em className="fzf-caret" /> : null}
              </>
            ) : s.focused ? (
              <em className="fzf-caret" />
            ) : (
              <span className="ph">Search or enter website name</span>
            )}
          </span>
          <span className={`fzf-load${s.loading ? " go" : ""}`} />
        </div>
        <Page cut={cut} s={s} top={BAR} onLoad={onLoad} />
        <div className="fzf-startwrap" style={{ top: BAR }}>
          <StartPage on={s.start} />
        </div>
        <span key={taps} className="fzf-ring" style={{ left: aim.x, top: aim.y, animationPlayState: taps ? "running" : "paused" }} />
        <svg
          className={`fzf-cursor${pressed ? " down" : ""}`}
          style={{ transform: `translate(${aim.x}px, ${aim.y}px)` }}
          viewBox="0 0 24 24"
          aria-hidden
        >
          <path d="M5 2.5v17.2l4.3-4.1 2.7 6.2 3-1.3-2.7-6.1h6z" fill="#111" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}

/* ── iPhone, for narrow screens ─────────────────────────────────────────────── */

const STATUS = 54;
const BEZEL = 14;

function MobileCut({ film }: { film: Film }) {
  const cut = film.mobile;
  const SW = cut.w;
  const SH = STATUS + cut.h;
  const W = SW + BEZEL * 2;
  const H = SH + BEZEL * 2;
  const { ref, scale } = useScale(W);
  const { ready, onLoad } = useLoaded(2);
  const { p, typed, taps } = useFilm(film.domain, ref, ready);
  const s = state(p, typed, film.domain, cut);

  const url = { x: SW / 2, y: SH - 51 };
  const card = { x: cut.card.x + cut.card.w * 0.42, y: STATUS + cut.card.y + cut.card.h / 2 };
  const book = { x: cut.book.x + cut.book.w / 2, y: STATUS + cut.book.y + cut.book.h / 2 };
  const tapAt = s.after("book") ? book : s.after("click") ? card : url;
  const barFull = !s.after("scroll1");
  const barHidden = s.after("sheet") && !s.start;

  return (
    <div className="fzf-mob" ref={ref} style={{ aspectRatio: `${W} / ${H}` }}>
      <div className="fzf-canvas fzf-phone" style={{ width: W, height: H, padding: BEZEL, transform: `scale(${scale})`, opacity: scale ? 1 : 0 }}>
        <div className="fzf-screen" style={{ width: SW, height: SH }}>
          <div className="fzf-status" style={{ height: STATUS }}>
            <b>9:41</b>
            <span className="fzf-island" />
            <span className="fzf-icons">
              <i />
              <i />
              <i />
            </span>
          </div>
          <Page cut={cut} s={s} top={STATUS} onLoad={onLoad} />
          <div className="fzf-startwrap" style={{ top: STATUS }}>
            <StartPage on={s.start} mobile />
          </div>
          <div className={`fzf-mbar${barFull || s.start ? "" : " min"}${barHidden ? " gone" : ""}`}>
            <span className={`fzf-pill${s.focused ? " on" : ""}`}>
              {s.url ? (
                <>
                  {s.after("go") ? <Lock /> : null}
                  <b>{s.url}</b>
                  {s.focused ? <em className="fzf-caret" /> : null}
                </>
              ) : s.focused ? (
                <em className="fzf-caret" />
              ) : (
                <span className="ph">Search or enter website</span>
              )}
            </span>
            <span className={`fzf-load${s.loading ? " go" : ""}`} />
          </div>
          <span key={taps} className="fzf-tap" style={{ left: tapAt.x, top: tapAt.y, animationPlayState: taps ? "running" : "paused" }} />
        </div>
      </div>
    </div>
  );
}

export default function SiteFilm({ film }: { film: Film }) {
  return (
    <figure className="fzf" role="img" aria-label={`A preview of the site opening at ${film.domain}`}>
      <DesktopCut film={film} />
      <MobileCut film={film} />
      <figcaption className="fzp-label">{film.caption}</figcaption>
    </figure>
  );
}
