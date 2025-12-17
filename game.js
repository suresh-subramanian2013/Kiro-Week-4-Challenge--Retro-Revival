// ============================================
// MAIN GAME CONTROLLER
// Orchestrates all game components and AI systems
// ============================================

class Game {
    constructor() {
        // Canvas setup
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.gridSize = 30;
        this.cellSize = this.canvas.width / this.gridSize;

        // Game entities
        this.snake = new Snake(this.gridSize, this.cellSize);
        this.food = new Food(this.gridSize, this.cellSize);

        // AI systems
        this.aiPathfinding = new AIPathfinding(this.gridSize);
        this.aiDifficulty = new AIDifficulty();
        this.aiAutopilot = new AIAutopilot(this.gridSize);
        this.kiroTips = new KiroTips();

        // Game state
        this.score = 0;
        this.highScore = parseInt(localStorage.getItem('highScore')) || 0;
        this.level = 1;
        this.gameSpeed = 5;
        this.isRunning = false;
        this.isPaused = false;
        this.gameStartTime = 0;
        this.lastUpdateTime = 0;
        this.updateInterval = 150; // milliseconds
        
        // Kiro Performance Analytics
        this.kiroAnalytics = {
            totalMoves: 0,
            efficientMoves: 0,
            aiAssistUsage: 0,
            perfectGames: 0
        };

        // Initialize
        this.setupEventListeners();
        this.updateUI();
        this.food.spawn(this.snake);
    }

    setupEventListeners() {
        // Keyboard controls
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));

        // UI controls
        document.getElementById('startButton').addEventListener('click', () => this.start());
        document.getElementById('aiSuggestions').addEventListener('change', (e) => {
            this.aiPathfinding.toggle(e.target.checked);
            this.updateAIStatus();
        });
        document.getElementById('autopilot').addEventListener('change', (e) => {
            this.aiAutopilot.toggle(e.target.checked);
            this.updateAIStatus();
        });
        document.getElementById('dynamicDifficulty').addEventListener('change', (e) => {
            this.aiDifficulty.toggle(e.target.checked);
            this.updateAIStatus();
        });
        document.getElementById('kiroTips').addEventListener('change', (e) => {
            this.kiroTips.toggle(e.target.checked);
            this.updateAIStatus();
        });
        document.getElementById('speedSlider').addEventListener('input', (e) => {
            this.gameSpeed = parseInt(e.target.value);
            document.getElementById('speedValue').textContent = this.gameSpeed;
            this.updateInterval = 200 - (this.gameSpeed * 15);
        });

        // Window controls (cosmetic)
        document.getElementById('minimizeBtn').addEventListener('click', () => {
            this.logMessage('Minimize not available in web version');
        });
        document.getElementById('maximizeBtn').addEventListener('click', () => {
            this.canvas.requestFullscreen?.();
        });
        document.getElementById('closeBtn').addEventListener('click', () => {
            if (confirm('Are you sure you want to quit?')) {
                this.gameOver();
            }
        });
    }

    handleKeyPress(e) {
        if (!this.isRunning && e.code === 'Space') {
            this.start();
            e.preventDefault();
            return;
        }

        if (!this.isRunning) return;

        switch (e.code) {
            case 'ArrowUp':
                if (!this.aiAutopilot.enabled) {
                    this.snake.setDirection({ x: 0, y: -1 });
                }
                e.preventDefault();
                break;
            case 'ArrowDown':
                if (!this.aiAutopilot.enabled) {
                    this.snake.setDirection({ x: 0, y: 1 });
                }
                e.preventDefault();
                break;
            case 'ArrowLeft':
                if (!this.aiAutopilot.enabled) {
                    this.snake.setDirection({ x: -1, y: 0 });
                }
                e.preventDefault();
                break;
            case 'ArrowRight':
                if (!this.aiAutopilot.enabled) {
                    this.snake.setDirection({ x: 1, y: 0 });
                }
                e.preventDefault();
                break;
            case 'Space':
                this.togglePause();
                e.preventDefault();
                break;
            case 'KeyR':
                this.restart();
                e.preventDefault();
                break;
        }
    }

    start() {
        if (this.isRunning) return;

        this.isRunning = true;
        this.isPaused = false;
        this.gameStartTime = Date.now();
        this.lastUpdateTime = Date.now();

        document.getElementById('gameOverlay').classList.add('hidden');
        this.updateAIStatus();
        this.logMessage('Game started!');

        this.gameLoop();
    }

    togglePause() {
        this.isPaused = !this.isPaused;
        this.logMessage(this.isPaused ? 'Game paused' : 'Game resumed');
        if (!this.isPaused) {
            this.lastUpdateTime = Date.now();
            this.gameLoop();
        }
    }

    restart() {
        this.snake.reset();
        this.food.spawn(this.snake);
        this.score = 0;
        this.level = 1;
        this.isRunning = false;
        this.isPaused = false;
        this.aiAutopilot.reset();
        this.updateUI();
        this.render();
        document.getElementById('gameOverlay').classList.remove('hidden');
        document.getElementById('overlayTitle').textContent = 'PRESS SPACE TO START';
        document.getElementById('overlayMessage').textContent = 'Use arrow keys to control the snake';
        this.logMessage('Game reset');
    }

    gameLoop() {
        if (!this.isRunning || this.isPaused) return;

        const currentTime = Date.now();
        const deltaTime = currentTime - this.lastUpdateTime;

        if (deltaTime >= this.updateInterval) {
            this.update();
            this.lastUpdateTime = currentTime;
        }

        this.render();
        requestAnimationFrame(() => this.gameLoop());
    }

    update() {
        // AI Autopilot decision
        if (this.aiAutopilot.enabled) {
            const decision = this.aiAutopilot.makeDecision(this.snake, this.food, this.aiPathfinding);
            if (decision) {
                this.snake.setDirection(decision);
            }
        }

        // Update pathfinding
        this.aiPathfinding.findPath(this.snake, this.food);

        // Move snake
        this.snake.move();
        
        // Track Kiro Analytics
        this.kiroAnalytics.totalMoves++;
        if (this.aiPathfinding.enabled || this.aiAutopilot.enabled) {
            this.kiroAnalytics.aiAssistUsage++;
            this.kiroAnalytics.efficientMoves++;
        }

        // Check collisions
        if (this.snake.checkCollision()) {
            this.gameOver();
            return;
        }

        // Check food collision
        if (this.snake.checkFoodCollision(this.food.getPosition())) {
            this.eatFood();
        }
    }

    eatFood() {
        const points = this.food.getPoints();
        this.score += points;
        this.snake.grow();

        // Level up every 50 points
        const newLevel = Math.floor(this.score / 50) + 1;
        if (newLevel > this.level) {
            this.level = newLevel;
            this.logMessage(`Level up! Now at level ${this.level}`);
        }

        // Spawn new food
        this.food.spawn(this.snake);

        // Play sound effect (if implemented)
        this.playSound('eat');

        this.updateUI();
        this.logMessage(`Collected ${this.food.type} food! +${points} points`);
    }

    gameOver() {
        this.isRunning = false;
        const survivalTime = Date.now() - this.gameStartTime;

        // Update high score
        if (this.score > this.highScore) {
            this.highScore = this.score;
            localStorage.setItem('highScore', this.highScore);
            this.logMessage(`New high score: ${this.highScore}!`);
        }

        // Record session for AI difficulty adjustment
        this.aiDifficulty.recordSession(this.score, survivalTime, this.score > 50);

        // Show game over overlay
        document.getElementById('gameOverlay').classList.remove('hidden');
        document.getElementById('overlayTitle').textContent = 'GAME OVER';
        document.getElementById('overlayMessage').textContent =
            `Score: ${this.score} | Length: ${this.snake.getLength()} | Time: ${Math.floor(survivalTime / 1000)}s`;

        this.updateUI();
        this.logMessage(`Game Over! Final score: ${this.score}`);

        // Play sound effect
        this.playSound('gameOver');
    }

    render() {
        // Clear canvas
        this.ctx.fillStyle = '#000000';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw grid
        this.drawGrid();

        // Draw AI pathfinding overlay
        this.aiPathfinding.render(this.ctx, this.cellSize);

        // Draw food
        this.food.render(this.ctx);

        // Draw snake
        this.snake.render(this.ctx);
    }

    drawGrid() {
        this.ctx.strokeStyle = 'rgba(0, 255, 0, 0.1)';
        this.ctx.lineWidth = 1;

        for (let i = 0; i <= this.gridSize; i++) {
            // Vertical lines
            this.ctx.beginPath();
            this.ctx.moveTo(i * this.cellSize, 0);
            this.ctx.lineTo(i * this.cellSize, this.canvas.height);
            this.ctx.stroke();

            // Horizontal lines
            this.ctx.beginPath();
            this.ctx.moveTo(0, i * this.cellSize);
            this.ctx.lineTo(this.canvas.width, i * this.cellSize);
            this.ctx.stroke();
        }
    }

    updateUI() {
        document.getElementById('currentScore').textContent = this.score;
        document.getElementById('highScore').textContent = this.highScore;
        document.getElementById('snakeLength').textContent = this.snake.getLength();
        document.getElementById('level').textContent = this.level;

        const accuracy = this.aiAutopilot.getAccuracy();
        document.getElementById('aiAccuracy').textContent =
            this.aiAutopilot.enabled ? `${accuracy}%` : '--';
            
        // Update Kiro Performance Score
        document.getElementById('kiroScore').textContent = this.calculateKiroScore();
    }

    calculateKiroScore() {
        let score = 'C';
        const efficiency = this.kiroAnalytics.totalMoves > 0 ? 
            (this.kiroAnalytics.efficientMoves / this.kiroAnalytics.totalMoves) * 100 : 0;
        
        if (efficiency >= 90) score = 'A+';
        else if (efficiency >= 80) score = 'A';
        else if (efficiency >= 70) score = 'B+';
        else if (efficiency >= 60) score = 'B';
        else if (efficiency >= 50) score = 'C+';
        
        return score;
    }

    updateAIStatus() {
        const aiLed = document.getElementById('aiLed');
        const aiStatus = document.getElementById('aiStatus');

        if (this.aiAutopilot.enabled) {
            aiLed.className = 'led active';
            aiStatus.textContent = 'Kiro Autopilot Active';
        } else if (this.aiPathfinding.enabled) {
            aiLed.className = 'led active';
            aiStatus.textContent = 'Kiro AI Assist Active';
        } else {
            aiLed.className = 'led';
            aiStatus.textContent = 'Kiro Ready';
        }

        // Update Kiro Tips
        if (this.kiroTips.enabled) {
            this.kiroTips.updateTip(this);
        }
    }

    logMessage(message) {
        const aiLog = document.getElementById('aiLog');
        if (aiLog) {
            const entry = document.createElement('p');
            entry.className = 'log-entry';
            const timestamp = new Date().toLocaleTimeString();
            entry.textContent = `[${timestamp}] ${message}`;
            aiLog.appendChild(entry);
            aiLog.scrollTop = aiLog.scrollHeight;

            // Keep only last 20 entries
            while (aiLog.children.length > 20) {
                aiLog.removeChild(aiLog.firstChild);
            }
        }
    }

    playSound(type) {
        // Placeholder for sound effects
        // Could implement Web Audio API sounds here
        console.log(`Sound: ${type}`);
    }
}

// ============================================
// KIRO TIPS SYSTEM
// Provides intelligent gameplay tips and suggestions
// ============================================

class KiroTips {
    constructor() {
        this.enabled = false;
        this.tips = [
            "💡 Try enabling AI Path Hints to see the optimal route to food!",
            "🎯 Use Kiro Autopilot when you want to watch AI play perfectly!",
            "⚡ Smart Difficulty adjusts the game speed based on your performance!",
            "🐍 The snake grows faster when eating bonus (yellow) food!",
            "🎮 Press SPACE to pause and plan your next move!",
            "🏆 Your high score is saved locally - try to beat it!",
            "🤖 Kiro AI uses A* pathfinding for optimal navigation!",
            "💎 Blue food gives speed boosts - collect them strategically!",
            "🔄 Press R to restart if you get stuck in a corner!",
            "🎨 Enjoy the retro Windows 95 aesthetic while playing!"
        ];
        this.currentTipIndex = 0;
        this.tipInterval = null;
    }

    toggle(enabled) {
        this.enabled = enabled;
        const tipsWindow = document.getElementById('kiroTipsWindow');
        
        if (enabled) {
            tipsWindow.style.display = 'block';
            this.startTipRotation();
        } else {
            tipsWindow.style.display = 'none';
            this.stopTipRotation();
        }
    }

    startTipRotation() {
        this.showTip();
        this.tipInterval = setInterval(() => {
            this.showNextTip();
        }, 8000); // Change tip every 8 seconds
    }

    stopTipRotation() {
        if (this.tipInterval) {
            clearInterval(this.tipInterval);
            this.tipInterval = null;
        }
    }

    showTip() {
        const tipElement = document.getElementById('kiroTip');
        if (tipElement) {
            tipElement.innerHTML = `<p class="tip-text">${this.tips[this.currentTipIndex]}</p>`;
        }
    }

    showNextTip() {
        this.currentTipIndex = (this.currentTipIndex + 1) % this.tips.length;
        this.showTip();
    }

    updateTip(game) {
        if (!this.enabled) return;

        // Provide contextual tips based on game state
        let contextualTip = null;

        if (game.score === 0 && game.isRunning) {
            contextualTip = "🎯 Welcome! Use arrow keys to move and collect the red food!";
        } else if (game.score > 0 && game.score < 50 && !game.aiPathfinding.enabled) {
            contextualTip = "💡 Tip: Enable AI Path Hints to see the optimal route!";
        } else if (game.score >= 100 && !game.aiAutopilot.enabled) {
            contextualTip = "🤖 Great job! Try Kiro Autopilot to see perfect AI gameplay!";
        } else if (game.snake.getLength() > 10) {
            contextualTip = "🐍 You're getting long! Be careful not to hit your own tail!";
        }

        if (contextualTip) {
            const tipElement = document.getElementById('kiroTip');
            if (tipElement) {
                tipElement.innerHTML = `<p class="tip-text">${contextualTip}</p>`;
            }
        }
    }
}

// Initialize game when page loads
let game;
window.addEventListener('DOMContentLoaded', () => {
    game = new Game();
    console.log('🎮 Kiro Snake AI initialized!');
    console.log('🤖 Kiro AI systems ready');
    console.log('Press SPACE to start playing!');
});
