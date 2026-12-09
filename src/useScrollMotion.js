import { useEffect } from "react";

const clamp = (value) => Math.max(0, Math.min(1, value));

// Read stable layout containers, then write only transform variables.
// No React renders on scroll; native anchor scrolling drives the same progress.
export function useScrollMotion(
  productRef,
  teamRef,
  referencesRef,
  servicesRef,
) {
  useEffect(() => {
    const product = productRef.current;
    const team = teamRef.current;
    const references = referencesRef.current;
    const services = servicesRef.current;
    const stage = product.querySelector(".product-stage");
    const cards = [...team.children];
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const update = () => {
      frame = 0;
      const height = innerHeight;
      const productTop = stage.getBoundingClientRect().top;
      const teamBox = team.getBoundingClientRect();
      const referencesBox = references.getBoundingClientRect();
      const servicesBox = services.getBoundingClientRect();
      const mobile = innerWidth <= 760;
      const positions = cards.map((card) => card.offsetTop);
      const columns = cards.map((card) => card.offsetLeft);
      const quotes = [...references.children].map((card) => ({
        card,
        top: card.offsetTop,
        centerOffset:
          (referencesBox.width - card.offsetWidth) / 2 - card.offsetLeft,
      }));
      const offerings = [...services.children].map((card) => ({
        card,
        top: card.offsetTop,
      }));
      // Start the product reveal when it enters the viewport, regardless of section order.
      const productStartScale = 0.86 * 0.7;
      const productProgress = clamp(
        (height - productTop) / Math.max(1, height - 120),
      );
      stage.style.setProperty(
        "--product-scale",
        reduced.matches
          ? 1
          : productStartScale + (1 - productStartScale) * productProgress,
      );
      cards.forEach((card, index) => {
        // Roman anchors the stack; his colleagues slide out into their columns.
        const progress = clamp(
          (height * 0.95 - teamBox.top - positions[index]) / (height * 0.5) -
            (mobile ? 0 : index * 0.06),
        );
        const remaining = reduced.matches ? 0 : 1 - progress;
        const offset = mobile ? 0 : (columns[0] - columns[index]) * remaining;
        card.style.setProperty("--team-x", `${offset}px`);
        card.style.setProperty("--team-y", `${mobile ? 32 * remaining : 0}px`);
      });
      quotes.forEach(({ card, top, centerOffset }) => {
        const progress = clamp(
          (height * 0.95 - referencesBox.top - top) / (height * 0.5),
        );
        const remaining = reduced.matches ? 0 : 1 - progress;
        card.style.setProperty(
          "--quote-x",
          `${mobile ? 0 : centerOffset * remaining}px`,
        );
        card.style.setProperty("--quote-y", `${mobile ? 32 * remaining : 0}px`);
      });
      offerings.forEach(({ card, top }, index) => {
        const progress = clamp(
          (height * 0.95 - servicesBox.top - top) / (height * 0.5) -
            (mobile ? 0 : index * 0.1),
        );
        card.style.setProperty(
          "--service-scale",
          reduced.matches ? 1 : 0.7 + 0.3 * progress,
        );
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const resize = new ResizeObserver(schedule);
    resize.observe(document.body);
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    reduced.addEventListener("change", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      reduced.removeEventListener("change", schedule);
    };
  }, [productRef, teamRef, referencesRef, servicesRef]);
}
