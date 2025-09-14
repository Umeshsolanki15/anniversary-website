// Floating hearts + stickers (background)
setInterval(() => {
  const element = document.createElement("div");
  if (Math.random() > 0.5) {
    element.className = "heart";
    element.innerHTML = "❤";
  } else {
    element.className = "sticker";
    element.innerHTML = ["🌹", "💕", "✨", "🐻"][Math.floor(Math.random()*4)];
  }
  element.style.left = Math.random() * window.innerWidth + "px";
  element.style.top = window.innerHeight + "px";
  document.body.appendChild(element);
  setTimeout(() => element.remove(), 6000);
}, 800);

// Glowing hearts when modal opens
function glowingBackground() {
  const glowBg = document.getElementById("glowBg");
  const glow = document.createElement("div");
  glow.className = "glow";
  glow.innerHTML = ["❤","🌸","✨","💕"][Math.floor(Math.random()*4)];
  glow.style.left = Math.random() * 100 + "%";
  glow.style.top = Math.random() * 100 + "%";
  glowBg.appendChild(glow);
  setTimeout(() => glow.remove(), 4000);
}

// Music button
const playBtn = document.getElementById("playMusic");
const music = document.getElementById("bgMusic");
playBtn.addEventListener("click", async () => {
  try {
    if (music.paused) {
      await music.play();
      playBtn.innerText = "⏸ Pause Music";
    } else {
      music.pause();
      playBtn.innerText = "🎶 Play Our Song";
    }
  } catch (err) {
    console.log("Playback error:", err);
  }
});

// Quotes for each image
const quotes = {
  1: `"I still get butterflies every time I see you. 💕✨"`,
  2: `"No distance, no time, no one can break the bond we share. 🌹🐻"`,
  3: `"You are my today, my tomorrow, and my forever. ❤️💫"`
};

// Image click opens modal with correct letter
const images = document.querySelectorAll("img[data-letter]");
const modal = document.getElementById("letterModal");
const letterQuote = document.getElementById("letterQuote");

images.forEach(img => {
  img.addEventListener("click", () => {
    const letterId = img.dataset.letter;
    letterQuote.innerHTML = quotes[letterId];
    modal.classList.remove("hidden");
    modal.querySelector(".card-container").classList.remove("open"); 
    // Start glowing effect loop
    glowInterval = setInterval(glowingBackground, 600);
  });
});

// Flip card on click
const cardContainer = modal.querySelector(".card-container");
cardContainer.addEventListener("click", () => {
  cardContainer.classList.toggle("open");
});

// Close modal on outside click
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.add("hidden");
    clearInterval(glowInterval);
    document.getElementById("glowBg").innerHTML = "";
  }
});

// Scroll buttons
document.getElementById("scrollDown").addEventListener("click", () => {
  document.getElementById("memories").scrollIntoView({ behavior: "smooth" });
});
document.getElementById("scrollUp").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
