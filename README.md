# 🎲 Dice Game - Casino Test Task

A modern dice betting game built with Next.js, React, TypeScript, and Material-UI. Players can bet on "Roll Under" or "Roll Over" a specified number with results ranging from 0 to 100.

## 🚀 Features

- **Interactive Dice Game**: Bet on roll under/over with customizable target numbers
- **Smooth Animations**: Beautiful 4-second dice rolling animation with particles
- **Real-time Statistics**: Live win chance calculation and payout display
- **Game History**: Track your betting history and results
- **Responsive Design**: Works perfectly on desktop and mobile devices
- **Sound Effects**: Audio feedback for wins and losses

## 🛠️ Tech Stack

- **Framework**: Next.js 15.5.3 with App Router
- **Language**: TypeScript
- **UI Library**: Material-UI (MUI) v7
- **State Management**: Zustand with Immer
- **Animations**: Framer Motion
- **Styling**: MUI components with custom CSS reset
- **Mock API**: Faker.js for realistic data simulation

## 📁 Project Structure

```
src/
├── api/mocks/dice/          # Mock API implementation
│   ├── dice.ts              # API endpoints
│   └── dice.types.ts        # API types
├── app/(routes)/dice/       # Game pages and components
│   ├── components/
│   │   ├── BetControls/     # Betting input controls
│   │   ├── GameBoard/       # Main game component
│   │   └── GameStats/       # Game statistics
│   ├── layout.tsx          # Game layout
│   └── page.tsx            # Game page
├── store/dice/              # Zustand store
│   ├── diceStore.ts         # Main store logic
│   └── DiceStore.types.ts    # Store types
├── types/dice/              # TypeScript definitions
│   └── dice.ts              # Game types
└── utils/                   # Utilities
    └── audio.ts             # Sound effects
```

## 🎮 Game Mechanics

### Betting System
- **Amount**: Set your bet amount (minimum 0.001)
- **Target**: Choose target number (1-99)
- **Mode**: Roll Under or Roll Over
- **Payout**: Calculated based on 98% RTP (Return to Player)

### Win Conditions
- **Roll Under**: Win if dice result < target number
- **Roll Over**: Win if dice result > target number

### Animation Features
- **4-second rolling animation** with smooth transitions
- **Particle effects** during dice roll
- **Color transitions** (green to orange and back)
- **3D rotation effects** with spring animations

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd test-game
```

2. **Install dependencies**
```bash
npm install
```

3. **Run the development server**
```bash
npm run dev
```

4. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 🎯 Game Controls

### Betting Controls
- **Amount Input**: Enter your bet amount
- **Quick Buttons**: 1/2, 2x, Max, and preset amounts
- **Target Slider**: Adjust target number (1-99)
- **Mode Toggle**: Switch between Roll Under/Over

### Game Interface
- **Dice Display**: Shows current roll result
- **Statistics Panel**: Win chance and payout information
- **History**: Recent game results
- **Balance**: Current available balance

## 🎨 Design Features

- **Dark Theme**: Modern casino-style dark interface
- **Semi-transparent Cards**: Glass-morphism effect with backdrop blur
- **Smooth Animations**: Framer Motion powered transitions
- **Responsive Layout**: Mobile-first design approach
- **Accessibility**: Full keyboard navigation support

## 🔧 Development

### Key Components

- **Game.tsx**: Main game component with dice animation
- **BetControls**: Betting input and quick action buttons
- **GameStats**: Statistics and history display
- **diceStore.ts**: Zustand store with game logic

### State Management

The game uses Zustand for state management with Immer for immutable updates:

```typescript
interface DiceStore {
  balance: number;
  amount: number;
  target: number;
  side: 'under' | 'over';
  rolling: boolean;
  lastRoll: number | null;
  history: DiceHistoryItem[];
  // ... actions
}
```

## 🎵 Audio System

Sound effects are implemented using Web Audio API:
- **Win Sound**: Played on successful bets
- **Lose Sound**: Played on losing bets
- **Automatic Playback**: Triggered by game state changes

## 📱 Responsive Design

- **Desktop**: Full layout with side-by-side controls
- **Mobile**: Stacked layout with optimized touch targets
- **Tablet**: Adaptive layout that works on all screen sizes

## 🧪 Testing

The game includes:
- **Mock API**: Simulates real server responses
- **Type Safety**: Full TypeScript coverage
- **Error Handling**: Graceful error states
- **Performance**: Optimized animations and rendering

## 📄 License

This project is created for a test assignment and is not intended for commercial use.

## 🤝 Contributing

This is a test project, but suggestions and improvements are welcome!

---

**Built with ❤️ using Next.js, TypeScript, and Material-UI**