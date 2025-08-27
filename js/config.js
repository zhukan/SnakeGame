// 游戏配置文件
const CONFIG = {
    CANVAS_WIDTH: 400,
    CANVAS_HEIGHT: 400,
    GRID_SIZE: 20,
    INITIAL_SNAKE_LENGTH: 3,
    FOOD_SCORE: 10,
    INITIAL_SPEED: 150,
    
    // 速度选项
    SPEED_OPTIONS: {
        SLOW: 300,
        MEDIUM: 150,
        FAST: 100,
        ULTRA: 50
    },
    
    // 方向常量
    DIRECTIONS: {
        UP: { x: 0, y: -1 },
        DOWN: { x: 0, y: 1 },
        LEFT: { x: -1, y: 0 },
        RIGHT: { x: 1, y: 0 }
    },
    
    // 键盘映射
    KEYS: {
        37: 'LEFT',   // 左箭头
        38: 'UP',     // 上箭头
        39: 'RIGHT',  // 右箭头
        40: 'DOWN',   // 下箭头
        32: 'SPACE',  // 空格键
        13: 'ENTER'   // 回车键
    },
    
    // 颜色配置
    COLORS: {
        BACKGROUND: '#000000',
        SNAKE: '#00FF00',
        FOOD: '#FF0000',
        TEXT: '#FFFFFF',
        BORDER: '#FFFFFF'
    }
};