"use strict";

const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");
const backToTop = document.querySelector(".back-to-top");
const currentYear = document.querySelector("#current-year");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

if (navToggle && navMenu) {
  const closeMenu = () => {
    navToggle.classList.remove("is-active");
    navToggle.setAttribute("aria-expanded", "false");
    navMenu.classList.remove("is-open");
  };

  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.classList.toggle("is-active", !isOpen);
    navToggle.setAttribute("aria-expanded", String(!isOpen));
    navMenu.classList.toggle("is-open", !isOpen);
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
      navToggle.focus();
    }
  });
}

if (backToTop) {
  const updateBackToTop = () => {
    backToTop.hidden = window.scrollY < 600;
  };

  window.addEventListener("scroll", updateBackToTop, { passive: true });
  updateBackToTop();

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth"
    });
  });
}

const projectButtons = document.querySelectorAll("[data-filter]");
const projectCards = document.querySelectorAll("[data-category]");

if (projectButtons.length && projectCards.length) {
  projectButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;

      projectButtons.forEach((item) => {
        const isActive = item === button;
        item.classList.toggle("is-active", isActive);
        item.setAttribute("aria-pressed", String(isActive));
      });

      projectCards.forEach((card) => {
        const categories = (card.dataset.category || "").split(" ");
        card.hidden = filter !== "all" && !categories.includes(filter);
      });
    });
  });
}

const articleSearch = document.querySelector("#article-search");
const articleButtons = document.querySelectorAll("[data-article-filter]");
const articleCards = document.querySelectorAll(".article-card");
let activeArticleCategory = "all";

const updateArticles = () => {
  if (!articleCards.length) return;
  const searchTerm = articleSearch ? articleSearch.value.trim().toLowerCase() : "";

  articleCards.forEach((card) => {
    const categoryMatches =
      activeArticleCategory === "all" ||
      card.dataset.category === activeArticleCategory;
    const searchMatches =
      !searchTerm ||
      (card.textContent + " " + (card.dataset.search || ""))
        .toLowerCase()
        .includes(searchTerm);

    card.hidden = !(categoryMatches && searchMatches);
  });
};

if (articleSearch) {
  articleSearch.addEventListener("input", updateArticles);
}

articleButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeArticleCategory = button.dataset.articleFilter;
    articleButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });
    updateArticles();
  });
});

const contactForm = document.querySelector(".contact-form");
const formStatus = document.querySelector("#form-status");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    if (!contactForm.checkValidity()) {
      event.preventDefault();
      if (formStatus) {
        formStatus.textContent = "Please complete the required fields correctly.";
      }
    }
  });
}
