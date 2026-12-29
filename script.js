
const destinationTrack = document.getElementById("destinationTrack");
const destinationNext = document.getElementById("destinationNext");
const destinationPrev = document.getElementById("destinationPrev");

const experienceTrack = document.getElementById("experienceTrack");
const experienceNext = document.getElementById("experienceNext");
const experiencePrev = document.getElementById("experiencePrev");

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function setupSlider(track, nextButton, prevButton) {
    let currentIndex = 0;

    function getStep() {
        const card = track.children[0];

        if (!card) return 0;

        const gap = parseFloat(getComputedStyle(track).gap) || 0;

        return card.getBoundingClientRect().width + gap;
    }

    function updateSlider() {
        const step = getStep();
        const maxScroll = Math.max(0, track.scrollWidth - track.parentElement.clientWidth);
        const maxIndex = step ? Math.max(0, Math.ceil(maxScroll / step)) : 0;

        currentIndex = Math.min(currentIndex, maxIndex);
        const position = Math.min(currentIndex * step, maxScroll);

        track.style.transform = `translateX(-${position}px)`;
    }

    nextButton.addEventListener("click", () => {
        const step = getStep();
        const maxScroll = Math.max(0, track.scrollWidth - track.parentElement.clientWidth);
        const maxIndex = step ? Math.ceil(maxScroll / step) : 0;

        currentIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;

        updateSlider();
    });

    prevButton.addEventListener("click", () => {
        const step = getStep();
        const maxScroll = Math.max(0, track.scrollWidth - track.parentElement.clientWidth);
        const maxIndex = step ? Math.ceil(maxScroll / step) : 0;

        currentIndex = currentIndex <= 0 ? maxIndex : currentIndex - 1;

        updateSlider();
    });

    window.addEventListener("resize", updateSlider);
}

setupSlider(destinationTrack, destinationNext, destinationPrev);
setupSlider(experienceTrack, experienceNext, experiencePrev);

// MOBILE NAVIGATION

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", navLinks.classList.contains("active"));
});

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});
