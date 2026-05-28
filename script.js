let images = [
    "images/lemur1.jpg",
    "images/lemur2.jpg",
    "images/lemur3.jpg",
    "images/lemur4.jpg",
    "images/lemur5.jpg"
];

let currentIndex = 0;

let slide = document.getElementById("slide");
let counter = document.getElementById("counter");
let prevButton = document.getElementById("prev");
let nextButton = document.getElementById("next");

function showImage() {
    slide.src = images[currentIndex];
    counter.textContent = "Изображение " + (currentIndex + 1) + " из " + images.length;
}

nextButton.addEventListener("click", function() {
    currentIndex++;

    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    showImage();
});

prevButton.addEventListener("click", function() {
    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }

    showImage();
});