// ============================================
// AI PATHFINDING - A* ALGORITHM
// Suggests optimal path to food while avoiding obstacles
// ============================================

class AIPathfinding {
    constructor(gridSize) {
        this.gridSize = gridSize;
        this.enabled = false;
        this.currentPath = [];
    }

    toggle(enabled) {
        this.enabled = enabled;
        if (!enabled) {
            this.currentPath = [];
        }
    }

    // A* pathfinding algorithm
    findPath(snake, food) {
        if (!this.enabled) {
            this.currentPath = [];
            return null;
        }

        const start = snake.getHead();
        const goal = food.getPosition();

        // Initialize open and closed sets
        const openSet = [start];
        const closedSet = [];
        const cameFrom = new Map();
        const gScore = new Map();
        const fScore = new Map();

        gScore.set(this.posKey(start), 0);
        fScore.set(this.posKey(start), this.heuristic(start, goal));

        while (openSet.length > 0) {
            // Get node with lowest fScore
            let current = openSet.reduce((lowest, node) => {
                const currentF = fScore.get(this.posKey(node)) || Infinity;
                const lowestF = fScore.get(this.posKey(lowest)) || Infinity;
                return currentF < lowestF ? node : lowest;
            });

            // Check if we reached the goal
            if (current.x === goal.x && current.y === goal.y) {
                this.currentPath = this.reconstructPath(cameFrom, current);
                return this.currentPath;
            }

            // Move current from open to closed
            openSet.splice(openSet.indexOf(current), 1);
            closedSet.push(current);

            // Check all neighbors
            const neighbors = this.getNeighbors(current, snake);
            for (const neighbor of neighbors) {
                if (closedSet.some(n => n.x === neighbor.x && n.y === neighbor.y)) {
                    continue;
                }

                const tentativeGScore = (gScore.get(this.posKey(current)) || Infinity) + 1;

                if (!openSet.some(n => n.x === neighbor.x && n.y === neighbor.y)) {
                    openSet.push(neighbor);
                } else if (tentativeGScore >= (gScore.get(this.posKey(neighbor)) || Infinity)) {
                    continue;
                }

                cameFrom.set(this.posKey(neighbor), current);
                gScore.set(this.posKey(neighbor), tentativeGScore);
                fScore.set(this.posKey(neighbor), tentativeGScore + this.heuristic(neighbor, goal));
            }
        }

        // No path found
        this.currentPath = [];
        return null;
    }

    // Manhattan distance heuristic
    heuristic(pos1, pos2) {
        return Math.abs(pos1.x - pos2.x) + Math.abs(pos1.y - pos2.y);
    }

    // Get valid neighboring positions
    getNeighbors(pos, snake) {
        const neighbors = [];
        const directions = [
            { x: 0, y: -1 }, // Up
            { x: 1, y: 0 },  // Right
            { x: 0, y: 1 },  // Down
            { x: -1, y: 0 }  // Left
        ];

        for (const dir of directions) {
            const newPos = {
                x: pos.x + dir.x,
                y: pos.y + dir.y
            };

            // Check if position is valid
            if (this.isValidPosition(newPos, snake)) {
                neighbors.push(newPos);
            }
        }

        return neighbors;
    }

    // Check if position is valid (not wall or snake body)
    isValidPosition(pos, snake) {
        // Check walls
        if (pos.x < 0 || pos.x >= this.gridSize || pos.y < 0 || pos.y >= this.gridSize) {
            return false;
        }

        // Check snake body (except tail, which will move)
        const snakeBody = snake.getOccupiedPositions();
        for (let i = 0; i < snakeBody.length - 1; i++) {
            if (pos.x === snakeBody[i].x && pos.y === snakeBody[i].y) {
                return false;
            }
        }

        return true;
    }

    // Reconstruct path from cameFrom map
    reconstructPath(cameFrom, current) {
        const path = [current];
        while (cameFrom.has(this.posKey(current))) {
            current = cameFrom.get(this.posKey(current));
            path.unshift(current);
        }
        return path;
    }

    // Create unique key for position
    posKey(pos) {
        return `${pos.x},${pos.y}`;
    }

    // Get suggested next direction
    getSuggestedDirection(snake) {
        if (this.currentPath.length > 1) {
            const head = snake.getHead();
            const nextPos = this.currentPath[1];
            return {
                x: nextPos.x - head.x,
                y: nextPos.y - head.y
            };
        }
        return null;
    }

    // Render path overlay
    render(ctx, cellSize) {
        if (!this.enabled || this.currentPath.length === 0) {
            return;
        }

        ctx.save();
        ctx.strokeStyle = 'rgba(0, 255, 255, 0.5)';
        ctx.lineWidth = 3;
        ctx.setLineDash([5, 5]);

        ctx.beginPath();
        for (let i = 0; i < this.currentPath.length; i++) {
            const pos = this.currentPath[i];
            const x = pos.x * cellSize + cellSize / 2;
            const y = pos.y * cellSize + cellSize / 2;

            if (i === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }
        ctx.stroke();

        // Draw dots at each path point
        ctx.fillStyle = 'rgba(0, 255, 255, 0.7)';
        for (const pos of this.currentPath) {
            const x = pos.x * cellSize + cellSize / 2;
            const y = pos.y * cellSize + cellSize / 2;
            ctx.beginPath();
            ctx.arc(x, y, 3, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.restore();
    }

    // Log AI decision
    logDecision(message) {
        const aiLog = document.getElementById('aiLog');
        if (aiLog) {
            const entry = document.createElement('p');
            entry.className = 'log-entry';
            entry.textContent = `[KIRO PATHFINDING] ${message}`;
            aiLog.appendChild(entry);
            aiLog.scrollTop = aiLog.scrollHeight;

            // Keep only last 20 entries
            while (aiLog.children.length > 20) {
                aiLog.removeChild(aiLog.firstChild);
            }
        }
    }
}
