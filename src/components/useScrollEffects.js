import { useEffect } from "react";

export default function useScrollEffects() {
  useEffect(() => {
    // Reveal blocks once, as they enter the screen
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15 }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

    const gallery = document.querySelector(".gallery");
    const track = document.querySelector(".track");
    const bar = document.querySelector(".progress");
    const timeline = document.querySelector(".timeline");
    const wide = matchMedia("(min-width: 900px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)");
    let distance = 0;

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;

      const t = timeline.getBoundingClientRect();
      const drawn = Math.min(1, Math.max(0, (innerHeight * 0.65 - t.top) / t.height));
      timeline.style.setProperty("--drawn", drawn);

      // Vertical scrolling moves the project row sideways on large screens
      if (wide.matches && distance > 0) {
        const p = Math.min(1, Math.max(0, -gallery.getBoundingClientRect().top / distance));
        track.style.transform = `translateX(${-p * distance}px)`;
      } else track.style.transform = "";
    };

    const measure = () => {
      gallery.classList.toggle("pinned", wide.matches);
      distance = wide.matches ? Math.max(0, track.scrollWidth - track.parentElement.clientWidth + 2 * parseFloat(getComputedStyle(track.parentElement).paddingLeft)) : 0;
      gallery.style.height = wide.matches ? `${distance + innerHeight}px` : "";
      onScroll();
    };

    // A focused card must be on screen for keyboard users
    const onFocus = (e) => {
      const card = e.target.closest(".card");
      if (!card || !wide.matches) return;
      track.parentElement.scrollLeft = 0;
      const top = gallery.getBoundingClientRect().top + scrollY;
      scrollTo(0, top + Math.min(distance, card.offsetLeft - track.firstElementChild.offsetLeft));
    };

    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", measure);
    track.addEventListener("focusin", onFocus);
    measure();
    return () => {
      io.disconnect();
      ro.disconnect();
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", measure);
      track.removeEventListener("focusin", onFocus);
    };
  }, []);
}
