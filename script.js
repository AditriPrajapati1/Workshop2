// simple JS for hamburger menu and smooth scroll on "Know More"

document.addEventListener("DOMContentLoaded", function () {
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  const knowMoreBtn = document.querySelector(".know-more-btn");
  const navItems = document.querySelectorAll(".nav-links a");

  // toggle mobile nav
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      navLinks.classList.toggle("show-nav");
    });
  }

  // close nav when clicking a menu link (on mobile)
  navItems.forEach(function (link) {
    link.addEventListener("click", function () {
      navLinks.classList.remove("show-nav");
    });
  });

  // smooth scroll from "Know More" button to About
  if (knowMoreBtn) {
    knowMoreBtn.addEventListener("click", function (e) {
      e.preventDefault();
      const aboutSection = document.querySelector("#about");
      if (aboutSection) {
        aboutSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  }
});