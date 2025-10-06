// Make only one section visible at a time
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section');

navLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();

    // Remove active class from all links
    navLinks.forEach(l => l.classList.remove('active'));

    // Hide all sections
    sections.forEach(section => section.classList.remove('active'));

    // Add active class to clicked link
    link.classList.add('active');

    // Show the target section
    const target = document.querySelector(link.getAttribute('href'));
    target.classList.add('active');

    // Smooth scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});
