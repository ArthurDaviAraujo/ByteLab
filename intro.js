/* Galeria da abertura: adaptação local da referência de Deckard (ver créditos).
   CSS controla entrada/flutuação; este arquivo conecta cursor e rolagem. */
(() => {
  const hero = document.querySelector(".intro-hero");
  if (!hero) return;
  const gallery = hero.querySelector(".intro-gallery");
  const slots = [...hero.querySelectorAll(".intro-card-slot")];
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
  const fan = [
    [-260, -40, -25],
    [-200, 20, -18],
    [-120, 80, -10],
    [-40, 120, -4],
    [40, 120, 4],
    [120, 80, 12],
    [200, 20, 22],
    [260, -40, 28],
  ];
  const depths = [14, 10, 8, 12, 6, 11, 9, 13];
  const titleProperties = [
    "--title-rise",
    "--title-opacity",
    "--title-scale",
    "--large-opacity",
    "--subline-opacity",
  ];
  const clickAnimations = new Set();
  let visible = false;
  let frame = 0;
  let progress = 0;
  let targetProgress = 0;
  let pointerX = 0;
  let pointerY = 0;
  let currentX = 0;
  let currentY = 0;
  let lastFrame = 0;

  // Mesmas curvas back.out e elastic.out da referência, sem baixar uma biblioteca.
  const backOut = (overshoot) => (t) => {
    const shifted = t - 1;
    return 1 + (overshoot + 1) * shifted ** 3 + overshoot * shifted ** 2;
  };
  function cssEase(ease) {
    return `linear(${Array.from({ length: 81 }, (_, index) => ease(index / 80).toFixed(5)).join(",")})`;
  }
  if (CSS.supports("animation-timing-function", "linear(0, 1)")) {
    hero.style.setProperty("--intro-back", cssEase(backOut(1.6)));
    hero.style.setProperty("--intro-card-back", cssEase(backOut(1.4)));
    hero.style.setProperty(
      "--intro-power",
      cssEase((t) => 1 - (1 - t) ** 4),
    );
    hero.style.setProperty(
      "--intro-sine",
      cssEase((t) => (1 - Math.cos(Math.PI * t)) / 2),
    );
    hero.style.setProperty(
      "--intro-elastic",
      cssEase((t) =>
        t === 0 || t === 1
          ? t
          : 2 ** (-10 * t) * Math.sin(((t - 0.15) * 2 * Math.PI) / 0.6) + 1,
      ),
    );
  }
  slots.forEach((slot, index) => {
    const distanceFromCenter = Math.abs(index - (slots.length - 1) / 2) - 0.5;
    slot.style.setProperty(
      "--card-delay",
      `${0.8 + distanceFromCenter * 0.08}s`,
    );
    slot.style.setProperty("--float-y", `${8 + (index % 3) * 5}px`);
    slot.style.setProperty(
      "--float-angle",
      `${index % 2 === 0 ? 1.5 : -1.5}deg`,
    );
    slot.style.setProperty("--float-duration", `${3 + (index % 4) * 0.5}s`);
    slot.style.setProperty("--float-delay", `${1.8 + index * 0.1}s`);
  });

  // A leitura por tecnologias assistivas continua sendo uma frase completa.
  function prepareTitle() {
    hero.querySelectorAll(".intro-title-line").forEach((line) => {
      const text =
        line.querySelector(".sr-only")?.textContent || line.textContent;
      const accessible = document.createElement("span");
      accessible.className = "sr-only";
      accessible.textContent = text;
      const visual = document.createElement("span");
      visual.className = "intro-title-visual";
      visual.setAttribute("aria-hidden", "true");
      if (line.classList.contains("intro-title-small")) {
        text.split(" ").forEach((word, index) => {
          if (index) visual.append(" ");
          const wrapper = document.createElement("span");
          wrapper.className = "intro-word";
          wrapper.style.setProperty("--word-index", index);
          const content = document.createElement("span");
          content.textContent = word;
          wrapper.append(content);
          visual.append(wrapper);
        });
      } else {
        Array.from(text).forEach((letter, index) => {
          const span = document.createElement("span");
          span.className = "intro-letter";
          span.style.setProperty("--letter-index", index);
          const content = document.createElement("span");
          content.textContent = letter;
          span.append(content);
          visual.append(span);
        });
      }
      line.replaceChildren(accessible, visual);
    });
  }

  function paint(now) {
    frame = 0;
    if (!visible || reducedMotion.matches || document.hidden) return;
    const delta = lastFrame ? Math.min(now - lastFrame, 50) : 16.67;
    lastFrame = now;
    const scrollEase = 1 - Math.exp(-delta / 140);
    const pointerEase = 1 - Math.pow(0.95, delta / 16.67);
    progress += (targetProgress - progress) * scrollEase;
    currentX += (pointerX - currentX) * pointerEase;
    currentY += (pointerY - currentY) * pointerEase;
    const scale = Math.min(gallery.clientWidth / 1440, 1);
    slots.forEach((slot, index) => {
      const [x, y, angle] = fan[index];
      const depth = depths[index];
      slot.style.setProperty(
        "--fan-x",
        `${(x * progress + currentX * depth) * scale}px`,
      );
      slot.style.setProperty(
        "--fan-y",
        `${(y * progress + currentY * depth * 0.5) * scale}px`,
      );
      slot.style.setProperty("--fan-angle", `${angle * progress}deg`);
    });
    hero.style.setProperty("--title-rise", `${-60 * progress}px`);
    hero.style.setProperty("--title-opacity", Math.max(0, 1 - 1.5 * progress));
    hero.style.setProperty("--title-scale", 1 + 0.15 * progress);
    hero.style.setProperty("--large-opacity", 1 - 0.4 * progress);
    hero.style.setProperty("--subline-opacity", Math.max(0, 1 - 2 * progress));
    // O ciclo para assim que alcança o destino, sem um loop ocioso permanente.
    if (
      Math.abs(targetProgress - progress) > 0.0005 ||
      Math.abs(pointerX - currentX) > 0.002 ||
      Math.abs(pointerY - currentY) > 0.002
    )
      queue();
    else lastFrame = 0;
  }
  function queue() {
    if (!frame && visible && !reducedMotion.matches && !document.hidden)
      frame = requestAnimationFrame(paint);
  }
  function measure() {
    const box = hero.getBoundingClientRect();
    targetProgress = Math.max(0, Math.min(1, -box.top / box.height));
    queue();
  }
  function resetPointer() {
    pointerX = 0;
    pointerY = 0;
    slots.forEach((slot) => {
      const card = slot.querySelector(".intro-card");
      card.classList.add("is-returning");
      card.style.removeProperty("--tilt-x");
      card.style.removeProperty("--tilt-y");
    });
    queue();
  }
  function updateMotion() {
    if (reducedMotion.matches) {
      cancelAnimationFrame(frame);
      frame = 0;
      lastFrame = 0;
      progress = currentX = currentY = 0;
      titleProperties.forEach((property) =>
        hero.style.removeProperty(property),
      );
      clickAnimations.forEach((animation) => animation.cancel());
      clickAnimations.clear();
      slots.forEach((slot) =>
        ["--fan-x", "--fan-y", "--fan-angle"].forEach((property) =>
          slot.style.removeProperty(property),
        ),
      );
      resetPointer();
    } else measure();
  }

  prepareTitle();
  hero.classList.add("intro-ready");
  document.addEventListener("bytelab:languagechange", () => {
    prepareTitle();
    measure();
  });
  new IntersectionObserver(
    (entries) => {
      visible = entries[0].isIntersecting;
      hero.classList.toggle("intro-in-view", visible && !document.hidden);
      if (visible) measure();
      else {
        cancelAnimationFrame(frame);
        frame = 0;
        lastFrame = 0;
        resetPointer();
      }
    },
    { threshold: 0 },
  ).observe(hero);
  document.addEventListener("visibilitychange", () => {
    hero.classList.toggle("intro-in-view", visible && !document.hidden);
    if (!document.hidden) measure();
    else {
      cancelAnimationFrame(frame);
      frame = 0;
      lastFrame = 0;
    }
  });
  hero.addEventListener("pointermove", (event) => {
    if (
      reducedMotion.matches ||
      !finePointer.matches ||
      event.pointerType === "touch"
    )
      return;
    const box = hero.getBoundingClientRect();
    pointerX = ((event.clientX - box.left) / box.width) * 2 - 1;
    pointerY = ((event.clientY - box.top) / box.height) * 2 - 1;
    queue();
  });
  hero.addEventListener("pointerleave", resetPointer);
  slots.forEach((slot) => {
    const card = slot.querySelector(".intro-card");
    card.addEventListener("pointerenter", () =>
      card.classList.remove("is-returning"),
    );
    card.addEventListener("pointermove", (event) => {
      if (
        reducedMotion.matches ||
        !finePointer.matches ||
        event.pointerType === "touch"
      )
        return;
      const box = card.getBoundingClientRect();
      card.style.setProperty(
        "--tilt-x",
        `${-((event.clientY - box.top) / box.height - 0.5) * 16}deg`,
      );
      card.style.setProperty(
        "--tilt-y",
        `${((event.clientX - box.left) / box.width - 0.5) * 16}deg`,
      );
    });
    card.addEventListener("pointerleave", () => {
      card.classList.add("is-returning");
      card.style.removeProperty("--tilt-x");
      card.style.removeProperty("--tilt-y");
    });
    card.addEventListener("click", () => {
      if (reducedMotion.matches) return;
      const restScale = getComputedStyle(card).scale;
      const animation = card.animate(
        [
          { scale: "1.15" },
          { scale: "1.05", offset: 0.5 },
          { scale: restScale },
        ],
        { duration: 300, easing: "ease-in-out" },
      );
      clickAnimations.add(animation);
      animation.addEventListener(
        "finish",
        () => clickAnimations.delete(animation),
        { once: true },
      );
    });
  });
  window.addEventListener("scroll", measure, { passive: true });
  window.addEventListener("resize", measure);
  reducedMotion.addEventListener("change", updateMotion);
  finePointer.addEventListener("change", resetPointer);
})();
