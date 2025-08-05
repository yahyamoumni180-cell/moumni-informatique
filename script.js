document.addEventListener("DOMContentLoaded", () => {
  // 🎯 1. Animation Fade-In على sections والfooter
  const sections = document.querySelectorAll("section, footer");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target); // فقط مرة وحدة
      }
    });
  }, { threshold: 0.2 });

  sections.forEach(section => {
    section.classList.add("hidden");
    observer.observe(section);
  });

  // ✅ 2. Formulaire de contact
  const form = document.querySelector("form");
  if (form) {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const btn = form.querySelector("button");
      btn.disabled = true;
      btn.textContent = "📨 Envoi...";
      setTimeout(() => {
        alert("✅ Message envoyé avec succès !");
        form.reset();
        btn.disabled = false;
        btn.textContent = "Envoyer";
      }, 1000);
    });
  }

  // 🔼 3. Scroll To Top button
  const scrollBtn = document.createElement("button");
  scrollBtn.textContent = "↑";
  scrollBtn.className = "scroll-top";
  scrollBtn.style.display = "none";
  document.body.appendChild(scrollBtn);

  scrollBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("scroll", () => {
    scrollBtn.style.display = window.scrollY > 300 ? "block" : "none";
  });

  // 🪟 4. Modal interaction
  const modalOverlay = document.getElementById("modalOverlay");
  const modal = document.getElementById("modal");
  const modalTitle = document.getElementById("modalTitle");
  const modalImage = document.getElementById("modalImage");
  const modalDescription = document.getElementById("modalDescription");
  const modalSpecs = document.getElementById("modalSpecs");
  const modalPrice = document.getElementById("modalPrice");
  const modalCloseBtn = document.getElementById("modalCloseBtn");

  // ➕ فتح المودال
  document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("click", () => {
      modalTitle.textContent = card.dataset.name || "Sans nom";
      modalImage.src = card.dataset.img || "";
      modalImage.alt = card.dataset.name || "Image";
      modalDescription.textContent = card.dataset.desc || "Pas de description";
      modalSpecs.textContent = card.dataset.specs ? `🔧 ${card.dataset.specs}` : "";
      modalPrice.textContent = card.dataset.price ? `💰 ${card.dataset.price}` : "";
      modalOverlay.style.display = "flex";
      document.body.style.overflow = "hidden";
      modal.classList.add("fade-in");
    });
  });

  // ✖️ غلق المودال
  modalCloseBtn.addEventListener("click", () => {
    modalOverlay.style.display = "none";
    document.body.style.overflow = "auto";
    modal.classList.remove("fade-in");
  });

  // النقر خارج المودال
  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) {
      modalOverlay.style.display = "none";
      document.body.style.overflow = "auto";
      modal.classList.remove("fade-in");
    }
  });
});
