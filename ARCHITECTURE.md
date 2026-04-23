# Sudoku Puzzle React Web App - Architecture Document

## Table of Contents

1. [Overview](#1-overview)
2. [Tech Stack](#2-tech-stack)
3. [Project Structure](#3-project-structure)
4. [AWS Lambda Hosting Strategy](#4-aws-lambda-hosting-strategy)
5. [NHS Design System Integration](#5-nhs-design-system-integration)
6. [Sudoku Game Architecture](#6-sudoku-game-architecture)
7. [Component Hierarchy](#7-component-hierarchy)
8. [State Management](#8-state-management)
9. [Build and Deployment Pipeline](#9-build-and-deployment-pipeline)
10. [Incremental Development Plan](#10-incremental-development-plan)

---

## 1. Overview

A responsive, serverless Sudoku puzzle game built with React and TypeScript, styled to follow the NHS Design System look and feel, and hosted on AWS Lambda behind API Gateway.

### Key Goals

- Deliver a clean, accessible Sudoku game experience
- Follow NHS Design System patterns for visual consistency and accessibility
- Serverless deployment on AWS Lambda for low cost and zero server management
- Responsive layout across mobile, tablet, and desktop
- Incremental development: frontend first, then deployment

---

## 2. Tech Stack

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| **Language** | TypeScript | Type safety, better DX, catches errors at compile time |
| **UI Framework** | React 18+ | Component model, large ecosystem, hooks for state |
| **Build Tool** | Vite 5+ | Fast HMR, optimised production builds, native TS support |
| **Styling** | CSS Modules + NHS design tokens | Scoped styles, no runtime cost, easy NHS colour/spacing integration |
| **State Management** | React Context + useReducer | Lightweight, no extra dependencies, sufficient for single-page game |
| **Testing** | Vitest + React Testing Library | Vite-native, fast, component and unit testing |
| **Serverless Runtime** | AWS Lambda Node.js 20.x | Serves the built SPA via serverless-http |
| **API Gateway** | AWS API Gateway HTTP API | Routes all requests to Lambda, lower cost than REST API |
| **Static Assets** | S3 + CloudFront | Serves JS/CSS/images efficiently with caching and CDN |
| **IaC/Deployment** | AWS SAM | AWS-native, simpler than Serverless Framework for SAM templates |
| **Linting** | ESLint + Prettier | Code consistency |

### Key Dependencies

```json
{
  "dependencies": {
    "react": "^18.3.0",
    "react-dom": "^18.3.0"
  },
  "devDependencies": {
    "@types/react": "^18.3.0",
    "@types/react-dom": "^18.3.0",
    "typescript": "^5.5.0",
    "vite": "^5.4.0",
    "@vitejs/plugin-react": "^4.3.0",
    "vitest": "^2.0.0",
    "@testing-library/react": "^16.0.0",
    "serverless-http": "^3.2.0",
    "express": "^4.21.0",
    "eslint": "^9.0.0",
    "prettier": "^3.3.0"
  }
}
```

---

## 3. Project Structure

```
sudoku-nhs/
├── public/
│   ├── favicon.ico
│   └── nhs-logo.svg
├── src/
│   ├── assets/
│   │   └── images/
│   ├── components/
│   │   ├── App/
│   │   │   ├── App.tsx
│   │   │   ├── App.module.css
│   │   │   └── App.test.tsx
│   │   ├── Board/
│   │   │   ├── Board.tsx
│   │   │   ├── Board.module.css
│   │   │   └── Board.test.tsx
│   │   ├── Cell/
│   │   │   ├── Cell.tsx
│   │   │   ├── Cell.module.css
│   │   │   └── Cell.test.tsx
│   │   ├── NumberPad/
│   │   │   ├── NumberPad.tsx
│   │   │   ├── NumberPad.module.css
│   │   │   └── NumberPad.test.tsx
│   │   ├── GameControls/
│   │   │   ├── GameControls.tsx
│   │   │   ├── GameControls.module.css
│   │   │   └── GameControls.test.tsx
│   │   ├── Timer/
│   │   │   ├── Timer.tsx
│   │   │   ├── Timer.module.css
│   │   │   └── Timer.test.tsx
│   │   ├── DifficultySelector/
│   │   │   ├── DifficultySelector.tsx
│   │   │   ├── DifficultySelector.module.css
│   │   │   └── DifficultySelector.test.tsx
│   │   ├── Header/
│   │   │   ├── Header.tsx
│   │   │   ├── Header.module.css
│   │   │   └── Header.test.tsx
│   │   ├── Footer/
│   │   │   ├── Footer.tsx
│   │   │   ├── Footer.module.css
│   │   │   └── Footer.test.tsx
│   │   └── Modal/
│   │       ├── Modal.tsx
│   │       ├── Modal.module.css
│   │       └── Modal.test.tsx
│   ├── context/
│   │   └── GameContext.tsx
│   ├── hooks/
│   │   ├── useGame.ts
│   │   ├── useTimer.ts
│   │   └── useKeyboard.ts
│   ├── logic/
│   │   ├── generator.ts
│   │   ├── solver.ts
│   │   ├── validator.ts
│   │   └── types.ts
│   ├── styles/
│   │   ├── nhs-tokens.css
│   │   ├── nhs-typography.css
│   │   ├── nhs-reset.css
│   │   └── global.css
│   ├── utils/
│   │   └── helpers.ts
│   ├── main.tsx
│   └── vite-env.d.ts
├── server/
│   └── lambda.ts
├── template.yaml
├── samconfig.toml
├── vite.config.ts
├── tsconfig.json
├── tsconfig.node.json
├── package.json
├── .eslintrc.cjs
├── .prettierrc
├── .gitignore
├── ARCHITECTURE.md
└── README.md
```

### Directory Responsibilities

| Directory | Purpose |
|-----------|---------|
| `src/components/` | All React components, each in its own folder with styles and tests |
| `src/context/` | React Context providers for game state |
| `src/hooks/` | Custom hooks for game logic, timer, keyboard input |
| `src/logic/` | Pure TypeScript modules for puzzle generation, solving, and validation |
| `src/styles/` | Global CSS, NHS design tokens, typography, and reset styles |
| `src/utils/` | General helper functions |
| `server/` | Lambda handler that serves the built React SPA |
| `public/` | Static assets copied directly to build output |

---

## 4. AWS Lambda Hosting Strategy

### Recommended Architecture: Hybrid Approach

The recommended approach splits concerns between Lambda and S3/CloudFront:

- **S3 + CloudFront** serves all static assets - JS bundles, CSS, images, fonts
- **Lambda + API Gateway** serves the `index.html` shell and handles any future API routes

This gives us CDN-cached static assets with Lambda only handling the lightweight HTML response and potential API endpoints.

### Architecture Diagram

```mermaid
flowchart TB
    User[User Browser] --> CF[CloudFront Distribution]
    CF --> |/assets/*| S3[S3 Bucket - Static Assets]
    CF --> |/* catch-all| APIGW[API Gateway HTTP API]
    APIGW --> Lambda[Lambda Function - Node.js 20.x]
    Lambda --> |serves| HTML[index.html - React SPA shell]

    subgraph AWS Cloud
        CF
        S3
        APIGW
        Lambda
    end

    style User fill:#005eb8,color:#fff
    style CF fill:#f0f4f5,color:#212b32
    style S3 fill:#f0f4f5,color:#212b32
    style APIGW fill:#f0f4f5,color:#212b32
    style Lambda fill:#005eb8,color:#fff
    style HTML fill:#fff,color:#212b32
```

### Lambda Handler

The Lambda function uses `serverless-http` to wrap a minimal Express server that serves the built React app:

```typescript
// server/lambda.ts
import serverless from 'serverless-http';
import express from 'express';
import path from 'path';

const app = express();

// Serve static files from the Vite build output
app.use(express.static(path.join(__dirname, '../dist')));

// SPA fallback: all routes serve index.html
app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, '../dist/index.html'));
});

export const handler = serverless(app);
```

### SAM Template Overview

The `template.yaml` defines:

- **Lambda Function** - Node.js 20.x runtime, 256MB memory, 10s timeout
- **HTTP API Gateway** - catch-all route `/{proxy+}` pointing to Lambda
- **S3 Bucket** - for static asset hosting
- **CloudFront Distribution** - CDN with two origins: S3 for assets, API Gateway for HTML

### Alternative: Lambda-Only Approach

For simplicity during initial development, we can serve everything from Lambda:

- All static assets bundled with the Lambda deployment package
- Simpler setup, single deployment target
- Trade-off: no CDN caching, higher Lambda invocation costs
- Suitable for development/staging, migrate to hybrid for production

### API Gateway Configuration

| Route | Target | Purpose |
|-------|--------|---------|
| `GET /{proxy+}` | Lambda | Catch-all for SPA routing |
| `GET /` | Lambda | Root path |

Using HTTP API type rather than REST API for lower cost and simpler configuration.

---

## 5. NHS Design System Integration

### Approach

We will **not** import the full NHS Frontend package as a dependency. Instead, we extract the relevant design tokens - colours, typography, spacing - into CSS custom properties and apply NHS component patterns manually. This keeps the bundle small and avoids unused NHS component code.

Reference: [NHS Design System](https://service-manual.nhs.uk/design-system)

### NHS Colour Tokens

Defined in [`src/styles/nhs-tokens.css`](src/styles/nhs-tokens.css):

```css
:root {
  /* Primary colours */
  --nhs-blue: #005eb8;
  --nhs-white: #ffffff;
  --nhs-black: #212b32;

  /* Secondary colours */
  --nhs-pale-grey: #f0f4f5;
  --nhs-grey-1: #4c6272;
  --nhs-grey-2: #768692;
  --nhs-grey-3: #aeb7bd;
  --nhs-grey-4: #d8dde0;
  --nhs-grey-5: #f0f4f5;

  /* Interaction colours */
  --nhs-dark-blue: #003087;
  --nhs-bright-blue: #0072ce;
  --nhs-light-blue: #41b6e6;
  --nhs-aqua-green: #00a499;

  /* Signalling colours */
  --nhs-green: #007f3b;
  --nhs-light-green: #78be20;
  --nhs-warm-yellow: #ffb81c;
  --nhs-orange: #ed8b00;
  --nhs-red: #da291c;
  --nhs-dark-pink: #7c2855;

  /* Focus state */
  --nhs-focus-colour: #ffeb3b;
  --nhs-focus-text-colour: #212b32;

  /* Link colours */
  --nhs-link-colour: #005eb8;
  --nhs-link-hover-colour: #7c2855;
  --nhs-link-visited-colour: #330072;
  --nhs-link-active-colour: #002f5c;

  /* Spacing scale - NHS uses 8px base unit */
  --nhs-space-1: 4px;
  --nhs-space-2: 8px;
  --nhs-space-3: 16px;
  --nhs-space-4: 24px;
  --nhs-space-5: 32px;
  --nhs-space-6: 40px;
  --nhs-space-7: 48px;
  --nhs-space-8: 56px;
  --nhs-space-9: 64px;

  /* Border radius */
  --nhs-border-radius: 4px;

  /* Box shadow */
  --nhs-box-shadow: 0 4px 0 #212b32;
}
```

### NHS Typography

Defined in [`src/styles/nhs-typography.css`](src/styles/nhs-typography.css):

```css
/* NHS uses Frutiger with Arial as fallback */
:root {
  --nhs-font-primary: "Frutiger W01", Arial, sans-serif;
  --nhs-font-size-base: 16px;
  --nhs-line-height-base: 1.5;
}

body {
  font-family: var(--nhs-font-primary);
  font-size: var(--nhs-font-size-base);
  line-height: var(--nhs-line-height-base);
  color: var(--nhs-black);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* NHS heading scale */
h1, .nhs-heading-xl {
  font-size: 32px;
  line-height: 1.16667;
  font-weight: 700;
  margin-top: 0;
  margin-bottom: var(--nhs-space-4);
}

h2, .nhs-heading-l {
  font-size: 24px;
  line-height: 1.33333;
  font-weight: 700;
  margin-top: 0;
  margin-bottom: var(--nhs-space-3);
}

h3, .nhs-heading-m {
  font-size: 20px;
  line-height: 1.4;
  font-weight: 700;
  margin-top: 0;
  margin-bottom: var(--nhs-space-2);
}

/* Responsive heading sizes at tablet breakpoint */
@media (min-width: 40.0625em) {
  h1, .nhs-heading-xl {
    font-size: 48px;
    line-height: 1.16667;
  }
  h2, .nhs-heading-l {
    font-size: 32px;
    line-height: 1.25;
  }
  h3, .nhs-heading-m {
    font-size: 24px;
    line-height: 1.33333;
  }
}
```

### NHS Component Patterns Used

| NHS Pattern | Application in Sudoku App |
|-------------|--------------------------|
| **Header** | NHS-style blue header bar with logo and app title |
| **Footer** | Simple footer with NHS styling |
| **Button** | Primary green button for New Game, secondary for controls |
| **Card** | Game information panels |
| **Tag** | Difficulty level badges |
| **Radios** | Difficulty selection |
| **Warning callout** | Error highlighting, win notification |
| **Width container** | Constrains content to NHS max-width of 960px |
| **Focus states** | Yellow focus ring on all interactive elements for accessibility |

### Accessibility Requirements

Following NHS accessibility standards:

- All interactive elements must have visible focus states using `--nhs-focus-colour`
- Colour is never the sole means of conveying information
- Minimum contrast ratio 4.5:1 for text
- Keyboard navigable grid: arrow keys to move between cells, number keys to enter values
- Screen reader announcements for game events using ARIA live regions
- `prefers-reduced-motion` respected for any animations

---

## 6. Sudoku Game Architecture

### Core Types

Defined in [`src/logic/types.ts`](src/logic/types.ts):

```typescript
// A value 1-9 or null for empty cells
export type CellValue = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | null;

// 9x9 grid represented as a flat array of 81 cells
export type Grid = CellValue[];

// Difficulty determines how many cells are revealed
export type Difficulty = 'easy' | 'medium' | 'hard';

// Each cell has metadata beyond just its value
export interface CellData {
  value: CellValue;
  isGiven: boolean;       // true if part of the initial puzzle
  notes: Set<number>;     // pencil marks 1-9
  isError: boolean;       // true if conflicts with another cell
  row: number;
  col: number;
  box: number;            // 0-8, which 3x3 box
}

export interface GameState {
  puzzle: CellData[];       // current state of the board
  solution: Grid;           // the complete solution
  difficulty: Difficulty;
  selectedCell: number | null; // index 0-80
  isComplete: boolean;
  isPaused: boolean;
  moveHistory: Move[];      // for undo functionality
  elapsedSeconds: number;
  hintsUsed: number;
}

export interface Move {
  cellIndex: number;
  previousValue: CellValue;
  newValue: CellValue;
}
```

### Puzzle Generation

Implemented in [`src/logic/generator.ts`](src/logic/generator.ts):

**Algorithm:**

1. **Generate a complete valid solution** using a backtracking algorithm with randomisation
2. **Remove cells** according to difficulty level while ensuring the puzzle has a unique solution
3. **Validate uniqueness** by running the solver - if multiple solutions exist, restore the last removed cell

**Difficulty Levels:**

| Difficulty | Cells Revealed | Cells to Solve |
|-----------|---------------|----------------|
| Easy | 38-45 | 36-43 |
| Medium | 30-37 | 44-51 |
| Hard | 22-29 | 52-59 |

### Puzzle Generation Flow

```mermaid
flowchart TD
    A[Start] --> B[Generate complete valid 9x9 grid]
    B --> C[Shuffle removal order of all 81 cells]
    C --> D[Remove next cell from grid]
    D --> E{Run solver: unique solution?}
    E --> |Yes| F{Target cells removed?}
    E --> |No| G[Restore cell]
    G --> D
    F --> |No| D
    F --> |Yes| H[Return puzzle + solution]

    style A fill:#005eb8,color:#fff
    style H fill:#007f3b,color:#fff
```

### Solver

Implemented in [`src/logic/solver.ts`](src/logic/solver.ts):

- **Backtracking solver** with constraint propagation
- Returns solution count up to 2 to check for uniqueness: if count > 1, puzzle is not unique
- Used both for generation validation and in-game hint functionality

### Validation

Implemented in [`src/logic/validator.ts`](src/logic/validator.ts):

- **Real-time validation:** Check if a placed number conflicts with the same row, column, or 3x3 box
- **Completion check:** Verify all 81 cells are filled and no conflicts exist
- **Error highlighting:** Mark conflicting cells for visual feedback
- Validation runs on each cell change, not just on submit

### Game Logic Flow

```mermaid
stateDiagram-v2
    [*] --> SelectDifficulty
    SelectDifficulty --> Playing: Generate Puzzle
    Playing --> Playing: Place Number
    Playing --> Playing: Remove Number
    Playing --> Playing: Toggle Note
    Playing --> Playing: Undo Move
    Playing --> Playing: Use Hint
    Playing --> Paused: Pause
    Paused --> Playing: Resume
    Playing --> Complete: All cells correct
    Complete --> SelectDifficulty: New Game
```

---

## 7. Component Hierarchy

### Component Tree Diagram

```mermaid
flowchart TD
    App[App] --> Header[Header]
    App --> GameProvider[GameProvider - Context]
    App --> Footer[Footer]

    GameProvider --> DifficultySelector[DifficultySelector]
    GameProvider --> GameArea[Game Area Layout]
    GameProvider --> Modal[Modal - Win/Pause]

    GameArea --> BoardSection[Board Section]
    GameArea --> ControlsSection[Controls Section]

    BoardSection --> Board[Board]
    Board --> Cell[Cell x81]

    ControlsSection --> Timer[Timer]
    ControlsSection --> GameControls[GameControls]
    ControlsSection --> NumberPad[NumberPad]

    style App fill:#005eb8,color:#fff
    style GameProvider fill:#003087,color:#fff
    style Board fill:#005eb8,color:#fff
    style Cell fill:#41b6e6,color:#212b32
```

### Component Details

#### [`App`](src/components/App/App.tsx)

- Root component
- Renders Header, GameProvider, Footer
- Handles top-level layout with NHS width container pattern

#### [`Header`](src/components/Header/Header.tsx)

- NHS-style blue header bar
- Contains NHS logo, app title
- Responsive: collapses on mobile

#### [`Footer`](src/components/Footer/Footer.tsx)

- NHS-style footer
- Copyright, version info

#### [`GameProvider`](src/context/GameContext.tsx)

- React Context provider wrapping game-related components
- Manages `GameState` via `useReducer`
- Exposes game actions: `placeNumber`, `removeNumber`, `toggleNote`, `undo`, `newGame`, `getHint`, `togglePause`

#### [`DifficultySelector`](src/components/DifficultySelector/DifficultySelector.tsx)

- NHS-style radio buttons or tag-style selector
- Three options: Easy, Medium, Hard
- Triggers puzzle generation on change

#### [`Board`](src/components/Board/Board.tsx)

- Renders 9x9 grid of Cell components
- Handles keyboard navigation between cells using arrow keys
- CSS Grid layout with NHS-styled borders and box separators
- Responsive: scales to fit viewport on mobile

#### [`Cell`](src/components/Cell/Cell.tsx)

- Individual Sudoku cell
- Displays: value, pencil notes, or empty state
- Visual states: given/fixed, user-entered, selected, highlighted same-number, error, same-row/col/box highlight
- Accessible: focusable, ARIA labels for screen readers

#### [`NumberPad`](src/components/NumberPad/NumberPad.tsx)

- Grid of buttons 1-9 plus erase
- NHS-style buttons: primary colour, accessible sizing
- Shows count of remaining instances for each number
- Essential for mobile input where keyboard is not available

#### [`GameControls`](src/components/GameControls/GameControls.tsx)

- Action buttons: New Game, Undo, Hint, Notes Toggle, Pause
- NHS button styling: green primary, white secondary
- Responsive layout: horizontal on desktop, wrapping on mobile

#### [`Timer`](src/components/Timer/Timer.tsx)

- Displays elapsed time in MM:SS format
- Pauses when game is paused
- Resets on new game

#### [`Modal`](src/components/Modal/Modal.tsx)

- Overlay modal for win celebration and pause screen
- NHS card-style design
- Traps focus for accessibility

---

## 8. State Management

### Approach: React Context + useReducer

Game state is managed via a single `GameContext` using `useReducer` for predictable state transitions. No external state library is needed for this scope.

### State Shape

See `GameState` interface in [Section 6 Core Types](#core-types).

### Actions/Reducer

```typescript
type GameAction =
  | { type: 'NEW_GAME'; difficulty: Difficulty }
  | { type: 'SELECT_CELL'; index: number }
  | { type: 'PLACE_NUMBER'; value: CellValue }
  | { type: 'REMOVE_NUMBER' }
  | { type: 'TOGGLE_NOTE'; value: number }
  | { type: 'UNDO' }
  | { type: 'HINT' }
  | { type: 'TOGGLE_PAUSE' }
  | { type: 'TICK' };  // timer increment
```

### Context Data Flow

```mermaid
flowchart LR
    Action[User Action] --> Dispatch[dispatch - GameAction]
    Dispatch --> Reducer[gameReducer]
    Reducer --> State[GameState]
    State --> Components[React Components re-render]
    Components --> Action

    style Action fill:#005eb8,color:#fff
    style State fill:#007f3b,color:#fff
```

### Custom Hooks

| Hook | Purpose |
|------|---------|
| [`useGame`](src/hooks/useGame.ts) | Accesses GameContext; returns state and action dispatchers |
| [`useTimer`](src/hooks/useTimer.ts) | Manages the game timer interval; dispatches TICK actions |
| [`useKeyboard`](src/hooks/useKeyboard.ts) | Listens for keyboard events; maps arrow keys to cell navigation, number keys to cell input |

---

## 9. Build and Deployment Pipeline

### Local Development

```bash
npm install
npm run dev          # Vite dev server on localhost:5173
npm run test         # Vitest test runner
npm run lint         # ESLint
```

### Production Build

```bash
npm run build        # Vite builds to dist/
```

### AWS Deployment

```bash
sam build            # Builds Lambda function
sam deploy --guided  # Deploys stack to AWS
```

### SAM Template Structure

The `template.yaml` defines:

```yaml
Resources:
  # Lambda function serving the React SPA
  SudokuFunction:
    Type: AWS::Serverless::Function
    Properties:
      Handler: server/lambda.handler
      Runtime: nodejs20.x
      MemorySize: 256
      Timeout: 10
      Events:
        RootPath:
          Type: HttpApi
          Properties:
            Path: /
            Method: GET
        ProxyPath:
          Type: HttpApi
          Properties:
            Path: /{proxy+}
            Method: GET

  # S3 bucket for static assets
  AssetsBucket:
    Type: AWS::S3::Bucket

  # CloudFront distribution
  CDN:
    Type: AWS::CloudFront::Distribution
```

### Deployment Architecture

```mermaid
flowchart LR
    Dev[Developer] --> |git push| GH[GitHub]
    GH --> |trigger| Build[Build Step]
    Build --> |vite build| Dist[dist/ folder]
    Build --> |sam build| SAM[SAM Package]
    Dist --> S3[S3 Bucket]
    SAM --> Lambda[Lambda Deploy]
    S3 --> CF[CloudFront Invalidation]

    style Dev fill:#005eb8,color:#fff
    style Lambda fill:#007f3b,color:#fff
    style S3 fill:#007f3b,color:#fff
```

---

## 10. Incremental Development Plan

The project is designed to be built incrementally, frontend first:

### Phase 1: Frontend Foundation

- Set up Vite + React + TypeScript project
- Implement NHS design tokens and global styles
- Build Header and Footer components
- Build responsive layout shell

### Phase 2: Sudoku Core

- Implement puzzle generator in pure TypeScript
- Implement solver and validator
- Build Board and Cell components
- Build NumberPad component
- Integrate game state management with Context + useReducer

### Phase 3: Game Features

- Add keyboard navigation
- Add timer
- Add undo functionality
- Add pencil notes
- Add hint system
- Add difficulty selector
- Add win detection and modal

### Phase 4: Polish and Accessibility

- Full keyboard accessibility audit
- Screen reader testing
- Responsive testing across devices
- Error states and edge cases
- Performance optimisation for puzzle generation

### Phase 5: AWS Deployment

- Set up SAM template
- Create Lambda handler with serverless-http
- Configure S3 and CloudFront
- Deploy and test
- Set up CI/CD pipeline

---

## Appendix: NHS Colour Usage Map

| UI Element | Colour Token | Value |
|-----------|-------------|-------|
| Header background | `--nhs-blue` | #005eb8 |
| Page background | `--nhs-white` | #ffffff |
| Body text | `--nhs-black` | #212b32 |
| Grid lines - thin | `--nhs-grey-3` | #aeb7bd |
| Grid lines - thick/box borders | `--nhs-black` | #212b32 |
| Given/fixed cell text | `--nhs-black` | #212b32 |
| User-entered cell text | `--nhs-blue` | #005eb8 |
| Selected cell background | `--nhs-light-blue` at 20% opacity | #41b6e6 |
| Same-number highlight | `--nhs-pale-grey` | #f0f4f5 |
| Error cell background | `--nhs-red` at 15% opacity | #da291c |
| Primary button | `--nhs-green` | #007f3b |
| Focus ring | `--nhs-focus-colour` | #ffeb3b |
| Difficulty Easy tag | `--nhs-green` | #007f3b |
| Difficulty Medium tag | `--nhs-warm-yellow` | #ffb81c |
| Difficulty Hard tag | `--nhs-red` | #da291c |
