document.addEventListener("DOMContentLoaded", () => {
  // Navbar section
  const navbar = document.querySelector(".navbar");
  const scrollBtn = document.getElementById("scrollTopBtn");

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;

    if (navbar) {
      navbar.classList.toggle("scrolled", scrollY > 50);
    }

    if (scrollBtn) {
      scrollBtn.classList.toggle("show", scrollY > 300);
    }
  });
  // scroll btn section
  if (scrollBtn) {
    scrollBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
  // hero section type effect
  const typingText = document.getElementById("typing-text");

  if (typingText) {
    const roles = [
      "Solving real problems",
      "Writing clean JavaScript",
      "Learning fast & improving daily",
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
      const current = roles[roleIndex];

      typingText.textContent = isDeleting
        ? current.substring(0, charIndex--)
        : current.substring(0, charIndex++);

      if (!isDeleting && charIndex === current.length + 1) {
        setTimeout(() => (isDeleting = true), 1400);
      }

      if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }

      setTimeout(typeEffect, isDeleting ? 80 : 120);
    }

    typeEffect();
  }

  // counter (about)
  const counters = document.querySelectorAll(".counter");
  let countersStarted = false;

  function startCounters() {
    if (countersStarted) return;

    counters.forEach((counter) => {
      const target = Number(counter.dataset.target);
      let count = 0;
      const step = target / 100;

      const interval = setInterval(() => {
        count += step;
        counter.textContent = Math.ceil(count);

        if (count >= target) {
          counter.textContent = target;
          clearInterval(interval);
        }
      }, 20);
    });

    countersStarted = true;
  }

  //  INTERSECTION OBSERVER

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("show");

        if (entry.target.id === "about") startCounters();
        if (entry.target.id === "skills") animateSkills();
      });
    },
    { threshold: 0.2 },
  );

  document
    .querySelectorAll(".reveal, #about, #skills")
    .forEach((el) => observer.observe(el));

  //  PROJECT CASE STUDY TOGGLE
  const overlay = document.getElementById("project-overlay");
  const overlayBody = document.getElementById("overlay-body");
  const closeBtn = document.getElementById("overlay-close");

  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("click", () => {
      const title = card.querySelector(".project-title").textContent;
      const details = card.querySelector(".project-details").innerHTML;

      overlayBody.innerHTML = `<h3>${title}</h3>${details}`;

      overlay.classList.add("open");
      overlay.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";

      closeBtn.focus();
    });
  });

  function closeOverlay() {
    overlay.classList.remove("open");
    overlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  closeBtn.addEventListener("click", closeOverlay);

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeOverlay();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeOverlay();
  });

  //  CONTACT FORM VALIDATION
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");

  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    let isValid = true;
    status.textContent = "";

    // Name validation
    if (nameInput.value.trim().length < 3) {
      setError(nameInput, "Minimum 3 characters");
      isValid = false;
    } else {
      clearError(nameInput);
    }

    // Email validation
    if (!/^\S+@\S+\.\S+$/.test(emailInput.value)) {
      setError(emailInput, "Invalid email");
      isValid = false;
    } else {
      clearError(emailInput);
    }

    // Message validation
    if (messageInput.value.trim().length < 10) {
      setError(messageInput, "Minimum 10 characters");
      isValid = false;
    } else {
      clearError(messageInput);
    }

    if (!isValid) {
      status.textContent = "Please fix the highlighted fields.";
      status.style.color = "#ff4d4d";
      return;
    }

    status.textContent = "Message sent successfully!";
    status.style.color = "#4CAF50";
    form.reset();
  });

  function setError(input, message) {
    const group = input.parentElement;
    group.classList.add("invalid");
    group.querySelector(".error").textContent = message;
  }

  function clearError(input) {
    const group = input.parentElement;
    group.classList.remove("invalid");
  }
});
