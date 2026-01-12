
document.addEventListener("DOMContentLoaded", () => {

  const tg = window.Telegram?.WebApp;
  let username = "Игрок";

  if (tg) {    tg.ready();
    tg.expand();
    username = tg.initDataUnsafe?.user?.username
      ? "@" + tg.initDataUnsafe.user.username
      : tg.initDataUnsafe?.user?.first_name || "Игрок";
  }

  let level = 1;
  let points = Number(localStorage.getItem("points")) || 0;
  let bestRound = Number(localStorage.getItem("bestRound")) || 0;

  let board = Array(9).fill(null);
  let player = "X";
  let bot = "O";
  let turn = true;
  let gameActive = true;

  const boardEl = document.getElementById("board");
  const turnEl = document.getElementById("turn");
  const levelDisplay = document.getElementById("levelDisplay");
  const pointsDisplay = document.getElementById("pointsDisplay");
  const menuPointsDisplay = document.getElementById("menuPoints");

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

  setTimeout(() => show("menu"), 1500);

  // PROFILE
  document.getElementById("profileBtn").onclick = () => {
    document.getElementById("profileUsername").textContent = username;
    document.getElementById("profileBestRound").textContent = bestRound;
    document.getElementById("profileTotalCoins").textContent = points;
    document.getElementById("profileModal").classList.remove("hidden");
  };

  document.getElementById("closeProfile").onclick = () => {
    document.getElementById("profileModal").classList.add("hidden");
  };

  document.querySelectorAll(".menu-btn").forEach(btn => {
    btn.onclick = () => {
      if (btn.dataset.go === "single") show("play");
      if (btn.dataset.go === "rules") document.getElementById("rules").classList.remove("hidden");
    };
  });

  document.getElementById("playBtn").onclick = () => {
    show("choose");
  };

  document.getElementById("closeRules").onclick = () => {
    document.getElementById("rules").classList.add("hidden");
  };

  document.getElementById("choose").addEventListener("click", (e) => {
    const btn = e.target.closest(".choose-side");
    if (!btn) return;
    player = btn.dataset.side;
    bot = player === "X" ? "O" : "X";
    startGame();
  });

  function setTurnText(text, thinking = false) {
    turnEl.textContent = text;
    if (thinking) {
      turnEl.classList.add("bot-thinking");
      turnEl.classList.add("bot-thinking-dots");
    } else {
      turnEl.classList.remove("bot-thinking");
      turnEl.classList.remove("bot-thinking-dots");
    }
  }

  function updateUI() {
    levelDisplay.textContent = level;
    pointsDisplay.textContent = points;
    menuPointsDisplay.textContent = points;
  }

  function updateBoardStage() {
    const stage = Math.floor((level - 1) / 3);
    boardEl.dataset.stage = Math.min(stage, 6);
  }

  function saveProgress() {
    localStorage.setItem("points", points);
    localStorage.setItem("bestRound", bestRound);
  }

  function animateBoardChange(callback) {
    boardEl.classList.add("stage-changing");
    setTimeout(() => {
      updateBoardStage();
      boardEl.classList.remove("stage-changing");
      boardEl.classList.add("stage-changed");
      setTimeout(() => {
        boardEl.classList.remove("stage-changed");
        if (callback) callback();
      }, 100);
    }, 600);
  }

  function startGame() {
    board = Array(9).fill(null);
    turn = true;
    gameActive = true;
    level = 1;
    updateUI();
    updateBoardStage();
    setTurnText("Теперь ваш ход");
    show("game");
    render();
  }

  function render() {
    boardEl.innerHTML = "";
    board.forEach((v, i) => {
      const cell = document.createElement("div");
      cell.className = "cell";
      if (v === "X") {
        cell.innerHTML = `<svg viewBox="0 0 100 100" class="neon-x"><line x1="15" y1="15" x2="85" y2="85"/><line x1="85" y1="15" x2="15" y2="85"/></svg>`;
      }
      if (v === "O") {
        cell.innerHTML = `<svg viewBox="0 0 100 100" class="neon-o"><circle cx="50" cy="50" r="35"/></svg>`;
      }
      if (!v && gameActive) {
        cell.onclick = () => playerMove(i);
      }
      boardEl.appendChild(cell);
    });
  }

  function playerMove(i) {
    if (!turn || board[i] || !gameActive) return;
    board[i] = player;
    turn = false;
    render();
    if (checkWin(player)) return playerWin();
    if (checkDraw()) return handleDraw();

    setTurnText("Бот думает", true);

    const thinkingTime = 1000 + Math.random() * 1000;
    setTimeout(botMove, thinkingTime);
  }

  function botMove() {
    if (!gameActive) return;
    const move = chooseBotMove();
    board[move] = bot;
    render();
    if (checkWin(bot)) return botWin();
    if (checkDraw()) return handleDraw();
    turn = true;
    setTurnText("Теперь ваш ход");
  }

  function chooseBotMove() {
    const empty = getEmptyCells();
    if (level <= 2) return random(empty);
    if (level <= 4) return empty.includes(4) ? 4 : random(empty);
    if (level <= 7) {
      const blockMove = findWinningMove(player);
      return blockMove ?? (empty.includes(4) ? 4 : random(empty));
    }
    if (level <= 10) {
      const winMove = findWinningMove(bot);
      const blockMove = findWinningMove(player);
      return winMove ?? blockMove ?? smartPosition(empty);
    }
    if (level <= 13) {
      const winMove = findWinningMove(bot);
      const blockMove = findWinningMove(player);
      const forkMove = findForkMove(bot);
      const blockFork = findForkMove(player);
      return winMove ?? blockMove ?? forkMove ?? blockFork ?? smartPosition(empty);
    }
    if (level <= 16) {
      const winMove = findWinningMove(bot);
      const blockMove = findWinningMove(player);
      const forkMove = findForkMove(bot);
      const blockFork = findForkMove(player);
      const cornerMove = findBestCorner(empty);
      return winMove ?? blockMove ?? forkMove ?? blockFork ?? cornerMove ?? smartPosition(empty);
    }
    return findBestMoveMinMax() ?? findWinningMove(bot) ?? findWinningMove(player) ?? smartPosition(empty);
  }

  function getEmptyCells() {
    return board.map((v, i) => v ? null : i).filter(i => i !== null);
  }

  function random(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function findWinningMove(sym) {
    const lines = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
    for (let line of lines) {
      const vals = line.map(i => board[i]);
      if (vals.filter(v => v === sym).length === 2 && vals.includes(null))
        return line[vals.indexOf(null)];
    }
    return null;
  }

  function smartPosition(empty) {
    const priority = [4, 0, 2, 6, 8, 1, 3, 5, 7];
    return priority.find(i => empty.includes(i)) ?? random(empty);
  }

  function findForkMove(sym) {
    const empty = getEmptyCells();
    for (let pos of empty) {
      board[pos] = sym;
      let threats = 0;
      const lines = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
      for (let line of lines) {
        const vals = line.map(i => board[i]);
        if (vals.filter(v => v === sym).length === 2 && vals.includes(null)) {
          threats++;
        }
      }
      board[pos] = null;
      if (threats >= 2) return pos;
    }
    return null;
  }

  function findBestCorner(empty) {
    const corners = [0, 2, 6, 8];
    const oppositeCorners = { 0: 8, 2: 6, 6: 2, 8: 0 };
    for (let corner of corners) {
      if (board[corner] === player) {
        const opposite = oppositeCorners[corner];
        if (empty.includes(opposite)) return opposite;
      }
    }
    const freeCorners = corners.filter(c => empty.includes(c));
    return freeCorners.length > 0 ? random(freeCorners) : null;
  }

  function findBestMoveMinMax() {
    const empty = getEmptyCells();
    let bestScore = -Infinity;
    let bestMove = null;
    for (let pos of empty) {
      board[pos] = bot;
      const score = minimax(board, 0, false);
      board[pos] = null;
      if (score > bestScore) {
        bestScore = score;
        bestMove = pos;
      }
    }
    return bestMove;
  }

  function minimax(board, depth, isMaximizing) {
    if (checkWin(bot)) return 10 - depth;
    if (checkWin(player)) return depth - 10;
    if (getEmptyCells().length === 0) return 0;
    if (isMaximizing) {
      let bestScore = -Infinity;
      for (let i = 0; i < 9; i++) {
        if (!board[i]) {
          board[i] = bot;
          const score = minimax(board, depth + 1, false);
          board[i] = null;
          bestScore = Math.max(score, bestScore);
        }
      }
      return bestScore;
    } else {
      let bestScore = Infinity;
      for (let i = 0; i < 9; i++) {
        if (!board[i]) {
          board[i] = player;
          const score = minimax(board, depth + 1, true);
          board[i] = null;
          bestScore = Math.min(score, bestScore);
        }
      }
      return bestScore;
    }
  }

  function checkWin(sym) {
    const combos = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
    return combos.some(line => line.every(i => board[i] === sym));
  }

  function checkDraw() {
    return board.every(cell => cell !== null) && !checkWin(player) && !checkWin(bot);
  }

  function handleDraw() {
    gameActive = false;

    if (level > bestRound) {
      bestRound = level;
      saveProgress();
    }

    document.getElementById("drawLevel").textContent = level;
    document.getElementById("drawModal").classList.remove("hidden");
    startMenuCountdown("draw");
  }

  function calculateCoins(level) {
    return Math.min(10 + (level - 1) * 5, 100);
  }

  function nextRound() {
    board = Array(9).fill(null);
    turn = true;
    gameActive = true;
    updateUI();
    setTurnText("Теперь ваш ход");
    render();
  }

  function playerWin() {
    gameActive = false;

    const coinsEarned = calculateCoins(level);
    points += coinsEarned;

    level = Math.min(level + 1, 20);

    if (level > bestRound) {
      bestRound = level;
    }

    saveProgress();

    document.getElementById("resultTitle").textContent = "🎉 Победа!";
    document.getElementById("winnerName").textContent = `Раунд: ${level}`;

    const coinsRewardEl = document.getElementById("coinsReward");
    coinsRewardEl.textContent = `+${coinsEarned} 🪙`;
    coinsRewardEl.style.display = "block";

    document.getElementById("winModal").classList.remove("hidden");
    updateUI();

    startNextRoundCountdown();
  }

  function botWin() {
    gameActive = false;

    if (level > bestRound) {
      bestRound = level;
      saveProgress();
    }

    document.getElementById("resultTitle").textContent = "😕 Вы проиграли";
    document.getElementById("winnerName").textContent = `Раунд: ${level}`;

    const coinsRewardEl = document.getElementById("coinsReward");
    coinsRewardEl.style.display = "none";

    document.getElementById("winModal").classList.remove("hidden");

    startMenuCountdown("lose");
  }

  function startNextRoundCountdown() {
    const countdownEl = document.getElementById("menuCountdown");
    let count = 2;
    countdownEl.textContent = count;

    const interval = setInterval(() => {
      count--;
      if (count > 0) {
        countdownEl.textContent = count;
      } else {
        clearInterval(interval);
        document.getElementById("winModal").classList.add("hidden");

        const needsStageChange = level % 3 === 1 && level > 1;
        if (needsStageChange) {
          animateBoardChange(() => {
            nextRound();
          });
        } else {
          nextRound();
        }
      }
    }, 1000);
  }

  function startMenuCountdown(type) {
    let countdownEl;

    if (type === "draw") {
      countdownEl = document.getElementById("drawMenuCountdown");
    } else {
      countdownEl = document.getElementById("menuCountdown");
    }

    let count = 2;
    countdownEl.textContent = count;

    const interval = setInterval(() => {
      count--;
      if (count > 0) {
        countdownEl.textContent = count;
      } else {
        clearInterval(interval);

        if (type === "draw") {
          document.getElementById("drawModal").classList.add("hidden");
        } else {
          document.getElementById("winModal").classList.add("hidden");
        }

        updateUI();
        show("menu");
      }
    }, 1000);
  }

  updateUI();
  updateBoardStage();

});