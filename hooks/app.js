const openMenu = document.querySelector(".openMenu");
const closeMenu = document.querySelector(".closeMenu");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

// Open menu
openMenu.addEventListener("click", () => {
  navMenu.classList.add("active");
});

// Close menu
closeMenu.addEventListener("click", () => {
  navMenu.classList.remove("active");
});

// Active link handling
navLinks.forEach(link => {
  link.addEventListener("click", () => {
    navLinks.forEach(l => l.classList.remove("active"));
    link.classList.add("active");

    // Close menu on mobile after click
    navMenu.classList.remove("active");
  });
});

/* DEFAULT ACTIVE LINKS */
navLinks.forEach(link => {
  if (link.textContent === "Home" || link.textContent === "Sign Up") {
    link.classList.add("active");
  }
});