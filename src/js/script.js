const track = document.querySelector('.carousel-track');
const items = document.querySelectorAll('.componentes-carrossel .item');
const prevButton = document.querySelector('.prev-button');
const nextButton = document.querySelector('.next-button');

let currentIndex = 0;
const totalItems = items.length;

function updateCarousel() {
    const offset = -currentIndex * (100 / totalItems); 
    track.style.transform = 'translateX(' + offset + '%)';
}

nextButton.addEventListener('click', () => {
    if (currentIndex < totalItems - 1) {
        currentIndex++;
    } else {
        currentIndex = 0;
    }
    updateCarousel();
});

prevButton.addEventListener('click', () => {
    if (currentIndex > 0) {
        currentIndex--;
    } else {
        currentIndex = totalItems - 1;
    }
    updateCarousel();
});
