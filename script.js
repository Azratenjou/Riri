// ==========================================
// TEACHER'S DAY WEBSITE
// ==========================================

// ------------------------------
// ELEMENTS
// ------------------------------
const loadingScreen = document.getElementById("loading-screen");
const loadingProgress = document.getElementById("loading-progress");
const loadingText = document.getElementById("loading-text");

const website = document.getElementById("website");
const pages = document.querySelectorAll(".page");

const startBtn = document.getElementById("start-btn");

const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");

const progressDots = document.getElementById("progress-dots");

const musicBtn = document.getElementById("music-btn");
const backgroundMusic = document.getElementById("background-music");

const swipeHint = document.getElementById("swipe-hint");
const confettiContainer = document.getElementById("confetti-container");


// ------------------------------
// SETTINGS
// ------------------------------
let currentPage = 0;
let musicPlaying = false;
let hasStarted = false;

const totalPages = pages.length;


// ------------------------------
// LOADING
// ------------------------------
let loadingValue = 0;

const loadingInterval = setInterval(() => {

    loadingValue += Math.floor(Math.random() * 8) + 3;

    if (loadingValue >= 100) {

        loadingValue = 100;

        clearInterval(loadingInterval);

        loadingProgress.style.width = "100%";
        loadingText.textContent = "Ready! ❤️";

        setTimeout(() => {

            loadingScreen.classList.add("hidden");

            goToPage(0);

        }, 500);

    } else {

        loadingProgress.style.width =
            loadingValue + "%";

        loadingText.textContent =
            loadingValue + "%";
    }

}, 80);


// ------------------------------
// MUSIC
// ------------------------------
function startMusic() {

    if (!backgroundMusic) return;

    backgroundMusic.volume = 0.5;
    backgroundMusic.loop = true;

    const playPromise = backgroundMusic.play();

    if (playPromise !== undefined) {

        playPromise
            .then(() => {

                musicPlaying = true;

                updateMusicButton();

            })
            .catch((error) => {

                console.log(
                    "Music could not start:",
                    error
                );

                musicPlaying = false;

                updateMusicButton();

            });
    }
}


function stopMusic() {

    if (!backgroundMusic) return;

    backgroundMusic.pause();

    musicPlaying = false;

    updateMusicButton();
}


function toggleMusic() {

    if (!backgroundMusic) return;

    if (backgroundMusic.paused) {

        startMusic();

    } else {

        stopMusic();

    }
}


function updateMusicButton() {

    if (!musicBtn) return;

    if (musicPlaying) {

        musicBtn.textContent = "🔊";

        musicBtn.setAttribute(
            "aria-label",
            "Mute music"
        );

        musicBtn.title = "Mute music";

    } else {

        musicBtn.textContent = "🔇";

        musicBtn.setAttribute(
            "aria-label",
            "Play music"
        );

        musicBtn.title = "Play music";
    }
}


// ------------------------------
// MUSIC BUTTON
// ------------------------------
if (musicBtn) {

    musicBtn.addEventListener("click", () => {

        toggleMusic();

    });
}


// ------------------------------
// START BUTTON
// ------------------------------
if (startBtn) {

    startBtn.addEventListener("click", () => {

        // This click gives the browser
        // permission to play audio.

        if (!hasStarted) {

            hasStarted = true;

            startMusic();
        }

        // Go to the Thank You page
        goToPage(1);

    });
}


// ------------------------------
// PROGRESS DOTS
// ------------------------------
function createProgressDots() {

    if (!progressDots) return;

    progressDots.innerHTML = "";

    pages.forEach((page, index) => {

        const dot = document.createElement("button");

        dot.className = "progress-dot";

        if (index === 0) {

            dot.classList.add("active");
        }

        dot.setAttribute(
            "aria-label",
            `Go to page ${index + 1}`
        );

        dot.addEventListener("click", () => {

            goToPage(index);

        });

        progressDots.appendChild(dot);

    });
}

createProgressDots();


// ------------------------------
// PAGE NAVIGATION
// ------------------------------
function goToPage(index) {

    if (index < 0) {
        index = 0;
    }

    if (index >= totalPages) {
        index = totalPages - 1;
    }

    currentPage = index;

    pages.forEach((page, pageIndex) => {

        page.classList.toggle(
            "active",
            pageIndex === currentPage
        );

    });


    // Progress dots
    const dots =
        document.querySelectorAll(".progress-dot");

    dots.forEach((dot, dotIndex) => {

        dot.classList.toggle(
            "active",
            dotIndex === currentPage
        );

    });


    // Previous button
    if (prevBtn) {

        prevBtn.disabled =
            currentPage === 0;
    }


    // Next button
    if (nextBtn) {

        nextBtn.disabled =
            currentPage === totalPages - 1;
    }


    // Hide swipe hint
    if (
        currentPage > 0 &&
        swipeHint
    ) {

        swipeHint.classList.add("hidden");
    }


    // Confetti on page 7
    if (currentPage === 6) {

        createConfetti();
    }
}


// ------------------------------
// NEXT
// ------------------------------
if (nextBtn) {

    nextBtn.addEventListener("click", () => {

        if (
            currentPage <
            totalPages - 1
        ) {

            goToPage(
                currentPage + 1
            );
        }

    });
}


// ------------------------------
// PREVIOUS
// ------------------------------
if (prevBtn) {

    prevBtn.addEventListener("click", () => {

        if (currentPage > 0) {

            goToPage(
                currentPage - 1
            );
        }

    });
}


// ------------------------------
// KEYBOARD
// ------------------------------
document.addEventListener(
    "keydown",
    (event) => {

        const tag =
            event.target.tagName.toLowerCase();

        if (
            tag === "input" ||
            tag === "textarea" ||
            tag === "select"
        ) {

            return;
        }


        // Right arrow
        if (
            event.key === "ArrowRight"
        ) {

            event.preventDefault();

            if (
                currentPage <
                totalPages - 1
            ) {

                goToPage(
                    currentPage + 1
                );
            }
        }


        // Left arrow
        if (
            event.key === "ArrowLeft"
        ) {

            event.preventDefault();

            if (currentPage > 0) {

                goToPage(
                    currentPage - 1
                );
            }
        }


        // Space
        if (event.key === " ") {

            event.preventDefault();

            if (
                currentPage <
                totalPages - 1
            ) {

                goToPage(
                    currentPage + 1
                );
            }
        }

    }
);


// ------------------------------
// MOBILE SWIPE
// ------------------------------
let touchStartX = 0;
let touchStartY = 0;

let touchEndX = 0;
let touchEndY = 0;

let hasSwiped = false;


document.addEventListener(
    "touchstart",
    (event) => {

        if (
            !event.touches ||
            event.touches.length === 0
        ) {

            return;
        }

        touchStartX =
            event.touches[0].clientX;

        touchStartY =
            event.touches[0].clientY;

    },
    { passive: true }
);


document.addEventListener(
    "touchend",
    (event) => {

        if (
            !event.changedTouches ||
            event.changedTouches.length === 0
        ) {

            return;
        }

        touchEndX =
            event.changedTouches[0].clientX;

        touchEndY =
            event.changedTouches[0].clientY;

        handleSwipe();

    },
    { passive: true }
);


function handleSwipe() {

    const differenceX =
        touchEndX - touchStartX;

    const differenceY =
        touchEndY - touchStartY;

    const swipeDistance = 50;


    // Ignore normal vertical scrolling
    if (
        Math.abs(differenceX) <
        swipeDistance
    ) {

        return;
    }


    if (
        Math.abs(differenceX) <
        Math.abs(differenceY)
    ) {

        return;
    }


    // Swipe LEFT
    if (differenceX < 0) {

        if (
            currentPage <
            totalPages - 1
        ) {

            goToPage(
                currentPage + 1
            );
        }

    }


    // Swipe RIGHT
    else {

        if (currentPage > 0) {

            goToPage(
                currentPage - 1
            );
        }
    }


    // Hide swipe hint
    if (!hasSwiped) {

        hasSwiped = true;

        if (swipeHint) {

            swipeHint.classList.add(
                "hidden"
            );
        }
    }
}


// ------------------------------
// SWIPE HINT
// ------------------------------
if (swipeHint) {

    setTimeout(() => {

        if (
            !hasSwiped &&
            currentPage === 0
        ) {

            swipeHint.classList.add(
                "show"
            );
        }

    }, 2500);
}


// ------------------------------
// CONFETTI
// ------------------------------
function createConfetti() {

    if (!confettiContainer) return;

    confettiContainer.innerHTML = "";

    const symbols = [
        "✦",
        "✧",
        "♡",
        "✿",
        "❀"
    ];

    const amount = 45;


    for (
        let i = 0;
        i < amount;
        i++
    ) {

        const piece =
            document.createElement("span");

        piece.className =
            "confetti-piece";

        piece.textContent =
            symbols[
                Math.floor(
                    Math.random() *
                    symbols.length
                )
            ];


        piece.style.left =
            Math.random() * 100 + "%";


        piece.style.animationDelay =
            Math.random() * 2 + "s";


        piece.style.animationDuration =
            3 +
            Math.random() * 3 +
            "s";


        piece.style.fontSize =
            10 +
            Math.random() * 14 +
            "px";


        confettiContainer.appendChild(
            piece
        );
    }


    setTimeout(() => {

        if (currentPage === 6) {

            confettiContainer.innerHTML =
                "";
        }

    }, 7000);
}


// ------------------------------
// AUDIO SETUP
// ------------------------------
if (backgroundMusic) {

    backgroundMusic.loop = true;

    backgroundMusic.preload = "auto";

    backgroundMusic.volume = 0.5;

    updateMusicButton();
}


// ------------------------------
// INITIALIZE
// ------------------------------
if (website) {

    website.classList.add("ready");
}

goToPage(0);