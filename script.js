document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();

    document
      .querySelectorAll(".nav-link")
      .forEach((l) => l.classList.remove("active"));

    this.classList.add("active");

    const targetId = this.getAttribute("href");
    const targetSection = document.querySelector(targetId);

    if (targetSection) {
      targetSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

let currentSlideIndex = 1;
const skillCards = document.querySelectorAll(".skill-card");
const dots = document.querySelectorAll(".dot");

function showSlide(n) {
  if (n > skillCards.length) currentSlideIndex = 1;
  if (n < 1) currentSlideIndex = skillCards.length;

  skillCards.forEach((card) => card.classList.remove("active"));
  dots.forEach((dot) => dot.classList.remove("active"));

  if (skillCards[currentSlideIndex - 1]) {
    skillCards[currentSlideIndex - 1].classList.add("active");
  }
  if (dots[currentSlideIndex - 1]) {
    dots[currentSlideIndex - 1].classList.add("active");
  }
}

function currentSlide(n) {
  currentSlideIndex = n;
  showSlide(currentSlideIndex);
}

function nextSlide() {
  currentSlideIndex++;
  showSlide(currentSlideIndex);
}

setInterval(nextSlide, 5000);

document.querySelectorAll(".btn-primary, .contact-btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    if (this.textContent.includes("Contact Me")) {
      alert(
        "Thanks for your interest! Please contact me at: arya.124140212@student.itera.ac.id"
      );
    }
  });
});

document.querySelectorAll(".social-link").forEach((link) => {
  link.addEventListener("click", function () {
    const platform = this.querySelector("i").classList[1].split("-")[1];
    console.log(`Opening my ${platform} profile...`);
  });
});

window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.style.backgroundColor = "rgba(26, 26, 26, 0.98)";
  } else {
    navbar.style.backgroundColor = "rgba(26, 26, 26, 0.95)";
  }
});

window.addEventListener("scroll", function () {
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-link");

  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    if (window.scrollY >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver(function (entries) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

document.querySelectorAll(".timeline-item, .skill-card").forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(30px)";
  el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  observer.observe(el);
});
