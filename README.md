# 🎮 Kiro Snake AI - Retro Revival Edition

[![Powered by Kiro](https://img.shields.io/badge/Powered%20by-Kiro%20AI-blue)](https://kiro.ai)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Retro Revival](https://img.shields.io/badge/Edition-Retro%20Revival-green)](https://github.com)

> **Kiro Snake AI**: Classic Snake game enhanced with modern AI features including A* pathfinding, dynamic difficulty adjustment, and intelligent autopilot. Developed with Kiro AI Assistant.

![Game Screenshot](assets/screenshot.png)

## 🌟 Features

### Classic Gameplay
- ✅ Smooth snake movement with arrow key controls
- ✅ Multiple food types (normal, bonus, speed boost)
- ✅ Score tracking and high score persistence
- ✅ Progressive difficulty levels
- ✅ Retro Windows 95-style UI with CRT effects

### 🤖 Kiro AI Enhancements

#### 1. **Kiro Pathfinding (A* Algorithm)**
- Real-time path calculation to food
- Visual overlay showing suggested route
- Obstacle avoidance logic
- Toggle on/off during gameplay

#### 2. **Dynamic Difficulty Adjustment**
- Analyzes player performance metrics
- Automatically adjusts game speed
- Tracks success rate and survival time
- Provides personalized challenge level

#### 3. **Kiro Autopilot Mode**
- Full autonomous gameplay
- Intelligent decision-making system
- Safety checks and emergency maneuvers
- Performance accuracy tracking

#### 4. **Kiro Tips System**
- Context-aware gameplay suggestions
- Dynamic tip rotation every 8 seconds
- Game state analysis for relevant advice
- Toggle on/off for distraction-free play

#### 5. **Kiro Performance Analytics**
- Real-time efficiency scoring (A+ to C)
- Move efficiency tracking
- AI assistance usage statistics
- Performance improvement insights

## 🚀 Quick Start

### Prerequisites
- Modern web browser (Chrome, Firefox, Edge, Safari)
- Node.js (optional, for local server)

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd retro-snake-ai
```

2. **Install dependencies** (optional)
```bash
npm install
```

3. **Run the game**

**Option A: Using npm**
```bash
npm start
```
This will start a local server at `http://localhost:8080` and open the game in your browser.

**Option B: Direct file access**
Simply open `index.html` in your web browser.

**Option C: Using Python**
```bash
# Python 3
python -m http.server 8080

# Python 2
python -m SimpleHTTPServer 8080
```

Then navigate to `http://localhost:8080`

## 🎮 How to Play

### Controls
- **Arrow Keys** (↑ ↓ ← →): Move the snake
- **SPACE**: Pause/Resume game
- **R**: Restart game

### Kiro AI Features
- **AI Path Hints**: Toggle to see the optimal path to food
- **Kiro Autopilot**: Let the AI play for you with perfect accuracy
- **Smart Difficulty**: Automatically adjusts challenge based on your skill
- **Kiro Tips**: Get intelligent gameplay suggestions and tips
- **Performance Analytics**: Track your efficiency with Kiro scoring system

### Game Objective
- Eat food to grow longer and increase your score
- Avoid hitting walls or your own body
- Try to beat your high score!

## 🏗️ Project Structure

```
retro-snake-ai/
├── .kiro/                  # Kiro AI documentation (REQUIRED for submission)
│   ├── prompts.md         # All Kiro prompts used
│   └── generated-code.md  # Kiro-generated code examples
├── assets/                # Game assets
│   └── sounds/           # Sound effects (optional)
├── index.html            # Main HTML file
├── styles.css            # Retro styling with CRT effects
├── game.js               # Main game controller
├── snake.js              # Snake entity class
├── food.js               # Food system
├── ai-pathfinding.js     # A* pathfinding algorithm
├── ai-difficulty.js      # Dynamic difficulty adjustment
├── ai-autopilot.js       # AI autopilot system
├── package.json          # Project metadata
├── README.md             # This file
├── BLOG_OUTLINE.md       # Blog post structure for AWS Builder Center
└── .gitignore           # Git ignore (.kiro is NOT ignored!)
```

## 🤖 Kiro AI Integration

This project was built with extensive use of **Kiro AI** for:

### Code Generation
- Initial game architecture and class structure
- AI algorithm implementations (A*, pathfinding)
- Complex game logic and state management

### Debugging & Optimization
- Performance optimization suggestions
- Bug fixes and edge case handling
- Code refactoring for maintainability

### Design Decisions
- UI/UX layout and styling
- AI feature integration strategy
- Game balance and difficulty tuning

**See `.kiro/` folder for detailed documentation of all Kiro interactions.**

## 🧠 AI Technical Details

### A* Pathfinding Algorithm
- **Purpose**: Suggests optimal path from snake head to food
- **Implementation**: Classic A* with Manhattan distance heuristic
- **Optimization**: Considers snake body as obstacles
- **Visualization**: Real-time path overlay on game canvas

### Dynamic Difficulty System
- **Metrics Tracked**: Average score, survival time, success rate
- **Adjustment Logic**: Q-learning inspired adaptation
- **Range**: 50% to 200% of base difficulty
- **Update Frequency**: After each game session

### Autopilot AI
- **Decision Making**: Combines pathfinding with safety checks
- **Fallback Strategy**: Emergency maneuvers when no safe path exists
- **Space Calculation**: Flood-fill algorithm to avoid traps
- **Accuracy Tracking**: Real-time performance metrics

## 📊 Performance Metrics

The game tracks and displays:
- Current score and high score
- Snake length
- Current level
- AI accuracy percentage (when autopilot is active)
- Difficulty level (Easy/Normal/Medium/Hard/Expert)

## 🎨 Design Philosophy

### Retro Aesthetic
- Windows 95-inspired UI elements
- CRT screen flicker effect
- Pixel-perfect graphics
- Retro color palette (teal, silver, neon green)

### Modern Enhancements
- Smooth animations and transitions
- Glassmorphism effects
- Responsive design
- Accessibility features

## 🚢 Deployment

### GitHub Pages
1. Push code to GitHub repository
2. Go to Settings > Pages
3. Select main branch as source
4. Game will be available at `https://yourusername.github.io/retro-snake-ai`

### Netlify
1. Connect your GitHub repository
2. Build command: (leave empty)
3. Publish directory: `/`
4. Deploy!

### Vercel
```bash
npm install -g vercel
vercel
```

## 📝 Blog Post

A detailed technical blog post for AWS Builder Center is available in `BLOG_OUTLINE.md`, covering:
- Problem statement and solution approach
- AI implementation details
- Kiro's role in development
- Key learnings and takeaways
- Screenshots and code examples

## 🏆 AI for Bharat Submission Checklist

- ✅ Public GitHub repository
- ✅ `.kiro/` folder included (NOT in .gitignore)
- ✅ Complete working code
- ✅ Comprehensive README
- ✅ Technical blog post outline
- ✅ AI features clearly demonstrated
- ✅ Kiro usage documented

## 🛠️ Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **AI/ML**: Custom algorithms (A*, Q-learning concepts)
- **Graphics**: HTML5 Canvas API
- **Storage**: LocalStorage for high scores
- **Development**: Kiro AI assistance

## 📄 License

MIT License - feel free to use this project for learning and inspiration!

## 🙏 Acknowledgments

- **AI for Bharat** for organizing the Retro Revival workshop
- **Kiro AI** for development assistance and code generation
- Classic Snake game creators for the timeless gameplay concept

## 📧 Contact

Built with ❤️ for AI for Bharat Week 4 - Retro Revival

---

**⭐ If you found this project helpful, please star the repository!**
