// 1. Subjects. Edit the text here.
const subjects = [
  { name: "Artificial Intelligence", door: "#212F4A", color: "#1F4E5F",
    symbols: ["</>", "AI", "Py", "C++", "{ }"],
    steps: ["First, learn programming languages like Python and C++", "Then we work on AI", "Explain how AI works with everyday examples", "Live demonstrations of AI tools", "Practice writing and checking prompts", "Small project to show what you learned"] },
  { name: "Math", door: "#48323D", color: "#8A3324",
    symbols: ["π", "∑", "√", "x²", "÷"],
    steps: ["Explain the idea, then the formula", "Solve worked examples together", "Practice from easy to harder problems", "Review mistakes and correct them"] },
  { name: "Physics", door: "#76826C", color: "#2F3E75",
    symbols: ["F=ma", "λ", "Ω", "E=mc²", "v"],
    steps: ["Connect each law to real life", "Use diagrams to set up problems", "Solve numericals step by step with units", "Simple demonstrations or online simulations"] },
  { name: "Chemistry", door: "#9C532E", color: "#2F5D3A",
    symbols: ["H₂O", "CO₂", "NaCl", "O₂", "pH"],
    steps: ["Explain concepts with models and diagrams", "Practice equations and calculations", "Use videos or simulations for reactions", "Short quizzes for revision"] },
  { name: "English", door: "#24535A", color: "#6B3566",
    symbols: ["Aa", "“ ”", "ABC", "Hi!", "?"],
    steps: ["Speaking practice in every lesson", "Reading with new vocabulary", "Grammar through examples and exercises", "Short writing tasks with feedback"] },
  { name: "Other sciences", door: "#80612A", color: "#7A5212",
    symbols: ["DNA", "°C", "?", "N↑", "✓"],
    steps: ["Find what you need help with", "Explain key ideas in simple language", "Practice with your homework questions", "Short review at the end"] }
];

const find = (selector) => document.querySelector(selector);
const doors = find(".doors");
const veil = find(".veil");
let openDoor = null;
let timer;

// The whole page moves into the doorway.
const page = find("main");
function walkIn(doorway) {
  const box = doorway.getBoundingClientRect();
  const start = page.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const scale = Math.max(innerWidth / box.width, innerHeight / box.height) * 1.6;
  document.documentElement.classList.add("walking");
  page.style.transformOrigin = `${x - start.left}px ${y - start.top}px`;
  page.style.transform = `translate(${innerWidth / 2 - x}px, ${innerHeight / 2 - y}px) scale(${scale})`;
}

// Helper: builds an element. textContent never runs HTML.
function make(tag, className = "", text = "") {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

// 2. Create one door for each subject.
subjects.forEach((subject) => {
  const frame = document.createElement("div");
  frame.className = "frame";
  const inside = make("div");
  const button = make("button", "door");
  button.type = "button";
  button.style.backgroundColor = subject.door;
  button.append(make("span", "panel"), make("span", "plate", subject.name),
    make("span", "knob"), make("span", "handle"), make("span", "lock"));
  inside.append(button);
  frame.append(inside);
  frame.querySelector("button").onclick = (event) => open(subject, event.currentTarget);
  doors.append(frame);
});

// 3. Open a door, then show the popup.
function open(subject, door) {
  if (openDoor) return;
  openDoor = door;
  door.classList.add("open");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  timer = setTimeout(() => {
    if (!still) walkIn(door.parentElement);
    timer = setTimeout(showCard, still ? 0 : 2200);
  }, still ? 0 : 900);

  function showCard() {
    find(".card h2").textContent = subject.name;
    find(".card ul").replaceChildren(...subject.steps.map((step) => make("li", "", step)));
    find(".symbols").replaceChildren(...subject.symbols.map((symbol, i) => {
      const badge = make("span", "", symbol);
      badge.style.setProperty("--color", subject.color);
      badge.style.animationDelay = `${i * 0.25}s`;
      return badge;
    }));
    veil.hidden = false;
  }
}

// 4. Close the popup.
function close() {
  clearTimeout(timer);
  veil.hidden = true;
  page.style.transform = "";
  document.documentElement.classList.remove("walking");
  if (openDoor) openDoor.classList.remove("open");
  openDoor = null;
}
find(".card button").onclick = close;
find(".card a").onclick = (event) => {
  event.preventDefault();
  page.style.transition = "none";
  close();
  find("#contact").scrollIntoView();
  requestAnimationFrame(() => page.style.transition = "");
};
document.addEventListener("keydown", (event) => { if (event.key === "Escape") close(); });

// 5. Make the six doors fit the screen.
function fitDoors() {
  const width = document.documentElement.clientWidth;
  doors.style.zoom = width < 760 ? 0.75 : (width - 40) / 1456;
}
addEventListener("resize", fitDoors);
fitDoors();

// 6. Clock and date.
function showTime() {
  const now = new Date();
  const time = now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }).replace(/\s/g, "").toLowerCase();
  document.querySelectorAll(".time").forEach((element) => element.textContent = time);
  find("#date").textContent = now.toLocaleDateString("en-GB", { day: "numeric", month: "long" }) + ", " + now.getFullYear();
}
showTime();
setInterval(showTime, 1000);
