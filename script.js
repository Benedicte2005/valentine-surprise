/* ====================== LOGIN ====================== */
function checkPassword() {
    const password = document.getElementById("password").value;

    if (password === "12092023") {
        document.getElementById("login").classList.add("hidden");
        document.getElementById("content").classList.remove("hidden");

        document.getElementById("bgMusic").play();
        document.getElementById("voiceMessage").play();
    } else {
        alert("Mauvaise date 😏");
    }
}


/* ====================== ENVELOPPE ====================== */
function openEnvelope() {
    document.querySelector(".envelope").classList.toggle("open");
    typeWriter();
}


/* ====================== MACHINE À ÉCRIRE ====================== */
function typeWriter() {
    const text = "Depuis le premier jour, mon cœur a choisi le tien 💕";
    let i = 0;
    const element = document.getElementById("typingText");
    element.innerHTML = "";

    const interval = setInterval(() => {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
        } else {
            clearInterval(interval);
        }
    }, 40);
}


/* ====================== ENVOYER MESSAGE ====================== */
function sendMessage() {

    const input = document.getElementById("loveInput");
    const text = input.value.trim();

    if (text === "") return;

    const chat = document.getElementById("chatMessages");

    /* Message utilisateur */
    const userMsg = document.createElement("div");
    userMsg.classList.add("user-message");
    userMsg.textContent = text;
    chat.appendChild(userMsg);

    chat.scrollTop = chat.scrollHeight;
    input.value = "";

    /* Réponse IA */
    setTimeout(() => {

        const aiMsg = document.createElement("div");
        aiMsg.classList.add("ai-message");

        if (text.toLowerCase().includes("aime")) {
            aiMsg.textContent = "Je t’aime plus que les étoiles aiment le ciel ✨";
        } 
        else if (text.toLowerCase().includes("manque")) {
            aiMsg.textContent = "Même à distance, nos âmes restent connectées 💞";
        } 
        else {
            aiMsg.textContent = "Tout ce que tu dis devient poésie dans mon cœur 💕";
        }

        chat.appendChild(aiMsg);
        chat.scrollTop = chat.scrollHeight;

        createFloatingHeart();

    }, 800);
}


/* ====================== COEURS FLOTTANTS ====================== */
function createFloatingHeart() {

    const heart = document.createElement("div");
    heart.classList.add("floating-heart");

    heart.style.left = Math.random() * 90 + "vw";
    heart.style.top = Math.random() * 80 + "vh";

    heart.textContent = "❤️";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 4000);
}

// Fade-in des sections au scroll
const sections = document.querySelectorAll('.section');

window.addEventListener('scroll', () => {
    const triggerBottom = window.innerHeight * 0.85;

    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;

        if(sectionTop < triggerBottom) {
            section.classList.add('visible');
        }
    });
});
