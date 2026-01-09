const tg = window.Telegram.WebApp;
tg.ready();
tg.expand();

const username = tg.initDataUnsafe?.user?.username
  ? "@" + tg.initDataUnsafe.user.username
  : "Игрок";

/* SOUNDS */
const clickSound = new Audio("./public/sounds/click.wav");
const softSound = new Audio("./public/sounds/soft.wav");

const playClick = () => { clickSound.currentTime = 0; clickSound.play(); };
const playSoft = () => { softSound.currentTime = 0; softSound.play(); };

/* SCREENS */
const screens = {
  loading: document.getElementById("loading"),
  menu: document.getElementById("menu"),
  play: document.getElementById("play"),
  choose: document.getElementById("choose"),
  game: document.getElementById("game")
};

function show(name) {
  Object.values(screens).forEach(s => s.classList.remove("active"));
  screens[name].classList.add("active");
}

/* LOADING */
setTimeout(() => show("menu"), 1500);

/* MENU */
document.querySelectorAll(".menu-btn").forEach(btn => {
  btn.onclick = () => {
    playClick();
    if (btn.dataset.go === "single") show("play");
    if (btn.dataset.go === "rules")
      document.getElementById("rules").classList.remove("hidden");
  };
});

document.getElementById("closeRules").onclick = () =>
  document.getElementById("rules").classList.add("hidden");

/* PLAY */
document.getElementById("playBtn").onclick = () => {
  playClick();
  show("choose");
};

/* GAME */
let board, player, bot, turn = true;
const boardEl = document.getElementById("board");
const turnEl = document.getElementById("turn");

/* CHOOSE SIDE */
document.querySelectorAll(".side").forEach(btn => {
  btn.onclick = () => {
    playSoft();
    player = btn.classList.contains("x") ? "X" : "O";
    bot = player === "X" ? "O" : "X";
    startGame();
  };
});

/* START GAME */
function startGame() {
  board = Array(9).fill(null);
  show("game");
  render(true);
}

/* RENDER */
function render(withDrop = false) {
  boardEl.innerHTML = "";
  board.forEach((v, i) => {
    const cell = document.createElement("div");
    cell.className = "cell";
    if (withDrop) cell.classList.add("drop");
    if (v) cell.classList.add(v === "X" ? "x" : "o");
    cell.textContent = v || "";
    cell.onclick = () => move(i);
    boardEl.appendChild(cell);
  });
}

/* MOVE */
function move(i) {
  if (!turn || board[i]) return;
  board[i] = player;
  turn = false;
  render();
  if (checkWin(player)) return win();
  setTimeout(botMove, 500);
}

function botMove() {
  const empty = board.map((v,i)=>v?null:i).filter(i=>i!==null);
  const i = empty[Math.floor(Math.random()*empty.length)];
  board[i] = bot;
  turn = true;
  render();
  if (checkWin(bot)) win();
}

/* CHECK WIN */
function checkWin(p) {
  const w = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];
  return w.some(c => c.every(i => board[i] === p));
}

/* WIN */
function win() {
  document.getElementById("winnerName").textContent = username;
  document.getElementById("winModal").classList.remove("hidden");
}
