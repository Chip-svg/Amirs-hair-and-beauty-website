const cards = document.querySelectorAll(".testimonial-card");

const nextBtn = document.querySelector(".next");

const prevBtn = document.querySelector(".prev");

let current = 0;

function showCard(index) {
  cards.forEach((card) => {
    card.classList.remove("active");
  });

  cards[index].classList.add("active");
}

nextBtn.addEventListener("click", () => {
  current++;

  if (current >= cards.length) {
    current = 0;
  }

  showCard(current);
});

prevBtn.addEventListener("click", () => {
  current--;

  if (current < 0) {
    current = cards.length - 1;
  }

  showCard(current);
});

setInterval(() => {
  current++;

  if (current >= cards.length) {
    current = 0;
  }

  showCard(current);
}, 5000);
