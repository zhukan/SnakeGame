// 渲染器类
class Renderer {
    constructor(canvas, context) {
        this.canvas = canvas;
        this.ctx = context;
        this.gridSize = CONFIG.GRID_SIZE;
    }
    
    // 清空画布
    clear() {
        this.ctx.fillStyle = CONFIG.COLORS.BACKGROUND;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // 绘制网格线（可选，用于调试）
        if (false) { // 设置为 true 可显示网格
            this.drawGrid();
        }
    }
    
    // 绘制网格线（调试用）
    drawGrid() {
        this.ctx.strokeStyle = '#333333';
        this.ctx.lineWidth = 1;
        
        // 绘制垂直线
        for (let x = 0; x <= this.canvas.width; x += this.gridSize) {
            this.ctx.beginPath();
            this.ctx.moveTo(x, 0);
            this.ctx.lineTo(x, this.canvas.height);
            this.ctx.stroke();
        }
        
        // 绘制水平线
        for (let y = 0; y <= this.canvas.height; y += this.gridSize) {
            this.ctx.beginPath();
            this.ctx.moveTo(0, y);
            this.ctx.lineTo(this.canvas.width, y);
            this.ctx.stroke();
        }
    }
    
    // 绘制蛇
    drawSnake(snake) {
        const body = snake.getBody();
        
        body.forEach((segment, index) => {
            // 蛇头使用稍微不同的颜色
            if (index === 0) {
                this.ctx.fillStyle = '#00DD00'; // 蛇头颜色稍深
            } else {
                this.ctx.fillStyle = CONFIG.COLORS.SNAKE;
            }
            
            // 绘制蛇身段
            this.ctx.fillRect(
                segment.x * this.gridSize,
                segment.y * this.gridSize,
                this.gridSize - 1, // 留1像素间隙
                this.gridSize - 1
            );
            
            // 为蛇头添加眼睛
            if (index === 0) {
                this.drawSnakeEyes(segment, snake.direction);
            }
        });
    }
    
    // 绘制蛇的眼睛
    drawSnakeEyes(head, direction) {
        this.ctx.fillStyle = CONFIG.COLORS.BACKGROUND;
        const eyeSize = 3;
        const centerX = head.x * this.gridSize + this.gridSize / 2;
        const centerY = head.y * this.gridSize + this.gridSize / 2;
        
        let eye1X, eye1Y, eye2X, eye2Y;
        
        switch (direction) {
            case 'UP':
                eye1X = centerX - 4;
                eye1Y = centerY - 4;
                eye2X = centerX + 4;
                eye2Y = centerY - 4;
                break;
            case 'DOWN':
                eye1X = centerX - 4;
                eye1Y = centerY + 4;
                eye2X = centerX + 4;
                eye2Y = centerY + 4;
                break;
            case 'LEFT':
                eye1X = centerX - 4;
                eye1Y = centerY - 4;
                eye2X = centerX - 4;
                eye2Y = centerY + 4;
                break;
            case 'RIGHT':
                eye1X = centerX + 4;
                eye1Y = centerY - 4;
                eye2X = centerX + 4;
                eye2Y = centerY + 4;
                break;
        }
        
        // 绘制眼睛
        this.ctx.fillRect(eye1X - eyeSize/2, eye1Y - eyeSize/2, eyeSize, eyeSize);
        this.ctx.fillRect(eye2X - eyeSize/2, eye2Y - eyeSize/2, eyeSize, eyeSize);
    }
    
    // 绘制食物
    drawFood(food) {
        const position = food.getPosition();
        
        this.ctx.fillStyle = CONFIG.COLORS.FOOD;
        
        // 绘制圆形食物
        const centerX = position.x * this.gridSize + this.gridSize / 2;
        const centerY = position.y * this.gridSize + this.gridSize / 2;
        const radius = this.gridSize / 2 - 2;
        
        this.ctx.beginPath();
        this.ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
        this.ctx.fill();
        
        // 添加高光效果
        this.ctx.fillStyle = '#FF6666';
        this.ctx.beginPath();
        this.ctx.arc(centerX - 3, centerY - 3, radius / 3, 0, 2 * Math.PI);
        this.ctx.fill();
    }
    
    // 绘制游戏结束界面
    drawGameOver(score) {
        // 半透明背景
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // 游戏结束文本
        this.ctx.fillStyle = CONFIG.COLORS.TEXT;
        this.ctx.font = 'bold 36px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('游戏结束!', this.canvas.width / 2, this.canvas.height / 2 - 40);
        
        // 最终得分
        this.ctx.font = '24px Arial';
        this.ctx.fillText(`最终得分: ${score}`, this.canvas.width / 2, this.canvas.height / 2 + 10);
        
        // 重新开始提示
        this.ctx.font = '18px Arial';
        this.ctx.fillText('按 Enter 键重新开始', this.canvas.width / 2, this.canvas.height / 2 + 50);
    }
    
    // 绘制暂停界面
    drawPaused() {
        // 半透明背景
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // 暂停文本
        this.ctx.fillStyle = CONFIG.COLORS.TEXT;
        this.ctx.font = 'bold 36px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('游戏暂停', this.canvas.width / 2, this.canvas.height / 2);
        
        // 继续提示
        this.ctx.font = '18px Arial';
        this.ctx.fillText('按空格键继续', this.canvas.width / 2, this.canvas.height / 2 + 40);
    }
    
    // 绘制边框
    drawBorder() {
        this.ctx.strokeStyle = CONFIG.COLORS.BORDER;
        this.ctx.lineWidth = 2;
        this.ctx.strokeRect(1, 1, this.canvas.width - 2, this.canvas.height - 2);
    }
}