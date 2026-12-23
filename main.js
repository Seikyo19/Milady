const pages = Array.from(document.querySelectorAll(".page"));

const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const pageIndicator = document.getElementById("pageIndicator");

let currentPage = 0;
let isAnimating = false;

const pageNames = [
    "Cover",
    "From: your redundancy",
    "MI",
    "LA",
    "DY",
    "Back Cover"
];

const FLIP_DURATION = 1500;

/* SET INITIAL PAGE ORDER */

function normalizeStack() {
    pages.forEach((page, index) => {
        if (index < currentPage) {
            // Pages that have already been turned
            page.style.zIndex = index + 1;
        } else {
            // Pages that are still waiting to be turned
            page.style.zIndex = pages.length - index + currentPage;
        }

        page.setAttribute(
            "aria-hidden",
            index < currentPage ? "true" : "false"
        );
    });
}

/* UPDATE BUTTONS AND PAGE NUMBER */

function updateControls() {
    prevBtn.disabled = currentPage === 0;
    nextBtn.disabled = currentPage === pages.length - 1;

    pageIndicator.textContent = pageNames[currentPage];
}

/* FINISH ANIMATION */

function finishAnimation() {
    normalizeStack();
    isAnimating = false;
    updateControls();
}

/* NEXT PAGE */

function nextPage() {
    if (isAnimating) return;

    if (currentPage >= pages.length - 1) return;

    isAnimating = true;

    const page = pages[currentPage];

    // Put the turning page above the others
    page.style.zIndex = pages.length + 10;

    // Move to the next page
    currentPage++;

    // Start the forward flip
    page.classList.add("flipped");

    updateControls();

    // Wait for the animation to finish
    setTimeout(() => {
        finishAnimation();
    }, FLIP_DURATION);
}

/* PREVIOUS PAGE */

function previousPage() {
    if (isAnimating) return;

    if (currentPage <= 0) return;

    isAnimating = true;

    // Get the page that needs to turn back
    currentPage--;

    const page = pages[currentPage];

    // Put it above all other pages during the animation
    page.style.zIndex = pages.length + 10;

    // Start the backward flip
    page.classList.remove("flipped");

    updateControls();

    // Wait for the animation to finish
    setTimeout(() => {
        finishAnimation();
    }, FLIP_DURATION);
}

/* BUTTON EVENTS */

nextBtn.addEventListener("click", nextPage);
prevBtn.addEventListener("click", previousPage);

/* KEYBOARD CONTROLS */

document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
        nextPage();
    }

    if (event.key === "ArrowLeft") {
        previousPage();
    }
});

/* INITIALIZE */

normalizeStack();
updateControls();