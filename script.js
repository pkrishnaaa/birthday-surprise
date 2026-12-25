// PERSONALISE THESE TWO VALUES BEFORE SHARING
const friendName = "Tushuu"; // Replace with your friend's name
const senderName = "kishu";      // Replace with your name

document.title = `Happy Birthday, ${friendName}!`;
document.getElementById("friendNameDisplay").textContent = friendName;
document.querySelector(".signature span").textContent = `— ${senderName}`;

const beginBtn = document.getElementById("beginBtn");
const sections = ["letter", "wishes", "final"];

beginBtn.addEventListener("click", () => {
  sections.forEach((id, index) => {
    const section = document.getElementById(id);
    section.classList.remove("hidden");
    section.style.animationDelay = `${index * 120}ms`;
    requestAnimationFrame(() => section.classList.add("show"));
  });
  beginBtn.textContent = "Your surprise is waiting below ↓";
  beginBtn.disabled = true;
  document.getElementById("letter").scrollIntoView({ behavior: "smooth", block: "start" });
});

document.getElementById("againBtn").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Gentle floating sparkles, generated without external libraries.
const sparkleSymbols = ["✦", "✧", "·"];
function createSparkle() {
  const sparkle = document.createElement("span");
  sparkle.textContent = sparkleSymbols[Math.floor(Math.random() * sparkleSymbols.length)];
  sparkle.style.cssText = `position:fixed;left:${Math.random() * 100}vw;top:105vh;color:#d8b98a;opacity:${.25 + Math.random() * .45};font-size:${8 + Math.random() * 12}px;pointer-events:none;z-index:2;transition:transform ${7 + Math.random() * 5}s linear,opacity 10s linear`;
  document.body.appendChild(sparkle);
  requestAnimationFrame(() => {
    sparkle.style.transform = `translateY(-115vh) rotate(${Math.random() * 180}deg)`;
    sparkle.style.opacity = "0";
  });
  setTimeout(() => sparkle.remove(), 13000);
}
setInterval(createSparkle, 900);
