// Mobile navigation menu for every portfolio page
document.addEventListener("DOMContentLoaded", function () {
  const menuButton = document.querySelector("#menu-toggle");
  const navigationLinks = document.querySelector("#nav-links");

  if (!menuButton || !navigationLinks) {
    return;
  }

  menuButton.addEventListener("click", function () {
    const menuIsOpen = navigationLinks.classList.toggle("active");

    menuButton.setAttribute("aria-expanded", String(menuIsOpen));
    menuButton.setAttribute(
      "aria-label",
      menuIsOpen ? "Close navigation menu" : "Open navigation menu"
    );
    menuButton.textContent = menuIsOpen ? "✕" : "☰";
  });
});
