const navLinks = document.getElementById("nav-links");
const toggle = document.getElementById("toggle");

function openMenu() {
  navLinks.classList.add("active");
  toggle.classList.add("open");
  toggle.setAttribute("aria-expanded", "true");
  toggle.setAttribute("aria-label", "Close menu");
  const vs = toggle.querySelector(".visually-hidden");
  if (vs) vs.textContent = "Close menu";
}

function closeMenu() {
  navLinks.classList.remove("active");
  toggle.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-label", "Open menu");
  const vs = toggle.querySelector(".visually-hidden");
  if (vs) vs.textContent = "Open menu";
}

toggle.addEventListener("click", () => {
  if (navLinks.classList.contains("active")) closeMenu();
  else openMenu();
});

// close when clicking a link (mobile)
navLinks.addEventListener("click", (e) => {
  if (e.target.tagName === "A" && window.innerWidth <= 768) {
    closeMenu();
  }
});

// close on Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && navLinks.classList.contains("active")) {
    closeMenu();
    toggle.focus();
  }
});
