let index = 0;
const slides = document.querySelectorAll(".slide");

function showSlide(i) {
    slides.forEach(slide => slide.classList.remove("active"));
    slides[i].classList.add("active");
}

function changeSlide(direction) {
    index += direction;

    if (index < 0) index = slides.length - 1;
    if (index >= slides.length) index = 0;

    showSlide(index);
}

/* MUSICA */
function playMusic() {
    const audio = document.getElementById("music");
    audio.play();
}

function openPoem() {
    const popup = document.getElementById("poemPopup");
    popup.style.display = "flex";

    setTimeout(() => {
        popup.classList.add("show");
    }, 10);
}

function closePoem() {
    const popup = document.getElementById("poemPopup");

    popup.classList.remove("show");

    setTimeout(() => {
        popup.style.display = "none";
    }, 400);
}

/* cerrar clickeando afuera */
window.onclick = function(e) {
    let popup = document.getElementById("poemPopup");
    if (e.target === popup) {
        closePoem();
    }
}