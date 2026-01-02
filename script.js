// Smooth scroll for nav links and Hire Me button
function scrollToSection(id) {
  const targetEl = document.getElementById(id);
  if (targetEl) {
    const elementPosition = targetEl.getBoundingClientRect().top + window.scrollY;
    const offset = (window.innerHeight / 2) - (targetEl.offsetHeight / 2);
    window.scrollTo({
      top: elementPosition - offset,
      behavior: 'smooth'
    });
  }

  // Close mobile menu if open
  const nav = document.querySelector('.nav-links');
  if (nav.classList.contains('show')) nav.classList.remove('show');
}

// Nav links smooth scroll
const navLinks = document.querySelectorAll('nav a[data-target]');
navLinks.forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    scrollToSection(this.getAttribute('data-target'));
  });
});

// Reveal on scroll
const reveals = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("active");
  });
}, { threshold: 0.15 });

reveals.forEach(reveal => observer.observe(reveal));

// Mobile menu toggle
function toggleMenu() {
  document.querySelector(".nav-links").classList.toggle("show");
}


