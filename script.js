// ==========================
// LOAD ANIMATION
// ==========================
window.onload = () => {
  document.body.classList.add("loaded");
};

// ==========================
// PAGE TRANSITION
// ==========================
document.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", function(e) {
    if (this.hostname === window.location.hostname) {
      e.preventDefault();
      document.body.classList.remove("loaded");
      setTimeout(() => {
        window.location = this.href;
      }, 300);
    }
  });
});

// ==========================
// EMAILJS INTEGRATION
// ==========================

const form = document.getElementById("contact-form");

if (typeof emailjs !== "undefined") {
  // Initialize EmailJS with your public key (from EmailJS dashboard)
  emailjs.init("Rnh7EhqHVuOVgx-RV");
}

if (form && typeof emailjs !== "undefined") {
  form.addEventListener("submit", function(e) {
    e.preventDefault();

    emailjs.sendForm("service_fdh2idl", "template_inczkeu", this)
      .then(function(response) {
        alert("✅ Message sent successfully!");
        console.log("EmailJS success", response);
        form.reset();
      }, function(error) {
        alert("❌ Failed to send message. Check console for details.");
        console.error("EmailJS error", error);
      });
  });
}

const serviceItems = document.querySelectorAll(".service-item");
const servicePreviewDescription = document.getElementById("service-preview-description");
const servicePreviewImage = document.getElementById("service-preview-image");
const servicesPanel = document.querySelector(".services-panel");

if (serviceItems.length && servicePreviewDescription && servicePreviewImage && servicesPanel) {
  const setActiveService = (item) => {
    serviceItems.forEach((serviceItem) => {
      serviceItem.classList.toggle("is-active", serviceItem === item);
    });

    servicePreviewImage.src = item.dataset.serviceImage || "";
    servicePreviewImage.alt = item.dataset.serviceTitle || "Service illustration";
    servicePreviewDescription.textContent = item.dataset.serviceDescription || "";
    servicesPanel.classList.add("is-visible");
  };

  const clearActiveService = () => {
    serviceItems.forEach((serviceItem) => {
      serviceItem.classList.remove("is-active");
    });

    servicesPanel.classList.remove("is-visible");
  };

  serviceItems.forEach((item) => {
    item.addEventListener("mouseenter", () => setActiveService(item));
    item.addEventListener("focus", () => setActiveService(item));
    item.addEventListener("click", () => setActiveService(item));
    item.addEventListener("mouseleave", clearActiveService);
    item.addEventListener("blur", clearActiveService);
  });
}

const testimonialsTrack = document.querySelector(".testimonials-cards");

if (testimonialsTrack) {
  const baseCards = Array.from(testimonialsTrack.children);

  for (let copyIndex = 0; copyIndex < 2; copyIndex += 1) {
    baseCards.forEach((card) => {
      const clone = card.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      testimonialsTrack.appendChild(clone);
    });
  }
}
