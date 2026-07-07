const body = document.body;
const loader = document.getElementById("loader");
const header = document.getElementById("siteHeader");
const progress = document.getElementById("scrollProgress");
const navToggle = document.getElementById("navToggle");
const navPanel = document.getElementById("navPanel");
const navLinks = document.querySelectorAll(".nav-links a");
const themeToggle = document.getElementById("themeToggle");
const backTop = document.getElementById("backTop");
const toast = document.getElementById("toast");
const cursor = document.getElementById("customCursor");
const modal = document.getElementById("bookingModal");
const modalClose = document.getElementById("modalClose");
const modalTitle = document.getElementById("modalTitle");
const modalPackage = document.getElementById("modalPackage");

const heroPhrases = [
  "ಕರ್ನಾಟಕದ ಸೌಂದರ್ಯವನ್ನು ಅನ್ವೇಷಿಸಿ",
  "ಪರಂಪರೆ, ಪ್ರಕೃತಿ ಮತ್ತು ಕಡಲತೀರಗಳನ್ನು ಅನುಭವಿಸಿ",
  "ನಿಮ್ಮ ಕನಸಿನ ಪ್ರವಾಸವನ್ನು ಪ್ರೀಮಿಯಂ ಆಗಿಸಿ"
];

const showToast = (message) => {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 3200);
};

window.addEventListener("load", () => {
  window.setTimeout(() => loader.classList.add("hidden"), 600);
});

const handleScroll = () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progress.style.width = `${percent}%`;
  header.classList.toggle("scrolled", scrollTop > 24);
  backTop.classList.toggle("visible", scrollTop > 520);

  const fromTop = scrollTop + 130;
  navLinks.forEach((link) => {
    const section = document.querySelector(link.hash);
    if (!section) return;
    const isActive = section.offsetTop <= fromTop && section.offsetTop + section.offsetHeight > fromTop;
    link.classList.toggle("active", isActive);
  });
};

window.addEventListener("scroll", handleScroll, { passive: true });
handleScroll();

navToggle.addEventListener("click", () => {
  const isOpen = navPanel.classList.toggle("open");
  navToggle.classList.toggle("open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navPanel.classList.remove("open");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

const storedTheme = localStorage.getItem("travel-theme");
if (storedTheme) {
  body.dataset.theme = storedTheme;
  themeToggle.querySelector(".theme-icon").textContent = storedTheme === "dark" ? "☀" : "☾";
}

themeToggle.addEventListener("click", () => {
  const nextTheme = body.dataset.theme === "dark" ? "light" : "dark";
  body.dataset.theme = nextTheme;
  localStorage.setItem("travel-theme", nextTheme);
  themeToggle.querySelector(".theme-icon").textContent = nextTheme === "dark" ? "☀" : "☾";
  showToast(nextTheme === "dark" ? "ಡಾರ್ಕ್ ಥೀಮ್ ಸಕ್ರಿಯವಾಗಿದೆ" : "ಲೈಟ್ ಥೀಮ್ ಸಕ್ರಿಯವಾಗಿದೆ");
});

const typeTarget = document.getElementById("typingText");
let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

const typeHeroText = () => {
  const phrase = heroPhrases[phraseIndex];
  typeTarget.textContent = deleting ? phrase.slice(0, charIndex--) : phrase.slice(0, charIndex++);

  if (!deleting && charIndex > phrase.length) {
    deleting = true;
    window.setTimeout(typeHeroText, 1500);
    return;
  }

  if (deleting && charIndex < 0) {
    deleting = false;
    phraseIndex = (phraseIndex + 1) % heroPhrases.length;
    charIndex = 0;
  }

  window.setTimeout(typeHeroText, deleting ? 34 : 66);
};
typeHeroText();

const heroSlides = document.querySelectorAll(".hero-bg");
let heroSlideIndex = 0;
window.setInterval(() => {
  heroSlides[heroSlideIndex].classList.remove("active");
  heroSlideIndex = (heroSlideIndex + 1) % heroSlides.length;
  heroSlides[heroSlideIndex].classList.add("active");
}, 5200);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const counter = entry.target;
    const target = Number(counter.dataset.counter);
    const duration = 1600;
    const start = performance.now();

    const animate = (time) => {
      const progressValue = Math.min((time - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progressValue, 3);
      const value = Math.floor(eased * target);
      counter.textContent = target >= 1000 ? `${value.toLocaleString("en-IN")}+` : `${value}+`;
      if (progressValue < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
    counterObserver.unobserve(counter);
  });
}, { threshold: 0.6 });

document.querySelectorAll("[data-counter]").forEach((counter) => counterObserver.observe(counter));

document.querySelectorAll(".faq-item button").forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.closest(".faq-item");
    const list = item.parentElement;

    list.querySelectorAll(".faq-item").forEach((faq) => {
      if (faq !== item) {
        faq.classList.remove("active");
        faq.querySelector("button").setAttribute("aria-expanded", "false");
        faq.querySelector(".faq-content").style.maxHeight = null;
      }
    });

    const content = item.querySelector(".faq-content");
    const isActive = item.classList.toggle("active");
    button.setAttribute("aria-expanded", String(isActive));
    content.style.maxHeight = isActive ? `${content.scrollHeight}px` : null;
  });
});

document.querySelectorAll(".faq-item.active .faq-content").forEach((content) => {
  content.style.maxHeight = `${content.scrollHeight}px`;
});

const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;

    galleryItems.forEach((item) => {
      const shouldShow = filter === "all" || item.dataset.category === filter;
      item.classList.toggle("hidden", !shouldShow);
    });
  });
});

const testimonials = document.querySelectorAll(".testimonial");
let reviewIndex = 0;

const showReview = (index) => {
  testimonials[reviewIndex].classList.remove("active");
  reviewIndex = (index + testimonials.length) % testimonials.length;
  testimonials[reviewIndex].classList.add("active");
};

document.getElementById("prevReview").addEventListener("click", () => showReview(reviewIndex - 1));
document.getElementById("nextReview").addEventListener("click", () => showReview(reviewIndex + 1));
window.setInterval(() => showReview(reviewIndex + 1), 6200);

const openBookingModal = (packageName, price) => {
  modalTitle.textContent = packageName;
  modalPackage.textContent = `${packageName} ಪ್ಯಾಕೇಜ್ ಬೆಲೆ ${price}`;
  modal.classList.add("open");
  body.classList.add("modal-open");
  modal.querySelector("input").focus();
};

const closeBookingModal = () => {
  modal.classList.remove("open");
  body.classList.remove("modal-open");
};

document.querySelectorAll(".book-trigger").forEach((button) => {
  button.addEventListener("click", () => openBookingModal(button.dataset.package, button.dataset.price));
});

modalClose.addEventListener("click", closeBookingModal);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeBookingModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("open")) closeBookingModal();
});

const validateForm = (form, successMessage) => {
  if (!form.checkValidity()) {
    form.reportValidity();
    showToast("ದಯವಿಟ್ಟು ಅಗತ್ಯ ಮಾಹಿತಿಯನ್ನು ಸರಿಯಾಗಿ ನಮೂದಿಸಿ");
    return false;
  }

  form.reset();
  showToast(successMessage);
  return true;
};

document.getElementById("searchForm").addEventListener("submit", (event) => {
  event.preventDefault();
  validateForm(event.currentTarget, "ನಿಮ್ಮ ಆಯ್ಕೆಗೆ ಹೊಂದುವ ಪ್ರವಾಸಗಳು ಸಿದ್ಧವಾಗಿವೆ");
});

document.getElementById("contactForm").addEventListener("submit", (event) => {
  event.preventDefault();
  validateForm(event.currentTarget, "ಧನ್ಯವಾದಗಳು. ನಮ್ಮ ತಂಡ ಶೀಘ್ರದಲ್ಲೇ ಸಂಪರ್ಕಿಸುತ್ತದೆ");
});

document.getElementById("bookingForm").addEventListener("submit", (event) => {
  event.preventDefault();
  if (validateForm(event.currentTarget, "ಬುಕ್ಕಿಂಗ್ ವಿನಂತಿ ಯಶಸ್ವಿಯಾಗಿ ಕಳುಹಿಸಲಾಗಿದೆ")) {
    closeBookingModal();
  }
});

document.getElementById("newsletterForm").addEventListener("submit", (event) => {
  event.preventDefault();
  validateForm(event.currentTarget, "ನೀವು ಸುದ್ದಿಪತ್ರಕ್ಕೆ ಚಂದಾದಾರರಾಗಿದ್ದೀರಿ");
});

document.querySelectorAll("[data-ripple]").forEach((button) => {
  button.addEventListener("click", (event) => {
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const ripple = document.createElement("span");
    ripple.className = "ripple";
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${event.clientY - rect.top - size / 2}px`;
    button.appendChild(ripple);
    ripple.addEventListener("animationend", () => ripple.remove());
  });
});

backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

let liveCount = 128;
window.setInterval(() => {
  liveCount += Math.random() > 0.5 ? 1 : 0;
  document.getElementById("liveBookingCount").textContent = liveCount;
}, 4800);

const today = new Date();
const festivalDate = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 12);
const diffDays = Math.max(1, Math.ceil((festivalDate - today) / 86400000));
document.getElementById("daysLeft").textContent = diffDays;

if (window.matchMedia("(pointer: fine)").matches) {
  document.addEventListener("mousemove", (event) => {
    cursor.classList.add("active");
    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;
  });

  document.querySelectorAll("a, button, input, select, textarea").forEach((element) => {
    element.addEventListener("mouseenter", () => cursor.classList.add("hover"));
    element.addEventListener("mouseleave", () => cursor.classList.remove("hover"));
  });
}