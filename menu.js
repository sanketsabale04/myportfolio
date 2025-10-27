// menu.js
document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector("nav ul");

  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show-menu");
    menuBtn.classList.toggle("open");
  });
});
