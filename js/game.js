// 游戏主控制器类
class Game {
    constructor(canvasId) {
        try {
            this.canvas = document.getElementById(canvasId);
            if (!this.canvas) {
                throw new Error(`Canvas element with id '${canvasId}' not found`);
            }
            
            this.ctx = this.canvas.getContext('2d');
            if (!this.ctx) {
                throw new Error('Unable to get 2D context from canvas');
            }
            
            // 初始化游戏组件
            this.gameState = new GameState();
            this.snake = new Snake();
            this.food = new Food();
            this.renderer = new Renderer(this.canvas, this.ctx);
            this.inputHandler = new InputHandler(this);
            
            // 游戏循环相关
            this.gameLoopId = null;
            this.lastUpdateTime = 0;
            
            // 性能监控
            this.frameCount = 0;
            this.fpsStartTime = Date.now();
            this.currentFPS = 0;
            
        } catch (error) {
            console.error('Game initialization failed:', error);
            this.showError('游戏初始化失败: ' + error.message);
        }
    }
    
    // 初始化游戏
    init() {
        try {
            // 检查浏览器兼容性
            if (!this.checkBrowserCompatibility()) {
                return false;
            }
            
            this.setupCanvas();
            this.generateInitialFood();
            this.render();
            
            // 启用触摸控制（移动设备支持）
            this.inputHandler.enableTouchControls();
            
            // 使 canvas 可以获得焦点
            this.canvas.tabIndex = 1;
            this.canvas.focus();
            
            return true;
        } catch (error) {
            console.error('Game initialization failed:', error);
            this.showError('游戏初始化失败');
            return false;
        }
    }
    
    // 设置 Canvas
    setupCanvas() {
        // 确保 canvas 尺寸正确
        this.canvas.width = CONFIG.CANVAS_WIDTH;
        this.canvas.height = CONFIG.CANVAS_HEIGHT;
    }
    
    // 生成初始食物
    generateInitialFood() {
        this.food.generate(this.snake.getBody());
    }
    
    // 开始游戏
    start() {
        if (!this.gameLoopId && !this.gameState.getIsGameOver()) {
            this.lastUpdateTime = Date.now();
            this.gameLoop();
        }
    }
    
    // 暂停游戏
    pause() {
        if (this.gameLoopId) {
            cancelAnimationFrame(this.gameLoopId);
            this.gameLoopId = null;
        }
        this.render(); // 重新渲染以显示暂停界面
    }
    
    // 恢复游戏
    resume() {
        if (!this.gameLoopId && !this.gameState.getIsGameOver()) {
            this.lastUpdateTime = Date.now();
            this.gameLoop();
        }
    }
    
    // 重新开始游戏
    restart() {
        try {
            // 停止当前游戏循环
            if (this.gameLoopId) {
                cancelAnimationFrame(this.gameLoopId);
                this.gameLoopId = null;
            }
            
            // 重置所有游戏状态
            this.gameState.reset();
            this.gameState.hideGameOverScreen();
            this.snake.reset();
            this.generateInitialFood();
            
            // 重置性能计数器
            this.frameCount = 0;
            this.fpsStartTime = Date.now();
            
            // 重新渲染
            this.render();
            
            // 重新开始游戏循环
            this.start();
        } catch (error) {
            console.error('Restart failed:', error);
            this.handleGameError(error);
        }
    }
    
    // 游戏主循环
    gameLoop() {
        try {
            const currentTime = Date.now();
            
            if (currentTime - this.lastUpdateTime >= this.gameState.getGameSpeed()) {
                this.update();
                this.render();
                this.lastUpdateTime = currentTime;
                
                // 性能监控
                this.updateFPS();
            }
            
            // 继续游戏循环
            if (!this.gameState.getIsGameOver() && !this.gameState.getIsPaused()) {
                this.gameLoopId = requestAnimationFrame(() => this.gameLoop());
            }
        } catch (error) {
            console.error('Game loop error:', error);
            this.handleGameError(error);
        }
    }
    
    // 更新游戏状态
    update() {
        if (this.gameState.getIsGameOver() || this.gameState.getIsPaused()) {
            return;
        }
        
        // 移动蛇
        const removedTail = this.snake.move();
        
        // 检查碰撞
        this.checkCollisions();
        
        // 如果游戏没有结束，检查是否吃到食物
        if (!this.gameState.getIsGameOver()) {
            this.checkFoodCollision();
        }
    }
    
    // 检查所有碰撞
    checkCollisions() {
        // 检查边界碰撞
        if (this.snake.checkBoundaryCollision()) {
            this.handleGameOver();
            return;
        }
        
        // 检查自身碰撞
        if (this.snake.checkSelfCollision()) {
            this.handleGameOver();
            return;
        }
    }
    
    // 检查食物碰撞
    checkFoodCollision() {
        const head = this.snake.getHead();
        
        if (this.food.isAt(head.x, head.y)) {
            // 蛇吃到食物
            this.snake.grow();
            this.gameState.updateScore();
            
            // 生成新食物
            this.food.generate(this.snake.getBody());
        }
    }
    
    // 处理游戏结束
    handleGameOver() {
        this.gameState.setGameOver(true);
        
        // 停止游戏循环
        if (this.gameLoopId) {
            cancelAnimationFrame(this.gameLoopId);
            this.gameLoopId = null;
        }
        
        // 渲染游戏结束界面
        this.render();
    }
    
    // 渲染游戏画面
    render() {
        // 清空画布
        this.renderer.clear();
        
        // 绘制游戏元素
        this.renderer.drawSnake(this.snake);
        this.renderer.drawFood(this.food);
        this.renderer.drawBorder();
        
        // 绘制游戏状态界面
        if (this.gameState.getIsGameOver()) {
            this.renderer.drawGameOver(this.gameState.getScore());
        } else if (this.gameState.getIsPaused()) {
            this.renderer.drawPaused();
        }
    }
    
    // 获取游戏统计信息
    getGameStats() {
        return {
            score: this.gameState.getScore(),
            snakeLength: this.snake.getLength(),
            isGameOver: this.gameState.getIsGameOver(),
            isPaused: this.gameState.getIsPaused(),
            fps: this.currentFPS
        };
    }
    
    // 设置游戏速度
    setGameSpeed(speed) {
        this.gameState.setGameSpeed(speed);
    }
    
    // 更新 FPS 计算
    updateFPS() {
        this.frameCount++;
        const currentTime = Date.now();
        
        if (currentTime - this.fpsStartTime >= 1000) {
            this.currentFPS = Math.round((this.frameCount * 1000) / (currentTime - this.fpsStartTime));
            this.frameCount = 0;
            this.fpsStartTime = currentTime;
        }
    }
    
    // 处理游戏错误
    handleGameError(error) {
        console.error('Game error occurred:', error);
        
        // 停止游戏循环
        if (this.gameLoopId) {
            cancelAnimationFrame(this.gameLoopId);
            this.gameLoopId = null;
        }
        
        // 显示错误信息
        this.showError('游戏发生错误，请刷新页面重试');
    }
    
    // 显示错误信息
    showError(message) {
        // 在 canvas 上显示错误信息
        if (this.ctx) {
            this.ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
            this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
            
            this.ctx.fillStyle = '#FF0000';
            this.ctx.font = 'bold 24px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.fillText('错误', this.canvas.width / 2, this.canvas.height / 2 - 30);
            
            this.ctx.fillStyle = '#FFFFFF';
            this.ctx.font = '16px Arial';
            this.ctx.fillText(message, this.canvas.width / 2, this.canvas.height / 2 + 10);
        }
        
        // 也在控制台显示
        console.error(message);
    }
    
    // 检查浏览器兼容性
    checkBrowserCompatibility() {
        const features = {
            canvas: !!document.createElement('canvas').getContext,
            requestAnimationFrame: !!(window.requestAnimationFrame || 
                                    window.webkitRequestAnimationFrame || 
                                    window.mozRequestAnimationFrame),
            localStorage: !!window.localStorage
        };
        
        const unsupported = Object.keys(features).filter(key => !features[key]);
        
        if (unsupported.length > 0) {
            this.showError(`浏览器不支持以下功能: ${unsupported.join(', ')}`);
            return false;
        }
        
        return true;
    }
    
    // 性能优化：减少不必要的重绘
    shouldRender() {
        // 只有在游戏状态改变时才重新渲染
        return !this.gameState.getIsPaused() || this.forceRender;
    }
    
    // 强制重新渲染
    forceRedraw() {
        this.forceRender = true;
        this.render();
        this.forceRender = false;
    }
}