const container = document.querySelector(".comparison-container");
const overlay = document.querySelector(".comparison-overlay");
const slider = document.querySelector(".comparison-slider");

let dragging = false;

slider.addEventListener("mousedown", () => {
  dragging = true;
});

window.addEventListener("mouseup", () => {
  dragging = false;
});

window.addEventListener("mousemove", (e) => {
  if (!dragging) return;

  const rect = container.getBoundingClientRect();

  let x = e.clientX - rect.left;

  if (x < 0) x = 0;

  if (x > rect.width) x = rect.width;

  overlay.style.width = x + "px";

  slider.style.left = x + "px";
});
