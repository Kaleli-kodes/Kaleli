"use strict";

const menuToggle = document.querySelector(".aw-menu-toggle");
const nav = document.querySelector(".aw-nav");
const themeToggle = document.querySelector(".aw-theme-toggle");
const serviceSearch = document.querySelector("#service-search");
const serviceFilters = document.querySelectorAll("[data-service-filter]");
const serviceCards = document.querySelectorAll(".aw-service-card");
const serviceResults = document.querySelector("#service-results");
const noServices = document.querySelector("#no-services");
const requestForm = document.querySelector("#request");
const fileInput = document.querySelector("#request-files");
const formStatus = document.querySelector("#form-status");
const year = document.querySelector("#current-year");
const backToTop = document.querySelector(".aw-back-to-top");

if (year) {
  year.textContent = String(new Date().getFullYear());
}

const applyTheme = (theme) => {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";

  if (themeToggle) {
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
    themeToggle.setAttribute("title", `Switch to ${isDark ? "light" : "dark"} mode`);
    const icon = themeToggle.querySelector(".aw-theme-toggle__icon");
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

if (menuToggle && nav) {
  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    nav.classList.remove("is-open");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    nav.classList.toggle("is-open", !isOpen);
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
      menuToggle.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (
      nav.classList.contains("is-open") &&
      !nav.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      closeMenu();
    }
  });
}

const whatsappChat = document.createElement("a");
whatsappChat.className = "aw-whatsapp";
whatsappChat.href = "https://wa.me/254792115507?text=Hello%20Elijah%2C%20I%20would%20like%20to%20discuss%20your%20writing%20services.";
whatsappChat.target = "_blank";
whatsappChat.rel = "noopener noreferrer";
whatsappChat.textContent = "Chat on WhatsApp";
whatsappChat.setAttribute("aria-label", "Chat with Elijah on WhatsApp");
document.body.append(whatsappChat);

let activeServiceFilter = "all";

const updateServices = () => {
  const query = serviceSearch ? serviceSearch.value.trim().toLowerCase() : "";
  let visibleCount = 0;

  serviceCards.forEach((card) => {
    const categoryMatches =
      activeServiceFilter === "all" ||
      card.dataset.serviceCategory === activeServiceFilter;
    const searchText = `${card.textContent} ${card.dataset.keywords || ""}`.toLowerCase();
    const searchMatches = !query || searchText.includes(query);
    const visible = categoryMatches && searchMatches;

    card.hidden = !visible;
    if (visible) visibleCount += 1;
  });

  if (serviceResults) {
    serviceResults.textContent = `${visibleCount} service group${visibleCount === 1 ? "" : "s"} shown`;
  }
  if (noServices) {
    noServices.hidden = visibleCount > 0;
  }
};

serviceFilters.forEach((button) => {
  button.addEventListener("click", () => {
    activeServiceFilter = button.dataset.serviceFilter;
    serviceFilters.forEach((filter) => {
      const isActive = filter === button;
      filter.classList.toggle("is-active", isActive);
      filter.setAttribute("aria-pressed", String(isActive));
    });
    updateServices();
  });
});

if (serviceSearch) {
  serviceSearch.addEventListener("input", updateServices);
}

if (fileInput) {
  fileInput.addEventListener("change", () => {
    if (!formStatus) return;
    const totalBytes = Array.from(fileInput.files || []).reduce((total, file) => total + file.size, 0);
    formStatus.textContent = totalBytes > 10 * 1024 * 1024
      ? "Selected files exceed the 10 MB combined limit. Please remove or compress a file."
      : "";
  });
}

if (requestForm) {
  requestForm.addEventListener("submit", (event) => {
    const totalBytes = fileInput
      ? Array.from(fileInput.files || []).reduce((total, file) => total + file.size, 0)
      : 0;

    if (totalBytes > 10 * 1024 * 1024) {
      event.preventDefault();
      if (formStatus) {
        formStatus.textContent = "Selected files exceed the 10 MB combined limit. Please remove or compress a file.";
      }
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
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
    });
  });
}

updateServices();
