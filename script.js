const tg = window.Telegram.WebApp;
tg.ready();
tg.expand();

const boardEl = document.getElementById("board");
const winsEl = document.getElementById("wins");
const modal = document.getElementById("modal");

let board = Array(9).fill(null);
let wins = Number(localStorage.getItem("wins")) || 0;
winsEl.textContent = wins;

function render() {
  boardEl.innerHTML = "";
  board.forEach((val, i) => {
    const cell = document.createElement("div");
    cell.className = "cell";
    if (val) cell.classList.add(val.toLowerCase());
    cell.textContent = val || "";
    cell.onclick = () => move(i);
    boardEl.appendChild(cell);
  });
}

function move(i) {
  if (board[i]) return;
  board[i] = "X";
  if (checkWin("X")) {
    wins++;
    localStorage.setItem("wins", wins);
    winsEl.textContent = wins;
    reset();
    return;
  }
  botMove();
}

function botMove() {
  const empty = board.map((v,i)=>v?null:i).filter(v=>v!==null);
  if (!empty.length) return;
  const i = empty[Math.floor(Math.random()*empty.length)];
  board[i] = "O";
  if (checkWin("O")) reset();
}

function checkWin(p) {
  const w = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];
  return w.some(c => c.every(i => board[i] === p));
}

function reset() {
  board = Array(9).fill(null);
  render();
}

render();

/* MODAL */
document.getElementById("info").onclick = () => modal.classList.remove("hidden");
document.getElementById("closeModal").onclick = () => modal.classList.add("hidden");
