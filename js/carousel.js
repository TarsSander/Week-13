// CV pildikarussell

const images = [
    "images/dokumendipilt.jpg",
    "images/dokumendipilt2.jpg",
    "images/dokumendipilt3.jpg"
];

// Praeguse pildi indeks
let currentImage = 0;

// HTML elemendid
const carouselImage = document.getElementById("carousel-image");
const imageCounter = document.getElementById("image-counter");

const nextButton = document.getElementById("next-image");
const prevButton = document.getElementById("prev-image");
const imageButton = document.querySelector(".carousel-image-button");

// Pildi vahetamine
function showImage(index) {

    currentImage = index;

    carouselImage.src = images[currentImage];

    imageCounter.textContent =
        (currentImage + 1) + " / " + images.length;

}

// Järgmine pilt
function nextImage() {

    currentImage++;

    if (currentImage >= images.length) {
        currentImage = 0;
    }

    showImage(currentImage);

}

// Eelmine pilt
function prevImage() {

    currentImage--;

    if (currentImage < 0) {
        currentImage = images.length - 1;
    }

    showImage(currentImage);

}

// Nuppude sündmused
nextButton.addEventListener("click", nextImage);
prevButton.addEventListener("click", prevImage);

// Pildile vajutades liigub järgmisele pildile
imageButton.addEventListener("click", nextImage);