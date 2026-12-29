 // Reasons database — 18 alasan aku sayang kamu
 const reasons = [
    { text: "Karena suaramu", gif: "anime1.gif" },
    { text: "Karena senyummu", gif: "anime2.gif" },
    { text: "Karena ketawamu", gif: "anime3.gif" },
    { text: "Karena perhatian kecilmu", gif: "anime4.gif" },
    { text: "Karena kamu mau dengerin aku", gif: "anime5.gif" },
    { text: "Karena seru main bareng kamu", gif: "anime6.gif" },
    { text: "Karena ledekanmu", gif: "anime7.gif" },
    { text: "Karena ngambekmu juga lucu", gif: "anime8.gif" },
    { text: "Karena sleep call sama kamu", gif: "anime9.gif" },
    { text: "Karena notif dari kamu ditunggu", gif: "anime10.gif" },
    { text: "Karena kamu bikin kangen", gif: "anime11.gif" },
    { text: "Karena kamu kuat", gif: "anime12.gif" },
    { text: "Karena kamu percaya sama aku", gif: "anime13.gif" },
    { text: "Karena aku nyaman sama kamu", gif: "anime14.gif" },
    { text: "Karena diam bareng pun enak", gif: "anime15.gif" },
    { text: "Karena kamu selalu ada", gif: "anime16.gif" },
    { text: "Karena aku mau terus sama kamu", gif: "anime17.gif" },
    { text: "Karena kamu ya kamu", gif: "anime18.gif" }
];

// State management
let currentReasonIndex = 0;
const reasonsContainer = document.getElementById('reasons-container');
const shuffleButton = document.querySelector('.shuffle-button');
const reasonCounter = document.querySelector('.reason-counter');

// Preload function
function preloadImages(index) {
    for (let i = index; i < Math.min(index + 2, reasons.length); i++) {
        const img = new Image();
        img.src = reasons[i].gif;
    }
}

// Display new reason
function displayNewReason() {
    if (currentReasonIndex >= reasons.length) return;

    // Clear previous
    reasonsContainer.innerHTML = '';
    
    const reason = reasons[currentReasonIndex];
    const card = document.createElement('div');
    card.className = 'reason-card';
    
    const text = document.createElement('div');
    text.className = 'reason-text';
    text.textContent = reason.text;
    card.appendChild(text);
    
    const gifContainer = document.createElement('div');
    gifContainer.className = 'gif-container';
    gifContainer.innerHTML = `<img src="${reason.gif}" alt="Reason GIF">`;
    card.appendChild(gifContainer);
    
    reasonsContainer.appendChild(card);
    
    // Update counter
    reasonCounter.textContent = `${currentReasonIndex + 1} dari ${reasons.length}`;
    
    // Animate
    gsap.from(card, { opacity: 0, duration: 0.5 });
    
    currentReasonIndex++;
    
    // Preload next
    preloadImages(currentReasonIndex);

    // Update button
    if (currentReasonIndex === reasons.length) {
        shuffleButton.textContent = "Selesai";
        shuffleButton.onclick = () => {
            window.location.href = 'last.html';
        };
    } else {
        shuffleButton.textContent = "Lanjut";
    }
    shuffleButton.style.display = 'inline-block';
}

// Initialize
shuffleButton.addEventListener('click', displayNewReason);
displayNewReason(); // Show first one immediately
preloadImages(1); // Preload second one