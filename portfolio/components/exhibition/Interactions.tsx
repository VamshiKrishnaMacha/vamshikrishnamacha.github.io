"use client";

import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import Image from "next/image";
import { Maximize2 } from "lucide-react";
import { AppearanceSelect } from "./Appearance";

export function HeroDepth({ children }: { children: ReactNode }) {
  function move(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse") return;
    const hero = event.currentTarget;
    const bounds = hero.getBoundingClientRect();
    hero.style.setProperty("--portrait-x", ((event.clientX - bounds.left) / bounds.width - .5) * 18 + "px");
    hero.style.setProperty("--portrait-y", ((event.clientY - bounds.top) / bounds.height - .5) * 12 + "px");
  }

  return <section id="top" className="hero-stage" aria-labelledby="intro-title" onPointerMove={move} onPointerLeave={(event) => {
    event.currentTarget.style.removeProperty("--portrait-x");
    event.currentTarget.style.removeProperty("--portrait-y");
  }}>{children}</section>;
}

export function HeaderTools() {
  const progress = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const update = () => {
      const fraction = window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (progress.current) progress.current.style.transform = "scaleX(" + fraction + ")";
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return <>
    <AppearanceSelect />
    <span ref={progress} className="reading-progress" aria-hidden="true" style={{ transform: "scaleX(0)" }} />
  </>;
}

export function FilterList({ items, kind }: { items: string[][]; kind: "skills" | "credentials" }) {
  const [filter, setFilter] = useState("");
  const [category, setCategory] = useState("");
  const categories = [...new Set(items.map(([group]) => group))];
  const displayed = items.filter((item) => (!category || item[0] === category) && item.join(" ").toLowerCase().includes(filter.trim().toLowerCase()));
  return <>
    <div className="filter-bar">
      <label>Search {kind}<input type="search" value={filter} onChange={(event) => setFilter(event.target.value)} /></label>
      {kind === "credentials" && <label>Category<select value={category} onChange={(event) => setCategory(event.target.value)}>
        <option value="">All categories</option>{categories.map((group) => <option key={group}>{group}</option>)}
      </select></label>}
    </div>
    <p className="sr-only" aria-live="polite">{displayed.length} results</p>
    <div className="item-grid">
      {displayed.map(([group, title, issuer, date]) => kind === "skills" ? <article className="surface" key={group}><h3>{group}</h3><p>{title}</p></article> :
        <details className="surface" key={title}><summary>{title}</summary><p>{issuer} · {date}</p><p className="muted">{group}</p></details>)}
    </div>
    {!displayed.length && <p>No matching {kind}.</p>}
  </>;
}

export function EventPhoto({ src, thumbnail, alt, caption }: { src: string; thumbnail: string; alt: string; caption: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return <>
    <figure className="event-frame">
      <button type="button" onClick={() => dialog.current?.showModal()} aria-label="Expand DevFest photograph">
        <Image src={thumbnail} alt={alt} width={480} height={1041} sizes="(max-width: 740px) 94vw, 480px" />
        <span className="photo-enlarge" aria-hidden="true"><Maximize2 size={16} /> View photograph</span>
      </button>
      <figcaption>{caption}</figcaption>
    </figure>
    <dialog ref={dialog} className="photo-dialog" aria-label={caption}>
      <form method="dialog"><button type="submit" className="button">Close</button></form>
      <Image src={src} alt={alt} width={480} height={1041} />
      <p>{caption}</p>
    </dialog>
  </>;
}
