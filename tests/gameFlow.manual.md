# Manual Testing Procedures for Memory Game

## Pre-Test Checklist
- [ ] Game server is running (`npm run dev`)
- [ ] Browser console is open (F12 or right-click > Inspect > Console)
- [ ] No JavaScript errors in console
- [ ] Responsive Design Testing (test on different screen sizes)

## Test Cases

### 1. Game Initialization
- [ ] Game board displays 16 cards in a 4x4 grid
- [ ] All cards show "?" on the front
- [ ] Cards have colorful gradient backgrounds
- [ ] Score shows 0
- [ ] Moves shows 0
- [ ] "New Game" button is visible and clickable

### 2. Card Flipping
- [ ] Clicking a card flips it over smoothly (3D animation)
- [ ] Card reveals emoji symbol on back
- [ ] Flip sound plays (beep sound)
- [ ] Cannot flip more than 2 cards simultaneously
- [ ] Flipped cards are disabled from further clicks

### 3. Match Detection
- [ ] When 2 matching cards are flipped:
  - [ ] Cards stay flipped
  - [ ] Cards glow/light up with animation
  - [ ] Match sound plays (two-tone beep)
  - [ ] Score increases by 10 points
- [ ] When 2 non-matching cards are flipped:
  - [ ] Cards flip back after 0.6 seconds
  - [ ] Cards return to "?" side
  - [ ] Move counter increments by 1
  - [ ] No score increase

### 4. Scoring System
- [ ] Score increases only on correct matches
- [ ] Score calculation: 10 points per match
- [ ] Moves counter increments once per pair attempt
- [ ] Score and moves display correctly

### 5. Win Condition
- [ ] After matching all 8 pairs:
  - [ ] Win modal appears with celebration message (🎉 You Won! 🎉)
  - [ ] Final score is displayed
  - [ ] Final moves count is displayed
  - [ ] Win sound plays (ascending tones)
  - [ ] Modal has dark overlay behind it
  - [ ] Cannot interact with cards while modal is open

### 6. Reset/New Game
- [ ] "New Game" button resets the game:
  - [ ] All cards flip back to "?"
  - [ ] Score resets to 0
  - [ ] Moves resets to 0
  - [ ] Cards are reshuffled
  - [ ] Win modal disappears
- [ ] "Play Again" button in win modal resets the game

### 7. Sound Effects
- [ ] Flip sound plays on card click:
  - [ ] Higher pitch beep (600Hz)
  - [ ] Short duration (~80ms)
- [ ] Match sound plays on successful match:
  - [ ] Two tones (800Hz then 1000Hz)
  - [ ] With delay between tones
- [ ] Win sound plays on game completion:
  - [ ] Three ascending tones (600Hz → 800Hz → 1000Hz)
  - [ ] Spaced out timing

### 8. Animations
- [ ] Card flip animation (3D rotation):
  - [ ] Smooth 0.6s transition
  - [ ] Card rotates on Y-axis
  - [ ] Front and back switch correctly
- [ ] Match glow animation:
  - [ ] Scale and glow effect on matched cards
  - [ ] Cards pulse slightly
  - [ ] Glow effect visible
- [ ] Hover effects:
  - [ ] Cards lift up on hover (translateY)
  - [ ] Shadow appears on hover
  - [ ] Smooth transition

### 9. Responsive Design
- [ ] **Desktop (1024px+)**:
  - [ ] 4x4 grid displays properly
  - [ ] Cards are square and properly sized
  - [ ] Spacing looks good
- [ ] **Tablet (768px - 1023px)**:
  - [ ] Grid adjusts appropriately
  - [ ] Cards remain square
  - [ ] Text is readable
- [ ] **Mobile (480px - 767px)**:
  - [ ] Grid fits within screen width
  - [ ] Cards are still playable size (min 70px)
  - [ ] Scoreboard stacks properly
  - [ ] "New Game" button is easily clickable
- [ ] **Small Mobile (< 480px)**:
  - [ ] Game fits without horizontal scroll
  - [ ] Cards are still functional
  - [ ] All text is readable
  - [ ] Modal is properly formatted

### 10. Game Logic
- [ ] Cards stay matched after flip (don't become unmatched)
- [ ] Clicking same card twice is prevented
- [ ] No moves increment when flipping same card twice
- [ ] All 8 pairs have different emoji symbols
- [ ] Card shuffling is random (play multiple games, check randomness)

### 11. Error Handling
- [ ] No JavaScript errors in console
- [ ] Clicking disabled areas doesn't cause issues
- [ ] Rapid clicking doesn't break the game
- [ ] Game recovers properly after win state

### 12. Browser Compatibility
- [ ] Game works in Chrome/Chromium
- [ ] Game works in Firefox
- [ ] Game works in Safari
- [ ] Game works in Edge
- [ ] Mobile browser works properly

## Test Data
Record your test results:
```
Test Date: ___________
Tester: ___________
Browser: ___________
Device: ___________
Screen Size: ___________

Issues Found:
1. ___________
2. ___________
3. ___________

Overall Status: [ ] PASS [ ] FAIL
```

## Performance Testing
- [ ] Game loads quickly (< 2 seconds)
- [ ] No lag during card flips
- [ ] Animations are smooth (60fps)
- [ ] Sound effects play without delay
- [ ] No memory leaks after multiple games
