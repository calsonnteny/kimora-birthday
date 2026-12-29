 // Reasons database — 18 alasan aku sayang kamu
 const reasons = [
    {
        text: "Senyum kamu itu obatnya hari-hari beratku, cuma dari lihat foto kamu semua masalah langsung ilang. 😊",
        emoji: "🌟",
        gif: "gif1.gif"
    },
    {
        text: "Kamu sabar banget dengerin curhatku, dari yang serius sampe yang absurd juga. 💬",
        emoji: "💗",
        gif: "gif2.gif"
    },
    {
        text: "Walau jauh dan beda waktu ngobrol, kamu selalu cari cara buat tetap hadir di hari-hariku. 📱",
        emoji: "💕",
        gif: "gif1.gif"
    },
    {
        text: "Kamu peduli sama hal-hal kecil, dan hal-hal kecil itu justru yang bikin aku merasa paling disayang. 🌸",
        emoji: "🌟",
        gif: "gif2.gif"
    },
    {
        text: "Suara kamu itu favoritku, dengerin kamu ngomong itu seperti pulang ke rumah. 🎧",
        emoji: "💗",
        gif: "gif1.gif"
    },
    {
        text: "Kamu selalu bikin aku jadi versi terbaik diriku, tanpa kamu aku nggak akan setenang ini. ✨",
        emoji: "💫",
        gif: "gif2.gif"
    },
    {
        text: "Kita bisa diam bareng tanpa canggung, itu hal yang nggak semua orang bisa kasih. 🤍",
        emoji: "🌙",
        gif: "gif1.gif"
    },
    {
        text: "Kamu percaya sama mimpi-mimpiku, bahkan di saat aku sendiri meragukannya. 🌈",
        emoji: "⭐",
        gif: "gif2.gif"
    },
    {
        text: "Setiap video call kamu, no matter how late, selalu bikin aku senyum sendiri sampai pagi. 📹",
        emoji: "🥹",
        gif: "gif1.gif"
    },
    {
        text: "Kamu punya hati yang selembut itu, ke orang lain, ke binatang, bahkan ke aku yang kadang bandel. 🕊️",
        emoji: "💗",
        gif: "gif2.gif"
    },
    {
        text: "Aku selalu nunggu notif dari kamu, dan tiap kali muncul, hari langsung jadi lebih baik. 🔔",
        emoji: "💌",
        gif: "gif1.gif"
    },
    {
        text: "Kamu nggak pernah bikin aku ngerasa sendirian, bahkan dari ujung dunia yang lain. 🌍",
        emoji: "📍",
        gif: "gif2.gif"
    },
    {
        text: "Cara kamu sayang itu beda, simple tapi selalu pas, dan selalu bikin aku merinding. 🫣",
        emoji: "🫀",
        gif: "gif1.gif"
    },
    {
        text: "Kamu bikin rencana masa depanku selalu ada namanya, dan itu hal paling romantis yang pernah aku denger. 🗓️",
        emoji: "💍",
        gif: "gif2.gif"
    },
    {
        text: "Kalau lagi bete sama dunia, kamu selalu tahu kata-kata yang pas buat bikin aku tenang lagi. 🍵",
        emoji: "☕",
        gif: "gif1.gif"
    },
    {
        text: "Kamu itu aman, dan di dunia yang nggak pasti, rasa aman itu segalanya buat aku. 🏡",
        emoji: "🛟",
        gif: "gif2.gif"
    },
    {
        text: "Batas umur 18 ini baru awal, dan aku mau jadi orang pertama yang nungguin kamu di setiap usianya ke depan. 🎂",
        emoji: "🕯️",
        gif: "gif1.gif"
    },
    {
        text: "Dan yang paling penting: karena kamu kamu. Nggak perlu alasan lain, Kimora. 💖",
        emoji: "💝",
        gif: "gif2.gif"
    }
];

// State management
let currentReasonIndex = 0;
const reasonsContainer = document.getElementById('reasons-container');
const shuffleButton = document.querySelector('.shuffle-button');
const reasonCounter = document.querySelector('.reason-counter');
let isTransitioning = false;

// Create reason card with gif
function createReasonCard(reason) {
    const card = document.createElement('div');
    card.className = 'reason-card';
    
    const text = document.createElement('div');
    text.className = 'reason-text';
    text.innerHTML = `${reason.emoji} ${reason.text}`;
    
    const gifOverlay = document.createElement('div');
    gifOverlay.className = 'gif-overlay';
    gifOverlay.innerHTML = `<img src="${reason.gif}" alt="Friendship Memory">`;
    
    card.appendChild(text);
    card.appendChild(gifOverlay);
    
    gsap.from(card, {
        opacity: 0,
        y: 50,
        duration: 0.5,
        ease: "back.out"
    });

    return card;
}

// Display new reason
function displayNewReason() {
    if (isTransitioning) return;
    isTransitioning = true;

    if (currentReasonIndex < reasons.length) {
        const card = createReasonCard(reasons[currentReasonIndex]);
        reasonsContainer.appendChild(card);
        
        // Update counter
        reasonCounter.textContent = `Alasan ${currentReasonIndex + 1} dari ${reasons.length}`;
        
        currentReasonIndex++;

        // Check if we should transform the button
        if (currentReasonIndex === reasons.length) {
            gsap.to(shuffleButton, {
                scale: 1.1,
                duration: 0.5,
                ease: "elastic.out",
                onComplete: () => {
                    shuffleButton.textContent = "Lanjut ke Momen Kita 💫";
                    shuffleButton.classList.add('story-mode');
                    shuffleButton.addEventListener('click', () => {
                        gsap.to('body', {
                            opacity: 0,
                            duration: 1,
                            onComplete: () => {
                                window.location.href = 'last.html'; // Replace with the actual URL of the next page
                            }
                        });
                    });
                }
            });
        }

        // Create floating elements
        createFloatingElement();
        
        setTimeout(() => {
            isTransitioning = false;
        }, 500);
    } else {
        // Handle navigation to new page or section
        window.location.href = "#storylane";
        // Or trigger your next page functionality
    }
}

// Initialize button click
shuffleButton.addEventListener('click', () => {
    gsap.to(shuffleButton, {
        scale: 0.9,
        duration: 0.1,
        yoyo: true,
        repeat: 1
    });
    displayNewReason();
});

// Floating elements function (same as before)
function createFloatingElement() {
    const elements = ['🌸', '✨', '💖', '🦋', '⭐'];
    const element = document.createElement('div');
    element.className = 'floating';
    element.textContent = elements[Math.floor(Math.random() * elements.length)];
    element.style.left = Math.random() * window.innerWidth + 'px';
    element.style.top = Math.random() * window.innerHeight + 'px';
    element.style.fontSize = (Math.random() * 20 + 10) + 'px';
    document.body.appendChild(element);

    gsap.to(element, {
        y: -500,
        duration: Math.random() * 10 + 10,
        opacity: 0,
        onComplete: () => element.remove()
    });
}

// Custom cursor (same as before)
const cursor = document.querySelector('.custom-cursor');
document.addEventListener('mousemove', (e) => {
    gsap.to(cursor, {
        x: e.clientX - 15,
        y: e.clientY - 15,
        duration: 0.2
    });
});

// Create initial floating elements
setInterval(createFloatingElement, 2000);