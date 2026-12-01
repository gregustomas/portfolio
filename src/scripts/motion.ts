/* ============================================================
   Motion layer — everything is opt-in through data attributes:
   [data-split]      headline words rise from a mask
   [data-reveal]     fade + rise on enter
   [data-clip]       image frame wipes open, inner image settles
   [data-parallax]   inner image drifts while scrolling
   [data-fly]        hero: fly through a window cut into the wall
   [data-cyl]        projects on a turning cylinder, info swaps around the front card
   [data-reel]       services pin and drive past horizontally like film scenes
   [data-open]       case-study window opens to full screen
   [data-cursor]     custom "Zobrazit" cursor on hover
   [data-magnetic]   button leans toward the pointer
   [data-preview]    floating image preview on hover (service rows)
   video[data-src]   lazy video, plays only while visible
   ============================================================ */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const EASE = "power4.out";

function splitWords(el: HTMLElement) {
  const label = (el.textContent ?? "").replace(/\s+/g, " ").trim();
  const frag = document.createDocumentFragment();
  const walk = (node: Node, cls: string) => {
    Array.from(node.childNodes).forEach((child) => {
      if (child instanceof HTMLElement && child.hasAttribute("data-keep")) {
        frag.appendChild(child);
        return;
      }
      if (child.nodeType === Node.TEXT_NODE) {
        (child.textContent ?? "").split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) return void frag.appendChild(document.createTextNode(" "));
          const w = document.createElement("span");
          w.className = "w";
          const inner = document.createElement("span");
          inner.className = cls ? `wi ${cls}` : "wi";
          inner.textContent = part;
          w.appendChild(inner);
          frag.appendChild(w);
        });
      } else if ((child as Element).tagName === "BR") {
        frag.appendChild(document.createElement("br"));
      } else {
        walk(child, (child as Element).className || "");
      }
    });
  };
  walk(el, "");
  el.textContent = "";
  el.appendChild(frag);
  el.setAttribute("aria-label", label);
  el.querySelectorAll(".w").forEach((w) => w.setAttribute("aria-hidden", "true"));
  el.classList.add("is-split");
}

export function initMotion() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  /* ---------- Smooth scroll ---------- */
  let lenis: Lenis | null = null;
  if (!reduced) {
    lenis = new Lenis({ lerp: 0.09 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis!.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  // targets living inside a pinned horizontal reel can't be scrolled to directly;
  // the reel registers a scroll position for each of them here
  const jumps = new Map<string, () => number>();
  const scrollToY = (y: number, immediate = false) =>
    lenis ? lenis.scrollTo(y, { duration: 1.6, immediate }) : window.scrollTo({ top: y, behavior: immediate ? "auto" : "smooth" });

  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) =>
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href")!;
      const jump = jumps.get(id);
      if (jump) {
        e.preventDefault();
        return scrollToY(jump());
      }
      const target = id === "#" ? 0 : document.querySelector<HTMLElement>(id);
      if (target === null) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(target, { duration: 1.6 });
      else if (target === 0) window.scrollTo(0, 0);
      else target.scrollIntoView();
    }),
  );
  // arriving with a hash (e.g. /sluzby#e-shop) — land on it once every trigger is measured
  // re-run after late refreshes (fonts, images) so the target is measured on the final layout,
  // but never once the visitor has started scrolling on their own
  let userMoved = false;
  const markMoved = () => (userMoved = true);
  ["wheel", "touchstart", "keydown"].forEach((ev) => window.addEventListener(ev, markMoved, { once: true, passive: true }));
  const landOnHash = () => {
    if (!location.hash || userMoved) return;
    const jump = jumps.get(location.hash);
    if (jump) return scrollToY(jump(), true);
    const t = document.querySelector<HTMLElement>(location.hash);
    if (t) lenis ? lenis.scrollTo(t, { immediate: true, offset: -90 }) : t.scrollIntoView();
  };

  /* ---------- Nav: tucks away on the way down, returns on the way up ---------- */
  const nav = document.querySelector<HTMLElement>(".nav");
  if (nav) {
    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        const y = self.scroll();
        nav.classList.toggle("is-scrolled", y > 40);
        const menuOpen = document.documentElement.classList.contains("menu-open");
        nav.classList.toggle("is-hidden", !menuOpen && y > 300 && self.direction === 1);
      },
    });
  }

  /* ---------- Lazy videos ---------- */
  const vio = new IntersectionObserver(
    (entries) =>
      entries.forEach(({ target, isIntersecting }) => {
        const v = target as HTMLVideoElement;
        if (isIntersecting) {
          if (!v.getAttribute("src") && v.dataset.src) v.src = v.dataset.src;
          if (!reduced) v.play().catch(() => {});
        } else v.pause();
      }),
    { rootMargin: "300px 0px" },
  );
  document.querySelectorAll<HTMLVideoElement>("video[data-src], video[autoplay]").forEach((v) => vio.observe(v));

  /* ---------- Cylinder carousel: scroll turns the ring, info swaps around the front card ---------- */
  document.querySelectorAll<HTMLElement>("[data-cyl]").forEach((section) => {
    const ring = section.querySelector<HTMLElement>(".cyl-ring")!;
    const cards = Array.from(section.querySelectorAll<HTMLElement>(".cyl-card"));
    const metas = Array.from(section.querySelectorAll<HTMLElement>(".cyl-meta"));
    const counter = section.querySelector<HTMLElement>(".cyl-i");
    const n = cards.length;
    let active = -1;

    const setActive = (i: number) => {
      if (i === active) return;
      active = i;
      metas.forEach((m, k) => {
        m.classList.toggle("is-active", k === i);
        m.setAttribute("aria-hidden", String(k !== i));
      });
      cards.forEach((c, k) => c.classList.toggle("is-active", k === i));
      if (counter) counter.textContent = String(i + 1).padStart(2, "0");
    };
    const render = (pos: number) => {
      ring.style.setProperty("--pos", String(pos));
      cards.forEach((c, k) => {
        const d = Math.min(Math.abs(k - pos), 2);
        c.style.setProperty("--dim", String(d));
      });
      setActive(Math.round(pos));
    };
    render(0);

    const range = () => section.offsetHeight - window.innerHeight;
    const proxy = { pos: 0 };
    ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        const target = self.progress * (n - 1);
        if (reduced) render(target);
        else gsap.to(proxy, { pos: target, duration: 0.6, ease: "power3.out", overwrite: true, onUpdate: () => render(proxy.pos) });
      },
    });

    const goTo = (i: number) => {
      const y = section.offsetTop + (range() * Math.max(0, Math.min(n - 1, i))) / (n - 1);
      if (lenis) lenis.scrollTo(y, { duration: 1.2 });
      else window.scrollTo({ top: y, behavior: reduced ? "auto" : "smooth" });
    };
    section.querySelector(".cyl-prev")?.addEventListener("click", () => goTo(active - 1));
    section.querySelector(".cyl-next")?.addEventListener("click", () => goTo(active + 1));
    cards.forEach((c, k) =>
      c.addEventListener("click", (e) => {
        if (k === active) return; // the front card opens the project
        e.preventDefault();
        goTo(k);
      }),
    );
  });

  /* ---------- Service reel: pinned, scenes drive past horizontally ---------- */
  document.querySelectorAll<HTMLElement>("[data-reel]").forEach((section) => {
    const stage = section.querySelector<HTMLElement>(".reel-stage")!;
    const track = section.querySelector<HTMLElement>(".reel-track")!;
    const scenes = Array.from(section.querySelectorAll<HTMLElement>(".reel-scene"));
    const counter = section.querySelector<HTMLElement>(".reel-i");
    const bar = section.querySelector<HTMLElement>(".reel-bar i");
    const n = scenes.length;

    gsap.matchMedia().add("(min-width: 900px)", () => {
      // exactly far enough to bring the last scene flush with the left edge
      const distance = () => scenes[n - 1].offsetLeft;
      const pan = gsap.fromTo(
        track,
        { x: 0 },
        {
          x: () => -distance(),
          ease: "none",
          immediateRender: false,
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: stage,
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const i = Math.round(self.progress * (n - 1));
              if (counter) counter.textContent = String(i + 1).padStart(2, "0");
              if (bar) bar.style.transform = `scaleX(${self.progress})`;
            },
          },
        },
      );
      const st = pan.scrollTrigger!;
      scenes.forEach((scene, i) => {
        if (scene.id) jumps.set(`#${scene.id}`, () => st.start + ((st.end - st.start) * i) / Math.max(1, n - 1));
        if (reduced || i === 0) return;
        // each scene arrives with a little depth: the shot settles, the copy trails behind
        const along = { trigger: scene, containerAnimation: pan, start: "left right", end: "left left", scrub: true };
        gsap.fromTo(scene.querySelector(".reel-media"), { scale: 0.84 }, { scale: 1, ease: "none", scrollTrigger: along });
        gsap.fromTo(scene.querySelector(".reel-text"), { x: 160, autoAlpha: 0.2 }, { x: 0, autoAlpha: 1, ease: "none", scrollTrigger: along });
      });
      return () => scenes.forEach((sc) => sc.id && jumps.delete(`#${sc.id}`));
    });
  });

  /* ---------- Split headlines ---------- */
  const splits = Array.from(document.querySelectorAll<HTMLElement>("[data-split]"));
  splits.forEach(splitWords);

  if (reduced) {
    ScrollTrigger.refresh();
    landOnHash();
    return;
  }

  splits.forEach((el) => {
    const words = el.querySelectorAll(".wi");
    gsap.set(words, { yPercent: 115 });
    gsap.to(words, {
      yPercent: 0,
      duration: 1.2,
      ease: EASE,
      stagger: 0.06,
      delay: Number(el.dataset.delay ?? 0),
      // drop the transform once settled so the text is painted as text again, not a moved bitmap
      clearProps: "transform",
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
    });
  });

  /* ---------- Reveals ---------- */
  gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
    const kids = el.dataset.reveal === "stagger" ? Array.from(el.children) : [el];
    gsap.from(kids, {
      y: 40,
      autoAlpha: 0,
      duration: 1.1,
      ease: "power3.out",
      stagger: 0.08,
      delay: Number(el.dataset.delay ?? 0),
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
    });
  });

  /* ---------- Image frames wipe open ---------- */
  gsap.utils.toArray<HTMLElement>("[data-clip]").forEach((frame) => {
    const media = frame.querySelector("img, video");
    const tl = gsap.timeline({ scrollTrigger: { trigger: frame, start: "top 88%", once: true } });
    tl.fromTo(frame, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.inOut" });
    if (media) tl.fromTo(media, { scale: 1.3 }, { scale: 1, duration: 1.8, ease: "expo.out" }, 0.2);
  });

  gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
    gsap.fromTo(
      el,
      { yPercent: -6 },
      {
        yPercent: 6,
        ease: "none",
        scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
      },
    );
  });

  /* ---------- Hero: the camera flies through the window in the wall ----------
     The wall is a viewport-sized plane with the window cut out by an SVG mask.
     (A giant box-shadow used to be the wall; scaled ~15x Chrome rasterised it in
     patches, which broke the hero when scrolling back up.) */
  document.querySelectorAll<HTMLElement>("[data-fly]").forEach((section) => {
    const wall = section.querySelector<HTMLElement>(".fly-wall")!;
    const win = section.querySelector<HTMLElement>(".fly-window")!;
    const bgs = Array.from(section.querySelectorAll<HTMLElement>(".fly-bg"));
    const slides = Array.from(section.querySelectorAll<HTMLElement>(".fly-slide"));

    // measure with the wall's transform removed, so this is right even mid-animation
    const measure = () => {
      const saved = wall.style.transform;
      wall.style.transform = "none";
      const r = win.getBoundingClientRect();
      const w = wall.getBoundingClientRect();
      wall.style.transform = saved;
      return { r, w };
    };

    const cutWindow = (r: DOMRect, w: DOMRect) => {
      const x = r.left - w.left;
      const y = r.top - w.top;
      const rad = Math.min(parseFloat(getComputedStyle(win).borderTopLeftRadius) || 20, r.height / 2);
      const X = x + r.width;
      const Y = y + r.height;
      const hole =
        `M${x + rad} ${y}H${X - rad}A${rad} ${rad} 0 0 1 ${X} ${y + rad}V${Y - rad}` +
        `A${rad} ${rad} 0 0 1 ${X - rad} ${Y}H${x + rad}A${rad} ${rad} 0 0 1 ${x} ${Y - rad}` +
        `V${y + rad}A${rad} ${rad} 0 0 1 ${x + rad} ${y}Z`;
      const svg =
        `<svg xmlns="http://www.w3.org/2000/svg" width="${w.width}" height="${w.height}" viewBox="0 0 ${w.width} ${w.height}">` +
        `<path fill-rule="evenodd" d="M0 0H${w.width}V${w.height}H0Z${hole}"/></svg>`;
      const url = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
      wall.style.setProperty("mask-image", url);
      wall.style.setProperty("-webkit-mask-image", url);
      win.classList.add("is-cut");
    };

    let g = { cx: 0, cy: 0, cover: 1, dx: 0, dy: 0 };
    const layout = () => {
      const { r, w } = measure();
      cutWindow(r, w);
      const cx = r.left - w.left + r.width / 2;
      const cy = r.top - w.top + r.height / 2;
      g = {
        cx,
        cy,
        cover: Math.max(w.width / r.width, w.height / r.height) * 1.6,
        dx: w.width / 2 - cx,
        dy: w.height / 2 - cy,
      };
      gsap.set(wall, { transformOrigin: `${g.cx}px ${g.cy}px` });
    };
    layout();
    gsap.set(slides, { autoAlpha: 0, y: 60 });
    gsap.set(bgs.slice(1), { autoAlpha: 0 });

    let promoted = false;
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.9,
        invalidateOnRefresh: true,
        onRefresh: layout,
      },
      // Promote the wall to its own layer only when the flight starts near rest. Chrome fixes a
      // will-change layer's raster scale when it is created: promoted while the wall comes back
      // into view at ~10x (scrolling up), it was rasterised at 10x, ran out of tile memory and
      // drew in patches for a second. Hidden, it drops the layer; on the way back it paints
      // normally at its current size until it is at rest again.
      onUpdate: () => {
        const s = Number(gsap.getProperty(wall, "scale"));
        const visible = Number(gsap.getProperty(wall, "opacity")) > 0;
        if (s <= 1.001 || !visible) promoted = false;
        else if (!promoted && s < 1.3) promoted = true;
        const wc = promoted ? "transform" : "";
        if (wall.style.willChange !== wc) wall.style.willChange = wc;
      },
    });
    // Every tween here is fromTo with explicit start values. invalidateOnRefresh re-records
    // starting values on each refresh (fonts/images loading, resize); with plain .to()/.set()
    // a refresh while scrolled past the hero recorded the *end* state as the start, so the
    // wall never came back when scrolling up.
    const noPre = { immediateRender: false };

    // 0 → 1: fly through the window
    tl.fromTo(
      wall,
      { scale: 1, x: 0, y: 0 },
      { scale: () => g.cover, x: () => g.dx, y: () => g.dy, ease: "power2.in", duration: 1, ...noPre },
      0,
    )
      .fromTo(wall, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.01, ...noPre }, 1)
      .fromTo(bgs[0], { scale: 1.45, transformOrigin: "50% 92%" }, { scale: 1, ease: "power2.out", duration: 1.2 }, 0);

    // then one benefit per beat; the scene behind cross-fades to a new shot each time
    const BEAT = 1.1;
    slides.forEach((slide, i) => {
      const at = 1.05 + i * BEAT;
      if (i > 0) {
        tl.fromTo(slides[i - 1], { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -60, duration: 0.35, ease: "power2.in", ...noPre }, at - 0.3);
        if (bgs[i])
          tl.fromTo(bgs[i], { autoAlpha: 0, scale: 1.18 }, { autoAlpha: 1, scale: 1, duration: 0.7, ease: "power2.out", ...noPre }, at - 0.3);
      }
      tl.fromTo(slide, { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: "power3.out", ...noPre }, at);
    });
    tl.to({}, { duration: 0.5 });
  });

  /* ---------- Case study: the browser window zooms up to full screen ---------- */
  document.querySelectorAll<HTMLElement>("[data-open]").forEach((section) => {
    const frame = section.querySelector<HTMLElement>(".browser")!;
    const phone = () => window.innerWidth < 800;
    gsap.timeline({
      scrollTrigger: { trigger: section, start: "top bottom", end: "bottom bottom", scrub: 0.9, invalidateOnRefresh: true },
    }).fromTo(
      frame,
      { scale: () => (phone() ? 0.9 : 0.72), borderRadius: 36 },
      // it ends as a rounded window that shows the whole shot (see .case-open-stage)
      { scale: 1, borderRadius: 24, ease: "power2.inOut" },
    );
  });

  /* ---------- Pointer details (desktop only) ---------- */
  if (finePointer) {
    const cursor = document.querySelector<HTMLElement>(".cursor");
    if (cursor) {
      const label = cursor.querySelector<HTMLElement>(".cursor-label")!;
      const x = gsap.quickTo(cursor, "x", { duration: 0.45, ease: "power3" });
      const y = gsap.quickTo(cursor, "y", { duration: 0.45, ease: "power3" });
      window.addEventListener("pointermove", (e) => {
        x(e.clientX);
        y(e.clientY);
      });
      document.querySelectorAll<HTMLElement>("[data-cursor]").forEach((el) => {
        el.addEventListener("pointerenter", () => {
          label.textContent = el.dataset.cursor || "Zobrazit";
          cursor.classList.add("is-on");
        });
        el.addEventListener("pointerleave", () => cursor.classList.remove("is-on"));
      });
    }

    document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
      const x = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" });
      const y = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        x((e.clientX - r.left - r.width / 2) * 0.25);
        y((e.clientY - r.top - r.height / 2) * 0.35);
      });
      el.addEventListener("pointerleave", () => {
        x(0);
        y(0);
      });
    });

    const preview = document.querySelector<HTMLElement>(".preview");
    if (preview) {
      const img = preview.querySelector("img")!;
      const px = gsap.quickTo(preview, "x", { duration: 0.6, ease: "power3" });
      const py = gsap.quickTo(preview, "y", { duration: 0.6, ease: "power3" });
      document.querySelectorAll<HTMLElement>("[data-preview]").forEach((row) => {
        row.addEventListener("pointerenter", () => {
          img.src = row.dataset.preview!;
          preview.classList.add("is-on");
        });
        row.addEventListener("pointerleave", () => preview.classList.remove("is-on"));
        row.addEventListener("pointermove", (e) => {
          px(e.clientX);
          py(e.clientY);
        });
      });
    }
  }

  /* ---------- Settle all trigger positions once fonts/images are in ---------- */
  ScrollTrigger.sort();
  ScrollTrigger.refresh();
  requestAnimationFrame(landOnHash);
  // late layout shifts (fonts, posters) can land after the events below have already fired
  [400, 1200].forEach((ms) =>
    setTimeout(() => {
      ScrollTrigger.refresh();
      landOnHash();
    }, ms),
  );
  document.fonts.ready.then(() => {
    ScrollTrigger.refresh();
    landOnHash();
  });
  window.addEventListener("load", () => {
    ScrollTrigger.refresh();
    landOnHash();
  });
}
