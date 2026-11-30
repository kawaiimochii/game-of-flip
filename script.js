const WORD = "FLIP";
const MIN_PLAYERS = 2;
const MAX_PLAYERS = 7;
const NEXT_TURN_DELAY = 1000;
const SETUP_CHANCE = 0.1;

const EASY_PLAYER = "david";
const EASY_CHALLENGES = ["10 Push-ups", "10 Squats", "5s Balance", "Frontflip", "Pull over", "Seat Drop", "Standing on Ground Triple Full in dub back Quint Full Hyper Hook Out", "10 Hampelmann"]; 

const SURFACES = [
  { id: "ground", label: "Ground", phrase: "on the Ground", change: 1 },
  { id: "grass", label: "Grass", phrase: "on Grass", change: 1 },
  { id: "trampoline", label: "Trampoline", phrase: "on a Trampoline", change: -1 },
  { id: "airtrack", label: "Airtrack", phrase: "on the Airtrack", change: 0 },
  { id: "airbag", label: "Airbag", phrase: "into the Airbag", change: -1 },
  { id: "foampit", label: "Foam Pit", phrase: "into the Foam Pit", change: -1 },
];

const LEVELS = [
  { id: 1, label: "Easy" },
  { id: 2, label: "Medium" },
  { id: 3, label: "Hard" },
  { id: 4, label: "Expert" },
  { id: 5, label: "Insane" },
];

const ALL = SURFACES.map(surface => surface.id);
const FLOOR = ["ground", "grass", "airtrack"];
const SOFT = ["trampoline", "airtrack", "airbag", "foampit"];
const BIG = ["trampoline", "airbag"];

const RUN_UP = ["ground", "grass", "airtrack", "airbag", "foampit"];

const NO_SETUP = { label: "", change: 0, on: ALL };
const STANDING = { label: "Standing", change: 1, on: FLOOR };
const ONE_BOUNCE = { label: "1 Bounce", change: 1, on: ["trampoline"] };
const ROUNDOFF = { label: "Roundoff", change: 0, on: RUN_UP };
const BACK_HANDSPRING = { label: "Back Handspring", change: 0, on: RUN_UP };
const ROUNDOFF_BHS = { label: "Roundoff Back Handspring", change: -1, on: RUN_UP };
const RUNNING = { label: "Running", change: 0, on: RUN_UP };
const FRONT_HANDSPRING = { label: "Front Handspring", change: 1, on: RUN_UP };

const BASIC_SETUPS = [STANDING, ONE_BOUNCE];
const BACK_SETUPS = [STANDING, ONE_BOUNCE, ROUNDOFF, BACK_HANDSPRING, ROUNDOFF_BHS];
const FRONT_SETUPS = [STANDING, ONE_BOUNCE, RUNNING, FRONT_HANDSPRING];

const TRICKS = [
  { name: "Backflip", level: 1, on: ALL, setups: BACK_SETUPS },
  { name: "Frontflip", level: 1, on: ALL, setups: FRONT_SETUPS },
  { name: "Sideflip", level: 1, on: ALL, setups: BASIC_SETUPS },
  { name: "Back Handspring", level: 1, on: [...FLOOR, "trampoline"], setups: BACK_SETUPS },
  { name: "Front Handspring", level: 1, on: [...FLOOR, "trampoline"], setups: FRONT_SETUPS },
  { name: "Aerial", level: 1, on: [...FLOOR, "trampoline"] },
  { name: "Butterfly Kick", level: 1, on: [...FLOOR, "trampoline"] },

  { name: "Back Layout", level: 2, on: ALL, setups: BACK_SETUPS },
  { name: "Front Layout", level: 2, on: SOFT, setups: FRONT_SETUPS },
  { name: "Flask kick", level: 2, on: ALL, setups: BACK_SETUPS },
  { name: "Double Flash kick", level: 2, on: ALL, setups: BACK_SETUPS },
  { name: "Back Half", level: 2, on: ALL, setups: BACK_SETUPS },
  { name: "Barani", level: 2, on: ALL, setups: FRONT_SETUPS },
  { name: "Gainer", level: 2, on: ALL },
  { name: "Webster", level: 2, on: ALL },
  { name: "Back Pike", level: 2, on: ALL, setups: BACK_SETUPS },
  { name: "Front Pike", level: 2, on: ALL, setups: FRONT_SETUPS },

  { name: "Back Full", level: 3, on: ALL, setups: BACK_SETUPS },
  { name: "Front Full", level: 3, on: ALL, setups: FRONT_SETUPS },
  { name: "Cork", level: 3, on: ALL },
  { name: "Gainer Full", level: 3, on: ALL },
  { name: "Backflip, max twisting", level: 2, on: ALL, setups: BACK_SETUPS },
  { name: "Triple Flash Kick", level: 2, on: ALL, setups: BACK_SETUPS },
  { name: "B-Twist", level: 3, on: [...FLOOR, "trampoline"] },
  { name: "Double Back", level: 3, on: [...SOFT, "ground"], setups: BACK_SETUPS },
  { name: "Double Front", level: 3, on: SOFT, setups: FRONT_SETUPS },

  { name: "Back Full Semi", level: 4, on: SOFT, setups: BACK_SETUPS },
  { name: "Rudy", level: 4, on: SOFT, setups: FRONT_SETUPS },
  { name: "Back Double Full", level: 4, on: SOFT, setups: BACK_SETUPS },
  { name: "Quad Flash Kick", level: 2, on: ALL, setups: BACK_SETUPS },
  { name: "Front Double Full", level: 4, on: SOFT, setups: FRONT_SETUPS },
  { name: "Double Cork", level: 4, on: SOFT },
  { name: "Half Out", level: 4, on: SOFT, setups: FRONT_SETUPS },
  { name: "Full In", level: 4, on: SOFT, setups: BACK_SETUPS },
  { name: "Full Out", level: 4, on: SOFT, setups: BACK_SETUPS },

  { name: "Back Double Full Semi", level: 5, on: SOFT, setups: BACK_SETUPS },
  { name: "Randy", level: 5, on: SOFT, setups: FRONT_SETUPS },
  { name: "Back Triple Full", level: 5, on: SOFT, setups: BACK_SETUPS },
  { name: "Quint Flash Kick", level: 2, on: ALL, setups: BACK_SETUPS },
  { name: "Adolph", level: 5, on: BIG, setups: BASIC_SETUPS },
  { name: "Full Full", level: 5, on: SOFT, setups: BACK_SETUPS },
  { name: "Triple Back", level: 5, on: BIG, setups: BASIC_SETUPS },
  { name: "Triple Front", level: 5, on: BIG, setups: BASIC_SETUPS },
];

const CHEERS = ["Clean landing!", "Sent it!", "Stuck it!", "Too easy!", "Smooth!"];
const BAILS = ["Ouch!", "Bail!", "So close...", "Not today!"];
const CONFETTI_COLORS = ["#ffd400", "#ff3b30", "#2bd66a", "#ffffff", "#000000"];

const state = {
  count: 2,
  players: [],
  surfaces: new Set(),
  levels: new Set(),
  turn: 0,
  round: 1,
  current: null,
  last: "",
  busy: false,
};

const $ = id => document.getElementById(id);

function randomItem(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function show(screenId) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.toggle("active", screen.id === screenId);
  });
}

function playAnimation(element, className) {
  element.classList.remove(className);
  void element.offsetWidth;
  element.classList.add(className);
}

function confetti(amount) {
  for (let i = 0; i < amount; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.style.left = Math.random() * 95 + "vw";
    piece.style.background = randomItem(CONFETTI_COLORS);
    piece.style.animationDuration = 1 + Math.random() * 1.5 + "s";
    piece.style.animationDelay = Math.random() * 0.3 + "s";
    document.body.append(piece);
    setTimeout(() => piece.remove(), 3000);
  }
}

for (let n = MIN_PLAYERS; n <= MAX_PLAYERS; n++) {
  const button = document.createElement("button");
  button.className = "choice big";
  button.textContent = n;
  button.addEventListener("click", () => {
    state.count = n;
    buildNameInputs();
    show("screen-names");
  });
  $("player-count").append(button);
}

function buildNameInputs() {
  const box = $("name-inputs");
  const oldNames = [...box.querySelectorAll("input")].map(input => input.value);
  box.innerHTML = "";

  for (let i = 0; i < state.count; i++) {
    const input = document.createElement("input");
    input.type = "text";
    input.maxLength = 20;
    input.placeholder = `Player ${i + 1}`;
    input.value = oldNames[i] || "";
    box.append(input);
  }

  box.querySelector("input").focus();
}

$("names-form").addEventListener("submit", event => {
  event.preventDefault();
  const inputs = [...$("name-inputs").querySelectorAll("input")];
  state.players = inputs.map((input, i) => ({
    name: input.value.trim() || `Player ${i + 1}`,
    letters: 0,
  }));
  show("screen-options");
});

document.querySelectorAll("[data-back]").forEach(button => {
  button.addEventListener("click", () => show(button.dataset.back));
});

function makeToggle(item, selected, container) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "choice";
  button.textContent = item.label;
  button.addEventListener("click", () => {
    if (selected.has(item.id)) {
      selected.delete(item.id);
    } else {
      selected.add(item.id);
    }
    button.classList.toggle("selected", selected.has(item.id));
    $("options-error").textContent = "";
  });
  container.append(button);
}

SURFACES.forEach(surface => makeToggle(surface, state.surfaces, $("surface-options")));
LEVELS.forEach(level => makeToggle(level, state.levels, $("level-options")));

function showError(message) {
  $("options-error").textContent = message;
  playAnimation($("options-error"), "shake");
}

$("start-btn").addEventListener("click", () => {
  if (state.surfaces.size === 0) {
    showError("Pick at least one surface!");
  } else if (state.levels.size === 0) {
    showError("Pick at least one difficulty!");
  } else if (trickOptions().length === 0) {
    showError("No tricks for that combo. Try another surface or difficulty.");
  } else {
    startGame();
  }
});

function startGame() {
  state.players.forEach(player => (player.letters = 0));
  state.turn = 0;
  state.round = 1;
  state.last = "";
  state.busy = false;
  $("feedback").textContent = "";
  show("screen-game");
  nextTrick();
}

function trickOptions() {
  const options = [];

  TRICKS.forEach(trick => {
    const setups = [NO_SETUP].concat(trick.setups || []);

    trick.on.forEach(surfaceId => {
      if (!state.surfaces.has(surfaceId)) return;
      const surface = SURFACES.find(s => s.id === surfaceId);

      setups.forEach(setup => {
        if (!setup.on.includes(surfaceId)) return;

        const level = Math.max(1, trick.level - 1, trick.level + surface.change + setup.change);
        if (level > LEVELS.length) return;
        if (!state.levels.has(level)) return;

        options.push({ trick: trick, surface: surface, setup: setup, level: level });
      });
    });
  });

  return options;
}

function randomTrick() {
  const player = state.players[state.turn];

  // Give the selected player simple, non-acrobatic challenges.
  if (player.name.trim().toLowerCase() === EASY_PLAYER.trim().toLowerCase()) {
    return {
      trick: { name: randomItem(EASY_CHALLENGES), level: 1 },
      surface: { phrase: "" },
      setup: NO_SETUP,
      level: 1
    };
  }

  const options = trickOptions();
  const plain = options.filter(option => option.setup === NO_SETUP);
  const withSetup = options.filter(option => option.setup !== NO_SETUP);

  let pool = Math.random() < SETUP_CHANCE ? withSetup : plain;
  if (pool.length === 0) {
    pool = options;
  }

  let pick = randomItem(pool);
  while (pool.length > 1 && pick.trick.name + pick.surface.id === state.last) {
    pick = randomItem(pool);
  }

  state.last = pick.trick.name + pick.surface.id;
  return pick;
}

function nextTrick() {
  state.current = randomTrick();
  const player = state.players[state.turn];
  const level = LEVELS[state.current.level - 1];

  $("round-label").textContent = `Round ${state.round}`;
  $("turn-name").textContent = `${player.name}, you're up!`;
  $("trick-setup").textContent = state.current.setup.label;
  $("trick-name").textContent = state.current.trick.name;
  $("trick-surface").textContent = state.current.surface.phrase;
  $("trick-level").textContent = level.label;
  $("trick-level").className = `level level-${level.id}`;

  $("turn-card").className = `turn-card level-${level.id}`;
  playAnimation($("turn-card"), "flip-in");
  renderScoreboard(-1);
}

function renderScoreboard(popPlayer) {
  const board = $("scoreboard");
  board.innerHTML = "";

  state.players.forEach((player, index) => {
    const item = document.createElement("li");
    if (index === state.turn) item.classList.add("current");
    if (player.letters >= WORD.length) item.classList.add("out");

    const name = document.createElement("span");
    name.textContent = player.name;

    const letters = document.createElement("span");
    letters.className = "letters";

    for (let i = 0; i < WORD.length; i++) {
      const letter = document.createElement("span");
      letter.textContent = WORD[i];
      if (i < player.letters) letter.classList.add("got");
      if (index === popPlayer && i === player.letters - 1) letter.classList.add("pop");
      letters.append(letter);
    }

    item.append(name, letters);
    board.append(item);
  });
}

function answer(success) {
  if (state.busy) return;
  state.busy = true;

  const player = state.players[state.turn];
  const card = $("turn-card");

  if (success) {
    playAnimation(card, "landed");
    confetti(40);
    $("feedback").textContent = `${player.name}: ${randomItem(CHEERS)}`;
  } else {
    player.letters++;
    playAnimation(card, "bailed");
    renderScoreboard(state.turn);

    if (player.letters === WORD.length) {
      $("feedback").textContent = `${player.name} spelled ${WORD} and is out!`;
    } else {
      $("feedback").textContent = `${player.name}: ${randomItem(BAILS)}`;
    }
  }

  playAnimation($("feedback"), "pop");
  setTimeout(finishTurn, NEXT_TURN_DELAY);
}

function finishTurn() {
  state.busy = false;

  const alive = state.players.filter(player => player.letters < WORD.length);
  if (alive.length === 1) {
    showWinner(alive[0]);
    return;
  }

  let next = state.turn;
  do {
    next = (next + 1) % state.players.length;
    if (next === 0) state.round++;
  } while (state.players[next].letters >= WORD.length);

  state.turn = next;
  nextTrick();
}

function showWinner(player) {
  $("winner-name").textContent = player.name;
  show("screen-winner");
  confetti(150);
}

$("success-btn").addEventListener("click", () => answer(true));
$("fail-btn").addEventListener("click", () => answer(false));

$("again-btn").addEventListener("click", startGame);

$("new-game-btn").addEventListener("click", () => {
  state.surfaces.clear();
  state.levels.clear();
  document.querySelectorAll("#screen-options .choice").forEach(button => {
    button.classList.remove("selected");
  });
  $("name-inputs").innerHTML = "";
  show("screen-players");
});
