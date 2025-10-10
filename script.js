function toggleMenu() {
    var navMenu = document.getElementById('navMenu');
    var burger = document.querySelector('.burger-menu');
    navMenu.classList.toggle('active');
    burger.classList.toggle('active');
}
function closeMenu() {
    var navMenu = document.getElementById('navMenu');
    var burger = document.querySelector('.burger-menu');
    navMenu.classList.remove('active');
    burger.classList.remove('active');
}
// =======================eventsform===============
const open = document.querySelectorAll(".btn_ev");
const modal = document.getElementById("form");
const close = document.getElementById("close");

open.forEach(button => {
    button.addEventListener("click", () => {
        modal.classList.add("show_form");
    });
});

close.addEventListener("click", () => {
    modal.classList.remove("show_form"); 
});
