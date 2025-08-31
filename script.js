// Select all elements that should animate
const hiddenEls = document.querySelectorAll('.hidden');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');   // Animate in
    } else {
      entry.target.classList.remove('show'); // Animate out when scrolled away
    }
  });
}, { threshold: 0.2 });

// Observe all hidden elements
hiddenEls.forEach(el => observer.observe(el));