const plexify = function(){
  "use strict";

  const handleSidebarMenu = () => {
    const menuBtn = document.querySelector(".menu-btn");
    const fullSidenav = document.querySelector(".full-sidenav");
    const mainBar = document.querySelector(".main-bar");

    menuBtn?.addEventListener("click", function () {
      this.classList.toggle("open");
      if (fullSidenav) fullSidenav.classList.toggle("show");
      if (mainBar) mainBar.classList.toggle("show");

      document.body.classList.toggle(
        "menu-btn-open",
        this.classList.contains("open")
      );
    });
  };

  const handleAccordion = () => {
    document.querySelectorAll(".myAccordion").forEach((accordion) => {
      accordion.addEventListener("click", function (e) {
        const header = e.target.closest(".accordion-header");
        if (!header || !accordion.contains(header)) return;

        const item = header.parentElement;
        const content = item.querySelector(".accordion-content");
        const arrow = header.querySelector(".arrow");
        const isOpen = header.classList.contains("open");

        accordion.querySelectorAll(".accordion-header").forEach((h) => {
          if (h !== header) {
            h.classList.remove("open");
            h.querySelector(".arrow")?.classList.remove("active");
            const c = h.parentElement.querySelector(".accordion-content");
            if (c) c.style.maxHeight = null;
          }
        });

        if (!isOpen) {
          header.classList.add("open");
          content.style.maxHeight = content.scrollHeight + "px";
          arrow?.classList.add("active");
        } else {
          header.classList.remove("open");
          content.style.maxHeight = null;
          arrow?.classList.remove("active");
        }
      });
    });

    document.querySelectorAll(".accordion-header.open").forEach((header) => {
      const content = header.parentElement.querySelector(".accordion-content");
      const arrow = header.querySelector(".arrow");
      if (content) {
        content.style.maxHeight = content.scrollHeight + "px";
        arrow?.classList.add("active");
      }
    });
  };

  const handleTextChar = () => {
    const wordRotateElements = document.querySelectorAll(".word-rotate");

    wordRotateElements.forEach((element) => {
      const text = element.textContent.trim();
      const chars = text.split("");
      const step = 360 / chars.length;
      const rotateBox = element.closest(".word-rotate-box");

      if (!rotateBox) return;

      rotateBox.querySelectorAll(".text-char").forEach(span => span.remove());

      chars.forEach((char, i) => {
        const span = document.createElement("span");
        span.className = "text-char";
        span.style.setProperty("--char-rotate", `${i * step}deg`);
        span.textContent = char;
        rotateBox.appendChild(span);
      });

      element.setAttribute("aria-hidden", "true");
      element.style.display = "none";
    });
  };

  const handleThemeBtn = function () {
    const queryString = window.location.search;
    const urlParams = new URLSearchParams(queryString);
    const dataTheme = urlParams.get('data-theme');
    const btnLight = document.querySelector(".dark-theme");
    const btnDark = document.querySelector(".light-theme");
    const html = document.querySelector("html");

    function setCookie(name, value, days) {
      const expires = new Date(Date.now() + days * 86400000).toUTCString();
      document.cookie = `${name}=${value}; expires=${expires}; path=/`;
    }

    function getCookie(name) {
      const match = document.cookie.match(
        new RegExp("(^| )" + name + "=([^;]+)")
      );
      return match ? match[2] : null;
    }

    function applyTheme(theme,btn) {
      const currentTheme = html.classList.contains("dark") ? "dark" : "light";
        if(!btn){
      if(dataTheme){
          theme = dataTheme;
      }else {
          if (theme === currentTheme) return;
      }
        }else{
            if (theme === currentTheme) return;
        }

      html.classList.toggle("dark", theme === "dark");
      html.classList.toggle("light", theme === "light");
      setCookie("theme", theme, 30);
    }
    if(dataTheme){
        if(dataTheme == "light"){
          applyTheme("light");
        }
        else if(dataTheme == "dark"){
          applyTheme("dark");
        }
    }else{
        const savedTheme = getCookie("theme");
        if (savedTheme === "dark" || savedTheme === "light") {
          applyTheme(savedTheme);
        } else {
          applyTheme("dark");
        }
    }

    if (btnLight) {
      btnLight.addEventListener("click", () => applyTheme("light","btn"));
    }
    if (btnDark) {
      btnDark.addEventListener("click", () => applyTheme("dark","btn"));
    }

  };

  const handleBorderAnimation = () => {
    const target = document.querySelector(".pxl-border-animated.num-4");
    if (target) {
      target.classList.add("pxl-animated");
    }
  };

  const handleButtonAnimations = () => {
    const animatedButtons = new WeakSet();

    document.querySelectorAll(".btn").forEach((button) => {
      const textElement = button.querySelector(".pxl-button-text");
      if (!textElement) return;

      const originalText = textElement.textContent.trim();
      textElement.dataset.originalText = originalText;

      button.addEventListener("mouseenter", () => {
        if (animatedButtons.has(button)) return;
        animatedButtons.add(button);

        const wrappedText = [...originalText]
          .map((char) => `<span class="letter">${char === " " ? "&nbsp;" : char}</span>`)
          .join("");

        textElement.innerHTML = wrappedText;

        const letters = textElement.querySelectorAll(".letter");
        gsap.fromTo(
          letters,
          { opacity: 0, y: -10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            stagger: 0.05,
            ease: "power3.out",
          }
        );
      });

      button.addEventListener("mouseleave", () => {
        textElement.innerHTML = textElement.dataset.originalText;
        animatedButtons.delete(button);
      });
    });
  };

  const handleSetCurrentYear = () => {
    const currentYear = new Date().getFullYear();

    for (const element of document.getElementsByClassName("current-year")) {
      element.innerHTML = currentYear;
    }
  };

  const handleScrollTop = () => {
    const scrollBtn = document.getElementById("scrollProgress");
    if (!scrollBtn) return;

    const circle = scrollBtn.querySelector("circle");
    if (!circle) return;

    const radius = circle.r.baseVal.value;
    const circumference = 2 * Math.PI * radius;

    circle.style.strokeDasharray = `${circumference}`;
    circle.style.strokeDashoffset = `${circumference}`;

    function updateProgress() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const scrollPercent = scrollTop / docHeight;
      const offset = circumference * (1 - scrollPercent);
      circle.style.strokeDashoffset = offset;

      if (scrollTop > 200) {
        scrollBtn.classList.add("active");
      } else {
        scrollBtn.classList.remove("active");
      }
    }

    window.addEventListener("scroll", updateProgress);
    updateProgress();

    scrollBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  };

  const handleHoverActive = () => {
    const container = document.querySelector(".pricing-container");
    if (!container) return;

    container.addEventListener("mouseover", (e) => {
      const target = e.target.closest(".pricing-wrapper");
      if (!target || !container.contains(target)) return;

      container.querySelectorAll(".pricing-wrapper.active").forEach((el) => {
        el.classList.remove("active");
      });

      target.classList.add("active");
    });
  };

  /*
   * Info tooltips (.info-tip). Hover/focus is handled by CSS; this adds tap support
   * (mobile/tablet), ARIA wiring and positioning so the bubble stays inside the
   * viewport or the nearest [data-tip-boundary] (e.g. the modal's scroll area).
   */
  let tipUid = 0;

  const initTooltips = (root = document) => {
    root.querySelectorAll(".info-tip").forEach((tip) => {
      const btn = tip.querySelector(".info-tip-btn");
      const content = tip.querySelector(".info-tip-content");
      if (!btn || !content) return;
      content.id = `info-tip-${++tipUid}`;
      btn.setAttribute("aria-describedby", content.id);
      btn.setAttribute("aria-expanded", "false");
    });
  };

  const positionTooltip = (tip) => {
    const content = tip.querySelector(".info-tip-content");
    if (!content) return;

    const margin = 12;
    const gap = 10;
    const boundaryEl = tip.closest("[data-tip-boundary]");
    const b = boundaryEl
      ? boundaryEl.getBoundingClientRect()
      : { top: 0, left: 0, right: window.innerWidth };
    const left = Math.max(b.left, 0) + margin;
    const right = Math.min(b.right, window.innerWidth) - margin;

    const anchor = tip.getBoundingClientRect();
    const center = anchor.left + anchor.width / 2;
    const half = content.offsetWidth / 2;

    let shift = 0;
    if (center - half < left) shift = left - (center - half);
    else if (center + half > right) shift = right - (center + half);
    tip.style.setProperty("--tip-shift", `${Math.round(shift)}px`);

    const topIfAbove = anchor.top - gap - content.offsetHeight;
    tip.classList.toggle("is-below", topIfAbove < Math.max(b.top, 0) + margin);
  };

  const closeTooltips = (except) => {
    document.querySelectorAll(".info-tip.is-open").forEach((tip) => {
      if (tip === except) return;
      tip.classList.remove("is-open");
      tip.querySelector(".info-tip-btn")?.setAttribute("aria-expanded", "false");
    });
  };

  const handleTooltips = () => {
    initTooltips();

    document.addEventListener("mouseover", (e) => {
      const tip = e.target.closest(".info-tip");
      if (tip && !tip.contains(e.relatedTarget)) positionTooltip(tip);
    });

    document.addEventListener("focusin", (e) => {
      const tip = e.target.closest(".info-tip");
      if (tip) positionTooltip(tip);
    });

    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".info-tip-btn");
      if (!btn) {
        if (!e.target.closest(".info-tip-content")) closeTooltips();
        return;
      }
      // keep the click from toggling a parent <label>/checkbox
      e.preventDefault();
      const tip = btn.closest(".info-tip");
      const willOpen = !tip.classList.contains("is-open");
      closeTooltips(tip);
      if (willOpen) positionTooltip(tip);
      tip.classList.toggle("is-open", willOpen);
      btn.setAttribute("aria-expanded", String(willOpen));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeTooltips();
    });
  };

  return {
    init() {
      handleTooltips();
      handleSidebarMenu();
      handleAccordion();
      handleTextChar();
      handleThemeBtn();
      handleBorderAnimation();
      handleButtonAnimations();
      handleSetCurrentYear();
      handleScrollTop();
      handleHoverActive();
    },
  };
};

window.addEventListener("load", function () {
  setTimeout(function () {
    const loadingArea = document.getElementById("loading-area");
    if (loadingArea) {
      loadingArea.remove();
    }
  }, 100);
});

document.addEventListener("DOMContentLoaded", function () {
  plexify().init();
});
