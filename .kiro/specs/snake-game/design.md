# Design Document

## Overview

贪吃蛇游戏将使用现代 web 技术栈实现，采用 HTML5 Canvas 进行游戏渲染，JavaScript 处理游戏逻辑，CSS 负责界面样式。游戏采用模块化架构，将游戏逻辑、渲染、输入处理等功能分离，确保代码的可维护性和扩展性。

## Architecture

### 技术栈
- **HTML5**: 页面结构和 Canvas 元素
- **CSS3**: 样式设计和响应式布局
- **JavaScript (ES6+)**: 游戏逻辑和交互控制
- **Canvas API**: 2D 图形渲染

### 架构模式
采用 MVC (Model-View-Controller) 模式：
- **Model**: 游戏状态数据（蛇的位置、食物位置、得分等）
- **View**: Canvas 渲染层
- **Controller**: 游戏逻辑控制和用户输入处理

## Components and Interfaces

### 1. Game Class (游戏主控制器)
```javascript
class Game {
  constructor(canvasId)
  init()
  start()
  pause()
  reset()
  gameLoop()
  handleGameOver()
}
```

### 2. Snake Class (蛇对象)
```javascript
class Snake {
  constructor(x, y)
  move()
  changeDirection(direction)
  grow()
  checkSelfCollision()
  getHead()
  getBody()
}
```

### 3. Food Class (食物对象)
```javascript
class Food {
  constructor()
  generate(excludePositions)
  getPosition()
}
```

### 4. Renderer Class (渲染器)
```javascript
class Renderer {
  constructor(canvas, context)
  clear()
  drawSnake(snake)
  drawFood(food)
  drawScore(score)
  drawGameOver(score)
}
```

### 5. InputHandler Class (输入处理器)
```javascript
class InputHandler {
  constructor(game)
  bindEvents()
  handleKeyPress(event)
}
```

### 6. GameState Class (游戏状态管理)
```javascript
class GameState {
  constructor()
  reset()
  updateScore(points)
  isGameOver()
  setGameOver(status)
}
```

## Data Models

### Snake 数据结构
```javascript
{
  body: [
    { x: 10, y: 10 },  // 蛇头
    { x: 9, y: 10 },   // 蛇身
    { x: 8, y: 10 }    // 蛇尾
  ],
  direction: 'RIGHT',  // 当前移动方向
  nextDirection: 'RIGHT'  // 下一步移动方向
}
```

### Food 数据结构
```javascript
{
  x: 15,  // X 坐标
  y: 12   // Y 坐标
}
```

### GameState 数据结构
```javascript
{
  score: 0,
  isGameOver: false,
  isPaused: false,
  gameSpeed: 150  // 游戏速度（毫秒）
}
```

### 游戏配置
```javascript
const CONFIG = {
  CANVAS_WIDTH: 400,
  CANVAS_HEIGHT: 400,
  GRID_SIZE: 20,
  INITIAL_SNAKE_LENGTH: 3,
  FOOD_SCORE: 10,
  INITIAL_SPEED: 150
}
```

## Architecture

### 游戏循环流程
```mermaid
graph TD
    A[游戏开始] --> B[初始化游戏状态]
    B --> C[游戏主循环]
    C --> D[处理用户输入]
    D --> E[更新蛇的位置]
    E --> F[检测碰撞]
    F --> G{碰撞检测}
    G -->|食物碰撞| H[蛇增长 + 得分]
    G -->|边界/自身碰撞| I[游戏结束]
    G -->|无碰撞| J[继续移动]
    H --> K[生成新食物]
    K --> L[渲染游戏画面]
    J --> L
    L --> M{游戏是否结束}
    M -->|否| C
    M -->|是| N[显示游戏结束界面]
```

### 文件结构
```
snake-game/
├── index.html          # 主页面
├── css/
│   └── style.css       # 样式文件
├── js/
│   ├── game.js         # 游戏主控制器
│   ├── snake.js        # 蛇类
│   ├── food.js         # 食物类
│   ├── renderer.js     # 渲染器
│   ├── inputHandler.js # 输入处理
│   ├── gameState.js    # 游戏状态
│   └── config.js       # 游戏配置
└── README.md           # 项目说明
```

## Error Handling

### 输入验证
- 防止蛇反向移动的逻辑验证
- 键盘输入的有效性检查
- Canvas 元素存在性验证

### 边界检测
- 蛇头位置边界检查
- 食物生成位置验证
- Canvas 尺寸适配检查

### 异常处理
```javascript
try {
  // 游戏逻辑执行
} catch (error) {
  console.error('游戏错误:', error);
  // 优雅降级或重置游戏
}
```

## Testing Strategy

### 单元测试
- Snake 类的移动和碰撞检测逻辑
- Food 类的随机生成算法
- GameState 的状态管理功能
- 输入处理的方向变更逻辑

### 集成测试
- 游戏循环的完整流程
- 蛇与食物的交互
- 得分系统的准确性
- 游戏结束条件的触发

### 用户体验测试
- 键盘响应性测试
- 不同屏幕尺寸的适配测试
- 游戏性能和流畅度测试
- 视觉效果和用户界面测试

### 浏览器兼容性测试
- Chrome、Firefox、Safari、Edge 的兼容性
- 移动端浏览器的触控支持
- 不同分辨率下的显示效果