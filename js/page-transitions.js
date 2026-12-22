// Direction-aware page transitions between the nav pages.
// Runs in <head> so it's ready before the new page's first render.
(function () {
  const ORDER = { "": 0, "index.html": 0, "about.html": 0, "home.html": 0, "research.html": 1, "arts.html": 2, "community.html": 3 };

  function rank(url) {
    const page = new URL(url, location.href).pathname.split("/").pop();
    return page in ORDER ? ORDER[page] : null;
  }

  // Which tab a page belongs to; project and artwork pages count as their tab.
  function tab(url) {
    const path = new URL(url, location.href).pathname;
    if (path.includes("/projects/")) return 1;
    if (path.includes("/arts/")) return 2;
    return rank(url);
  }

  const NAMED = ".navbar, .nav-br";

  function navOffscreen() {
    const nav = document.querySelector(".navbar");
    return !!nav && nav.getBoundingClientRect().bottom <= 0;
  }

  // Leaving while the navbar is scrolled out of view: keep it out of the
  // transition, or the brackets fly in from far above the new page.
  window.addEventListener("pageswap", function (e) {
    if (!e.viewTransition || !navOffscreen()) return;
    document.querySelectorAll(NAMED).forEach(function (el) { el.style.viewTransitionName = "none"; });
  });
  window.addEventListener("pageshow", function (e) {
    if (e.persisted) document.querySelectorAll(NAMED).forEach(function (el) { el.style.viewTransitionName = ""; });
  });

  window.addEventListener("pagereveal", function (e) {
    if (!e.viewTransition || !window.navigation || !navigation.activation) return;
    const from = navigation.activation.from;
    if (!from || !from.url) return;
    // Same tab, or landing on a scrolled page: the brackets have nowhere to glide.
    if (tab(from.url) === tab(navigation.activation.entry.url) || navOffscreen()) e.viewTransition.types.add("nav-still");
    const a = rank(from.url);
    const b = rank(navigation.activation.entry.url);
    if (a === null || b === null || a === b) return;
    e.viewTransition.types.add(b > a ? "forward" : "backward");
  });
})();
