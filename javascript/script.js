"use strict";

const menuTabs = Array.from(document.querySelectorAll(".menu-tab"));
const navToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".primary-nav");
const themeToggle = document.querySelector(".theme-toggle");
const reservationForm = document.querySelector("#reservation-form");
const formMessage = document.querySelector("#form-message");
const toastRegion = document.querySelector("#toast-region");
const dateInput = reservationForm.querySelector('[name="reservation_date"]');
const yearLabel = document.querySelector("#current-year");

const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
  .toISOString()
  .slice(0, 10);
dateInput.min = localToday;
yearLabel.textContent = String(today.getFullYear());

function showToast(message, type) {
  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.setAttribute("role", type === "error" ? "alert" : "status");

  const icon = document.createElement("i");
  icon.className = type === "error" ? "bi bi-exclamation-circle" : "bi bi-check-circle";
  icon.setAttribute("aria-hidden", "true");

  const text = document.createElement("span");
  text.textContent = message;

  const closeButton = document.createElement("button");
  closeButton.type = "button";
  closeButton.className = "toast-close";
  closeButton.setAttribute("aria-label", "Dismiss notification");
  closeButton.innerHTML = '<i class="bi bi-x-lg" aria-hidden="true"></i>';

  toast.append(icon, text, closeButton);
  toastRegion.append(toast);

  const dismiss = () => {
    if (toast.classList.contains("is-hiding")) return;
    toast.classList.add("is-hiding");
    window.setTimeout(() => toast.remove(), 220);
  };
  const timer = window.setTimeout(dismiss, 5000);
  closeButton.addEventListener("click", () => {
    window.clearTimeout(timer);
    dismiss();
  });
}

menuTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    menuTabs.forEach((item) => {
      const active = item === tab;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-selected", String(active));
      item.tabIndex = active ? 0 : -1;
      document.getElementById(item.getAttribute("aria-controls")).hidden = !active;
    });
  });
});

document.querySelector('[role="tablist"]').addEventListener("keydown", (event) => {
  if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
  event.preventDefault();
  const currentIndex = menuTabs.indexOf(document.activeElement);
  const direction = event.key === "ArrowRight" ? 1 : -1;
  const nextIndex = (currentIndex + direction + menuTabs.length) % menuTabs.length;
  menuTabs[nextIndex].focus();
  menuTabs[nextIndex].click();
});

navToggle.addEventListener("click", () => {
  const expanded = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!expanded));
  navToggle.setAttribute("aria-label", expanded ? "Open menu" : "Close menu");
  nav.classList.toggle("is-open", !expanded);
});

nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
    nav.classList.remove("is-open");
  }
});

themeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.dataset.theme !== "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} theme`);
  themeToggle.querySelector("i").className = `bi bi-${isDark ? "sun" : "moon"}`;
});

if (
  "IntersectionObserver" in window &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  document.documentElement.classList.add("js-motion");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

  document.querySelectorAll("main > section:not(.hero)").forEach((section) => {
    section.classList.add("reveal");
    revealObserver.observe(section);
  });
}

reservationForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  formMessage.textContent = "";
  formMessage.className = "form-message";

  if (!reservationForm.reportValidity()) return;
  if (dateInput.value < localToday) {
    dateInput.setCustomValidity("Please choose today or a future date.");
    dateInput.reportValidity();
    dateInput.setCustomValidity("");
    return;
  }

  const submitButton = reservationForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  submitButton.setAttribute("aria-busy", "true");

  try {
    const response = await fetch(reservationForm.action, {
      method: "POST",
      body: new FormData(reservationForm),
      headers: { Accept: "application/json" },
    });
    let result;
    try {
      result = await response.json();
    } catch {
      throw new Error("We couldn’t read the booking response. Please try again.");
    }
    if (!response.ok) throw new Error(result.message || "We couldn’t send your request.");

    formMessage.textContent = result.message;
    formMessage.classList.add("success");
    showToast(result.message, "success");
    reservationForm.reset();
    dateInput.min = localToday;
  } catch (error) {
    formMessage.textContent =
      error instanceof Error
        ? error.message
        : "Something went wrong. Please try again shortly.";
    formMessage.classList.add("error");
    showToast(formMessage.textContent, "error");
  } finally {
    submitButton.disabled = false;
    submitButton.removeAttribute("aria-busy");
  }
});
