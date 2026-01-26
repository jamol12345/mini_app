
document.addEventListener("DOMContentLoaded", () => {

  // ========== LANGUAGE SYSTEM (i18n) ==========
  const translations = {
    en: {
      loading: "Loading game...",
      player: "Player",
      singlePlay: "Single Play",
      multiplePlay: "Multiple Play",
      rulesGame: "Rules Game",
      play: "▶ Play",
      chooseSide: "Choose your side",
      chooseSideMultiplayer: "Choose your side",
      round: "Round",
      coins: "Coins",
      xPlayer: "X Player",
      oPlayer: "O Player",
      yourTurn: "Your turn",
      botThinking: "Bot is thinking",
      nowYourTurn: "Now your turn",
      turn: "Turn",
      win: "🎉 Victory!",
      lose: "😕 You lost",
      draw: "🤝 Draw!",
      noWinner: "No one won this round",
      nextRoundIn: "Next round in:",
      returnToMenuIn: "Return to menu in:",
      close: "Close",
      bestResult: "Best result",
      totalCoins: "Total coins",
      rules: "📜 Rules",
      singlePlayerDesc: "Single Player",
      multiplayerDesc: "Multiplayer",
      heartSystemDesc: "Heart System",
      singlePlayerRules: [
        "• Get 3 in a row to win",
        "• Bot gets smarter each level",
        "• Win 5 rounds to unlock hearts",
        "• Hearts let you retry after loss or draw"
      ],
      multiplayerRules: [
        "• Take turns with a friend",
        "• 10 seconds per turn",
        "• First to 3 in a row wins"
      ],
      heartSystemRules: [
        "• 3 hearts available in Single Player",
        "• Unlocked after 5 wins",
        "• Use on loss or draw to retry the round",
        "• Bot plays differently each retry"
      ],
      useHeart: "Use a Heart?",
      useHeartText: "You lost this round. Use a heart to try again?",
      heartsRemaining: "heart(s) remaining",
      useHeartBtn: "Use Heart",
      declineHeartBtn: "Decline",
      timeIsUp: "⏱️ Time is up",
      turnPasses: "Turn passes to other player",
      continue: "Continue",
      exit: "Exit",
      winX: "wins",
      level: "Level",
      completionTitle: "🎉 Congratulations!",
      completionMessage: "You've completed all 20 rounds!",
      thankYou: "Thank you"
    },
    ru: {
      loading: "Загрузка игры...",
      player: "Игрок",
      singlePlay: "Одиночная игра",
      multiplePlay: "Множественная игра",
      rulesGame: "Правила игры",
      play: "▶ Играть",
      chooseSide: "Выбери сторону",
      chooseSideMultiplayer: "Выбери свою сторону",
      round: "Раунд",
      coins: "Монеты",
      xPlayer: "Игрок X",
      oPlayer: "Игрок O",
      yourTurn: "Ход за тобой",
      botThinking: "Бот думает",
      nowYourTurn: "Теперь ваш ход",
      turn: "Ход",
      win: "🎉 Победа!",
      lose: "😕 Вы проиграли",
      draw: "🤝 Ничья!",
      noWinner: "Никто не выиграл в этом раунде",
      nextRoundIn: "Следующий раунд через:",
      returnToMenuIn: "Возврат в меню через:",
      close: "Закрыть",
      bestResult: "Лучший результат",
      totalCoins: "Всего монет",
      rules: "📜 Правила",
      singlePlayerDesc: "Одиночная игра",
      multiplayerDesc: "Множественная игра",
      heartSystemDesc: "Система сердец",
      singlePlayerRules: [
        "• Собери 3 в ряд, чтобы выиграть",
        "• Бот становится умнее с каждым уровнем",
        "• Выиграй 5 раундов, чтобы разблокировать сердца",
        "• Сердца позволяют повторить попытку после проигрыша или ничьей"
      ],
      multiplayerRules: [
        "• По очереди с другом",
        "• 10 секунд на ход",
        "• Первый, кто соберет 3 в ряд, выигрывает"
      ],
      heartSystemRules: [
        "• 3 сердца доступны в одиночной игре",
        "• Разблокируется после 5 побед",
        "• Используй при проигрыше или ничьей, чтобы повторить раунд",
        "• Бот играет по-разному при каждой попытке"
      ],
      useHeart: "❤️ Использовать сердце?",
      useHeartText: "Вы проиграли этот раунд. Использовать сердце, чтобы попробовать снова?",
      heartsRemaining: "сердец осталось",
      useHeartBtn: "Использовать",
      declineHeartBtn: "Отказаться",
      timeIsUp: "⏱️ Время вышло",
      turnPasses: "Ход переходит к другому игроку",
      continue: "Продолжить",
      exit: "Выход",
      winX: "побед",
      level: "Уровень",
      completionTitle: "🎉 Поздравляем!",
      completionMessage: "Вы прошли все 20 раундов!",
      thankYou: "Спасибо"
    },
    uz: {
      loading: "O'yin yuklanmoqda...",
      player: "O'yinchi",
      singlePlay: "Yakka o'yin",
      multiplePlay: "Ko'p o'yinchi",
      rulesGame: "O'yin qoidalari",
      play: "▶ O'ynash",
      chooseSide: "Tomoni tanlang",
      chooseSideMultiplayer: "O'z tomoningizni tanlang",
      round: "Raund",
      coins: "Tangalar",
      xPlayer: "X O'yinchi",
      oPlayer: "O O'yinchi",
      yourTurn: "Sizning navbatingiz",
      botThinking: "Bot o'ylayapti",
      nowYourTurn: "Endi sizning navbatingiz",
      turn: "Navbat",
      win: "🎉 G'alaba!",
      lose: "😕 Siz yutqazdingiz",
      draw: "🤝 Durang!",
      noWinner: "Hech kim bu raundda g'olib bo'lmadi",
      nextRoundIn: "Keyingi raund:",
      returnToMenuIn: "Menuga qaytish:",
      close: "Yopish",
      bestResult: "Eng yaxshi natija",
      totalCoins: "Jami tangalar",
      rules: "📜 Qoidalar",
      singlePlayerDesc: "Yakka o'yin",
      multiplayerDesc: "Ko'p o'yinchi",
      heartSystemDesc: "Yurak tizimi",
      singlePlayerRules: [
        "• G'alaba qozonish uchun 3 tasini qatorga qo'ying",
        "• Bot har bir darajada aqlliroq bo'ladi",
        "• Yuraklarni ochish uchun 5 raund yuting",
        "• Yuraklar mag'lubiyat yoki durangdan keyin qayta urinishga imkon beradi"
      ],
      multiplayerRules: [
        "• Do'stingiz bilan navbat bilan",
        "• Har bir navbat uchun 10 soniya",
        "• Birinchi 3 tasini qatorga qo'ygan g'olib bo'ladi"
      ],
      heartSystemRules: [
        "• Yakka o'yinda 3 ta yurak mavjud",
        "• 5 g'alabadan keyin ochiladi",
        "• Mag'lubiyat yoki durangda raundni qayta o'ynash uchun ishlating",
        "• Bot har bir qayta urinishda boshqacha o'ynaydi"
      ],
      useHeart: "❤️ Yurak ishlatish?",
      useHeartText: "Siz bu raundni yutqazdingiz. Qayta urinish uchun yurak ishlatish?",
      heartsRemaining: "yurak qoldi",
      useHeartBtn: "Ishlatish",
      declineHeartBtn: "Rad etish",
      timeIsUp: "⏱️ Vaqt tugadi",
      turnPasses: "Navbat boshqa o'yinchiga o'tadi",
      continue: "Davom etish",
      exit: "Chiqish",
      winX: "g'alaba",
      level: "Daraja",
      completionTitle: "🎉 Tabriklaymiz!",
      completionMessage: "Siz barcha 20 raundni yakunladingiz!",
      thankYou: "Rahmat"
    }
  };

  // Current language (default: English)
  let currentLang = localStorage.getItem("gameLanguage") || "en";

  // Auto-detect language from Telegram
  const tg = window.Telegram?.WebApp;
  if (tg) {
    tg.ready();
    tg.expand();
    const telegramLang = tg.initDataUnsafe?.user?.language_code;
    if (telegramLang) {
      // Map Telegram language codes to our supported languages
      const langMap = {
        "ru": "ru",
        "uz": "uz",
        "en": "en"
      };
      // Check if we have a direct match or if it starts with our language code
      const detectedLang = langMap[telegramLang] || 
                          (telegramLang.startsWith("ru") ? "ru" : 
                           telegramLang.startsWith("uz") ? "uz" : "en");
      
      // Only use auto-detection if user hasn't manually selected a language
      if (!localStorage.getItem("gameLanguage")) {
        currentLang = detectedLang;
      }
    }
  }

  // Translation function
  function t(key) {
    return translations[currentLang]?.[key] || translations.en[key] || key;
  }

  // Update all UI text when language changes
  function updateUITexts() {
    // Update all elements with data-i18n attribute
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (key) {
        el.textContent = t(key);
      }
    });

    // Special cases that need dynamic updates
    const chooseTitle = document.getElementById("chooseTitle");
    if (chooseTitle) {
      chooseTitle.textContent = gameMode === "multiplayer" 
        ? t("chooseSideMultiplayer") 
        : t("chooseSide");
    }

    // Update win/lose text in modals
    updateModalTexts();

    // Update HTML lang attribute
    document.documentElement.lang = currentLang;
    
    // Update language selector
    const langSelect = document.getElementById("languageSelect");
    if (langSelect) {
      langSelect.value = currentLang;
    }
  }

  // Update modal texts
  function updateModalTexts() {
    // Rules modal content
    const rulesContent = document.getElementById("rulesContent");
    if (rulesContent) {
      rulesContent.innerHTML = `
        <h4 style="margin-top: 20px; margin-bottom: 10px;">${t("singlePlayerDesc")}</h4>
        ${t("singlePlayerRules").map(rule => `<p style="font-size: 14px; margin: 8px 0;">${rule}</p>`).join("")}
        
        <h4 style="margin-top: 20px; margin-bottom: 10px;">${t("multiplayerDesc")}</h4>
        ${t("multiplayerRules").map(rule => `<p style="font-size: 14px; margin: 8px 0;">${rule}</p>`).join("")}
        
        <h4 style="margin-top: 20px; margin-bottom: 10px;">${t("heartSystemDesc")}</h4>
        ${t("heartSystemRules").map(rule => `<p style="font-size: 14px; margin: 8px 0;">${rule}</p>`).join("")}
      `;
    }
    
    // Profile modal
    const labels = document.querySelectorAll(".profile-stat-label");
    if (labels[0]) labels[0].textContent = t("bestResult");
    if (labels[1]) labels[1].textContent = t("totalCoins");
  }
  // ============================================

  let username = t("player");

  if (tg) {
    username = tg.initDataUnsafe?.user?.username
      ? "@" + tg.initDataUnsafe.user.username
      : tg.initDataUnsafe?.user?.first_name || t("player");
  }

  let level = 1;
  let points = Number(localStorage.getItem("points")) || 0;
  let bestRound = Number(localStorage.getItem("bestRound")) || 0;

  let board = Array(9).fill(null);
  let player = "X";
  let bot = "O";
  let turn = true;
  let gameActive = true;

  // ========== MULTIPLAYER MODE STATE ==========
  let gameMode = "single"; // "single" or "multiplayer"
  let multiplayerPlayerRole = "X"; // Which side the user chose in multiplayer
  let currentPlayer = "X"; // Current player in multiplayer (X or O)
  let xWins = 0;
  let oWins = 0;
  let timerInterval = null;
  let timeLeft = 10; // Time remaining in seconds (can be fractional for smooth updates)
  let timerStartTime = null; // Timestamp when timer started (for smooth countdown)
  // ============================================

  // ========== HEART SYSTEM STATE (SINGLE PLAYER ONLY) ==========
  // Hearts are SESSION-BASED ONLY - NOT saved in localStorage
  const MAX_HEARTS = 3;
  let hearts = MAX_HEARTS; // Current hearts available
  let heartsUnlocked = false; // Hearts are locked until 5 wins in current session
  let singlePlayerWins = 0; // Track wins in CURRENT SESSION only (resets on exit)
  let previousBotMoves = []; // Track bot moves to ensure different behavior on restart
  let currentRoundAttempt = 0; // Track restart attempts for this round
  // ============================================================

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

  // ========== LANGUAGE SELECTOR ==========
  const langSelect = document.getElementById("languageSelect");
  if (langSelect) {
    langSelect.value = currentLang;
    langSelect.addEventListener("change", (e) => {
      currentLang = e.target.value;
      localStorage.setItem("gameLanguage", currentLang);
      updateUITexts();
      // Update username fallback
      username = tg?.initDataUnsafe?.user?.first_name || t("player");
    });
  }
  // =======================================

  // Initialize UI texts
  updateUITexts();

  // ========== EXIT BUTTON ==========
  const exitBtn = document.getElementById("exitBtn");
  if (exitBtn) {
    exitBtn.addEventListener("click", () => {
      exitGame();
    });
  }

  function exitGame() {
    // Stop any running timers
    stopTurnTimer();
    
    // Reset game state
    gameActive = false;
    board = Array(9).fill(null);
    turn = true;
    
    // ========== RESET HEART SYSTEM (SESSION-BASED) ==========
    // When exiting single-player mode, reset heart progress
    if (gameMode === "single") {
      hearts = MAX_HEARTS;
      heartsUnlocked = false;
      singlePlayerWins = 0; // Reset session wins
      previousBotMoves = [];
      currentRoundAttempt = 0;
    }
    // ========================================================
    
    // Close any open modals
    document.querySelectorAll(".modal").forEach(modal => {
      modal.classList.add("hidden");
    });
    
    // Reset multiplayer state if needed
    if (gameMode === "multiplayer") {
      xWins = 0;
      oWins = 0;
      currentPlayer = "X";
    }
    
    // Return to menu (don't affect saved progress)
    updateUI();
    show("menu");
  }
  // =================================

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
      if (btn.dataset.go === "single") {
        gameMode = "single";
        const chooseTitle = document.getElementById("chooseTitle");
        if (chooseTitle) chooseTitle.textContent = t("chooseSide");
        show("play");
      }
      if (btn.dataset.go === "multiplayer") {
        gameMode = "multiplayer";
        const chooseTitle = document.getElementById("chooseTitle");
        if (chooseTitle) chooseTitle.textContent = t("chooseSideMultiplayer");
        show("choose");
      }
      if (btn.dataset.go === "rules") {
        updateModalTexts(); // Update rules content before showing
        document.getElementById("rules").classList.remove("hidden");
      }
    };
  });

  document.getElementById("playBtn").onclick = () => {
    show("choose");
  };

  document.getElementById("closeRules").onclick = () => {
    document.getElementById("rules").classList.add("hidden");
  };

  // Close timeout modal button
  document.getElementById("closeTimeout").onclick = () => {
    document.getElementById("timeoutModal").classList.add("hidden");
    switchPlayer();
  };

  // ========== HEART SYSTEM: Modal button handlers ==========
  document.getElementById("useHeartBtn").onclick = () => {
    consumeHeartAndRestartRound("loss");
  };

  document.getElementById("declineHeartBtn").onclick = () => {
    document.getElementById("heartUsageModal").classList.add("hidden");
    endGameNoHearts();
  };
  // ==========================================================

  // ========== COMPLETION MODAL: Button handler ==========
  document.getElementById("closeCompletion").onclick = () => {
    closeCompletionModal();
  };
  // =======================================================

  document.getElementById("choose").addEventListener("click", (e) => {
    const btn = e.target.closest(".choose-side");
    if (!btn) return;
    
    if (gameMode === "multiplayer") {
      // Multiplayer mode: user chooses their role
      multiplayerPlayerRole = btn.dataset.side;
      currentPlayer = "X"; // X always starts
      startMultiplayerGame();
    } else {
      // Single player mode: existing logic
      player = btn.dataset.side;
      bot = player === "X" ? "O" : "X";
      startGame();
    }
  });

  function setTurnText(text, thinking = false) {
    if (turnEl) {
      turnEl.textContent = text;
      if (thinking) {
        turnEl.classList.add("bot-thinking");
        turnEl.classList.add("bot-thinking-dots");
      } else {
        turnEl.classList.remove("bot-thinking");
        turnEl.classList.remove("bot-thinking-dots");
      }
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
    // Reset multiplayer UI elements if they were shown
    document.getElementById("levelDisplay").parentElement.style.display = "block";
    document.getElementById("pointsDisplay").parentElement.style.display = "block";
    document.getElementById("xPlayerScore").style.display = "none";
    document.getElementById("oPlayerScore").style.display = "none";
    document.getElementById("timerDisplay").style.display = "none";
    stopTurnTimer(); // Stop any running multiplayer timer
    
    // ========== RESET HEART SYSTEM FOR NEW SESSION ==========
    // Hearts are session-based - reset when starting new single-player run
    hearts = MAX_HEARTS;
    heartsUnlocked = false;
    singlePlayerWins = 0; // Reset session win counter
    previousBotMoves = [];
    currentRoundAttempt = 0;
    // ========================================================
    
    board = Array(9).fill(null);
    gameActive = true;
    level = 1;
    
    // ========== TURN ORDER LOGIC ==========
    // If player chose X, player goes first
    // If player chose O, bot goes first (as X)
    if (player === "X") {
      turn = true; // Player's turn
      setTurnText(t("nowYourTurn"));
    } else {
      turn = false; // Bot's turn first
      setTurnText(t("botThinking"), true);
      // Bot plays immediately without delay
      const thinkingTime = 500 + Math.random() * 500; // Short delay for visual feedback
      setTimeout(botMove, thinkingTime);
    }
    // ======================================
    
    updateUI();
    updateBoardStage();
    updateHeartsDisplay(); // Show hearts in single player mode
    show("game");
    render();
  }

  // ========== MULTIPLAYER MODE FUNCTIONS ==========
  function startMultiplayerGame() {
    board = Array(9).fill(null);
    gameActive = true;
    currentPlayer = "X"; // X always starts first
    
    // Hide heart system (multiplayer mode)
    updateHeartsDisplay();
    
    // Show multiplayer scoreboard, hide single-player stats
    document.getElementById("levelDisplay").parentElement.style.display = "none";
    document.getElementById("pointsDisplay").parentElement.style.display = "none";
    document.getElementById("xPlayerScore").style.display = "block";
    document.getElementById("oPlayerScore").style.display = "block";
    
    // Update scoreboard
    updateMultiplayerScoreboard();
    
    // Show timer
    document.getElementById("timerDisplay").style.display = "block";
    
    // Update turn display
    updateMultiplayerTurnDisplay();
    
    show("game");
    render();
    
    // Start timer for first player
    startTurnTimer();
  }

  function updateMultiplayerScoreboard() {
    const xWinsEl = document.getElementById("xWins");
    const oWinsEl = document.getElementById("oWins");
    if (xWinsEl) xWinsEl.innerHTML = `${xWins} <span data-i18n="winX">wins</span>`;
    if (oWinsEl) oWinsEl.innerHTML = `${oWins} <span data-i18n="winX">wins</span>`;
    // Update i18n spans
    updateUITexts();
  }

  function updateMultiplayerTurnDisplay() {
    const playerName = currentPlayer === "X" ? t("xPlayer") : t("oPlayer");
    setTurnText(`${t("turn")}: ${playerName}`);
  }

  // ========== TIMER LOGIC ==========
  // Starts the turn timer immediately when a player's turn begins.
  // Uses smooth countdown with 100ms updates for visual fluidity.
  function startTurnTimer() {
    // Clear any existing timer
    stopTurnTimer();
    
    // Reset timer state
    timeLeft = 10;
    timerStartTime = Date.now();
    
    // Update display immediately
    updateTimerDisplay();
    
    // Update timer every 100ms for smooth visual countdown
    timerInterval = setInterval(() => {
      const elapsed = (Date.now() - timerStartTime) / 1000;
      timeLeft = Math.max(0, 10 - elapsed);
      
      updateTimerDisplay();
      
      // When timer reaches 0, handle timeout
      if (timeLeft <= 0) {
        stopTurnTimer();
        handleTimeout();
      }
    }, 100);
  }

  // Updates the visual timer display with smooth progress indicator.
  // Shows circular progress and numeric countdown.
  function updateTimerDisplay() {
    const timerTextEl = document.getElementById("timerText");
    const timerProgressEl = document.getElementById("timerProgress");
    
    if (!timerTextEl || !timerProgressEl) return;
    
    // Update numeric display (rounded up for user-friendly display)
    const displayTime = Math.ceil(timeLeft);
    timerTextEl.textContent = displayTime;
    
    // Calculate progress (0 to 1, where 1 = full time remaining)
    const progress = timeLeft / 10;
    
    // Update circular progress bar
    // Circumference = 2 * π * r = 2 * π * 45 ≈ 283
    const circumference = 2 * Math.PI * 45;
    const offset = circumference * (1 - progress);
    timerProgressEl.style.strokeDashoffset = offset;
    
    // Change color when time is running out (≤3 seconds)
    if (timeLeft <= 3) {
      timerProgressEl.classList.add("warning");
      timerTextEl.classList.add("warning");
    } else {
      timerProgressEl.classList.remove("warning");
      timerTextEl.classList.remove("warning");
    }
  }
  // ==================================

  // Stops the timer instantly when player makes a move or turn is skipped.
  function stopTurnTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    timerStartTime = null;
  }

  // ========== TIMEOUT HANDLING ==========
  // Handles timeout when timer reaches 0.
  // Board state remains unchanged - no move is made.
  // Turn switches to the opposite player automatically.
  function handleTimeout() {
    // Stop timer immediately
    stopTurnTimer();
    
    // Pause game to prevent moves during timeout handling
    gameActive = false;
    
    // Show timeout modal
    const timeoutModal = document.getElementById("timeoutModal");
    const timeoutTitle = timeoutModal?.querySelector("h2");
    const timeoutText = timeoutModal?.querySelector("p");
    const timeoutBtn = document.getElementById("closeTimeout");
    if (timeoutTitle) timeoutTitle.textContent = t("timeIsUp");
    if (timeoutText) timeoutText.textContent = t("turnPasses");
    if (timeoutBtn) timeoutBtn.textContent = t("continue");
    timeoutModal?.classList.remove("hidden");
    
    // Auto-close modal and switch turn after 1.5 seconds
    // This ensures the current player loses their turn and next player can move
    setTimeout(() => {
      document.getElementById("timeoutModal").classList.add("hidden");
      // Switch to opposite player (X → O or O → X)
      switchPlayer();
    }, 1500);
  }
  // ======================================

  // ========== TURN SWITCHING LOGIC ==========
  // Switches turn to the opposite player.
  // Resets timer to 10 seconds and starts countdown for new active player.
  function switchPlayer() {
    // Switch to opposite player (X ↔ O)
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    
    // Re-enable game for new player's turn
    gameActive = true;
    
    // Update UI to show whose turn it is
    updateMultiplayerTurnDisplay();
    render();
    
    // Reset and start timer for the new active player
    startTurnTimer();
  }
  // ==========================================

  // ========== MULTIPLAYER MOVE HANDLING ==========
  // Handles player moves in multiplayer mode.
  // Timer stops instantly when a valid move is made.
  function multiplayerMove(i) {
    // In local multiplayer, both players use the same device
    // Only allow move if cell is empty and game is active
    if (board[i] || !gameActive) return;
    
    // Stop timer immediately when player makes a move
    stopTurnTimer();
    
    // Make the move for the current player
    board[i] = currentPlayer;
    render();
    
    // Check for win
    if (checkWin(currentPlayer)) {
      handleMultiplayerWin(currentPlayer);
      return;
    }
    
    // Check for draw
    if (checkDraw()) {
      handleMultiplayerDraw();
      return;
    }
    
    // Switch to other player (timer will start automatically)
    switchPlayer();
  }
  // ===============================================

  function handleMultiplayerWin(winner) {
    gameActive = false;
    stopTurnTimer();
    
    // Update scores
    if (winner === "X") {
      xWins++;
    } else {
      oWins++;
    }
    
    updateMultiplayerScoreboard();
    
    // Show win modal
    const isUserWin = (winner === multiplayerPlayerRole);
    const resultTitle = document.getElementById("resultTitle");
    const winnerName = document.getElementById("winnerName");
    if (resultTitle) resultTitle.textContent = isUserWin ? t("win") : t("lose");
    if (winnerName) {
      const winnerLabel = winner === "X" ? t("xPlayer") : t("oPlayer");
      winnerName.textContent = `${t("win")}: ${winnerLabel}`;
    }
    document.getElementById("coinsReward").style.display = "none";
    document.getElementById("winModal").classList.remove("hidden");
    
    // Auto-start next round after 2 seconds
    startMultiplayerNextRoundCountdown();
  }

  function handleMultiplayerDraw() {
    gameActive = false;
    stopTurnTimer();
    
    // Show draw modal (reuse existing draw modal)
    const drawLevel = document.getElementById("drawLevel");
    if (drawLevel) drawLevel.textContent = t("draw");
    document.getElementById("drawModal").classList.remove("hidden");
    
    // Auto-start next round after 2 seconds
    startMultiplayerDrawCountdown();
  }

  function startMultiplayerNextRoundCountdown() {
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
        resetMultiplayerBoard();
      }
    }, 1000);
  }

  function startMultiplayerDrawCountdown() {
    const countdownEl = document.getElementById("drawMenuCountdown");
    let count = 2;
    countdownEl.textContent = count;
    
    const interval = setInterval(() => {
      count--;
      if (count > 0) {
        countdownEl.textContent = count;
      } else {
        clearInterval(interval);
        document.getElementById("drawModal").classList.add("hidden");
        resetMultiplayerBoard();
      }
    }, 1000);
  }

  function resetMultiplayerBoard() {
    // Stop any existing timer before resetting
    stopTurnTimer();
    
    // Reset board and game state
    board = Array(9).fill(null);
    gameActive = true;
    currentPlayer = "X"; // X always starts first
    
    // Update UI
    updateMultiplayerTurnDisplay();
    render();
    
    // Start timer for the first player (X)
    startTurnTimer();
  }
  // ============================================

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
        // Use multiplayer move handler if in multiplayer mode, otherwise single-player
        if (gameMode === "multiplayer") {
          cell.onclick = () => multiplayerMove(i);
        } else {
          cell.onclick = () => playerMove(i);
        }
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

    setTurnText(t("botThinking"), true);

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
    setTurnText(t("nowYourTurn"));
  }

  function chooseBotMove() {
    const empty = getEmptyCells();
    
    // ========== HEART SYSTEM: Ensure bot plays differently after restart ==========
    // If this is a restarted round (currentRoundAttempt > 0), avoid repeating previous moves
    let move = null;
    let attempts = 0;
    const maxAttempts = 20; // Prevent infinite loop
    
    do {
      // Choose move based on level (existing logic)
      if (level <= 2) {
        move = random(empty);
      } else if (level <= 4) {
        move = empty.includes(4) ? 4 : random(empty);
      } else if (level <= 7) {
        const blockMove = findWinningMove(player);
        move = blockMove ?? (empty.includes(4) ? 4 : random(empty));
      } else if (level <= 10) {
        const winMove = findWinningMove(bot);
        const blockMove = findWinningMove(player);
        move = winMove ?? blockMove ?? smartPosition(empty);
      } else if (level <= 13) {
        const winMove = findWinningMove(bot);
        const blockMove = findWinningMove(player);
        const forkMove = findForkMove(bot);
        const blockFork = findForkMove(player);
        move = winMove ?? blockMove ?? forkMove ?? blockFork ?? smartPosition(empty);
      } else if (level <= 16) {
        const winMove = findWinningMove(bot);
        const blockMove = findWinningMove(player);
        const forkMove = findForkMove(bot);
        const blockFork = findForkMove(player);
        const cornerMove = findBestCorner(empty);
        move = winMove ?? blockMove ?? forkMove ?? blockFork ?? cornerMove ?? smartPosition(empty);
      } else {
        move = findBestMoveMinMax() ?? findWinningMove(bot) ?? findWinningMove(player) ?? smartPosition(empty);
      }
      
      // If this is a restart, ensure bot doesn't repeat the same opening move
      if (currentRoundAttempt > 0 && previousBotMoves.length > 0) {
        // Get the first move bot made in previous attempt
        const previousFirstMove = previousBotMoves[0];
        
        // If current move matches previous first move, try a different one
        if (move === previousFirstMove && empty.length > 1) {
          // Filter out the previous first move and choose from remaining
          const alternativeMoves = empty.filter(m => m !== previousFirstMove);
          if (alternativeMoves.length > 0) {
            // Use random from alternatives, or fallback to smart position
            move = random(alternativeMoves);
            attempts++;
          } else {
            break; // No alternatives, use the move
          }
        } else {
          break; // Move is different, use it
        }
      } else {
        break; // Not a restart, use normal logic
      }
    } while (attempts < maxAttempts);
    
    // Track this move for future restart comparisons
    // Only track the first move of each attempt to ensure different opening
    if (previousBotMoves.length === 0 || (currentRoundAttempt > 0 && previousBotMoves.length === currentRoundAttempt)) {
      // This is the first move of this attempt - track it
      previousBotMoves.push(move);
    }
    
    return move;
    // ==============================================================================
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
    if (gameMode === "multiplayer") {
      // In multiplayer, check draw if board is full and no one won
      return board.every(cell => cell !== null) && !checkWin("X") && !checkWin("O");
    } else {
      // Single-player mode: existing logic
      return board.every(cell => cell !== null) && !checkWin(player) && !checkWin(bot);
    }
  }

  function handleDraw() {
    gameActive = false;

    if (level > bestRound) {
      bestRound = level;
      saveProgress();
    }

    // ========== HEART SYSTEM: Auto-consume heart on draw ==========
    // Only in single player mode, if hearts are unlocked and available
    if (gameMode === "single" && heartsUnlocked && hearts > 0) {
      // Automatically consume heart and restart round
      consumeHeartAndRestartRound("draw");
      return;
    }
    // ================================================================

    const drawLevelEl = document.getElementById("drawLevel");
    if (drawLevelEl) drawLevelEl.textContent = `${t("round")}: ${level}`;
    document.getElementById("drawModal").classList.remove("hidden");
    startMenuCountdown("draw");
  }

  function calculateCoins(level) {
    return Math.min(10 + (level - 1) * 5, 100);
  }

  function nextRound() {
    // Reset round attempt counter and bot move history for new round
    currentRoundAttempt = 0;
    previousBotMoves = [];
    
    board = Array(9).fill(null);
    gameActive = true;
    updateUI();
    updateHeartsDisplay();
    
    // ========== TURN ORDER LOGIC ==========
    // Maintain correct turn order based on player's chosen side
    if (player === "X") {
      turn = true; // Player's turn
      setTurnText(t("nowYourTurn"));
    } else {
      turn = false; // Bot's turn first
      setTurnText(t("botThinking"), true);
      // Bot plays immediately
      const thinkingTime = 500 + Math.random() * 500;
      setTimeout(botMove, thinkingTime);
    }
    // ======================================
    
    render();
  }

  // ========== HEART SYSTEM FUNCTIONS ==========
  
  // Update hearts display in the UI (only shown in single player mode)
  function updateHeartsDisplay() {
    const heartsContainer = document.getElementById("heartsContainer");
    if (!heartsContainer) return;
    
    if (gameMode !== "single") {
      heartsContainer.style.display = "none";
      return;
    }
    
    heartsContainer.style.display = "flex";
    const heartsEl = document.getElementById("hearts");
    if (!heartsEl) return;
    
    heartsEl.innerHTML = "";
    
    for (let i = 0; i < MAX_HEARTS; i++) {
      const heart = document.createElement("span");
      heart.className = "heart";
      
      if (i < hearts) {
        // Heart is full
        heart.textContent = "❤️";
        if (heartsUnlocked) {
          heart.classList.add("unlocked");
        } else {
          heart.classList.add("locked");
        }
      } else {
        // Heart is empty
        heart.textContent = "🤍";
        heart.classList.add("empty");
      }
      
      heartsEl.appendChild(heart);
    }
    
    // Show unlock hint if hearts are unlocked
    const unlockHint = document.getElementById("heartsUnlockHint");
    if (unlockHint) {
      if (heartsUnlocked) {
        unlockHint.textContent = "Hearts unlocked! Use them to continue.";
        unlockHint.style.display = "block";
      } else {
        const winsNeeded = Math.max(0, 5 - singlePlayerWins);
        if (winsNeeded > 0) {
          // Show progress to unlock (session-based)
          unlockHint.textContent = `Win ${winsNeeded} more round(s) to unlock hearts`;
          unlockHint.style.display = "block";
        } else {
          unlockHint.style.display = "none";
        }
      }
    }
  }
  
  // Show modal offering to use a heart (for loss scenario)
  function showHeartUsageModal(reason) {
    const modal = document.getElementById("heartUsageModal");
    if (!modal) return;
    
    const modalTitle = modal.querySelector("h2");
    if (modalTitle) modalTitle.textContent = t("useHeart");
    
    const modalText = document.getElementById("heartUsageText");
    if (modalText) {
      modalText.textContent = reason === "loss" 
        ? t("useHeartText")
        : t("useHeartText");
    }
    
    const heartsRemaining = document.getElementById("heartsRemaining");
    if (heartsRemaining) {
      heartsRemaining.textContent = `${hearts} ${t("heartsRemaining")}`;
    }
    
    const useBtn = document.getElementById("useHeartBtn");
    const declineBtn = document.getElementById("declineHeartBtn");
    if (useBtn) useBtn.textContent = t("useHeartBtn");
    if (declineBtn) declineBtn.textContent = t("declineHeartBtn");
    
    modal.classList.remove("hidden");
  }
  
  // Consume a heart and restart the current round
  function consumeHeartAndRestartRound(reason) {
    if (hearts <= 0) {
      // No hearts left - end game
      endGameNoHearts();
      return;
    }
    
    // Consume one heart
    hearts--;
    updateHeartsDisplay();
    
    // Increment restart attempt counter
    currentRoundAttempt++;
    
    // Close any open modals
    document.getElementById("heartUsageModal")?.classList.add("hidden");
    document.getElementById("drawModal")?.classList.add("hidden");
    document.getElementById("winModal")?.classList.add("hidden");
    
    // Restart the same round (level stays the same)
    restartCurrentRound();
  }
  
  // Restart current round with different bot behavior
  function restartCurrentRound() {
    // Reset board but keep the same level
    board = Array(9).fill(null);
    turn = true;
    gameActive = true;
    
    // Bot must play differently - previousBotMoves tracks what bot did before
    // We keep previousBotMoves array intact so bot can avoid repeating moves
    // currentRoundAttempt is already incremented in consumeHeartAndRestartRound
    
    // ========== TURN ORDER LOGIC ==========
    // Maintain correct turn order based on player's chosen side
    if (player === "X") {
      turn = true; // Player's turn
      setTurnText(t("nowYourTurn"));
    } else {
      turn = false; // Bot's turn first
      setTurnText(t("botThinking"), true);
      // Bot plays immediately
      const thinkingTime = 500 + Math.random() * 500;
      setTimeout(botMove, thinkingTime);
    }
    // ======================================
    
    updateUI();
    updateHeartsDisplay();
    render();
  }
  
  // End game when no hearts remain
  function endGameNoHearts() {
    gameActive = false;
    
    // Close heart modal
    document.getElementById("heartUsageModal")?.classList.add("hidden");
    
    // Show loss modal and redirect to menu
    document.getElementById("resultTitle").textContent = t("lose");
    document.getElementById("winnerName").textContent = `${t("round")}: ${level}`;
    document.getElementById("coinsReward").style.display = "none";
    document.getElementById("winModal").classList.remove("hidden");
    
    // ========== RESET HEART SYSTEM ON LOSS ==========
    // Reset heart progress when game ends (session-based)
    hearts = MAX_HEARTS;
    heartsUnlocked = false;
    singlePlayerWins = 0;
    // =================================================
    
    startMenuCountdown("lose");
  }
  
  // ========== COMPLETION MODAL ==========
  // Show completion modal when player wins all 20 rounds
  function showCompletionModal() {
    gameActive = false;
    
    const modal = document.getElementById("completionModal");
    if (!modal) return;
    
    // Set player username
    const usernameEl = document.getElementById("completionUsername");
    if (usernameEl) {
      usernameEl.textContent = username;
    }
    
    // Show modal
    modal.classList.remove("hidden");
  }
  
  function closeCompletionModal() {
    const modal = document.getElementById("completionModal");
    if (modal) {
      modal.classList.add("hidden");
    }
    
    // ========== RESET SINGLE-PLAYER STATE ==========
    // Reset heart system (session-based)
    hearts = MAX_HEARTS;
    heartsUnlocked = false;
    singlePlayerWins = 0;
    previousBotMoves = [];
    currentRoundAttempt = 0;
    
    // Reset game state
    board = Array(9).fill(null);
    turn = true;
    level = 1;
    // ===============================================
    
    // Return to menu
    updateUI();
    show("menu");
  }
  // ======================================
  
  // ============================================

  function playerWin() {
    gameActive = false;

    const coinsEarned = calculateCoins(level);
    points += coinsEarned;

    // ========== COMPLETION CHECK ==========
    // Check if player is about to complete all 20 rounds
    // When level is 20 and player wins, they have completed all 20 rounds
    // Check BEFORE incrementing to catch the final win correctly
    const wasLevel20 = (level === 20);
    
    // Level can go up to 20 (20 rounds total)
    level = Math.min(level + 1, 20);

    if (level > bestRound) {
      bestRound = level;
    }

    // ========== HEART SYSTEM: Track wins to unlock hearts ==========
    // Only track wins in single player mode (SESSION-BASED)
    if (gameMode === "single") {
      singlePlayerWins++;
      // DO NOT save to localStorage - hearts are session-based only
      
      // Unlock hearts after 5 consecutive wins in current session
      if (singlePlayerWins >= 5 && !heartsUnlocked) {
        heartsUnlocked = true;
        // Hearts are now available - show visual feedback
        updateHeartsDisplay();
      }
    }
    // ================================================================
    
    // Show completion modal if player won round 20 (was at level 20)
    if (wasLevel20 && gameMode === "single") {
      // Player has won all 20 rounds - show completion modal
      showCompletionModal();
      return; // Don't proceed with normal win flow
    }
    // ======================================

    saveProgress();

    document.getElementById("resultTitle").textContent = t("win");
    document.getElementById("winnerName").textContent = `${t("round")}: ${level}`;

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

    // ========== HEART SYSTEM: Offer heart usage on loss ==========
    // Only in single player mode, if hearts are unlocked and available
    if (gameMode === "single" && heartsUnlocked && hearts > 0) {
      // Show heart usage modal instead of immediate loss
      showHeartUsageModal("loss");
      return;
    }
    // ==============================================================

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

        // Clean up multiplayer state if returning to menu
        if (gameMode === "multiplayer") {
          stopTurnTimer();
          document.getElementById("levelDisplay").parentElement.style.display = "block";
          document.getElementById("pointsDisplay").parentElement.style.display = "block";
          document.getElementById("xPlayerScore").style.display = "none";
          document.getElementById("oPlayerScore").style.display = "none";
          document.getElementById("timerDisplay").style.display = "none";
        }

        updateUI();
        show("menu");
      }
    }, 1000);
  }

  updateUI();
  updateBoardStage();
  
  // Initialize hearts display (will be hidden if not in single player mode)
  updateHeartsDisplay();

});