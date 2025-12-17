// ============================================
// SNAKE CLASS
// Handles snake entity, movement, and rendering
// ============================================

class Snake {
    constructor(gridSize, cellSize) {
        this.gridSize = gridSize;
        this.cellSize = cellSize;
        this.reset();
    }

    reset() {
        // Start in the middle of the grid
        const startX = Math.floor(this.gridSize / 2);
        const startY = Math.floor(this.gridSize / 2);
        
        this.body = [
            { x: startX, y: startY },
            { x: startX - 1, y: startY },
            { x: startX - 2, y: startY }
        ];
        
        this.direction = { x: 1, y: 0 }; // Moving right
        this.nextDirection = { x: 1, y: 0 };
        this.growing = false;
    }

    getHead() {
        return this.body[0];
    }

    setDirection(newDirection) {
        // Prevent reversing into itself
        if (newDirection.x === -this.direction.x && newDirection.y === -this.direction.y) {
            return;
        }
        this.nextDirection = newDirection;
    }

    move() {
        // Update direction
        this.direction = this.nextDirection;

        // Calculate new head position
        const head = this.getHead();
        const newHead = {
            x: head.x + this.direction.x,
            y: head.y + this.direction.y
        };

        // Add new head
        this.body.unshift(newHead);

        // Remove tail if not growing
        if (!this.growing) {
            this.body.pop();
        } else {
            this.growing = false;
        }
    }

    grow() {
        this.growing = true;
    }

    checkCollision() {
        const head = this.getHead();

        // Wall collision
        if (head.x < 0 || head.x >= this.gridSize || 
            head.y < 0 || head.y >= this.gridSize) {
            return true;
        }

        // Self collision
        for (let i = 1; i < this.body.length; i++) {
            if (head.x === this.body[i].x && head.y === this.body[i].y) {
                return true;
            }
        }

        return false;
    }

    checkFoodCollision(food) {
        const head = this.getHead();
        return head.x === food.x && head.y === food.y;
    }

    render(ctx) {
        // Draw snake body
        this.body.forEach((segment, index) => {
            const x = segment.x * this.cellSize;
            const y = segment.y * this.cellSize;

            if (index === 0) {
                // Head - brighter green with glow
                ctx.fillStyle = '#00ff00';
                ctx.shadowBlur = 10;
                ctx.shadowColor = '#00ff00';
            } else {
                // Body - darker green
                ctx.fillStyle = '#00aa00';
                ctx.shadowBlur = 0;
            }

            // Draw segment with retro pixel style
            ctx.fillRect(x + 1, y + 1, this.cellSize - 2, this.cellSize - 2);

            // Add highlight for 3D effect
            if (index === 0) {
                ctx.fillStyle = '#88ff88';
                ctx.fillRect(x + 2, y + 2, this.cellSize - 6, 2);
                ctx.fillRect(x + 2, y + 2, 2, this.cellSize - 6);
            }
        });

        // Reset shadow
        ctx.shadowBlur = 0;
    }

    getLength() {
        return this.body.length;
    }

    // Get all occupied positions for AI pathfinding
    getOccupiedPositions() {
        return this.body.map(segment => ({ x: segment.x, y: segment.y }));
    }

    // Check if a position is occupied by snake
    isPositionOccupied(x, y) {
        return this.body.some(segment => segment.x === x && segment.y === y);
    }
}
