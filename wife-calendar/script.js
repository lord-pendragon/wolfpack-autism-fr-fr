const today = new Date();

const day = today.getDate();
const month = today.getMonth();
const year = today.getFullYear();

const todaysDateFormatted = today.toLocaleDateString("en-GB", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric"
});

function getOrdinal(day) {
  if (day > 3 && day < 21) return "th";

  switch (day % 10) {
    case 1: return "st";
    case 2: return "nd";
    case 3: return "rd";
    default: return "th";
  }
}

const weekday = today.toLocaleDateString("en-GB", {
  weekday: "long"
});

const monthName = today.toLocaleDateString("en-GB", {
  month: "long"
});

document.querySelector(".date").textContent = `${weekday}, ${day}${getOrdinal(day)} ${monthName} ${year}`;

const wife = [
  "Arturia Pendragon",
  "Arturia Lancer",
  "Arturia Lancer Alter",
  "Caster Arturia and Saber Lily",
  "Itsuki Nakano",
  "Lyudmila",
  "Makise Kurisu",
  "Mysterious Heroine X",
  "Ecchan",
  "Scathach",
  "Skadi",
  "Saber Alter"
];

document.querySelector(".wife").textContent = wife[month];
