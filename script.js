// =========================================================
// EDIT THIS: set your actual start date (YYYY-MM-DD)
// =========================================================
const START_DATE = "2026-05-15";

function monthsSince(startDateStr) {
  const start = new Date(startDateStr);
  const now = new Date();
  let months = (now.getFullYear() - start.getFullYear()) * 12
             + (now.getMonth() - start.getMonth());
  if (now.getDate() < start.getDate()) months -= 1;
  return Math.max(months, 0);
}

function formatStartDate(startDateStr) {
  const start = new Date(startDateStr);
  return start.toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// Fill in the hero number + "together since" line
const monthCount = monthsSince(START_DATE);
document.getElementById("monthNumber").textContent = monthCount;
document.getElementById("sinceText").textContent =
  `together since ${formatStartDate(START_DATE)}`;

// Reveal each stamp card as it scrolls into view
const cards = document.querySelectorAll(".stamp-card");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add("is-visible");
        }, i * 80); // slight stagger
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

cards.forEach((card) => observer.observe(card));
