const state = {
  budget: 120,
  happiness: 55,
  stability: 60,
  turn: 1,
  maxTurns: 12,
};

const events = [
  {
    title: "Školství žádá více investic",
    text: "Ministr školství navrhuje zvýšit platy učitelů.",
    effects: { budget: -10, happiness: 8, stability: 3 },
  },
  {
    title: "Energetická krize",
    text: "Ceny energií rostou. Dotace uklidní situaci, ale zatíží rozpočet.",
    effects: { budget: -18, happiness: 5, stability: 6 },
  },
  {
    title: "Korupční kauza",
    text: "Veřejnost ztrácí důvěru po odhalení úplatků.",
    effects: { budget: -2, happiness: -9, stability: -12 },
  },
  {
    title: "Silná turistická sezóna",
    text: "Příjmy z turistiky zlepšily výběr daní.",
    effects: { budget: 16, happiness: 4, stability: 2 },
  },
  {
    title: "Stávka zdravotníků",
    text: "Nespokojenost ve zdravotnictví ohrožuje chod nemocnic.",
    effects: { budget: -12, happiness: -6, stability: -5 },
  },
  {
    title: "Digitální reforma úřadů",
    text: "Modernizace zvyšuje efektivitu státu.",
    effects: { budget: 8, happiness: 6, stability: 5 },
  },
];

const budgetEl = document.getElementById("budget");
const happinessEl = document.getElementById("happiness");
const stabilityEl = document.getElementById("stability");
const turnEl = document.getElementById("turn");
const eventTitleEl = document.getElementById("event-title");
const eventTextEl = document.getElementById("event-text");
const historyEl = document.getElementById("history");
const nextTurnBtn = document.getElementById("next-turn");

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function updateUi() {
  budgetEl.textContent = `${state.budget} mld Kč`;
  happinessEl.textContent = `${state.happiness} %`;
  stabilityEl.textContent = `${state.stability} %`;
  turnEl.textContent = `${state.turn} / ${state.maxTurns}`;
}

function renderHistoryLine(event) {
  const li = document.createElement("li");
  const effectText = `Rozpočet ${event.effects.budget >= 0 ? "+" : ""}${event.effects.budget}, ` +
    `Spokojenost ${event.effects.happiness >= 0 ? "+" : ""}${event.effects.happiness}, ` +
    `Stabilita ${event.effects.stability >= 0 ? "+" : ""}${event.effects.stability}`;
  li.textContent = `${event.title}: ${effectText}`;
  historyEl.prepend(li);
}

function checkGameEnd() {
  if (state.budget < -50 || state.happiness <= 10 || state.stability <= 10) {
    eventTitleEl.textContent = "Vláda padla";
    eventTextEl.textContent = "Stát se dostal do krize. Zkus to znovu s lepší strategií.";
    nextTurnBtn.disabled = true;
    return true;
  }

  if (state.turn > state.maxTurns) {
    eventTitleEl.textContent = "Volby dokončeny";
    eventTextEl.textContent = "Přežil(a) jsi celé volební období. Gratulujeme!";
    nextTurnBtn.disabled = true;
    return true;
  }

  return false;
}

function playTurn() {
  const event = events[Math.floor(Math.random() * events.length)];

  state.budget += event.effects.budget;
  state.happiness = clamp(state.happiness + event.effects.happiness, 0, 100);
  state.stability = clamp(state.stability + event.effects.stability, 0, 100);

  eventTitleEl.textContent = event.title;
  eventTextEl.textContent = event.text;
  renderHistoryLine(event);

  state.turn += 1;
  updateUi();
  checkGameEnd();
}

nextTurnBtn.addEventListener("click", playTurn);
updateUi();
