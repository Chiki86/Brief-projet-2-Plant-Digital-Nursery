const deroulant = document.querySelector(".deroulant");
const sousMenu = document.querySelector(".sous-menu");

deroulant.addEventListener("mouseenter", function () {
  sousMenu.classList.add("visible");
});
deroulant.addEventListener("mouseleave", function () {
  sousMenu.classList.remove("visible");
});