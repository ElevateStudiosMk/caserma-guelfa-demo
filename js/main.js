/* Osteria Caserma Guelfa — motion pass "La dogana del mare" · ElevateStudios */
(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasGSAP = typeof gsap !== "undefined";

  if (hasGSAP && typeof CustomEase !== "undefined") CustomEase.create("es-out", "0.16,1,0.3,1");
  var EASE = hasGSAP && gsap.parseEase("es-out") ? "es-out" : "power3.out";

  if (hasGSAP && typeof ScrollTrigger !== "undefined") gsap.registerPlugin(ScrollTrigger);
  if (hasGSAP && typeof DrawSVGPlugin !== "undefined") gsap.registerPlugin(DrawSVGPlugin);

  var noLenis = new URLSearchParams(location.search).has("nolenis");

  if (!reduce && !noLenis && typeof Lenis !== "undefined") {
    var lenis = new Lenis({ lerp: 0.12, wheelMultiplier: 1.05 });
    if (typeof ScrollTrigger !== "undefined") lenis.on("scroll", ScrollTrigger.update);
    if (hasGSAP) { gsap.ticker.add(function (t) { lenis.raf(t * 1000); }); gsap.ticker.lagSmoothing(0); }
    else { requestAnimationFrame(function raf(t){ lenis.raf(t); requestAnimationFrame(raf); }); }
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        var el = document.querySelector(a.getAttribute("href"));
        if (el) { e.preventDefault(); lenis.scrollTo(el, { offset: 0 }); }
      });
    });
  }

  if (!hasGSAP || reduce) return;

  // HERO — titolo split reveal
  var title = document.querySelector(".hero__title");
  if (title && typeof SplitText !== "undefined") {
    var split = SplitText.create(title, { type: "lines", mask: "lines" });
    gsap.from(split.lines, { yPercent: 115, stagger: 0.1, duration: 1.2, ease: EASE, delay: 0.15 });
  } else if (title) {
    gsap.from(title, { yPercent: 20, opacity: 0, duration: 1.1, ease: EASE });
  }
  gsap.from(".hero__eyebrow", { opacity: 0, y: 16, duration: 1, delay: 0.4, ease: EASE });
  gsap.from(".hero__sub, .hero__scroll", { opacity: 0, y: 18, duration: 1.1, stagger: 0.14, delay: 0.75, ease: EASE });

  // IL SIGILLO — si "preme" (DrawSVG dei cerchi + scale del gruppo)
  document.querySelectorAll(".seal").forEach(function (seal) {
    var rings = seal.querySelectorAll("[data-seal-ring]");
    var isHero = !seal.classList.contains("seal--foot");
    var st = isHero
      ? { delay: 1.0 }
      : { scrollTrigger: { trigger: seal, start: "top 85%", once: true } };
    if (typeof DrawSVGPlugin !== "undefined") {
      gsap.from(rings, Object.assign({ drawSVG: "50% 50%", duration: 1.3, stagger: 0.12, ease: "power2.inOut" }, st));
    }
    gsap.from(seal, Object.assign({ scale: 0.72, opacity: 0, transformOrigin: "50% 50%", duration: 0.9, ease: EASE }, isHero ? { delay: 0.95 } : st));
  });

  // parallax hero
  document.querySelectorAll(".hero__bg").forEach(function (layer) {
    var depth = parseFloat(layer.getAttribute("data-depth")) || 0.12;
    gsap.to(layer, { yPercent: depth * 100, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.6 } });
  });

  // reveal sezioni
  gsap.utils.toArray("[data-reveal]").forEach(function (el) {
    gsap.from(el, { y: 42, opacity: 0, duration: 1, ease: EASE, scrollTrigger: { trigger: el, start: "top 86%", once: true } });
  });

  // brodetto (notte) — leggero scale del tegame
  gsap.from(".brodetto__media", { scale: 0.96, opacity: 0, duration: 1.2, ease: EASE, scrollTrigger: { trigger: "#brodetto", start: "top 72%", once: true } });
})();
