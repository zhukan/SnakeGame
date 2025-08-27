// 输入处理器类
class InputHandler {
    constructor(game) {
        this.game = game;
        this.bindEvents();
    }
    
    // 绑定事件监听器
    bindEvents() {
        // 键盘事件
        document.addEventListener('keydown', (event) => {
            this.handleKeyPress(event);
        });
        
        // 重新开始按钮事件
        const restartBtn = document.getElementById('restartBtn');
        if (restartBtn) {
            restartBtn.addEventListener('click', () => {
                this.game.restart();
            });
        }
        
        // 防止方向键滚动页面
        document.addEventListener('keydown', (event) => {
            if ([37, 38, 39, 40, 32].includes(event.keyCode)) {
                event.preventDefault();
            }
        });
    }
    
    // 处理键盘按键
    handleKeyPress(event) {
        const keyCode = event.keyCode;
        const keyName = CONFIG.KEYS[keyCode];
        
        if (!keyName) {
            return; // 忽略未定义的按键
        }
        
        // 防止在游戏结束时处理方向键
        if (this.game.gameState.getIsGameOver() && 
            ['UP', 'DOWN', 'LEFT', 'RIGHT'].includes(keyName)) {
            return;
        }
        
        switch (keyName) {
            case 'UP':
            case 'DOWN':
            case 'LEFT':
            case 'RIGHT':
                this.handleDirectionChange(keyName);
                break;
                
            case 'SPACE':
                this.handlePauseToggle();
                break;
                
            case 'ENTER':
                this.handleRestart();
                break;
        }
    }
    
    // 处理方向改变
    handleDirectionChange(direction) {
        // 只有在游戏运行且未暂停时才处理方向改变
        if (!this.game.gameState.getIsGameOver() && !this.game.gameState.getIsPaused()) {
            this.game.snake.changeDirection(direction);
        }
    }
    
    // 处理暂停切换
    handlePauseToggle() {
        // 只有在游戏未结束时才能暂停
        if (!this.game.gameState.getIsGameOver()) {
            const isPaused = this.game.gameState.togglePause();
            
            if (isPaused) {
                this.game.pause();
            } else {
                this.game.resume();
            }
        }
    }
    
    // 处理重新开始
    handleRestart() {
        this.game.restart();
    }
    
    // 添加触摸支持（移动设备）
    bindTouchEvents() {
        let touchStartX = 0;
        let touchStartY = 0;
        const minSwipeDistance = 30;
        
        document.addEventListener('touchstart', (event) => {
            const touch = event.touches[0];
            touchStartX = touch.clientX;
            touchStartY = touch.clientY;
        });
        
        document.addEventListener('touchend', (event) => {
            if (!touchStartX || !touchStartY) {
                return;
            }
            
            const touch = event.changedTouches[0];
            const touchEndX = touch.clientX;
            const touchEndY = touch.clientY;
            
            const deltaX = touchEndX - touchStartX;
            const deltaY = touchEndY - touchStartY;
            
            // 检查是否达到最小滑动距离
            if (Math.abs(deltaX) < minSwipeDistance && Math.abs(deltaY) < minSwipeDistance) {
                return;
            }
            
            // 确定滑动方向
            if (Math.abs(deltaX) > Math.abs(deltaY)) {
                // 水平滑动
                if (deltaX > 0) {
                    this.handleDirectionChange('RIGHT');
                } else {
                    this.handleDirectionChange('LEFT');
                }
            } else {
                // 垂直滑动
                if (deltaY > 0) {
                    this.handleDirectionChange('DOWN');
                } else {
                    this.handleDirectionChange('UP');
                }
            }
            
            // 重置触摸起始位置
            touchStartX = 0;
            touchStartY = 0;
        });
    }
    
    // 启用触摸控制
    enableTouchControls() {
        this.bindTouchEvents();
    }
    
    // 禁用所有输入
    disableInput() {
        this.inputDisabled = true;
    }
    
    // 启用所有输入
    enableInput() {
        this.inputDisabled = false;
    }
}