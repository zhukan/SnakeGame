// 食物类
class Food {
    constructor() {
        this.position = { x: 0, y: 0 };
        this.maxX = Math.floor(CONFIG.CANVAS_WIDTH / CONFIG.GRID_SIZE) - 1;
        this.maxY = Math.floor(CONFIG.CANVAS_HEIGHT / CONFIG.GRID_SIZE) - 1;
    }
    
    // 生成新的食物位置
    generate(excludePositions = []) {
        try {
            // 验证输入参数
            if (!Array.isArray(excludePositions)) {
                console.warn('excludePositions should be an array, using empty array');
                excludePositions = [];
            }
            
            let attempts = 0;
            const maxAttempts = 100; // 防止无限循环
            
            do {
                this.position.x = Math.floor(Math.random() * (this.maxX + 1));
                this.position.y = Math.floor(Math.random() * (this.maxY + 1));
                attempts++;
                
                // 如果尝试次数过多，跳出循环（理论上不应该发生，除非游戏区域几乎被蛇身占满）
                if (attempts > maxAttempts) {
                    console.warn('食物生成尝试次数过多，使用当前位置');
                    break;
                }
            } while (this.isPositionOccupied(excludePositions));
            
            return this.position;
        } catch (error) {
            console.error('Food generation failed:', error);
            // 返回一个安全的默认位置
            this.position = { x: 5, y: 5 };
            return this.position;
        }
    }
    
    // 检查位置是否被占用
    isPositionOccupied(excludePositions) {
        return excludePositions.some(pos => 
            pos.x === this.position.x && pos.y === this.position.y
        );
    }
    
    // 获取食物位置
    getPosition() {
        return this.position;
    }
    
    // 检查指定位置是否与食物重叠
    isAt(x, y) {
        return this.position.x === x && this.position.y === y;
    }
    
    // 获取食物的 X 坐标
    getX() {
        return this.position.x;
    }
    
    // 获取食物的 Y 坐标
    getY() {
        return this.position.y;
    }
    
    // 设置食物位置（主要用于测试）
    setPosition(x, y) {
        // 确保位置在有效范围内
        this.position.x = Math.max(0, Math.min(this.maxX, x));
        this.position.y = Math.max(0, Math.min(this.maxY, y));
    }
    
    // 检查食物位置是否有效
    isValidPosition() {
        return this.position.x >= 0 && this.position.x <= this.maxX &&
               this.position.y >= 0 && this.position.y <= this.maxY;
    }
}