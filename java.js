const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const prev = document.getElementById("prev");
const next = document.getElementById("next");
let index = 0;

next.addEventListener("click", function() {
    index++;
    if (index >= slides.length) {
        index = 0;
    }

    slides.forEach(function(slide, i) {
        slide.classList.toggle("active", i === index);
        dots[i].classList.toggle("active", i === index);
    });
});

prev.addEventListener("click", function() {
    index--;
    if (index < 0) {
        index = slides.length - 1;
    }
    slides.forEach(function(slide, i) {
        slide.classList.toggle("active", i === index);
        dots[i].classList.toggle("active", i === index);
    });

});

slides.forEach(function(slide, i) {
    slide.classList.toggle("active", i === index);

    if (dots[i]) {
        dots[i].classList.toggle("active", i === index);
    }
});