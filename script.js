/* ============================================================
   CHAPLIN BARBEARIA — JavaScript
   - Header que muda ao rolar
   - Menu hambúrguer (mobile)
   - Scroll suave para âncoras
   - Fade-in / slide-in via Intersection Observer
   - Botões de agendamento abrem o WhatsApp em nova aba
   ============================================================ */

(function () {
  "use strict";

  // Link de agendamento no WhatsApp (mensagem pré-preenchida)
  const WHATSAPP_URL =
    "https://wa.me/5561983131336?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20Chaplin%20Barbearia%20e%20gostaria%20de%20agendar%20um%20hor%C3%A1rio.";

  /* -----------------------------------------------------------
     1. Header muda de aparência ao rolar a página
  ----------------------------------------------------------- */
  const header = document.getElementById("header");
  const SCROLL_THRESHOLD = 40;

  function handleHeaderScroll() {
    if (window.scrollY > SCROLL_THRESHOLD) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  }

  window.addEventListener("scroll", handleHeaderScroll, { passive: true });
  handleHeaderScroll(); // estado inicial

  /* -----------------------------------------------------------
     2. Menu hambúrguer (mobile)
  ----------------------------------------------------------- */
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");

  function closeMenu() {
    navMenu.classList.remove("is-open");
    navToggle.classList.remove("is-active");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Abrir menu");
  }

  function toggleMenu() {
    const isOpen = navMenu.classList.toggle("is-open");
    navToggle.classList.toggle("is-active", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
  }

  navToggle.addEventListener("click", toggleMenu);

  // Fecha o menu ao clicar em um link
  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Fecha com a tecla Esc
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });

  /* -----------------------------------------------------------
     3. Scroll suave para âncoras internas
     (complementa o scroll-behavior nativo do CSS)
  ----------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId === "#" || targetId.length < 2) return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  /* -----------------------------------------------------------
     4. Botões de agendamento -> WhatsApp em nova aba
     Aplica-se a qualquer elemento com a classe .js-whatsapp.
     Dispara a conversão do Google Ads (gtag_report_conversion)
     antes de abrir o WhatsApp em uma nova aba.
  ----------------------------------------------------------- */
  document.querySelectorAll(".js-whatsapp").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();

      // Registra a conversão de clique no WhatsApp (se o gtag carregou).
      // Chamamos sem URL para apenas enviar o evento; a navegação é feita
      // logo abaixo em uma nova aba, sem sair da página atual.
      if (typeof gtag_report_conversion === "function") {
        gtag_report_conversion();
      }

      window.open(WHATSAPP_URL, "_blank", "noopener,noreferrer");
    });
  });

  /* -----------------------------------------------------------
     5. Animações de entrada na viewport (Intersection Observer)
  ----------------------------------------------------------- */
  const revealEls = document.querySelectorAll(".reveal");

  // Se o navegador não suportar IntersectionObserver, mostra tudo
  if (!("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          // pequeno atraso escalonado para efeito em cascata
          const delay = Math.min(index * 80, 240);
          setTimeout(() => {
            entry.target.classList.add("is-visible");
          }, delay);
          obs.unobserve(entry.target); // anima apenas uma vez
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: "0px 0px -60px 0px",
    }
  );

  revealEls.forEach((el) => observer.observe(el));
})();
