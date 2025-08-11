/* script.js */
// Smooth Scrolling
const links = document.querySelectorAll('nav a');
links.forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href').substring(1);
    document.getElementById(targetId).scrollIntoView({
      behavior: 'smooth'
    });
  });
});
// Mobile Menu
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navUl = document.querySelector('nav ul');
mobileMenuToggle.addEventListener('click', () => {
  navUl.classList.toggle('show');
});
// Intersection Observer (for animations)
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
});
// Observe elements that need to be animated
observables.forEach(element => observer.observe(element));
// Form Validation (using a library like Validate.js is recommended)
// ...
// Lazy Loading (using Intersection Observer is recommended)
// ... 