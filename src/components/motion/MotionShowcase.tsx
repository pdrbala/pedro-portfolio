"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";
import { Play, X, Plus, Minus } from "lucide-react";
import Image from "next/image";
import "./film-folders.css";
import { VideoPlayer } from "@/components/motion/VideoPlayer";
import { WorldSwitch } from "@/components/ui/WorldSwitch";
import { folders, statsChecked, getMotion, type MotionItem } from "@/data/motion";
import { useLang } from "@/i18n/LanguageProvider";
import { asset, cn } from "@/lib/utils";

const metrics = ["views", "likes", "comments"] as const;

function Preview({ item, playing }: { item: MotionItem; playing: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video || !playing) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    function sync() {
      if (visible && !document.hidden && !preference.matches) video!.play().catch(() => {});
      else video!.pause();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(video);
    preference.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      video.pause();
    };
  }, [playing]);

  if (!item.src) return null;
  return <video ref={ref} muted loop playsInline preload="none" aria-hidden="true"
    poster={asset(item.poster)} src={asset(item.src)}
    className={cn("absolute inset-0 size-full", item.orientation === "portrait" ? "object-contain" : "object-cover")} />;
}

export function MotionShowcase() {
  const { t, lang, chosen } = useLang();
  const items = getMotion(lang);
  const hero = items[0];
  const [selection, setSelection] = useState(hero.slug);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const item = items.find(film => film.slug === selection) ?? hero;
  const locale = lang === "pt" ? "pt-BR" : "en-US";

  function watch(film: MotionItem) {
    setSelection(film.slug);
    dialog.current?.showModal();
    setOpen(true);
  }
  return (
    <section className="overflow-hidden pt-20 sm:pt-24">
      <div className="mx-auto max-w-[110rem] px-4 sm:px-10">
        <div className="relative isolate scroll-mt-20 overflow-hidden bg-black text-white sm:scroll-mt-24">
          <div className="relative h-[clamp(21rem,62svh,48rem)]">
            <Preview item={hero} playing={chosen && !open} />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/30" />
            <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-5 sm:p-10">
              <div aria-live="polite">
                <p className="label mb-2">{hero.year} / {hero.type}</p>
                <h1 className="display text-[clamp(2.8rem,7vw,7rem)] leading-none">{hero.title}</h1>
              </div>
              <button type="button" onClick={() => watch(hero)} className="label inline-flex items-center gap-3 bg-accent px-5 py-4 text-white hover:bg-white hover:text-black">
                <Play size={16} fill="currentColor" aria-hidden />{t.motion.watch}
              </button>
            </div>
          </div>
        </div>
        <div className="mt-8 mb-4 flex items-baseline justify-between border-b border-foreground pb-3">
          <h2 className="heading text-2xl">{t.motion.label}</h2>
          <span className="label">{items.length} {t.motion.count}</span>
        </div>
        <div className="grid items-start gap-x-6 gap-y-8 sm:grid-cols-2 xl:grid-cols-4">
          {folders.map(folder => {
            const films = items.filter(film => film.folder === folder.id);
            if (!films.length) return null;
            const isOpen = expanded === folder.id;
            const summaryMetrics = "summary" in folder ? folder.summary : metrics;
            const stats = summaryMetrics.flatMap(key => {
              const values = films.flatMap(film => film[key] == null ? [] : [film[key]]);
              if (!values.length) return [];
              const total = values.reduce((sum, value) => sum + value, 0).toLocaleString(locale);
              const coverage = values.length < films.length
                ? " (" + values.length + "/" + films.length + " " + t.motion.posts + ")"
                : "";
              return [total + " " + t.motion[key] + coverage];
            });
            return <article key={folder.id} className="folder-collection">
              <button type="button" className="film-folder w-full text-left" aria-expanded={isOpen}
                aria-controls={folder.id} onPointerEnter={e => { if (e.pointerType === "mouse") setHover(folder.id); }}
                onPointerLeave={() => setHover(null)} onFocus={() => setHover(folder.id)} onBlur={() => setHover(null)}
                onClick={() => setExpanded(isOpen ? null : folder.id)}>
                <span className="folder-stage" aria-hidden>
                  {films.slice(0, 3).map((film, i) => <span className="folder-print" key={film.slug} style={{ zIndex: 3-i }}>
                    <Image src={asset(film.poster)} width={150} height={217} alt="" sizes="150px" className="size-full object-cover" />
                    {i === 0 && hover === folder.id && !open && <Preview item={film} playing={chosen} />}
                  </span>)}
                  <span className="folder-sleeve">
                    <span className="label">{films.length} {films.length === 1 ? t.motion.single : t.motion.count}</span>
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </span>
                <span className="heading mt-3 block text-xl">{folder[lang]}{isOpen && <Minus size={18} className="ml-2 inline" aria-hidden />}</span>
              </button>
              {stats.length > 0 && <p className="mt-1 text-sm">{stats.join(" · ")}
                <small className="block text-muted">{t.motion.checked} {new Date(statsChecked + "T12:00:00Z").toLocaleDateString(locale, { timeZone: "UTC" })}</small>
              </p>}
              <div id={folder.id} hidden={!isOpen} className="reel-fan">
                {films.map((film, i) => {
                  const slot = i % 3;
                  const rowSize = Math.min(3, films.length - i + slot);
                  const offset = slot - (rowSize - 1) / 2;
                  return <button key={film.slug} type="button" onClick={() => watch(film)}
                    aria-label={t.motion.watch + " · " + film.title} className="reel-card"
                    style={{ "--angle": offset * 9 + "deg", "--delay": slot * 45 + "ms",
                      "--start": (1 - slot) * 65 + "%" } as CSSProperties}>
                    <Image src={asset(film.poster)} alt="" width={240} height={426}
                      sizes="(min-width: 1280px) 9vw, 28vw" className="size-full object-cover" />
                    <span className="reel-caption"><Play size={13} fill="currentColor" aria-hidden />{film.title}</span>
                  </button>;
                })}
              </div>
            </article>;
          })}
        </div>
      </div>
      <div className="mt-16 sm:mt-24"><WorldSwitch /></div>
      <dialog ref={dialog} onClose={() => setOpen(false)} aria-label={item.title}
        onClick={(event) => { if (event.target === dialog.current) dialog.current.close(); }}
        className="fixed inset-0 m-auto max-h-[95dvh] max-w-[96vw] bg-transparent text-white backdrop:bg-black/95">
        <div className="mb-2 flex items-center justify-between gap-6">
          <span className="label">{item.title}</span>
          <button type="button" onClick={() => dialog.current?.close()} className="label flex items-center gap-2 p-2">
            {t.nav.close}<X size={16} aria-hidden />
          </button>
        </div>
        {open && item.src && <VideoPlayer src={asset(item.src)} poster={asset(item.poster)}
          className={item.orientation === "portrait" ? "aspect-[9/16] w-[min(90vw,44dvh)]" : "aspect-video w-[min(94vw,144dvh,80rem)]"} />}
        {open && !item.src && item.post && <a href={`https://www.instagram.com/p/${item.post}/`} target="_blank" rel="noreferrer" className="block">
          <Image src={asset(item.poster)} width={480} height={640} alt={item.title} className="max-h-[70dvh] w-auto max-w-[90vw] object-contain" />
        </a>}
        {open && item.post && (
          <dl className="my-2 grid grid-cols-3 gap-2 border-y border-white/25 py-2 text-center">
            {metrics.map(key => (
              <div key={key}>
                <dt className="text-xs text-white/75">{t.motion[key]}</dt>
                <dd className="font-semibold tabular-nums">
                  {item[key]?.toLocaleString(locale) ?? t.motion.unavailable}
                </dd>
              </div>
            ))}
          </dl>
        )}
        {item.post && <a href={`https://www.instagram.com/p/${item.post}/`} target="_blank" rel="noreferrer" className="label mt-2 inline-block underline">{t.motion.original} ↗</a>}
      </dialog>
    </section>
  );
}
