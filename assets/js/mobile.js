// Small-screen behaviour. The matching styles live in _sass/_responsive.scss and only apply below 992px.

// Folded sections: the button toggles the element named in its aria-controls.
document.querySelectorAll(".mobile-fold-toggle").forEach((button) => {
  const target = document.getElementById(button.getAttribute("aria-controls"));
  if (!target) return;
  button.addEventListener("click", () => {
    const open = target.classList.toggle("is-open");
    button.setAttribute("aria-expanded", String(open));
  });
});

// Hide the back-to-top button while reading downwards.
let lastScrollY = window.scrollY;
window.addEventListener(
  "scroll",
  () => {
    const y = window.scrollY;
    if (Math.abs(y - lastScrollY) < 8) return;
    document.body.classList.toggle("scrolling-down", y > lastScrollY);
    lastScrollY = y;
  },
  { passive: true }
);
