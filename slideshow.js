const slides = [
    { src: "Никита.jpg", caption: "Легенда" },
    { src: "Нагиев.jpg", caption: "Яичко" },
    { src: "Рома.jpg", caption: "Отличник" },
    { src: "Андрей.jpg", caption: "Плохой мальчик" },
    { src: "Ден.jpg", caption: "Королева" },
    { src: "Ваня.jpg", caption: "Молодой самец" }
];

let currentSlide = 0;
const slideImage = document.getElementById("slideImage");
const slideCaption = document.getElementById("slideCaption");

function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;
    slideImage.src = slides[currentSlide].src;
    slideCaption.textContent = slides[currentSlide].caption +
        " — фотография " + (currentSlide + 1) + " из " + slides.length;
}
setInterval(function () {
    showSlide(currentSlide + 1);
}, 2000);
