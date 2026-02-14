// Floating Hearts Generator
const heartContainer = document.querySelector(".floating-hearts");

if (heartContainer) {
    for (let i = 0; i < 25; i++) {
        const heart = document.createElement("span");
        heart.innerHTML = Math.random() > 0.5 ? "🤍" : "🩵";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = (4 + Math.random() * 6) + "s";
        heartContainer.appendChild(heart);
    }
}

// Envelope + Music
function openLetter() {
    const music = document.getElementById("bgMusic");
    music.play();
    setTimeout(() => {
        window.location.href = "letter.html";
    }, 1000);
}

function revealMessage() {
    document.getElementById("message").style.display = "block";
}

function goGallery() {
    window.location.href = "gallery.html";
}

// Gallery Reveal One by One
let currentPhoto = 1;

function nextPhoto() {
    currentPhoto++;

    if (currentPhoto <= 4) {
        document.getElementById("photo").src = "pic" + currentPhoto + ".jpg";
    } else {
        document.querySelector(".main-btn").style.display = "none";
        document.getElementById("finalMessage").style.display = "block";
    }
}