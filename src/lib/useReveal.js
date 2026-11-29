import { useEffect } from "react";

/**
 * Lightweight scroll-reveal: adds `is-visible` to `.reveal` elements as they enter the
 * viewport. Content is fully visible without JavaScript (see `.js .reveal` in globals.css).
 *
 * A MutationObserver also picks up `.reveal` elements added after load (filters, tabs, search
 * results), which would otherwise stay hidden.
 */
export default function useReveal(deps = []) {
  useEffect(() => {
    const showAll = () =>
      document.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => el.classList.add("is-visible"));

    if (!("IntersectionObserver" in window)) {
      showAll();
      return;
    }

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }),
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 }
    );

    const observe = (root) => {
      if (root.matches?.(".reveal:not(.is-visible)")) io.observe(root);
      root.querySelectorAll?.(".reveal:not(.is-visible)").forEach((el) => io.observe(el));
    };

    observe(document);

    const mo = new MutationObserver((mutations) =>
      mutations.forEach((m) => m.addedNodes.forEach((n) => n.nodeType === 1 && observe(n)))
    );
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
