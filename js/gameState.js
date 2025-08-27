// 游戏状态管理类
class GameState {
    constructor() {
        this.reset();
    }
    
    // 重置游戏状态
    reset() {
        this.score = 0;
        this.isGameOver = false;
        this.isPaused = false;
        this.gameSpeed = CONFIG.INITIAL_SPEED;
    }
    
    // 更新得分
    updateScore(points = CONFIG.FOOD_SCORE) {
        this.score += points;
        this.updateScoreDisplay();
    }
    
    // 更新得分显示
    updateScoreDisplay() {
        const scoreElement = document.getElementById('score');
        if (scoreElement) {
            scoreElement.textContent = this.score;
        }
    }
    
    // 检查游戏是否结束
    getIsGameOver() {
        return this.isGameOver;
    }
    
    // 设置游戏结束状态
    setGameOver(status = true) {
        this.isGameOver = status;
        if (status) {
            this.showGameOverScreen();
        }
    }
    
    // 显示游戏结束界面
    showGameOverScreen() {
        const gameOverScreen = document.getElementById('gameOverScreen');
        const finalScoreElement = document.getElementById('finalScore');
        
        if (gameOverScreen && finalScoreElement) {
            finalScoreElement.textContent = this.score;
            gameOverScreen.style.display = 'block';
        }
    }
    
    // 隐藏游戏结束界面
    hideGameOverScreen() {
        const gameOverScreen = document.getElementById('gameOverScreen');
        if (gameOverScreen) {
            gameOverScreen.style.display = 'none';
        }
    }
    
    // 切换暂停状态
    togglePause() {
        this.isPaused = !this.isPaused;
        return this.isPaused;
    }
    
    // 检查是否暂停
    getIsPaused() {
        return this.isPaused;
    }
    
    // 获取当前得分
    getScore() {
        return this.score;
    }
    
    // 获取游戏速度
    getGameSpeed() {
        return this.gameSpeed;
    }
    
    // 设置游戏速度（可用于难度调整）
    setGameSpeed(speed) {
        this.gameSpeed = Math.max(50, Math.min(500, speed)); // 限制在合理范围内
    }
}