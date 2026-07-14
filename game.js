// ============================================
// GUESS THE NUMBER — GAME LOGIC
// ============================================

(function () {
    'use strict';

    // ---------- STATE ----------
    let computerNo = 0;
    let tries = 0;
    let guessHistory = [];
    let totalWins = 0;
    let bestScore = Infinity;
    let streak = 0;
    let currentLevel = 1;
    let rangeLow = 1;
    let rangeHigh = 100;

    // ---------- DOM ELEMENTS ----------
    const $ = (sel) => document.querySelector(sel);
    const titleScreen = $('#titleScreen');
    const gameScreen = $('#gameScreen');
    const victoryScreen = $('#victoryScreen');
    const btnStart = $('#btnStart');
    const btnGuess = $('#btnGuess');
    const btnPlayAgain = $('#btnPlayAgain');
    const btnHome = $('#btnHome');
    const guessInput = $('#guessInput');
    const feedbackArea = $('#feedbackArea');
    const feedbackIcon = $('#feedbackIcon');
    const feedbackText = $('#feedbackText');
    const guessHistoryEl = $('#guessHistory');
    const triesCount = $('#triesCount');
    const bestScoreEl = $('#bestScore');
    const winsCountEl = $('#winsCount');
    const streakCountEl = $('#streakCount');
    const victoryNumber = $('#victoryNumber');
    const victoryTries = $('#victoryTries');
    const victoryRating = $('#victoryRating');
    const xpFill = $('#xpFill');
    const xpText = $('#xpText');
    const levelNumber = $('#levelNumber');
    const rangeIndicator = $('#rangeIndicator');
    const rangeMin = $('#rangeMin');
    const rangeMax = $('#rangeMax');
    const confettiContainer = $('#confettiContainer');
    const starsContainer = $('#starsContainer');

    // D-Pad controls
    const dpadUp = $('#dpadUp');
    const dpadDown = $('#dpadDown');
    const dpadLeft = $('#dpadLeft');
    const dpadRight = $('#dpadRight');

    // ---------- INIT ----------
    function init() {
        loadStats();
        createFloatingStars();
        bindEvents();
        updateStatsDisplay();
    }

    function loadStats() {
        try {
            const saved = JSON.parse(localStorage.getItem('guessGame'));
            if (saved) {
                totalWins = saved.totalWins || 0;
                bestScore = saved.bestScore || Infinity;
                streak = saved.streak || 0;
                currentLevel = saved.currentLevel || 1;
            }
        } catch (e) {
            // Ignore localStorage errors
        }
    }

    function saveStats() {
        try {
            localStorage.setItem('guessGame', JSON.stringify({
                totalWins,
                bestScore,
                streak,
                currentLevel,
            }));
        } catch (e) {
            // Ignore
        }
    }

    // ---------- FLOATING STARS ----------
    function createFloatingStars() {
        const symbols = ['✦', '★', '✧', '⬥', '◆'];
        for (let i = 0; i < 20; i++) {
            const star = document.createElement('div');
            star.className = 'floating-star';
            star.textContent = symbols[Math.floor(Math.random() * symbols.length)];
            star.style.left = Math.random() * 100 + '%';
            star.style.fontSize = (8 + Math.random() * 12) + 'px';
            star.style.animationDuration = (8 + Math.random() * 15) + 's';
            star.style.animationDelay = (Math.random() * 10) + 's';
            star.style.color = ['#F10291', '#FFCAE4', '#FFD700', '#89235B'][Math.floor(Math.random() * 4)];
            starsContainer.appendChild(star);
        }
    }

    // ---------- EVENTS ----------
    function bindEvents() {
        btnStart.addEventListener('click', startGame);
        btnGuess.addEventListener('click', makeGuess);
        btnPlayAgain.addEventListener('click', playAgain);
        btnHome.addEventListener('click', goHome);

        guessInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') makeGuess();
        });

        // D-Pad controls to adjust the input value
        dpadUp.addEventListener('click', () => adjustInput(10));
        dpadDown.addEventListener('click', () => adjustInput(-10));
        dpadRight.addEventListener('click', () => adjustInput(1));
        dpadLeft.addEventListener('click', () => adjustInput(-1));
    }

    function adjustInput(delta) {
        let val = parseInt(guessInput.value) || 50;
        val = Math.max(1, Math.min(100, val + delta));
        guessInput.value = val;
        guessInput.focus();

        // Quick pulse effect
        guessInput.classList.add('pulse');
        setTimeout(() => guessInput.classList.remove('pulse'), 400);
    }

    // ---------- GAME FLOW ----------
    function startGame() {
        computerNo = Math.floor(Math.random() * 100) + 1;
        tries = 0;
        guessHistory = [];
        rangeLow = 1;
        rangeHigh = 100;

        titleScreen.classList.add('hidden');
        gameScreen.classList.remove('hidden');
        victoryScreen.classList.add('hidden');

        resetGameUI();
        guessInput.focus();
    }

    function resetGameUI() {
        triesCount.textContent = '0';
        feedbackIcon.textContent = '🎮';
        feedbackText.textContent = "I'm thinking of a number\nbetween 1 and 100...";
        feedbackText.className = 'feedback-text';
        guessHistoryEl.innerHTML = '';
        guessInput.value = '';
        rangeMin.textContent = '1';
        rangeMax.textContent = '100';
        rangeIndicator.style.width = '100%';
        rangeIndicator.style.left = '0%';
        levelNumber.textContent = `Level ${String(currentLevel).padStart(2, '0')}`;
        updateXPBar();
        updateStatsDisplay();
    }

    function makeGuess() {
        const val = parseInt(guessInput.value);

        if (isNaN(val) || val < 1 || val > 100) {
            feedbackIcon.textContent = '⚠️';
            feedbackText.textContent = 'Enter a number\nbetween 1 and 100!';
            feedbackText.className = 'feedback-text';
            shakeElement(guessInput);
            return;
        }

        tries++;
        triesCount.textContent = tries;
        guessInput.value = '';

        if (val === computerNo) {
            handleCorrectGuess(val);
        } else if (val < computerNo) {
            handleTooLow(val);
        } else {
            handleTooHigh(val);
        }

        guessInput.focus();
    }

    function handleTooLow(val) {
        feedbackIcon.textContent = '⬆️';
        feedbackText.textContent = `${val} is TOO LOW!\nGo higher! ⬆️`;
        feedbackText.className = 'feedback-text too-low';

        rangeLow = Math.max(rangeLow, val + 1);
        updateRangeBar();
        addGuessChip(val, 'low');
        shakeElement($('.console-screen'));
    }

    function handleTooHigh(val) {
        feedbackIcon.textContent = '⬇️';
        feedbackText.textContent = `${val} is TOO HIGH!\nGo lower! ⬇️`;
        feedbackText.className = 'feedback-text too-high';

        rangeHigh = Math.min(rangeHigh, val - 1);
        updateRangeBar();
        addGuessChip(val, 'high');
        shakeElement($('.console-screen'));
    }

    function handleCorrectGuess(val) {
        totalWins++;
        streak++;
        if (tries < bestScore) bestScore = tries;

        // Level up every 3 wins
        currentLevel = Math.floor(totalWins / 3) + 1;

        saveStats();
        updateStatsDisplay();
        updateXPBar();

        // Show victory after brief delay
        setTimeout(() => showVictory(val), 400);
    }

    function showVictory(val) {
        victoryNumber.textContent = val;
        victoryTries.textContent = tries;

        // Star rating
        let stars = '';
        if (tries <= 3) stars = '⭐⭐⭐⭐⭐';
        else if (tries <= 5) stars = '⭐⭐⭐⭐';
        else if (tries <= 7) stars = '⭐⭐⭐';
        else if (tries <= 10) stars = '⭐⭐';
        else stars = '⭐';
        victoryRating.textContent = stars;

        victoryScreen.classList.remove('hidden');
        spawnConfetti();
    }

    function playAgain() {
        victoryScreen.classList.add('hidden');
        startGame();
    }

    function goHome() {
        victoryScreen.classList.add('hidden');
        gameScreen.classList.add('hidden');
        titleScreen.classList.remove('hidden');
    }

    // ---------- UI HELPERS ----------
    function updateRangeBar() {
        rangeMin.textContent = rangeLow;
        rangeMax.textContent = rangeHigh;

        const totalRange = 100;
        const leftPct = ((rangeLow - 1) / totalRange) * 100;
        const widthPct = ((rangeHigh - rangeLow + 1) / totalRange) * 100;

        rangeIndicator.style.left = leftPct + '%';
        rangeIndicator.style.width = widthPct + '%';
    }

    function addGuessChip(val, type) {
        guessHistory.push({ val, type });

        // Show last 6 guesses
        const visibleHistory = guessHistory.slice(-6);
        guessHistoryEl.innerHTML = '';

        visibleHistory.forEach((guess) => {
            const chip = document.createElement('span');
            chip.className = `guess-chip ${guess.type}`;
            chip.textContent = guess.val;
            guessHistoryEl.appendChild(chip);
        });
    }

    function updateStatsDisplay() {
        bestScoreEl.textContent = bestScore === Infinity ? '—' : bestScore;
        winsCountEl.textContent = totalWins;
        streakCountEl.textContent = streak;
    }

    function updateXPBar() {
        const xpInLevel = totalWins % 3;
        const pct = (xpInLevel / 3) * 100;
        xpFill.style.width = pct + '%';
        xpText.textContent = `LEVEL ${String(currentLevel).padStart(2, '0')}`;
    }

    function shakeElement(el) {
        el.classList.add('shake');
        setTimeout(() => el.classList.remove('shake'), 500);
    }

    // ---------- CONFETTI ----------
    function spawnConfetti() {
        confettiContainer.innerHTML = '';
        const colors = ['#F10291', '#FFCAE4', '#FFF3F2', '#FFD700', '#39ff6e', '#00f0ff', '#89235B'];

        for (let i = 0; i < 60; i++) {
            const piece = document.createElement('div');
            piece.className = 'confetti-piece';
            piece.style.left = Math.random() * 100 + '%';
            piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            piece.style.animationDuration = (1.5 + Math.random() * 2) + 's';
            piece.style.animationDelay = (Math.random() * 0.8) + 's';
            piece.style.width = (4 + Math.random() * 8) + 'px';
            piece.style.height = (4 + Math.random() * 8) + 'px';
            piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
            confettiContainer.appendChild(piece);
        }

        // Clean up confetti after animation
        setTimeout(() => {
            confettiContainer.innerHTML = '';
        }, 4000);
    }

    // ---------- KICK OFF ----------
    init();

})();
