document.addEventListener("DOMContentLoaded", () => {
  console.log("FitLife loaded ✅");

  // Simple filter for workouts page (works only if you add a select#level and cards have data-level)
  const levelSelect = document.getElementById("level");
  const cardsContainer = document.getElementById("workout-cards");
  if (levelSelect && cardsContainer) {
    levelSelect.addEventListener("change", () => {
      const value = levelSelect.value;
      const cards = cardsContainer.querySelectorAll(".card");
      cards.forEach(card => {
        if (value === "all") {
          card.style.display = "block";
        } else {
          const lvl = card.getAttribute("data-level");
          card.style.display = (lvl === value) ? "block" : "none";
        }
      });
    });
  }
});
