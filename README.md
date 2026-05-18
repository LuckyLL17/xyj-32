# Super Mario Clone

基于 Phaser.js 开发的 2D 像素风格超级马里奥克隆游戏。

## 项目简介

这是一个经典的横版卷轴平台跳跃游戏，玩家控制马里奥在关卡中移动、跳跃、收集金币、击败敌人，最终到达终点。

## 技术栈

- **游戏引擎**: Phaser 3.70.0
- **后端服务器**: Express.js 4.18.2
- **前端**: 原生 JavaScript (ES6+)

## 项目结构

```
├── public/
│   ├── js/
│   │   ├── config/         # 游戏配置
│   │   ├── levels/         # 关卡数据
│   │   ├── objects/        # 游戏对象（玩家、敌人、道具等）
│   │   ├── scenes/         # 游戏场景
│   │   ├── utils/          # 工具类和常量
│   │   └── main.js         # 游戏入口
│   └── index.html
├── server.js               # Express 服务器
└── package.json
```

## 运行方式

```bash
npm install
npm start
```

然后访问 `http://localhost:3000`

---

## 可扩展的功能模块（全新功能）

### 1. 关卡编辑器模块 (Level Editor Module)
**功能描述**: 提供一个可视化的关卡编辑器，允许玩家或开发者通过拖拽方式创建自定义关卡。

**核心交互**:
- 拖拽式地形放置（地面、砖块、管道）
- 敌人路径绘制工具
- 实时预览和测试功能
- 关卡数据导出为JSON格式

**技术实现要点**:
- 使用Phaser的输入系统实现拖拽交互
- 独立的编辑器场景（EditorScene）
- 网格吸附系统（Grid Snapping）
- 撤销/重做功能栈

### 2. 成就与统计系统 (Achievement System)
**功能描述**: 追踪玩家游戏数据，解锁各种成就徽章，增加游戏的重玩价值。

**核心交互**:
- 游戏内成就面板查看进度
- 达成成就时的弹窗提示
- 累计统计数据展示（总死亡次数、总收集金币等）

**成就示例**:
- "初出茅庐": 完成第一关
- "金币收藏家": 单关收集所有金币
- "完美通关": 不受伤通关
- "速通大师": 在100秒内完成关卡

**技术实现要点**:
- 本地存储（localStorage）持久化数据
- 成就触发器与游戏事件绑定
- 成就条件配置化设计

### 3. 本地双人合作模式 (Local Co-op Mode)
**功能描述**: 支持两名玩家在同一台设备上合作闯关，第二名玩家控制路易吉。

**核心交互**:
- 玩家1使用WASD控制马里奥
- 玩家2使用方向键控制路易吉
- 共享摄像机视角，以两名玩家的中点为中心
- 玩家可以互相踩踏进行超级跳跃

**技术实现要点**:
- 扩展Player类支持多实例
- 双摄像机跟随逻辑
- 碰撞检测增加玩家间交互
- 分屏或共享视口模式切换

### 4. 幽灵回放系统 (Ghost Replay System)
**功能描述**: 记录玩家的最佳通关路径，以半透明幽灵形式回放，帮助玩家优化路线。

**核心交互**:
- 自动记录每帧玩家位置和状态
- 幽灵跟随最佳记录路径移动
- 可选择显示/隐藏幽灵
- 支持多个幽灵对比（个人最佳 vs 好友最佳）

**技术实现要点**:
- 位置数据序列化存储
- 时间轴插值算法
- 幽灵渲染使用低透明度
- 数据压缩优化存储空间

### 5. 挑战模式系统 (Challenge Mode)
**功能描述**: 在主关卡基础上增加特殊规则的限制挑战，提供额外游戏内容。

**核心交互**:
- 挑战选择界面
- 实时显示挑战规则
- 挑战失败/成功判定

**挑战类型示例**:
- "限时挑战": 60秒内必须通关
- "无伤挑战": 不能受到任何伤害
- "反向挑战": 从终点走向起点
- "黑暗挑战": 视野受限，仅玩家周围有光照

**技术实现要点**:
- 挑战规则配置化
- 游戏状态机扩展支持挑战模式
- 光照系统（用于黑暗挑战）

---

## 可迭代的功能模块（现有功能增强）

### 1. 道具系统扩展 (Power-up System Expansion)
**基于**: 现有蘑菇道具系统

**新增道具**:
- **火焰花**: 马里奥变为火焰形态，可以发射火球攻击敌人
- **无敌星**: 短时间内无敌，触碰敌人可直接消灭
- **1UP蘑菇**: 额外生命
- **缩小蘑菇**: 马里奥变小，可以进入狭窄通道

**交互增强**:
- 道具存储槽（最多存储一个道具备用）
- 道具组合效果（如无敌星+火焰花）
- 道具掉落概率系统

### 2. 敌人AI行为增强 (Enemy AI Enhancement)
**基于**: 现有Goomba和Koopa基础巡逻逻辑

**新增行为模式**:
- **追踪模式**: 当玩家进入一定范围时，敌人会主动追踪
- **巡逻路径**: 支持预设巡逻路径点，而非简单的左右移动
- **群体行为**: 多个敌人靠近时会形成小队，协调攻击
- **环境感知**: 敌人会绕过障碍物，不会卡死在墙角

**交互增强**:
- 敌人警觉状态指示器（感叹号）
- 不同敌人类型之间的互动（如Goomba会躲避移动的Koopa壳）

### 3. 物理系统优化 (Physics System Refinement)
**基于**: 现有Arcade物理引擎基础

**增强内容**:
- **斜坡地形**: 支持倾斜地面，玩家可以走上/滑下斜坡
- **弹簧板**: 特殊的弹跳平台，根据按压时间决定弹跳高度
- **移动平台**: 水平或垂直移动的平台，玩家需要把握时机跳跃
- **水下物理**: 不同关卡区域有不同的重力参数

**交互增强**:
- 更精细的碰撞检测（边缘抓取）
- 滑墙跳跃（Wall Jump）机制
- 地面滑行（Slide）可以穿过狭窄通道

### 4. 关卡进度系统 (Level Progression System)
**基于**: 现有单关卡结构

**扩展内容**:
- **多关卡链**: 支持关卡1-1、1-2、1-3、1-4等序列
- **秘密出口**: 某些关卡包含隐藏出口，通往特殊关卡
- **世界地图**: 关卡选择界面，显示已解锁关卡
- **难度递进**: 每关敌人配置、地形复杂度递增

**交互增强**:
- 关卡完成评分系统（基于时间、收集率、受伤次数）
- 解锁提示和进度条

### 5. 音效与音乐系统 (Audio System)
**基于**: 现有基础音效配置

**扩展内容**:
- **背景音乐**: 不同场景有不同BGM（主菜单、关卡、Boss战）
- **动态音效**: 根据玩家速度、高度调整音效音调
- **3D音效**: 基于距离的空间音效（敌人靠近时声音变大）
- **音效包**: 支持切换不同风格的音效（8-bit、现代、卡通）

**交互增强**:
- 音量独立控制（音乐、音效、语音）
- 音效可视化反馈

---

## 代码理解与工程化建议

### 建议一：重构对象创建模式 - 工厂模式与对象池

**当前问题分析**:
当前代码中，敌人、道具等对象在场景创建时直接实例化，并在销毁时直接删除。这种模式在对象频繁创建销毁时会导致内存抖动和GC压力。

```javascript
// 当前实现（GameScene.js）
Level1.enemies.forEach(enemyData => {
    let enemy;
    if (enemyData.type === 'goomba') {
        enemy = new Goomba(this, enemyData.x, enemyData.y);
    } else if (enemyData.type === 'koopa') {
        enemy = new Koopa(this, enemyData.x, enemyData.y);
    }
    if (enemy) {
        this.enemies.push(enemy);
    }
});
```

**重构方案**:

1. **实现对象池模式（Object Pool）**:

```javascript
// 新增: public/js/utils/ObjectPool.js
class ObjectPool {
    constructor(scene, createFn, resetFn, initialSize = 10) {
        this.scene = scene;
        this.createFn = createFn;
        this.resetFn = resetFn;
        this.available = [];
        this.inUse = [];
        
        // 预创建对象
        for (let i = 0; i < initialSize; i++) {
            const obj = this.createFn();
            obj.setActive(false);
            obj.setVisible(false);
            this.available.push(obj);
        }
    }
    
    acquire(config) {
        let obj = this.available.pop();
        if (!obj) {
            obj = this.createFn();
        }
        this.resetFn(obj, config);
        obj.setActive(true);
        obj.setVisible(true);
        this.inUse.push(obj);
        return obj;
    }
    
    release(obj) {
        const index = this.inUse.indexOf(obj);
        if (index > -1) {
            this.inUse.splice(index, 1);
            obj.setActive(false);
            obj.setVisible(false);
            this.available.push(obj);
        }
    }
}
```

2. **实现工厂模式统一管理对象创建**:

```javascript
// 新增: public/js/factories/GameObjectFactory.js
class GameObjectFactory {
    constructor(scene) {
        this.scene = scene;
        this.pools = new Map();
        this.registerPools();
    }
    
    registerPools() {
        // 注册敌人类型池
        this.pools.set('goomba', new ObjectPool(
            this.scene,
            () => new Goomba(this.scene, -1000, -1000),
            (obj, config) => {
                obj.reset(config.x, config.y);
            }
        ));
        
        this.pools.set('koopa', new ObjectPool(
            this.scene,
            () => new Koopa(this.scene, -1000, -1000),
            (obj, config) => {
                obj.reset(config.x, config.y);
            }
        ));
    }
    
    createEnemy(type, x, y) {
        const pool = this.pools.get(type);
        if (pool) {
            return pool.acquire({ x, y });
        }
        console.warn(`Unknown enemy type: ${type}`);
        return null;
    }
    
    releaseEnemy(enemy) {
        const pool = this.pools.get(enemy.type);
        if (pool) {
            pool.release(enemy);
        }
    }
}
```

3. **修改Enemy基类支持reset**:

```javascript
// 修改: public/js/objects/Enemy.js
class Enemy {
    constructor(scene, x, y, type) {
        this.scene = scene;
        this.type = type;
        this.state = Constants.EnemyState.PATROL;
        this.direction = Constants.Direction.LEFT;
        this.speed = 0;
        this.isGrounded = false;
        this.sprite = null;
        this.body = null;
    }
    
    // 新增reset方法用于对象池复用
    reset(x, y) {
        this.state = Constants.EnemyState.PATROL;
        this.direction = Constants.Direction.LEFT;
        if (this.sprite) {
            this.sprite.setPosition(x, y);
            this.sprite.body.enable = true;
            this.sprite.setVelocity(0, 0);
        }
    }
}
```

**预期收益**:
- 减少垃圾回收压力，提升游戏性能
- 统一对象创建接口，便于扩展新类型
- 支持动态难度调整（根据玩家表现动态增减敌人）

---

### 建议二：实现事件驱动架构 - 解耦游戏组件

**当前问题分析**:
当前代码中，各模块之间直接相互调用，耦合度较高。例如Player类直接修改全局的`window.GameState`，GameScene直接调用Player的方法。

```javascript
// 当前实现（Player.js）
die() {
    this.state = Constants.PlayerState.DEAD;
    window.GameState.lives--;  // 直接修改全局状态
    // ...
}

// GameScene直接操作Player
onPlayerEnemyCollision(playerSprite, enemySprite) {
    const player = playerSprite.getData('instance');
    const enemy = enemySprite.getData('instance');
    enemy.collideWithPlayer(player);  // 直接调用
}
```

**重构方案**:

1. **实现中央事件总线**:

```javascript
// 新增: public/js/utils/EventBus.js
class EventBus {
    constructor() {
        this.listeners = new Map();
    }
    
    on(event, callback, context = null) {
        if (!this.listeners.has(event)) {
            this.listeners.set(event, []);
        }
        this.listeners.get(event).push({ callback, context });
    }
    
    off(event, callback) {
        if (!this.listeners.has(event)) return;
        const listeners = this.listeners.get(event);
        const index = listeners.findIndex(l => l.callback === callback);
        if (index > -1) {
            listeners.splice(index, 1);
        }
    }
    
    emit(event, data = null) {
        if (!this.listeners.has(event)) return;
        this.listeners.get(event).forEach(({ callback, context }) => {
            try {
                if (context) {
                    callback.call(context, data);
                } else {
                    callback(data);
                }
            } catch (error) {
                console.error(`Error in event listener for ${event}:`, error);
            }
        });
    }
    
    once(event, callback, context = null) {
        const onceWrapper = (data) => {
            this.off(event, onceWrapper);
            callback.call(context, data);
        };
        this.on(event, onceWrapper);
    }
}

// 全局事件总线实例
window.GameEvents = new EventBus();
```

2. **定义标准事件类型**:

```javascript
// 新增: public/js/utils/GameEvents.js
const GameEvents = {
    // 玩家相关事件
    PLAYER_JUMP: 'player:jump',
    PLAYER_LAND: 'player:land',
    PLAYER_GROW: 'player:grow',
    PLAYER_SHRINK: 'player:shrink',
    PLAYER_DIE: 'player:die',
    PLAYER_RESPAWN: 'player:respawn',
    
    // 收集相关事件
    COIN_COLLECTED: 'coin:collected',
    ITEM_COLLECTED: 'item:collected',
    
    // 敌人相关事件
    ENEMY_STOMPED: 'enemy:stomped',
    ENEMY_KILLED: 'enemy:killed',
    
    // 游戏状态事件
    GAME_START: 'game:start',
    GAME_PAUSE: 'game:pause',
    GAME_RESUME: 'game:resume',
    GAME_OVER: 'game:over',
    LEVEL_COMPLETE: 'level:complete',
    LEVEL_RESTART: 'level:restart',
    
    // 分数/状态事件
    SCORE_CHANGED: 'score:changed',
    LIVES_CHANGED: 'lives:changed',
    COINS_CHANGED: 'coins:changed',
    TIME_CHANGED: 'time:changed'
};
```

3. **重构Player类使用事件**:

```javascript
// 修改: public/js/objects/Player.js
grow() {
    if (this.size === 'big') return;
    
    this.state = Constants.PlayerState.GROW;
    this.size = 'big';
    window.GameState.playerSize = 'big';
    
    // 触发事件而非直接修改
    window.GameEvents.emit(GameEvents.PLAYER_GROW, {
        player: this,
        previousSize: 'small',
        currentSize: 'big'
    });
    
    // ... 动画逻辑
}

die() {
    this.state = Constants.PlayerState.DEAD;
    const previousLives = window.GameState.lives;
    window.GameState.lives--;
    
    // 触发事件
    window.GameEvents.emit(GameEvents.PLAYER_DIE, {
        player: this,
        previousLives: previousLives,
        currentLives: window.GameState.lives
    });
    
    window.GameEvents.emit(GameEvents.LIVES_CHANGED, {
        previous: previousLives,
        current: window.GameState.lives
    });
    
    // ... 死亡动画
}
```

4. **重构GameScene订阅事件**:

```javascript
// 修改: public/js/scenes/GameScene.js
create() {
    // ... 原有创建逻辑
    
    // 订阅事件
    this.setupEventListeners();
}

setupEventListeners() {
    // UI更新事件
    window.GameEvents.on(GameEvents.SCORE_CHANGED, this.onScoreChanged, this);
    window.GameEvents.on(GameEvents.COINS_CHANGED, this.onCoinsChanged, this);
    window.GameEvents.on(GameEvents.LIVES_CHANGED, this.onLivesChanged, this);
    window.GameEvents.on(GameEvents.PLAYER_DIE, this.onPlayerDied, this);
    window.GameEvents.on(GameEvents.LEVEL_COMPLETE, this.onLevelComplete, this);
}

onScoreChanged(data) {
    if (this.scoreText) {
        this.scoreText.setText(data.current.toString());
    }
}

onPlayerDied(data) {
    if (data.currentLives <= 0) {
        window.GameEvents.emit(GameEvents.GAME_OVER, {
            score: window.GameState.score,
            coins: window.GameState.coins
        });
    }
}

// 清理事件监听
shutdown() {
    window.GameEvents.off(GameEvents.SCORE_CHANGED, this.onScoreChanged, this);
    window.GameEvents.off(GameEvents.COINS_CHANGED, this.onCoinsChanged, this);
    window.GameEvents.off(GameEvents.LIVES_CHANGED, this.onLivesChanged, this);
    window.GameEvents.off(GameEvents.PLAYER_DIE, this.onPlayerDied, this);
    window.GameEvents.off(GameEvents.LEVEL_COMPLETE, this.onLevelComplete, this);
}
```

**预期收益**:
- 模块间完全解耦，便于单元测试
- 新增功能只需订阅相关事件，无需修改现有代码
- 便于实现保存/回放功能（记录事件序列即可重现游戏过程）
- 支持插件化架构，第三方模块可以监听游戏事件

---

### 建议三：建立自动化测试体系

**当前问题分析**:
项目目前没有测试覆盖，随着功能增加，回归测试成本会越来越高。

**测试方案**:

1. **单元测试（Jest）**:

```javascript
// 新增测试: tests/objects/Player.test.js
const Player = require('../../public/js/objects/Player');

describe('Player', () => {
    let mockScene;
    let player;
    
    beforeEach(() => {
        mockScene = {
            physics: { add: { sprite: jest.fn() } },
            input: { keyboard: { addKeys: jest.fn() } },
            tweens: { add: jest.fn() },
            time: { addEvent: jest.fn(), delayedCall: jest.fn() }
        };
        window.GameState = { playerSize: 'small', isInvincible: false };
    });
    
    test('should initialize with small size by default', () => {
        player = new Player(mockScene, 100, 100);
        expect(player.size).toBe('small');
    });
    
    test('should grow when grow() is called', () => {
        player = new Player(mockScene, 100, 100);
        player.grow();
        expect(player.size).toBe('big');
        expect(window.GameState.playerSize).toBe('big');
    });
    
    test('should not grow if already big', () => {
        window.GameState.playerSize = 'big';
        player = new Player(mockScene, 100, 100);
        player.size = 'big';
        
        const initialState = player.state;
        player.grow();
        
        expect(player.state).toBe(initialState);
    });
    
    test('should take damage and shrink when big', () => {
        window.GameState.playerSize = 'big';
        player = new Player(mockScene, 100, 100);
        player.size = 'big';
        
        player.takeDamage();
        
        expect(player.size).toBe('small');
        expect(player.isInvincible).toBe(true);
    });
    
    test('should die when small and taking damage', () => {
        player = new Player(mockScene, 100, 100);
        player.size = 'small';
        
        const dieSpy = jest.spyOn(player, 'die');
        player.takeDamage();
        
        expect(dieSpy).toHaveBeenCalled();
    });
});
```

2. **集成测试（Playwright）**:

```javascript
// 新增测试: tests/e2e/gameplay.spec.js
const { test, expect } = require('@playwright/test');

test.describe('Gameplay', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('http://localhost:3000');
        // 等待游戏加载
        await page.waitForSelector('#game-container canvas');
    });
    
    test('player can jump', async ({ page }) => {
        // 模拟按键
        await page.keyboard.press('w');
        
        // 等待一小段时间让跳跃发生
        await page.waitForTimeout(500);
        
        // 截图验证（视觉回归测试）
        await expect(page).toHaveScreenshot('player-jumping.png');
    });
    
    test('player can collect coins', async ({ page }) => {
        // 获取初始金币数
        const initialCoins = await page.evaluate(() => window.GameState.coins);
        
        // 移动到金币位置并收集
        await page.keyboard.press('d');
        await page.waitForTimeout(2000);
        
        // 验证金币增加
        const currentCoins = await page.evaluate(() => window.GameState.coins);
        expect(currentCoins).toBeGreaterThan(initialCoins);
    });
    
    test('enemy collision damages player', async ({ page }) => {
        // 获取初始生命数
        const initialLives = await page.evaluate(() => window.GameState.lives);
        
        // 故意撞向敌人
        await page.keyboard.press('d');
        await page.waitForTimeout(3000);
        
        // 验证生命减少
        const currentLives = await page.evaluate(() => window.GameState.lives);
        expect(currentLives).toBeLessThan(initialLives);
    });
});
```

3. **性能测试（Lighthouse CI）**:

```yaml
# 新增配置: .github/workflows/lighthouse.yml
name: Lighthouse CI
on: [push]
jobs:
  lighthouse:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Run Lighthouse CI
        run: |
          npm install -g @lhci/cli@0.12.x
          lhci autorun
```

```json
// 新增配置: lighthouserc.json
{
  "ci": {
    "collect": {
      "url": ["http://localhost:3000"],
      "startServerCommand": "npm start"
    },
    "assert": {
      "assertions": {
        "categories:performance": ["warn", {"minScore": 0.8}],
        "categories:accessibility": ["error", {"minScore": 0.9}]
      }
    }
  }
}
```

**预期收益**:
- 防止回归bug，提高代码信心
- 文档化预期行为，便于新开发者理解代码
- 支持重构，确保修改不会破坏现有功能
- 性能基线监控，及时发现性能退化

---

### 建议四：模块化打包与代码分割

**当前问题分析**:
当前所有JavaScript文件通过script标签直接加载，没有模块打包，导致：
- 全局命名空间污染
- 无法使用npm包
- 没有代码压缩和优化
- 加载性能不佳（串行加载）

**重构方案**:

1. **引入Vite作为构建工具**:

```javascript
// 新增配置: vite.config.js
import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
    root: 'public',
    build: {
        outDir: '../dist',
        rollupOptions: {
            input: {
                main: resolve(__dirname, 'public/index.html')
            },
            output: {
                manualChunks: {
                    // 将Phaser单独打包（大库）
                    phaser: ['phaser'],
                    // 游戏核心逻辑
                    core: ['./public/js/main.js'],
                    // 场景代码
                    scenes: [
                        './public/js/scenes/BootScene.js',
                        './public/js/scenes/PreloadScene.js',
                        './public/js/scenes/GameScene.js',
                        './public/js/scenes/GameOverScene.js',
                        './public/js/scenes/WinScene.js'
                    ]
                }
            }
        }
    },
    server: {
        port: 3000
    }
});
```

2. **改造为ES模块**:

```javascript
// 修改: public/js/objects/Player.js
import { GameConfig } from '../config/config.js';
import { Constants } from '../utils/constants.js';

export class Player {
    // ... 原有代码
}
```

```javascript
// 修改: public/js/scenes/GameScene.js
import { GameConfig } from '../config/config.js';
import { Constants } from '../utils/constants.js';
import { Player } from '../objects/Player.js';
import { Goomba } from '../objects/Goomba.js';
import { Koopa } from '../objects/Koopa.js';
import { Coin } from '../objects/Coin.js';
import { Mushroom } from '../objects/Mushroom.js';
import { Tile } from '../objects/Tile.js';
import { Level1 } from '../levels/Level1.js';

export class GameScene extends Phaser.Scene {
    // ... 原有代码
}
```

```javascript
// 修改: public/js/main.js
import Phaser from 'phaser';
import { GameConfig } from './config/config.js';
import { Constants } from './utils/constants.js';
import { BootScene } from './scenes/BootScene.js';
import { PreloadScene } from './scenes/PreloadScene.js';
import { GameScene } from './scenes/GameScene.js';
import { GameOverScene } from './scenes/GameOverScene.js';
import { WinScene } from './scenes/WinScene.js';

// ... 原有代码
```

3. **更新package.json脚本**:

```json
{
    "scripts": {
        "dev": "vite",
        "build": "vite build",
        "preview": "vite preview",
        "test": "jest",
        "test:e2e": "playwright test"
    }
}
```

4. **懒加载场景**:

```javascript
// 修改: public/js/main.js
class Game {
    constructor() {
        this.config = this.createConfig();
        this.game = new Phaser.Game(this.config);
    }
    
    createConfig() {
        return {
            type: Phaser.AUTO,
            width: GameConfig.width,
            height: GameConfig.height,
            parent: GameConfig.parent,
            physics: GameConfig.physics,
            scene: [], // 初始不加载场景
            backgroundColor: Constants.Colors.SKY_BLUE,
            pixelArt: true,
            antialias: false
        };
    }
    
    async loadScenes() {
        // 动态导入场景
        const [{ BootScene }, { PreloadScene }] = await Promise.all([
            import('./scenes/BootScene.js'),
            import('./scenes/PreloadScene.js')
        ]);
        
        this.game.scene.add('BootScene', BootScene);
        this.game.scene.add('PreloadScene', PreloadScene);
        this.game.scene.start('BootScene');
        
        // 预加载游戏场景
        const [{ GameScene }, { GameOverScene }, { WinScene }] = await Promise.all([
            import('./scenes/GameScene.js'),
            import('./scenes/GameOverScene.js'),
            import('./scenes/WinScene.js')
        ]);
        
        this.game.scene.add('GameScene', GameScene);
        this.game.scene.add('GameOverScene', GameOverScene);
        this.game.scene.add('WinScene', WinScene);
    }
}

window.addEventListener('DOMContentLoaded', () => {
    const game = new Game();
    game.loadScenes();
});
```

**预期收益**:
- 代码分割减少首屏加载时间
- Tree Shaking移除未使用代码
- 可以使用npm生态的所有包
- 开发时热更新（HMR）提升开发效率
- 生产环境代码压缩和优化

---

## 总结

本项目是一个结构清晰的Phaser.js游戏，具备良好的扩展基础。通过以上建议的实施，可以显著提升代码质量、可维护性和性能表现。

**实施优先级建议**:
1. **高优先级**: 事件驱动架构（建议二）- 影响面广，越早实施收益越大
2. **中优先级**: 模块化打包（建议四）- 改善开发体验和部署流程
3. **中优先级**: 对象池模式（建议一）- 性能优化，在对象增多时实施
4. **低优先级**: 测试体系（建议三）- 代码稳定后补充测试
