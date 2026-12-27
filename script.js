(() => {
  const i18n = window.KASIASSUR_I18N;
  const { t, format } = i18n;
  const $ = (selector) => document.querySelector(selector);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* Menu mobile */
  const menuButton = $("#mobileMenuButton");
  const menu = $("#mobileMenu");
  const setMenu = (open) => {
    menu.hidden = !open;
    menuButton.setAttribute("aria-expanded", String(open));
  };
  menuButton.addEventListener("click", () => setMenu(menu.hidden));
  menu.addEventListener("click", (event) => event.target.closest("a") && setMenu(false));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !menu.hidden) {
      setMenu(false);
      menuButton.focus();
    }
  });

  /* Copie du numéro ORIAS */
  const copyButton = $("#copyOrias");
  let copyTimer;
  copyButton.addEventListener("click", async () => {
    let key = "registry.copied";
    try {
      await navigator.clipboard.writeText("26004041");
    } catch {
      key = "registry.copyFailed";
    }
    copyButton.textContent = t(key);
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => { copyButton.textContent = t("registry.copy"); }, 2200);
  });

  /* Formulaire */
  const routes = {
    general: "contact@kasiassur.fr",
    gestion: "gestion@kasiassur.fr",
    reclamation: "reclamation@kasiassur.fr"
  };
  const form = $("#contactForm");
  const { name, email, phone, message } = form.elements;
  const destination = $("#destinationEmail");
  const status = $("#formStatus");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
  const phonePattern = /^\+?[0-9](?:[\s().-]*\d){8,14}$/;
  const subject = () => (routes[form.elements.subject.value] ? form.elements.subject.value : "general");

  const setStatus = (text, state = "idle") => {
    status.textContent = text;
    status.dataset.state = state;
  };

  const updateRoute = (animate) => {
    destination.textContent = routes[subject()];
    if (animate && window.gsap && !reduced.matches) {
      gsap.fromTo(destination, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.25, ease: "power3.out", overwrite: true });
    }
  };

  const checks = [
    [name, (v) => (v ? "" : "messages.nameRequired")],
    [email, (v) => (!v ? "messages.emailRequired" : emailPattern.test(v) ? "" : "messages.emailInvalid")],
    [phone, (v) => (!v ? "messages.phoneRequired" : phonePattern.test(v) ? "" : "messages.phoneInvalid")]
  ];
  const showError = (field, key) => {
    field.setAttribute("aria-invalid", String(Boolean(key)));
    $(`#${field.id}Error`).textContent = key ? t(key) : "";
  };
  const validate = ([field, test]) => {
    const key = test(field.value.trim());
    showError(field, key);
    return !key;
  };

  checks.forEach((check) => {
    const [field] = check;
    // On signale l'erreur en quittant le champ, puis on la corrige en direct.
    field.addEventListener("blur", () => field.value.trim() && validate(check));
    field.addEventListener("input", () => field.getAttribute("aria-invalid") === "true" && validate(check));
  });
  form.addEventListener("input", () => setStatus(t("contact.form.status.idle")));
  form.querySelectorAll('[name="subject"]').forEach((radio) => radio.addEventListener("change", () => updateRoute(true)));

  /* Un lien d'offre prépare le message, sans écraser un texte déjà saisi. */
  let prefilled = "";
  document.querySelectorAll("[data-quote]").forEach((link) => {
    link.addEventListener("click", () => {
      if (message.value.trim() && message.value !== prefilled) return;
      prefilled = t(`quote.${link.dataset.quote}`);
      message.value = prefilled;
      form.elements.subject.value = "general";
      updateRoute(false);
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const invalid = checks.filter((check) => !validate(check));
    if (invalid.length) {
      setStatus(t("messages.formInvalid"), "error");
      invalid[0][0].focus();
      return;
    }

    const label = t(`contact.form.subject.${subject()}`);
    const address = routes[subject()];
    const body = [
      t("messages.mailGreeting"),
      "",
      format("messages.mailIntent", { label }),
      "",
      format("messages.mailName", { value: name.value.trim() }),
      format("messages.mailEmail", { value: email.value.trim() }),
      format("messages.mailPhone", { value: phone.value.trim() }),
      "",
      t("messages.mailMessage"),
      message.value.trim() || t("messages.mailSpecify"),
      "",
      t("messages.mailRegards")
    ].join("\r\n");

    setStatus(format("messages.formRouted", { email: address }), "ready");
    window.location.href = `mailto:${address}?subject=${encodeURIComponent(format("messages.mailSubject", { label }))}&body=${encodeURIComponent(body)}`;
  });

  document.addEventListener("kasiassur:languagechange", () => {
    checks.forEach(([field]) => showError(field, ""));
    setStatus(t("contact.form.status.idle"));
    window.ScrollTrigger?.refresh();
  });

  updateRoute(false);

  /* Mouvement. Moment fort : le bouclier s'assemble, puis se reconstruit pièce par pièce. */
  const root = document.documentElement;
  if (!window.gsap || !window.ScrollTrigger) {
    root.classList.remove("motion");
    return;
  }
  gsap.registerPlugin(ScrollTrigger);
  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    root.classList.add("rim-ready");
    gsap.from(".rim polygon", {
      x: (_, el) => Number(el.dataset.dx) * 150,
      y: (_, el) => Number(el.dataset.dy) * 150,
      rotation: (i) => (i % 2 ? 70 : -55),
      scale: 0.5,
      opacity: 0,
      transformOrigin: "50% 50%",
      duration: 0.95,
      ease: "power3.out",
      stagger: 0.04
    });

    gsap.fromTo(".hero-photo", { y: 0 }, {
      y: 46,
      ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
    });
  });

  mm.add("(prefers-reduced-motion: no-preference) and (min-width: 861px)", () => {
    gsap.utils.toArray(".cover").forEach((cover) => {
      const piece = $(`#piece-${cover.dataset.cover}`);
      gsap.fromTo(piece,
        { x: Number(piece.dataset.dx) * 70, y: Number(piece.dataset.dy) * 70, opacity: 0 },
        { x: 0, y: 0, opacity: 1, ease: "power2.out",
          scrollTrigger: { trigger: cover, start: "top 78%", end: "center 58%", scrub: 0.4 } });
    });
  });

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.from(".steps-line", {
      scaleY: 0,
      ease: "none",
      scrollTrigger: { trigger: ".steps", start: "top 75%", end: "bottom 60%", scrub: 0.4 }
    });
  });

  window.addEventListener("load", () => ScrollTrigger.refresh());
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
})();
