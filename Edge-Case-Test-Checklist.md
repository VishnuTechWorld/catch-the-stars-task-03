# Task 03 — Edge-Case Test Checklist

Mark each test only after trying it in the browser.

## State transitions
- [ ] Initial load shows Start; no stars move before starting.
- [ ] Start enters Playing and resets score/lives/level.
- [ ] Pause stops star movement.
- [ ] Resume continues without resetting score or lives.
- [ ] Escape pauses during gameplay.
- [ ] Reaching 300 points shows Win screen.
- [ ] Losing the third life shows Game Over.
- [ ] Play Again from Win starts a fresh run.
- [ ] Play Again from Lose starts a fresh run.

## Scoring and difficulty
- [ ] Catching a star adds exactly 10 points.
- [ ] Missing a star removes exactly one life.
- [ ] 100 points advances to level 2.
- [ ] 200 points advances to level 3.
- [ ] Star speed increases at each level.
- [ ] Spawn interval never goes below 0.42 seconds.
- [ ] Game stops after Win or Lose.

## Persistence and edge cases
- [ ] Best score remains after page refresh.
- [ ] Sound preference remains after page refresh.
- [ ] Current score/lives/level reset after page refresh.
- [ ] Game still works if Local Storage is unavailable.
- [ ] Basket cannot move outside left/right boundaries.
- [ ] Repeated pause/resume does not create duplicate animation loops.
- [ ] Sound Off mutes tones but gameplay continues.
- [ ] Mobile touch/drag moves the basket.

## Test evidence
Record browser/device, date, pass/fail and screenshot for any failed test. Do not mark untested items as passed.
