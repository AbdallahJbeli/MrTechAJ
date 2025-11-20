const linksMenu = document.getElementById("nav-links");
const toggleMenu = document.getElementById("toggle");

function openMenu() {
  linksMenu.classList.add("active");
  toggleMenu.classList.add("open");
  toggleMenu.setAttribute("aria-expanded", "true");
  toggleMenu.setAttribute("aria-label", "Close menu");
  // update visually-hidden text
  const vs = toggleMenu.querySelector(".visually-hidden");
  if (vs) vs.textContent = "Close menu";
}

function closeMenu() {
  linksMenu.classList.remove("active");
  toggleMenu.classList.remove("open");
  toggleMenu.setAttribute("aria-expanded", "false");
  toggleMenu.setAttribute("aria-label", "Open menu");
  const vs = toggleMenu.querySelector(".visually-hidden");
  if (vs) vs.textContent = "Open menu";
}

toggleMenu.addEventListener("click", () => {
  if (linksMenu.classList.contains("active")) closeMenu();
  else openMenu();
});

// close when clicking a link (mobile)
linksMenu.addEventListener("click", (e) => {
  if (e.target.tagName === "A" && window.innerWidth <= 768) {
    closeMenu();
  }
});

// close on Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && linksMenu.classList.contains("active")) {
    closeMenu();
    toggleMenu.focus();
  }
});
