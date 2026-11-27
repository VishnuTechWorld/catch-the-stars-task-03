# Task 03 — Game State, Progression, and Persistence

## States
- **Start:** Initial screen; gameplay inactive.
- **Playing:** Stars spawn/move and player input is active.
- **Paused:** Animation stops; score and lives are unchanged.
- **Won:** Player reaches 300 points.
- **Lost:** Player loses all 3 lives.

## Transitions
- Start → Playing: Start Game.
- Playing → Paused: Pause button or Escape.
- Paused → Playing: Resume button.
- Playing → Won: score reaches 300.
- Playing → Lost: lives reach 0.
- Won/Lost → Playing: Play Again resets the run.

## Progression rules
- Initial score 0; initial lives 3; initial level 1.
- Catching a star adds 10 points.
- Missing a star removes 1 life.
- Every 100 points advances one level.
- Each level adds 18 px/s to falling-star speed and reduces spawn interval by 0.08 seconds, with a 0.42-second minimum.
- Win target is 300 points.

## Persistence
Saved: best score (`catchStarsBest`) and sound preference (`catchStarsSound`).
Not saved: current score, lives, level, falling-star positions or active game state. Refresh returns to Start. Storage access is guarded; game remains playable if browser storage is unavailable.

## State diagram

```mermaid
stateDiagram-v2
    [*] --> Start
    Start --> Playing: Start Game
    Playing --> Paused: Pause / Escape
    Paused --> Playing: Resume
    Playing --> Won: Score reaches 300
    Playing --> Lost: Lives reach 0
    Won --> Playing: Play Again / reset
    Lost --> Playing: Play Again / reset
```
