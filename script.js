// Elements
const envelope = document.getElementById("envelope-container");
const letter = document.getElementById("letter-container");
const noBtn = document.querySelector(".no-btn");
const yesBtn = document.querySelector(".btn[alt='Yes']");

const title = document.getElementById("letter-title");
const catImg = document.getElementById("letter-cat");
const buttons = document.getElementById("letter-buttons");
const finalText = document.getElementById("final-text");

// Click Envelope

envelope.addEventListener("click", () => {
    envelope.style.display = "none";
    letter.style.display = "flex";

    setTimeout( () => {
        document.querySelector(".letter-window").classList.add("open");
    },50);
});

// Logic to move the NO btn

noBtn.addEventListener("mouseover", () => {
    const min = 200;
    const max = 200;

    const distance = Math.random() * (max - min) + min;
    const angle = Math.random() * Math.PI * 2;

    const moveX = Math.cos(angle) * distance;
    const moveY = Math.sin(angle) * distance;

    noBtn.style.transition = "transform 0.3s ease";
    noBtn.style.transform = `translate(${moveX}px, ${moveY}px)`;
});

// Logic to make YES btn to grow

// let yesScale = 1;

// yesBtn.style.position = "relative"
// yesBtn.style.transformOrigin = "center center";
// yesBtn.style.transition = "transform 0.3s ease";

// noBtn.addEventListener("click", () => {
//     yesScale += 2;

//     if (yesBtn.style.position !== "fixed") {
//         yesBtn.style.position = "fixed";
//         yesBtn.style.top = "50%";
//         yesBtn.style.left = "50%";
//         yesBtn.style.transform = `translate(-50%, -50%) scale(${yesScale})`;
//     }else{
//         yesBtn.style.transform = `translate(-50%, -50%) scale(${yesScale})`;
//     }
// });

// YES is clicked

yesBtn.addEventListener("click", () => {
    title.textContent = "Yippeeee!";

    catImg.src = "cat_dance.gif";

    document.querySelector(".letter-window").classList.add("final");

    buttons.style.display = "none";

    finalText.style.display = "block";
});

// === Background music ===
// Use 'assets/takeallthelove.mp3' (place the file in the project's assets folder) or change the path below
const AUDIO_SRC = 'assets/takeallthelove.mp3'; // or 'file:///C:/Users/cyril/Downloads/takeallthelove.mp3'
const audio = new Audio(AUDIO_SRC);
audio.loop = true;
audio.volume = 0.5;
audio.preload = 'auto';
audio.playsInline = true;

const musicBtn = document.getElementById('music-toggle');

function updateMusicButton(playing) {
    musicBtn.textContent = playing ? 'Pause music ⏸️' : 'Play music ▶️';
    musicBtn.setAttribute('data-playing', playing ? 'true' : 'false');
}

function tryAutoplay() {
    audio.play().then(() => {
        updateMusicButton(true);
    }).catch(() => {
        // Autoplay blocked: show paused state and wait for user gesture
        updateMusicButton(false);
        const unlock = () => {
            audio.play().then(() => updateMusicButton(true)).catch(() => updateMusicButton(false));
            document.removeEventListener('click', unlock);
        };
        document.addEventListener('click', unlock, { once: true });
    });
}

musicBtn.addEventListener('click', () => {
    const playing = musicBtn.getAttribute('data-playing') === 'true';
    if (playing) {
        audio.pause();
        updateMusicButton(false);
    } else {
        audio.play().then(() => updateMusicButton(true)).catch(() => updateMusicButton(false));
    }
});

// Try autoplay on load
tryAutoplay();
