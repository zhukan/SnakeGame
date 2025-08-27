// 蛇类
class Snake {
    constructor(x = 10, y = 10) {
        this.body = [];
        this.direction = 'RIGHT';
        this.nextDirection = 'RIGHT';
        
        // 初始化蛇身
        for (let i = 0; i < CONFIG.INITIAL_SNAKE_LENGTH; i++) {
            this.body.push({
                x: x - i,
                y: y
            });
        }
    }
    
    // 移动蛇
    move() {
        // 更新方向
        this.direction = this.nextDirection;
        
        // 获取当前蛇头位置
        const head = { ...this.body[0] };
        
        // 根据方向移动蛇头
        const directionVector = CONFIG.DIRECTIONS[this.direction];
        head.x += directionVector.x;
        head.y += directionVector.y;
        
        // 将新头部添加到蛇身前端
        this.body.unshift(head);
        
        // 移除蛇尾（如果没有吃到食物）
        return this.body.pop();
    }
    
    // 改变移动方向
    changeDirection(newDirection) {
        // 防止反向移动
        const opposites = {
            'UP': 'DOWN',
            'DOWN': 'UP',
            'LEFT': 'RIGHT',
            'RIGHT': 'LEFT'
        };
        
        // 只有当新方向不是当前方向的相反方向时才改变
        if (opposites[this.direction] !== newDirection) {
            this.nextDirection = newDirection;
        }
    }
    
    // 蛇增长（吃到食物时调用）
    grow() {
        // 复制蛇尾位置
        const tail = { ...this.body[this.body.length - 1] };
        this.body.push(tail);
    }
    
    // 检查是否撞到自己
    checkSelfCollision() {
        const head = this.body[0];
        
        // 检查蛇头是否与身体其他部分重叠
        for (let i = 1; i < this.body.length; i++) {
            if (head.x === this.body[i].x && head.y === this.body[i].y) {
                return true;
            }
        }
        
        return false;
    }
    
    // 检查是否撞到边界
    checkBoundaryCollision() {
        const head = this.body[0];
        const maxX = Math.floor(CONFIG.CANVAS_WIDTH / CONFIG.GRID_SIZE) - 1;
        const maxY = Math.floor(CONFIG.CANVAS_HEIGHT / CONFIG.GRID_SIZE) - 1;
        
        return head.x < 0 || head.x > maxX || head.y < 0 || head.y > maxY;
    }
    
    // 获取蛇头位置
    getHead() {
        return this.body[0];
    }
    
    // 获取蛇身
    getBody() {
        return this.body;
    }
    
    // 获取蛇的长度
    getLength() {
        return this.body.length;
    }
    
    // 检查指定位置是否与蛇身重叠
    isPositionOnSnake(x, y) {
        return this.body.some(segment => segment.x === x && segment.y === y);
    }
    
    // 重置蛇到初始状态
    reset(x = 10, y = 10) {
        this.body = [];
        this.direction = 'RIGHT';
        this.nextDirection = 'RIGHT';
        
        // 重新初始化蛇身
        for (let i = 0; i < CONFIG.INITIAL_SNAKE_LENGTH; i++) {
            this.body.push({
                x: x - i,
                y: y
            });
        }
    }
}