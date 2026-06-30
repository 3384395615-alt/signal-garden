const starterSignals = [
  { text: "A project feels alive when the next step is obvious.", score: 4 },
  { text: "Delete the clever part if it hides the useful part.", score: 3 },
  { text: "A small daily ritual can beat a large quarterly reset.", score: 5 },
  { text: "The best note is the one you can act on tomorrow.", score: 2 }
];

const list = document.querySelector("#seed-list");
const form = document.querySelector("#seed-form");
const input = document.querySelector("#seed-input");

let signals = [...starterSignals];

function renderSignals() {
  const sorted = [...signals].sort((a, b) => b.score - a.score);

  list.innerHTML = sorted
    .map((signal, index) => {
      const label = index === 0 ? "Strongest pull" : "Signal";
      return `
        <article class="seed-card">
          <div>
            <p>${escapeHtml(signal.text)}</p>
            <small>${label}</small>
          </div>
          <div class="meter" aria-label="Energy score controls for ${escapeHtml(signal.text)}">
            <button type="button" data-action="down" data-text="${escapeHtml(signal.text)}" aria-label="Lower energy">-</button>
            <span class="score">${signal.score}</span>
            <button type="button" data-action="up" data-text="${escapeHtml(signal.text)}" aria-label="Raise energy">+</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    };
    return entities[character];
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();

  if (!text) {
    input.focus();
    return;
  }

  signals = [{ text, score: 3 }, ...signals].slice(0, 8);
  input.value = "";
  renderSignals();
});

list.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  const text = button.dataset.text;
  const action = button.dataset.action;

  signals = signals.map((signal) => {
    if (signal.text !== text) return signal;
    const movement = action === "up" ? 1 : -1;
    return { ...signal, score: Math.min(9, Math.max(1, signal.score + movement)) };
  });

  renderSignals();
});

renderSignals();
