import { flagsWith, TAGS } from "./dist/search.js";
import { CONTINENTS, NAMES } from "./names.js";
import { datedFlags } from "./quiz.js";

const choices = {
  players: ["solo", "timed", "two", "computer"],
  pair: ["flag", "name", "capital", "outline", "older"],
  board: ["all", "blue-white-red", "red-yellow-green", ...Object.keys(CONTINENTS).filter((code) => code !== "AN"), "stars", "cross", "animal"],
  level: ["easy", "normal", "hard"],
  cards: ["8", "12", "16", "20", "24"],
  speed: ["fast", "medium", "slow"],
  theme: ["green", "blue", "red", "black"],
};
const delays = { fast: 500, medium: 950, slow: 1600 };
const exposure = { easy: 1.5, normal: 1, hard: 0.6 };
const memory = { easy: 2, normal: 6, hard: Infinity };
const time = (ms) => `${Math.floor(ms / 60000)}:${String(Math.floor(ms / 1000) % 60).padStart(2, "0")}.${Math.floor(ms / 100) % 10}`;

export function matching({ $, say, nameOf, language, records, pool, generator, hash, shuffle, asked, remember }) {
  const field = (key) => $(`match-${key}`);
  const settings = {};
  for (const [key, values] of Object.entries(choices)) {
    const value = asked.get(`match-${key}`);
    settings[key] = values.includes(value) ? value : key === "level" || key === "speed" ? values[1] : values[0];
  }
  const parameters = () => Object.entries(settings).map(([key, value]) => [`match-${key}`, value]);
  const grid = field("grid");
  const table = field("table");
  const status = field("status");
  const older = new Map();
  const outlines = new Map();
  let audio;
  let board;
  let seed;
  let timer;
  let clock;
  let revision = 0;

  function stop() {
    revision += 1;
    clearTimeout(timer);
    clearInterval(clock);
    board = null;
  }

  function eligible() {
    let codes = pool;
    const { pair, board: set } = settings;
    if (set.includes("-")) {
      const colours = flagsWith({ colours: set.split("-"), only: true });
      codes = codes.filter((code) => colours.includes(code));
    } else if (CONTINENTS[set]) {
      codes = codes.filter((code) => NAMES[code].continent === set);
    } else if (set !== "all") {
      const tagged = flagsWith({ tags: [set], sources: ["computed", "reviewed", "wikidata"] });
      codes = codes.filter((code) => tagged.includes(code));
    }
    if (pair === "outline") return codes.filter((code) => outlines.has(code));
    if (pair === "older") {
      return codes.filter((code) => {
        if (!older.has(code)) {
          const record = records.get(code);
          const flags = datedFlags(record).filter((one) => one.file !== record.file);
          older.set(code, flags.at(-1));
        }
        return older.get(code);
      });
    }
    if (pair === "capital") {
      const capitals = [];
      return codes.filter((code) => {
        const capital = NAMES[code].capital;
        if (!capital || capitals.some((one) => one.en === capital.en || one.ja === capital.ja)) return false;
        capitals.push(capital);
        return true;
      });
    }
    return codes;
  }

  function translate() {
    for (const [key, values] of Object.entries(choices)) {
      const select = field(key);
      select.replaceChildren(...values.map((value) => {
        const tag = key === "board" ? TAGS.find((one) => one.id === value) : null;
        const textContent = key === "cards" ? value
          : key === "board" && CONTINENTS[value] ? CONTINENTS[value][language.lang]
          : tag ? tag[language.lang] : say(`match_${key}_${value}`);
        return Object.assign(document.createElement("option"), { value, textContent });
      }));
      select.value = settings[key];
    }
    if (board) draw();
  }

  function readBest(key) {
    try {
      const best = Number(localStorage.getItem(key));
      return Number.isFinite(best) && best > 0 ? best : 0;
    } catch {
      return 0;
    }
  }

  async function start(nextSeed) {
    stop();
    seed = nextSeed;
    const current = revision;
    grid.replaceChildren();
    table.hidden = !field("settings").hidden;
    table.dataset.theme = settings.theme;
    status.textContent = "";
    field("stats").hidden = true;
    if (settings.pair === "outline" && outlines.size === 0) {
      status.textContent = say("loading_map");
      try {
        const { WORLD } = await import("./chizu/map.js");
        for (const region of WORLD.regions) if (!region.small) outlines.set(region.code, region);
      } catch {
        if (current === revision) status.textContent = say("map_error");
        return;
      }
      if (current !== revision) return;
    }
    const codes = eligible();
    if (codes.length < 2) {
      status.textContent = say("few_pairs");
      return;
    }
    const count = Math.min(Number(settings.cards), codes.length * 2);
    const random = generator(hash(`${seed}|${settings.pair}|${settings.board}|${count}`));
    const pairs = shuffle(codes, random).slice(0, count / 2);
    const cards = shuffle(pairs.flatMap((code) => [
      { code, face: "flag" },
      { code, face: settings.pair },
    ]), random);
    const key = `hata.match.best.${settings.pair}.${settings.board}.${count}.${settings.level}.${settings.speed}`;
    board = {
      cards, random, key, best: readBest(key), open: [], seen: [], found: new Set(), pairs: [0, 0],
      turn: 0, started: null, elapsed: 0, moves: 0, mistakes: 0, busy: false,
    };
    field("stats").hidden = false;
    grid.dataset.size = String(count);
    for (const [index] of cards.entries()) {
      const button = Object.assign(document.createElement("button"), { type: "button", className: "fam-button" });
      button.dataset.index = String(index);
      button.addEventListener("click", () => {
        if (board && !board.busy && !computer()) flip(index);
      });
      grid.append(button);
    }
    draw();
  }

  const computer = () => settings.players === "computer" && board.turn === 1;
  const finished = () => board.found.size === board.cards.length;
  const player = (index) => say(index === 0 ? "player_one" : settings.players === "computer" ? "match_players_computer" : "player_two");

  function face(card) {
    const { code } = card;
    if (card.face === "name") return nameOf(code);
    if (card.face === "capital") return NAMES[code].capital[language.lang];
    if (card.face === "outline") {
      const { bbox: [x, y, right, bottom], path } = outlines.get(code);
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("viewBox", `${x} ${y} ${right - x} ${bottom - y}`);
      const shape = document.createElementNS(svg.namespaceURI, "path");
      shape.setAttribute("d", path);
      shape.setAttribute("fill", "currentColor");
      svg.append(shape);
      return svg;
    }
    const module = card.face === "older" ? older.get(code).module : code.toLowerCase();
    return Object.assign(document.createElement("img"), { src: `dist/svg/${module}.svg`, alt: "" });
  }

  function draw() {
    const solo = settings.players === "solo" || settings.players === "timed";
    const done = finished();
    const scores = `${player(0)} ${board.pairs[0]} · ${player(1)} ${board.pairs[1]}`;
    const winner = board.pairs[0] === board.pairs[1] ? say("draw") : say("winner", { name: player(board.pairs[0] > board.pairs[1] ? 0 : 1) });
    status.textContent = solo
      ? say(done ? "matched" : "pairs", { n: board.pairs[0], total: board.cards.length / 2 })
      : `${scores} · ${done ? winner : say("turn", { name: player(board.turn) })}`;
    field("moves-value").textContent = String(board.moves);
    field("mistakes-value").textContent = String(board.mistakes);
    field("record-value").textContent = board.best ? time(board.best) : "–";
    field("record-value").parentElement.hidden = settings.players !== "timed";
    field("clock-value").textContent = time(board.elapsed);
    for (const [index, card] of board.cards.entries()) {
      const button = grid.children[index];
      const found = board.found.has(index);
      const visible = found || board.open.includes(index);
      button.dataset.state = found ? "found" : visible ? "open" : "closed";
      button.setAttribute("aria-disabled", String(visible || board.busy || computer()));
      if (!visible) {
        button.textContent = String(index + 1);
        button.setAttribute("aria-label", say("card", { n: index + 1 }));
        continue;
      }
      const content = face(card);
      button.replaceChildren(content);
      const label = typeof content === "string" ? content : say(`match_pair_${card.face}`);
      button.setAttribute("aria-label", `${index + 1} · ${label}${found ? ` · ${nameOf(card.code)}` : ""}`);
    }
  }

  function playSound(right) {
    if (!audio || field("sound").getAttribute("aria-pressed") !== "true") return;
    const tone = audio.createOscillator();
    const volume = audio.createGain();
    tone.frequency.value = right ? 660 : 220;
    volume.gain.value = 0.05;
    volume.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.12);
    tone.connect(volume).connect(audio.destination);
    tone.start();
    tone.stop(audio.currentTime + 0.12);
  }

  function finish() {
    clearInterval(clock);
    board.elapsed = Math.max(1, Date.now() - board.started);
    if (settings.players !== "timed") return;
    const stored = readBest(board.key);
    if (stored && (!board.best || stored < board.best)) board.best = stored;
    if (!board.best || board.elapsed < board.best) {
      board.best = board.elapsed;
      try {
        localStorage.setItem(board.key, String(board.best));
      } catch {
        // The result stays on the board when storage is unavailable.
      }
    }
  }

  function flip(index) {
    if (board.found.has(index) || board.open.includes(index)) return;
    if (board.started === null) {
      board.started = Date.now();
      clock = setInterval(() => {
        board.elapsed = Date.now() - board.started;
        field("clock-value").textContent = time(board.elapsed);
      }, 100);
    }
    board.open.push(index);
    board.seen = [...board.seen.filter((one) => one !== index), index].slice(-memory[settings.level]);
    if (board.open.length === 2) {
      board.moves += 1;
      const [first, second] = board.open;
      const right = board.cards[first].code === board.cards[second].code;
      playSound(right);
      if (right) {
        board.found.add(first);
        board.found.add(second);
        board.pairs[board.turn] += 1;
        board.open = [];
        if (finished()) finish();
      } else {
        board.mistakes += 1;
        board.busy = true;
        timer = setTimeout(() => {
          board.open = [];
          board.busy = false;
          if (settings.players === "two" || settings.players === "computer") board.turn = 1 - board.turn;
          draw();
          if (computer()) computerMove();
        }, delays[settings.speed] * exposure[settings.level]);
      }
    }
    draw();
    if (computer() && !board.busy && !finished()) computerMove();
  }

  function computerMove() {
    timer = setTimeout(() => {
      const available = board.cards.map((_, i) => i).filter((i) => !board.found.has(i) && !board.open.includes(i));
      const seen = available.filter((i) => board.seen.includes(i));
      // Use only faces this player remembers. Otherwise try an unseen card first.
      const [first] = board.open;
      const known = first === undefined
        ? seen.find((i) => seen.some((j) => i !== j && board.cards[i].code === board.cards[j].code))
        : seen.find((i) => board.cards[i].code === board.cards[first].code);
      const unknown = available.filter((i) => !seen.includes(i));
      flip(known ?? shuffle(unknown.length ? unknown : available, board.random)[0]);
    }, delays[settings.speed]);
  }

  translate();
  for (const key of Object.keys(choices)) {
    field(key).addEventListener("change", () => {
      settings[key] = field(key).value;
      $("shared").textContent = "";
      if (key !== "theme") start(seed);
      else table.dataset.theme = settings.theme;
      remember();
    });
  }
  for (const key of ["clock", "moves", "mistakes"]) {
    field(key).addEventListener("change", () => {
      field(`${key}-value`).parentElement.hidden = !field(key).checked;
    });
  }
  function showSettings(open) {
    field("settings").hidden = !open;
    table.hidden = open && (board?.started == null || finished());
    field("options").setAttribute("aria-expanded", String(open));
    if (!open) field("options").focus({ preventScroll: true });
  }
  field("options").addEventListener("click", () => showSettings(field("settings").hidden));
  field("play").addEventListener("click", () => showSettings(false));
  field("sound").hidden = !window.AudioContext;
  field("sound").addEventListener("click", () => {
    const enabled = field("sound").getAttribute("aria-pressed") !== "true";
    if (enabled) {
      audio ??= new AudioContext();
      audio.resume();
    }
    field("sound").setAttribute("aria-pressed", String(enabled));
  });
  field("full").hidden = !document.fullscreenEnabled;
  field("full").addEventListener("click", async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await $("quiz-panel").requestFullscreen();
    } catch {
      status.textContent = say("full_error");
    }
  });
  grid.addEventListener("keydown", (event) => {
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -4, ArrowDown: 4 }[event.key];
    if (!step) return;
    event.preventDefault();
    grid.children[Number(event.target.dataset.index) + step]?.focus();
  });
  return { start, stop, translate, parameters };
}
