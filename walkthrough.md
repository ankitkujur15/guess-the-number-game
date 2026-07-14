# 🎮 Guess The Number — Retro Pixel Game

Your Python number guessing game has been converted into a stunning retro pixel-art web game!

## Screenshots

### Title Screen
![Title Screen](C:/Users/ankit kujur/.gemini/antigravity-ide/brain/6122bf9c-7c77-485e-b3ec-faa6b5caaed5/title_screen_1784025353393.png)

### Game Screen
![Game Screen](C:/Users/ankit kujur/.gemini/antigravity-ide/brain/6122bf9c-7c77-485e-b3ec-faa6b5caaed5/game_screen_1784025370360.png)

### Gameplay Feedback
![Feedback](C:/Users/ankit kujur/.gemini/antigravity-ide/brain/6122bf9c-7c77-485e-b3ec-faa6b5caaed5/feedback_50_1784025397652.png)

## Demo Recording

![Game Demo](C:/Users/ankit kujur/.gemini/antigravity-ide/brain/6122bf9c-7c77-485e-b3ec-faa6b5caaed5/game_demo_1784025338961.webp)

## Files Created

| File | Purpose |
|------|---------|
| [index.html](file:///c:/Users/ankit%20kujur/Desktop/projects/mini%20projects/guess%20the%20number%20game/index.html) | Game structure — title screen, game console, victory overlay |
| [style.css](file:///c:/Users/ankit%20kujur/Desktop/projects/mini%20projects/guess%20the%20number%20game/style.css) | Retro pixel-art styling with your pink color palette |
| [game.js](file:///c:/Users/ankit%20kujur/Desktop/projects/mini%20projects/guess%20the%20number%20game/game.js) | Game logic — guessing, feedback, stats, confetti |

## Features

- **Title Screen** — Pixel-bordered frame with neon glow, blinking START button, floating animated stars
- **Console-style UI** — Game renders inside a handheld console frame with D-pad controls, gradient pink body
- **Dynamic Range Bar** — Narrows visually as you make guesses (cyan for range bounds)
- **Guess History** — Color-coded chips (cyan = too low, red = too high) showing your last 6 guesses
- **Victory Screen** — Confetti explosion, star rating (⭐ 1-5 based on tries), play again or go home
- **Persistent Stats** — Tries, Best Score, Win count, Streak tracked in localStorage
- **XP & Leveling** — Level up every 3 wins with animated XP bar
- **Retro Touches** — Scanline overlay, scrolling marquee strips, pixel font (Press Start 2P), floating stars

## Color Palette Used

| Color | Hex | Usage |
|-------|-----|-------|
| Snow | `#FFF3F2` | Primary text, headings |
| Pastel Petal | `#FFCAE4` | Secondary text, labels, subtle accents |
| Electric Rose | `#F10291` | Borders, glows, primary accent |
| Dark Raspberry | `#89235B` | D-pad, border accents, secondary panels |
| Rich Mahogany | `#250209` | Console screen background, dark panels |

## How to Play

1. Open `index.html` in your browser (or visit `http://localhost:8080`)
2. Click **START** to begin
3. Enter a number (1–100) and click **GO!** or press Enter
4. Use the D-pad to adjust: ▲/▼ = ±10, ◄/► = ±1
5. Follow the hints (Too High ⬇️ / Too Low ⬆️) to find the secret number
6. 🎉 Win and try to beat your best score!
