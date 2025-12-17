// ============================================
// AI DIFFICULTY ADJUSTMENT
// Dynamically adjusts game difficulty based on player performance
// ============================================

class AIDifficulty {
    constructor() {
        this.enabled = true;
        this.performanceHistory = [];
        this.maxHistorySize = 10;
        this.baseSpeed = 5;
        this.currentDifficulty = 1;
        this.metrics = {
            averageScore: 0,
            averageSurvivalTime: 0,
            successRate: 0
        };
    }

    toggle(enabled) {
        this.enabled = enabled;
    }

    // Record game session data
    recordSession(score, survivalTime, success) {
        this.performanceHistory.push({
            score: score,
            survivalTime: survivalTime,
            success: success,
            timestamp: Date.now()
        });

        // Keep only recent history
        if (this.performanceHistory.length > this.maxHistorySize) {
            this.performanceHistory.shift();
        }

        this.updateMetrics();
        this.adjustDifficulty();
    }

    // Calculate performance metrics
    updateMetrics() {
        if (this.performanceHistory.length === 0) return;

        const totalScore = this.performanceHistory.reduce((sum, session) => sum + session.score, 0);
        const totalTime = this.performanceHistory.reduce((sum, session) => sum + session.survivalTime, 0);
        const successCount = this.performanceHistory.filter(session => session.success).length;

        this.metrics.averageScore = totalScore / this.performanceHistory.length;
        this.metrics.averageSurvivalTime = totalTime / this.performanceHistory.length;
        this.metrics.successRate = successCount / this.performanceHistory.length;
    }

    // Adjust difficulty based on performance
    adjustDifficulty() {
        if (!this.enabled || this.performanceHistory.length < 3) {
            return this.baseSpeed;
        }

        // Calculate difficulty multiplier based on performance
        let difficultyMultiplier = 1.0;

        // Increase difficulty if player is doing well
        if (this.metrics.averageScore > 100) {
            difficultyMultiplier += 0.3;
        } else if (this.metrics.averageScore > 50) {
            difficultyMultiplier += 0.15;
        }

        // Adjust based on survival time
        if (this.metrics.averageSurvivalTime > 60000) { // 1 minute
            difficultyMultiplier += 0.2;
        } else if (this.metrics.averageSurvivalTime < 15000) { // 15 seconds
            difficultyMultiplier -= 0.2;
        }

        // Adjust based on success rate
        if (this.metrics.successRate > 0.7) {
            difficultyMultiplier += 0.2;
        } else if (this.metrics.successRate < 0.3) {
            difficultyMultiplier -= 0.15;
        }

        // Clamp multiplier between 0.5 and 2.0
        difficultyMultiplier = Math.max(0.5, Math.min(2.0, difficultyMultiplier));

        this.currentDifficulty = difficultyMultiplier;

        this.logDecision(`Difficulty adjusted to ${(difficultyMultiplier * 100).toFixed(0)}% (Avg Score: ${this.metrics.averageScore.toFixed(0)}, Success Rate: ${(this.metrics.successRate * 100).toFixed(0)}%)`);

        return this.baseSpeed * difficultyMultiplier;
    }

    // Get recommended speed based on difficulty
    getRecommendedSpeed(baseSpeed) {
        if (!this.enabled) {
            return baseSpeed;
        }

        return Math.round(baseSpeed * this.currentDifficulty);
    }

    // Get current difficulty level (1-5)
    getDifficultyLevel() {
        if (this.currentDifficulty < 0.7) return 1; // Easy
        if (this.currentDifficulty < 1.0) return 2; // Normal
        if (this.currentDifficulty < 1.3) return 3; // Medium
        if (this.currentDifficulty < 1.6) return 4; // Hard
        return 5; // Expert
    }

    // Get difficulty description
    getDifficultyDescription() {
        const level = this.getDifficultyLevel();
        const descriptions = ['Easy', 'Normal', 'Medium', 'Hard', 'Expert'];
        return descriptions[level - 1];
    }

    // Log AI decision
    logDecision(message) {
        const aiLog = document.getElementById('aiLog');
        if (aiLog) {
            const entry = document.createElement('p');
            entry.className = 'log-entry';
            entry.textContent = `[DIFFICULTY] ${message}`;
            aiLog.appendChild(entry);
            aiLog.scrollTop = aiLog.scrollHeight;

            // Keep only last 20 entries
            while (aiLog.children.length > 20) {
                aiLog.removeChild(aiLog.firstChild);
            }
        }
    }

    // Get metrics for display
    getMetrics() {
        return {
            difficulty: this.getDifficultyDescription(),
            averageScore: Math.round(this.metrics.averageScore),
            survivalTime: Math.round(this.metrics.averageSurvivalTime / 1000),
            successRate: Math.round(this.metrics.successRate * 100)
        };
    }
}
