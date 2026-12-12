// Falling petals, skipped if the device asks for reduced motion
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  setInterval(() => {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.textContent = "✿";
    petal.setAttribute("aria-hidden", "true");
    petal.style.left = Math.random() * 95 + "vw";
    petal.style.fontSize = 14 + Math.random() * 16 + "px";
    petal.style.animationDuration = 6 + Math.random() * 5 + "s";
    petal.addEventListener("animationend", () => petal.remove());
    document.body.appendChild(petal);
  }, 700);
}