// 🔁 Function with parameters and return value
function calculateAnimationSpeed(base, multiplier) {
  return base * multiplier;
}

// 🔄 Spin animation on box
const box = document.getElementById("box");
document.getElementById("animateBtn").addEventListener("click", () => {
  let speed = calculateAnimationSpeed(1, 1.5); // Returns 1.5s
  box.style.animationDuration = speed + "s";
  box.classList.remove("animate");
  void box.offsetWidth; // Restart animation
  box.classList.add("animate");
});

// 🔁 Flip Card on Click
const card = document.getElementById("flipCard");
card.addEventListener("click", () => {
  card.classList.toggle("flipped");
});

// ⏳ Spinner Logic
const loader = document.getElementById("loader");
const loadBtn = document.getElementById("loadBtn");

loadBtn.addEventListener("click", () => {
  loader.classList.remove("hidden"); // Show spinner
  setTimeout(() => {
    loader.classList.add("hidden"); // Hide after 3s
    alert("Data loaded successfully!");
  }, 3000);
});

