# Catch The Stars — EdVyro Task 03

Updated browser arcade game built with HTML, CSS and vanilla JavaScript.

## Controls
- Left/Right Arrow or A/D: move basket
- Touch/drag: move basket on mobile
- Pause button or Escape: pause/resume
- Sound button: toggle sound

## Rules
- Catch a star: +10 points
- Miss a star: lose 1 of 3 lives
- Every 100 points: advance one level
- Each level adds 18 px/s to star speed and reduces spawn interval by 0.08 seconds (minimum 0.42 seconds)
- Reach 300 points to win
- Lose all 3 lives to lose

## States
Start, Playing, Paused, Won and Lost. Play Again from Won/Lost starts a fresh run.

## Persistence
Only best score (`catchStarsBest`) and sound preference (`catchStarsSound`) are stored in browser Local Storage. Current run state is not saved; refreshing starts at Start. Storage errors are safely handled.

## Run locally
Open `index.html` in a browser or use VS Code Live Server. No build tools required.

## Files
`index.html`, `style.css`, `script.js`, `Game-State-Progression.md`, `Edge-Case-Test-Checklist.md`.
