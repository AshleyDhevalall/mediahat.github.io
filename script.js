/*
  Brightside Social — static SPA interactions.
  Before launch, set WHATSAPP_NUMBER below to the business WhatsApp number
  in international format without +, spaces or punctuation, e.g. 27821234567.
*/
(() => {
  "use strict";

  const WHATSAPP_NUMBER = "27XXXXXXXXX"; // TODO: replace with your real WhatsApp Business number
  const BUSINESS_NAME = "Brightside Social"; // Temporary working brand; replace after naming decision.

  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  const toast = document.getElementById("toast");
  const contactForm = document.getElementById("contactForm");
  const packageSelect = document.getElementById("package");
  const floatingWhatsApp = document.getElementById("floatingWhatsApp");

  document.getElementById("year").textContent = new Date().getFullYear();

  function isWhatsAppConfigured() {
    return /^\d{10,15}$/.test(WHATSAPP_NUMBER);
  }

  function whatsappUrl(message) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    window.setTimeout(() => toast.classList.remove("show"), 3500);
  }

  function openWhatsApp(message) {
    if (!isWhatsAppConfigured()) {
      showToast("Please configure the WhatsApp number in script.js before publishing the website.");
      return;
    }
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  }

  floatingWhatsApp.addEventListener("click", (event) => {
    event.preventDefault();
    openWhatsApp(`Hi ${BUSINESS_NAME}, I'd like to find out more about your social media management services.`);
  });

  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });

  document.querySelectorAll(".package-select").forEach((button) => {
    button.addEventListener("click", () => {
      const selected = button.dataset.plan;
      const options = [...packageSelect.options];
      const match = options.find((option) => option.textContent.startsWith(selected));
      if (match) packageSelect.value = match.value;
    });
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    const data = new FormData(contactForm);
    const name = String(data.get("name") || "").trim();
    const business = String(data.get("business") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const selectedPackage = String(data.get("package") || "Not sure yet");
    const platforms = String(data.get("platforms") || "Not specified");
    const message = String(data.get("message") || "").trim();

    const enquiry = [
      `Hi ${BUSINESS_NAME}, I'd like to enquire about social media management.`,
      "",
      `Name: ${name}`,
      `Business: ${business}`,
      `My WhatsApp number: ${phone}`,
      `Package: ${selectedPackage}`,
      `Platforms: ${platforms}`,
      `Additional information: ${message || "Not provided"}`,
      "",
      "Please let me know the next steps."
    ].join("\n");

    openWhatsApp(enquiry);
  });

  // Scroll reveal, with a graceful fallback for browsers without IntersectionObserver.
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealElements.forEach((element) => observer.observe(element));
  } else {
    revealElements.forEach((element) => element.classList.add("visible"));
  }

  // Only one FAQ answer stays open at a time for a tidy accordion experience.
  document.querySelectorAll(".faq-list details").forEach((detail) => {
    detail.addEventListener("toggle", () => {
      if (!detail.open) return;
      document.querySelectorAll(".faq-list details").forEach((other) => {
        if (other !== detail) other.open = false;
      });
    });
  });
})();
