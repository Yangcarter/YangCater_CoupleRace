# Diet Marble: History Tracking Board - Blueprint

## Overview
A gamified diet tracking application inspired by "Blue Marble" (Monopoly-style) board games. Users perform daily missions, track weight, and progress through a 40-cell board with events and rewards.

## Project Details
- **Tech Stack:** HTML5, CSS3 (Modern Baseline), JavaScript (ES Modules), Chart.js
- **Design Theme:** Retro/Pixel Art (DungGeunMo Font), Pastel Accents (Pink, Mint, Yellow)
- **Key Features:**
    - Dual player tracking (Cheol-hyeon & Hyeon-ji)
    - 40-cell circular board with event triggers
    - Daily mission randomization (Tanah-Bubu exercise list)
    - Weight/BMI/Goal progress visualization
    - Dark Mode & LocalStorage/File-based data persistence
    - Secret log protection for specific users

## Implementation Roadmap

### Phase 1: Modularization & Refactoring (Current)
- [x] Create `blueprint.md`
- [x] Separate HTML, CSS, and JS into discrete files.
- [ ] Convert player panels and board cells into **Web Components**.
- [ ] Refactor state management to use ES Modules.

### Phase 2: Design Enhancement
- [ ] Apply Modern CSS (Container Queries, `:has()` selector, Logical Properties).
- [ ] Enhance animations using CSS Transitions and potentially Three.js for 3D pawns.
- [ ] Improve responsiveness for various mobile screen sizes.

### Phase 3: Advanced Features & Persistence
- [ ] Integrate **Firebase** (Firestore/Auth) for multi-device sync.
- [ ] Add more diverse event types and interactive UI components.
- [ ] Implement PWA (Progressive Web App) capabilities for offline use.

## Current Plan
1. Refactor the existing code into `index.html`, `style.css`, and `main.js`. (Done)
2. Ensure the board rendering logic is robust and responsive.
3. Validate that all existing features (Dark mode, Chart, Movement) work perfectly after refactoring.
