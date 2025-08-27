# Requirements Document

## Introduction

这是一个使用 web 技术栈（HTML、CSS、JavaScript）开发的经典贪吃蛇游戏。游戏将在浏览器中运行，提供流畅的游戏体验，包括蛇的移动、食物收集、碰撞检测和得分系统。

## Requirements

### Requirement 1

**User Story:** 作为玩家，我想要控制蛇的移动方向，以便我可以引导蛇去吃食物。

#### Acceptance Criteria

1. WHEN 玩家按下方向键（上、下、左、右）THEN 系统 SHALL 改变蛇的移动方向
2. WHEN 蛇正在向某个方向移动 THEN 系统 SHALL 防止蛇立即反向移动（例如从向右直接变为向左）
3. WHEN 游戏开始时 THEN 蛇 SHALL 默认向右移动

### Requirement 2

**User Story:** 作为玩家，我想要看到蛇在游戏区域内连续移动，以便游戏保持动态和连贯性。

#### Acceptance Criteria

1. WHEN 游戏运行时 THEN 蛇 SHALL 以固定的时间间隔自动移动
2. WHEN 蛇移动时 THEN 蛇头 SHALL 移动到新位置，蛇身 SHALL 跟随蛇头移动
3. WHEN 蛇没有吃到食物时 THEN 蛇尾 SHALL 消失以保持蛇的长度不变

### Requirement 3

**User Story:** 作为玩家，我想要蛇能够吃到食物并变长，以便游戏具有挑战性和成长性。

#### Acceptance Criteria

1. WHEN 蛇头接触到食物时 THEN 系统 SHALL 移除食物并增加蛇的长度
2. WHEN 蛇吃到食物时 THEN 系统 SHALL 在游戏区域随机位置生成新的食物
3. WHEN 蛇吃到食物时 THEN 系统 SHALL 增加玩家的得分
4. IF 新食物位置与蛇身重叠 THEN 系统 SHALL 重新生成食物位置

### Requirement 4

**User Story:** 作为玩家，我想要看到实时的得分显示，以便了解我的游戏表现。

#### Acceptance Criteria

1. WHEN 游戏开始时 THEN 系统 SHALL 显示初始得分为 0
2. WHEN 蛇吃到食物时 THEN 系统 SHALL 增加得分并更新显示
3. WHEN 游戏进行中 THEN 得分 SHALL 始终在屏幕上可见

### Requirement 5

**User Story:** 作为玩家，我想要游戏能够检测碰撞并结束游戏，以便游戏有明确的失败条件。

#### Acceptance Criteria

1. WHEN 蛇头撞到游戏边界时 THEN 系统 SHALL 结束游戏
2. WHEN 蛇头撞到自己的身体时 THEN 系统 SHALL 结束游戏
3. WHEN 游戏结束时 THEN 系统 SHALL 显示游戏结束信息和最终得分
4. WHEN 游戏结束时 THEN 系统 SHALL 停止蛇的移动

### Requirement 6

**User Story:** 作为玩家，我想要能够重新开始游戏，以便在游戏结束后继续游玩。

#### Acceptance Criteria

1. WHEN 游戏结束时 THEN 系统 SHALL 提供重新开始游戏的选项
2. WHEN 玩家选择重新开始时 THEN 系统 SHALL 重置游戏状态（蛇长度、位置、得分、食物位置）
3. WHEN 游戏重新开始时 THEN 蛇 SHALL 回到初始位置和方向

### Requirement 7

**User Story:** 作为玩家，我想要游戏有清晰的视觉界面，以便我能够轻松识别游戏元素。

#### Acceptance Criteria

1. WHEN 游戏加载时 THEN 系统 SHALL 显示清晰的游戏区域边界
2. WHEN 游戏运行时 THEN 蛇身 SHALL 与背景和食物有明显的视觉区别
3. WHEN 游戏运行时 THEN 食物 SHALL 与蛇身和背景有明显的视觉区别
4. WHEN 游戏运行时 THEN 界面 SHALL 响应式适配不同屏幕尺寸