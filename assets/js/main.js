"use strict";

const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");
const themeToggle = document.querySelector(".theme-toggle");
const backToTop = document.querySelector(".back-to-top");
const currentYear = document.querySelector("#current-year");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

const applyTheme = (theme) => {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";

  if (themeToggle) {
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
    themeToggle.setAttribute("title", `Switch to ${isDark ? "light" : "dark"} mode`);
    const icon = themeToggle.querySelector(".theme-toggle__icon");
    if (icon) icon.textContent = isDark ? "☀" : "☾";
  }
};

const savedTheme = localStorage.getItem("kaleli-theme");
applyTheme(savedTheme === "dark" ? "dark" : "light");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    localStorage.setItem("kaleli-theme", nextTheme);
  });
}

if (navToggle && navMenu) {
  const closeMenu = () => {
    navToggle.classList.remove("is-active");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation menu");
    navMenu.classList.remove("is-open");
  };

  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.classList.toggle("is-active", !isOpen);
    navToggle.setAttribute("aria-expanded", String(!isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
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

  document.addEventListener("click", (event) => {
    if (
      navMenu.classList.contains("is-open") &&
      !navMenu.contains(event.target) &&
      !navToggle.contains(event.target)
    ) {
      closeMenu();
    }
  });
}

const whatsappChat = document.createElement("a");
whatsappChat.className = "whatsapp-chat";
whatsappChat.href = "https://wa.me/254792115507?text=Hello%20Elijah%2C%20I%20would%20like%20to%20discuss%20your%20services.";
whatsappChat.target = "_blank";
whatsappChat.rel = "noopener noreferrer";
whatsappChat.textContent = "Chat on WhatsApp";
whatsappChat.setAttribute("aria-label", "Chat with Elijah on WhatsApp");
document.body.append(whatsappChat);

const portrait = document.querySelector(".hero__portrait");
if (portrait && "IntersectionObserver" in window) {
  const portraitObserver = new IntersectionObserver(([entry]) => {
    whatsappChat.hidden = entry.isIntersecting;
  });
  portraitObserver.observe(portrait);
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

const ratingInputs = document.querySelectorAll('.star-rating input[name="rating"]');
const ratingLabels = document.querySelectorAll(".star-rating label");
const ratingDescription = document.querySelector("#rating-description");

const updateRating = () => {
  const selectedInput = Array.from(ratingInputs).find((input) => input.checked);
  const selectedValue = selectedInput ? Number.parseInt(selectedInput.value, 10) : 0;

  ratingLabels.forEach((label) => {
    const input = document.getElementById(label.htmlFor);
    const value = input ? Number.parseInt(input.value, 10) : 0;
    label.classList.toggle("is-selected", value <= selectedValue);
  });

  if (ratingDescription) {
    ratingDescription.textContent = selectedValue
      ? `${selectedValue} out of 5 stars selected.`
      : "Choose a rating from one to five stars.";
  }
};

ratingInputs.forEach((input) => {
  input.addEventListener("change", updateRating);
});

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
