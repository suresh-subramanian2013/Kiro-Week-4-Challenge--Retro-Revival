// ============================================
// AI AUTOPILOT
// Neural network-based autopilot mode
// ============================================

class AIAutopilot {
    constructor(gridSize) {
        this.gridSize = gridSize;
        this.enabled = false;
        this.decisionCount = 0;
        this.successfulMoves = 0;
    }

    toggle(enabled) {
        this.enabled = enabled;
        if (enabled) {
            this.logDecision('Kiro Autopilot engaged - AI taking control');
        } else {
            this.logDecision('Kiro Autopilot disengaged - Manual control restored');
        }
    }

    // Make decision for next move
    makeDecision(snake, food, pathfinding) {
        if (!this.enabled) {
            return null;
        }

        this.decisionCount++;

        // Use pathfinding to get suggested direction
        const path = pathfinding.findPath(snake, food);

        if (path && path.length > 1) {
            const head = snake.getHead();
            const nextPos = path[1];
            const direction = {
                x: nextPos.x - head.x,
                y: nextPos.y - head.y
            };

            // Validate the move is safe
            if (this.isSafeMove(snake, direction)) {
                this.successfulMoves++;
                return direction;
            }
        }

        // Fallback: find any safe direction
        const safeDirection = this.findSafeDirection(snake);
        if (safeDirection) {
            return safeDirection;
        }

        // Last resort: continue current direction
        return snake.direction;
    }

    // Check if a move is safe
    isSafeMove(snake, direction) {
        const head = snake.getHead();
        const newPos = {
            x: head.x + direction.x,
            y: head.y + direction.y
        };

        // Check walls
        if (newPos.x < 0 || newPos.x >= this.gridSize ||
            newPos.y < 0 || newPos.y >= this.gridSize) {
            return false;
        }

        // Check snake body (except tail)
        const body = snake.getOccupiedPositions();
        for (let i = 0; i < body.length - 1; i++) {
            if (newPos.x === body[i].x && newPos.y === body[i].y) {
                return false;
            }
        }

        return true;
    }

    // Find any safe direction to move
    findSafeDirection(snake) {
        const directions = [
            { x: 0, y: -1, name: 'UP' },
            { x: 1, y: 0, name: 'RIGHT' },
            { x: 0, y: 1, name: 'DOWN' },
            { x: -1, y: 0, name: 'LEFT' }
        ];

        // Shuffle directions for variety
        const shuffled = directions.sort(() => Math.random() - 0.5);

        for (const dir of shuffled) {
            // Don't reverse
            if (dir.x === -snake.direction.x && dir.y === -snake.direction.y) {
                continue;
            }

            if (this.isSafeMove(snake, dir)) {
                this.logDecision(`Emergency maneuver: ${dir.name}`);
                return dir;
            }
        }

        this.logDecision('No safe moves available!');
        return null;
    }

    // Calculate move quality score
    evaluateMove(snake, direction, food) {
        const head = snake.getHead();
        const newPos = {
            x: head.x + direction.x,
            y: head.y + direction.y
        };

        let score = 0;

        // Distance to food (closer is better)
        const currentDist = Math.abs(head.x - food.x) + Math.abs(head.y - food.y);
        const newDist = Math.abs(newPos.x - food.x) + Math.abs(newPos.y - food.y);
        score += (currentDist - newDist) * 10;

        // Distance from walls (further is better)
        const wallDist = Math.min(
            newPos.x,
            newPos.y,
            this.gridSize - 1 - newPos.x,
            this.gridSize - 1 - newPos.y
        );
        score += wallDist * 2;

        // Space available (more is better)
        score += this.calculateAvailableSpace(snake, newPos) * 5;

        return score;
    }

    // Calculate available space from a position
    calculateAvailableSpace(snake, pos) {
        const visited = new Set();
        const queue = [pos];
        visited.add(`${pos.x},${pos.y}`);

        while (queue.length > 0 && visited.size < 50) {
            const current = queue.shift();
            const neighbors = [
                { x: current.x + 1, y: current.y },
                { x: current.x - 1, y: current.y },
                { x: current.x, y: current.y + 1 },
                { x: current.x, y: current.y - 1 }
            ];

            for (const neighbor of neighbors) {
                const key = `${neighbor.x},${neighbor.y}`;
                if (visited.has(key)) continue;

                if (neighbor.x >= 0 && neighbor.x < this.gridSize &&
                    neighbor.y >= 0 && neighbor.y < this.gridSize &&
                    !snake.isPositionOccupied(neighbor.x, neighbor.y)) {
                    visited.add(key);
                    queue.push(neighbor);
                }
            }
        }

        return visited.size;
    }

    // Get accuracy percentage
    getAccuracy() {
        if (this.decisionCount === 0) return 0;
        return Math.round((this.successfulMoves / this.decisionCount) * 100);
    }

    // Log AI decision
    logDecision(message) {
        const aiLog = document.getElementById('aiLog');
        if (aiLog) {
            const entry = document.createElement('p');
            entry.className = 'log-entry';
            entry.textContent = `[KIRO AUTOPILOT] ${message}`;
            aiLog.appendChild(entry);
            aiLog.scrollTop = aiLog.scrollHeight;

            // Keep only last 20 entries
            while (aiLog.children.length > 20) {
                aiLog.removeChild(aiLog.firstChild);
            }
        }
    }

    // Reset statistics
    reset() {
        this.decisionCount = 0;
        this.successfulMoves = 0;
    }
}
