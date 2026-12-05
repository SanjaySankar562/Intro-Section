const openMenu = document.querySelector(".open-menu");
const closeMenu = document.querySelector(".close-menu");
const nav = document.querySelector("nav");
const overlay = document.querySelector(".overlay");

function closeDrawer() {
    nav.classList.remove("active");
    overlay.classList.remove("active");
}

openMenu.addEventListener("click", () => {
    nav.classList.add("active");
    overlay.classList.add("active");
});

closeMenu.addEventListener("click", closeDrawer);
overlay.addEventListener("click", closeDrawer);

const dropdownButtons = document.querySelectorAll(".nav-link button");

dropdownButtons.forEach((button) => {
    button.addEventListener("click", () => {
        button.parentElement.classList.toggle("link-open");
    });
});