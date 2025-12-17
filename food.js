// ============================================
// FOOD CLASS
// Handles food generation and rendering
// ============================================

class Food {
    constructor(gridSize, cellSize) {
        this.gridSize = gridSize;
        this.cellSize = cellSize;
        this.position = { x: 0, y: 0 };
        this.type = 'normal'; // normal, bonus, speed
        this.animationFrame = 0;
    }

    spawn(snake) {
        let newPosition;
        let attempts = 0;
        const maxAttempts = 100;

        // Find a position not occupied by snake
        do {
            newPosition = {
                x: Math.floor(Math.random() * this.gridSize),
                y: Math.floor(Math.random() * this.gridSize)
            };
            attempts++;
        } while (snake.isPositionOccupied(newPosition.x, newPosition.y) && attempts < maxAttempts);

        this.position = newPosition;

        // Randomly assign special food types (10% chance)
        const rand = Math.random();
        if (rand < 0.05) {
            this.type = 'bonus'; // Double points
        } else if (rand < 0.10) {
            this.type = 'speed'; // Temporary speed boost
        } else {
            this.type = 'normal';
        }
    }

    render(ctx) {
        const x = this.position.x * this.cellSize;
        const y = this.position.y * this.cellSize;

        // Pulsing animation
        this.animationFrame += 0.1;
        const pulse = Math.sin(this.animationFrame) * 0.2 + 0.8;

        ctx.save();
        ctx.translate(x + this.cellSize / 2, y + this.cellSize / 2);
        ctx.scale(pulse, pulse);

        switch (this.type) {
            case 'bonus':
                // Golden apple - double points
                ctx.fillStyle = '#ffff00';
                ctx.shadowBlur = 15;
                ctx.shadowColor = '#ffff00';
                break;
            case 'speed':
                // Blue apple - speed boost
                ctx.fillStyle = '#00ffff';
                ctx.shadowBlur = 15;
                ctx.shadowColor = '#00ffff';
                break;
            default:
                // Red apple - normal
                ctx.fillStyle = '#ff0000';
                ctx.shadowBlur = 10;
                ctx.shadowColor = '#ff0000';
        }

        // Draw food as a circle (apple)
        ctx.beginPath();
        ctx.arc(0, 0, this.cellSize / 2 - 2, 0, Math.PI * 2);
        ctx.fill();

        // Add highlight for 3D effect
        ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
        ctx.beginPath();
        ctx.arc(-this.cellSize / 6, -this.cellSize / 6, this.cellSize / 6, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
        ctx.shadowBlur = 0;
    }

    getPosition() {
        return this.position;
    }

    getType() {
        return this.type;
    }

    getPoints() {
        switch (this.type) {
            case 'bonus':
                return 20;
            case 'speed':
                return 15;
            default:
                return 10;
        }
    }
}
