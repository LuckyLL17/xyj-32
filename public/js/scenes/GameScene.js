/**
 * 游戏主场景
 * 整合所有游戏组件，实现游戏的核心逻辑
 */

class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
        
        // 游戏对象
        this.player = null;
        this.enemies = [];
        this.items = [];
        this.tiles = [];
        this.coins = [];
        
        // UI元素
        this.scoreText = null;
        this.coinText = null;
        this.livesText = null;
        this.timeText = null;
        
        // 游戏时间
        this.gameTimer = 0;
        this.maxTime = 300; // 5分钟
    }
    
    /**
     * 初始化场景
     */
    init() {
        console.log('GameScene: 初始化...');
        
        // 确保游戏状态正确
        if (window.GameState.lives <= 0) {
            window.GameState.lives = 3;
        }
        if (window.GameState.playerSize !== 'small' && window.GameState.playerSize !== 'big') {
            window.GameState.playerSize = 'small';
        }
        
        // 重置游戏对象数组
        this.enemies = [];
        this.items = [];
        this.tiles = [];
        this.coins = [];
    }
    
    /**
     * 预加载资源
     */
    preload() {
        console.log('GameScene: 预加载中...');
    }
    
    /**
     * 创建场景内容
     */
    create() {
        console.log('GameScene: 创建游戏...');
        
        // 设置世界边界
        this.physics.world.setBounds(0, 0, Level1.info.width, Level1.info.height);
        
        // 创建背景
        this.createBackground();
        
        // 创建地形
        this.createTerrain();
        
        // 创建敌人
        this.createEnemies();
        
        // 创建金币
        this.createCoins();
        
        // 创建玩家
        this.createPlayer();
        
        // 创建UI
        this.createUI();
        
        // 设置碰撞检测
        this.setupCollisions();
        
        // 设置相机跟随
        this.cameras.main.setBounds(0, 0, Level1.info.width, Level1.info.height);
        this.cameras.main.startFollow(this.player.getSprite(), false, 0.1, 0.1);
    }
    
    /**
     * 创建背景
     */
    createBackground() {
        // 设置背景颜色
        this.cameras.main.setBackgroundColor(Constants.Colors.SKY_BLUE);
        
        // 创建云朵
        Level1.background.clouds.forEach(cloud => {
            const cloudGraphics = this.add.graphics();
            cloudGraphics.fillStyle(Constants.Colors.CLOUD_WHITE, 0.9);
            
            // 简单的云朵形状
            cloudGraphics.fillEllipse(cloud.x, cloud.y, 40 * cloud.scale, 20 * cloud.scale);
            cloudGraphics.fillEllipse(cloud.x - 30 * cloud.scale, cloud.y + 5, 30 * cloud.scale, 15 * cloud.scale);
            cloudGraphics.fillEllipse(cloud.x + 30 * cloud.scale, cloud.y + 5, 30 * cloud.scale, 15 * cloud.scale);
            
            cloudGraphics.generateTexture(`cloud_${cloud.x}`, 100, 50);
            const cloudSprite = this.add.sprite(cloud.x, cloud.y, `cloud_${cloud.x}`);
            cloudSprite.setOrigin(0.5, 0.5);
            cloudGraphics.destroy();
        });
        
        // 创建山丘
        Level1.background.hills.forEach(hill => {
            const hillGraphics = this.add.graphics();
            hillGraphics.fillStyle(Constants.Colors.GROUND_GREEN);
            
            // 简单的山丘形状（三角形
            hillGraphics.beginPath();
            hillGraphics.moveTo(hill.x, hill.y);
            hillGraphics.lineTo(hill.x + hill.width, hill.y);
            hillGraphics.lineTo(hill.x + hill.width / 2, hill.y - 60);
            hillGraphics.closePath();
            hillGraphics.fillPath();
            
            hillGraphics.generateTexture(`hill_${hill.x}`, hill.width + 10, 70);
            const hillSprite = this.add.sprite(hill.x + hill.width / 2, hill.y - 30, `hill_${hill.x}`);
            hillSprite.setOrigin(0.5, 0.5);
            hillGraphics.destroy();
        });
    }
    
    /**
     * 创建地形
     */
    createTerrain() {
        const tileSize = GameConfig.game.tileSize;
        
        // 创建地面行
        Level1.terrain.forEach(terrain => {
            if (terrain.type === 'ground_row') {
                for (let i = 0; i < terrain.length; i++) {
                    const x = terrain.x + i * terrain.tileSize + terrain.tileSize / 2;
                    const y = terrain.y;
                    
                    const tile = new Tile(
                        this,
                        x,
                        y,
                        Constants.CollisionType.GROUND
                    );
                    
                    this.tiles.push(tile);
                }
            } else if (terrain.type === 'platform') {
                for (let i = 0; i < terrain.width; i++) {
                    const x = terrain.x + i * terrain.tileSize + terrain.tileSize / 2;
                    const y = terrain.y;
                    
                    const tile = new Tile(
                        this,
                        x,
                        y,
                        Constants.CollisionType.PLATFORM
                    );
                    
                    this.tiles.push(tile);
                }
            }
        });
        
        // 创建砖块和问号块
        Level1.blocks.forEach(block => {
            const type = block.type === 'question' 
                ? Constants.CollisionType.QUESTION 
                : Constants.CollisionType.BRICK;
            
            const tile = new Tile(
                this,
                block.x + tileSize / 2,
                block.y,
                type
            );
            
            // 如果问号块包含道具
            if (block.type === 'question' && block.item) {
                if (block.item === 'mushroom') {
                    console.log('[DEBUG] 创建蘑菇在:', block.x + tileSize / 2, block.y - tileSize);
                    const mushroom = new Mushroom(
                        this,
                        block.x + tileSize / 2,
                        block.y - tileSize,
                        true
                    );
                    this.items.push(mushroom);
                    tile.setItem(mushroom);
                    console.log('[DEBUG] 蘑菇已创建, tile.containsItem:', tile.containsItem, 'tile.itemInstance:', tile.itemInstance);
                }
            }
            
            this.tiles.push(tile);
        });
        
        // 创建管道
        Level1.pipes.forEach(pipe => {
            for (let h = 0; h < pipe.height; h++) {
                const x = pipe.x + 32; // 管道中心
                const y = pipe.y - h * 64;
                
                const tile = new Tile(
                    this,
                    x,
                    y,
                    Constants.CollisionType.PIPE
                );
                
                this.tiles.push(tile);
            }
        });
    }
    
    /**
     * 创建敌人
     */
    createEnemies() {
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
    }
    
    /**
     * 创建金币
     */
    createCoins() {
        Level1.coins.forEach(coinData => {
            const coin = new Coin(
                this,
                coinData.x,
                coinData.y,
                false
            );
            
            this.coins.push(coin);
        });
    }
    
    /**
     * 创建玩家
     */
    createPlayer() {
        this.player = new Player(
            this,
            Level1.info.startX,
            Level1.info.startY
        );
    }
    
    /**
     * 创建UI
     */
    createUI() {
        // 创建文本样式
        const textStyle = {
            fontSize: '18px',
            fill: '#ffffff',
            fontFamily: 'Arial',
            fontWeight: 'bold',
            stroke: '#000000',
            strokeThickness: 2
        };
        
        // 分数
        this.add.text(20, 20, '得分', textStyle);
        this.scoreText = this.add.text(20, 45, '0', textStyle);
        
        // 金币
        this.add.text(200, 20, '金币', textStyle);
        this.coinText = this.add.text(200, 45, '0', textStyle);
        
        // 生命
        this.add.text(380, 20, '生命', textStyle);
        this.livesText = this.add.text(380, 45, 'x3', textStyle);
        
        // 时间
        this.add.text(560, 20, '时间', textStyle);
        this.timeText = this.add.text(560, 45, '300', textStyle);
        
        // 设置UI固定在屏幕上
        this.scoreText.setScrollFactor(0);
        this.coinText.setScrollFactor(0);
        this.livesText.setScrollFactor(0);
        this.timeText.setScrollFactor(0);
        
        this.add.text(20, 20, '得分', textStyle).setScrollFactor(0);
        this.add.text(200, 20, '金币', textStyle).setScrollFactor(0);
        this.add.text(380, 20, '生命', textStyle).setScrollFactor(0);
        this.add.text(560, 20, '时间', textStyle).setScrollFactor(0);
    }
    
    /**
     * 设置碰撞检测
     */
    setupCollisions() {
        const playerSprite = this.player.getSprite();
        
        // 玩家与地形的碰撞
        this.tiles.forEach(tile => {
            const tileSprite = tile.getSprite();
            
            // 添加碰撞器
            this.physics.add.collider(playerSprite, tileSprite, 
                (player, tileObj) => this.onPlayerTileCollision(player, tileObj),
                null,
                this
            );
            
            // 敌人与地形的碰撞
            this.enemies.forEach(enemy => {
                this.physics.add.collider(enemy.getSprite(), tileSprite);
            });
            
            // 道具与地形的碰撞
            this.items.forEach(item => {
                this.physics.add.collider(item.getSprite(), tileSprite);
            });
        });
        
        // 玩家与敌人的碰撞
        this.enemies.forEach(enemy => {
            this.physics.add.overlap(
                playerSprite,
                enemy.getSprite(),
                (player, enemySprite) => this.onPlayerEnemyCollision(player, enemySprite),
                null,
                this
            );
        });
        
        // 玩家与金币的碰撞
        this.coins.forEach(coin => {
            this.physics.add.overlap(
                playerSprite,
                coin.getSprite(),
                (player, coinSprite) => this.onPlayerCoinCollision(player, coinSprite),
                null,
                this
            );
        });
        
        // 玩家与道具的碰撞
        this.items.forEach(item => {
            this.physics.add.overlap(
                playerSprite,
                item.getSprite(),
                (player, itemSprite) => this.onPlayerItemCollision(player, itemSprite),
                null,
                this
            );
        });
        
        // 敌人之间的碰撞
        for (let i = 0; i < this.enemies.length; i++) {
            for (let j = i + 1; j < this.enemies.length; j++) {
                this.physics.add.collider(
                    this.enemies[i].getSprite(),
                    this.enemies[j].getSprite(),
                    (enemy1, enemy2) => this.onEnemyEnemyCollision(enemy1, enemy2),
                    null,
                    this
                );
            }
        }
    }
    
    /**
     * 玩家与地形碰撞
     */
    onPlayerTileCollision(playerSprite, tileSprite) {
        const tile = tileSprite.getData('instance');
        const player = playerSprite.getData('instance');
        
        if (!tile || !player) {
            return;
        }
        
        // 只处理问号块和砖块
        const tileType = tileSprite.getData('type');
        
        if (tileType !== Constants.CollisionType.QUESTION && 
            tileType !== Constants.CollisionType.BRICK) {
            return;
        }
        
        // 检测是否从下方撞击
        const playerBody = playerSprite.body;
        
        // 玩家向上运动（跳跃中）
        const isMovingUp = playerBody.velocity.y < 0;
        
        // 在 Phaser 坐标系中，y=0 是屏幕顶部，y 越大位置越靠下
        // 玩家在砖块下方意味着：玩家.y > 砖块.y
        const isBelow = playerSprite.y > tileSprite.y;
        
        // 玩家顶部接近砖块底部（误差范围）
        // 使用碰撞体高度而不是精灵高度
        const playerTop = playerSprite.y - playerBody.height;
        const tileBottom = tileSprite.y;
        const verticalDistance = Math.abs(tileBottom - playerTop);
        const isCloseEnough = verticalDistance < 40;
        
        // 调试日志（每60帧输出一次，避免刷屏）
        if (Math.random() < 0.02) {
            console.log('[DEBUG] 碰撞检测:', {
                tileType: tileType,
                isHit: tile.isHit,
                playerY: playerSprite.y,
                playerTop: playerTop,
                tileBottom: tileBottom,
                verticalDistance: verticalDistance,
                isMovingUp: isMovingUp,
                isBelow: isBelow,
                isCloseEnough: isCloseEnough,
                velocityY: playerBody.velocity.y,
                touchingUp: playerBody.touching.up
            });
        }
        
        // 三种条件满足任意一种即可触发
        // 1. 玩家向上跳跃 + 玩家在砖块下方 + 距离足够近
        // 2. 物理引擎检测到玩家顶部接触（touching.up）
        if ((isMovingUp && isBelow && isCloseEnough) || playerBody.touching.up) {
            console.log('[DEBUG] >>> 触发 hitFromBelow <<<');
            tile.hitFromBelow(player);
        }
    }
    
    /**
     * 玩家与敌人碰撞
     */
    onPlayerEnemyCollision(playerSprite, enemySprite) {
        const player = playerSprite.getData('instance');
        const enemy = enemySprite.getData('instance');
        
        if (!player || !enemy) return;
        
        // 检查是否从上方踩踏
        const playerBottom = playerSprite.y;
        const enemyTop = enemySprite.y - enemySprite.height;
        
        // 玩家在下降且位置在敌人上方
        if (playerSprite.body.velocity.y > 0 && 
            playerBottom - 10 < enemyTop + 10) {
            
            // 踩踏敌人
            enemy.stomp();
            
            // 玩家弹跳
            playerSprite.setVelocityY(GameConfig.player.jumpForce * 0.5);
            
        } else {
            // 侧面碰撞 - 玩家受伤
            enemy.collideWithPlayer(player);
        }
    }
    
    /**
     * 玩家与金币碰撞
     */
    onPlayerCoinCollision(playerSprite, coinSprite) {
        const player = playerSprite.getData('instance');
        const coin = coinSprite.getData('instance');
        
        if (!player || !coin) return;
        
        coin.collect(player);
    }
    
    /**
     * 玩家与道具碰撞
     */
    onPlayerItemCollision(playerSprite, itemSprite) {
        const player = playerSprite.getData('instance');
        const item = itemSprite.getData('instance');
        
        if (!player || !item) return;
        
        item.collect(player);
    }
    
    /**
     * 敌人之间碰撞
     */
    onEnemyEnemyCollision(enemy1Sprite, enemy2Sprite) {
        const enemy1 = enemy1Sprite.getData('instance');
        const enemy2 = enemy2Sprite.getData('instance');
        
        if (!enemy1 || !enemy2) return;
        
        // 检查是否有移动的龟壳
        enemy1.collideWithEnemy(enemy2);
        enemy2.collideWithEnemy(enemy1);
    }
    
    /**
     * 更新场景（每帧调用）
     * @param {number} time - 当前时间
     * @param {number} delta - 与上一帧的时间差
     */
    update(time, delta) {
        // 更新玩家
        if (this.player) {
            this.player.update(time, delta);
        }
        
        // 更新敌人
        this.enemies.forEach(enemy => {
            if (enemy.getSprite() && enemy.getSprite().scene) {
                enemy.update(time, delta);
            }
        });
        
        // 更新道具
        this.items.forEach(item => {
            if (item.getSprite() && item.getSprite().scene) {
                item.update(time, delta);
            }
        });
        
        // 更新金币
        this.coins.forEach(coin => {
            if (coin.getSprite() && coin.getSprite().scene) {
                coin.update(time, delta);
            }
        });
        
        // 更新UI
        this.updateUI();
        
        // 检查游戏状态
        this.checkGameState();
        
        // 检查掉落（掉出屏幕底部
        this.checkFall();
    }
    
    /**
     * 更新UI
     */
    updateUI() {
        if (this.scoreText) {
            this.scoreText.setText(window.GameState.score.toString());
        }
        
        if (this.coinText) {
            this.coinText.setText(window.GameState.coins.toString());
        }
        
        if (this.livesText) {
            this.livesText.setText(`x${window.GameState.lives}`);
        }
        
        if (this.timeText) {
            // 更新时间（简单的倒计时
            this.gameTimer += 1/60;
            const remainingTime = Math.max(0, Math.floor(this.maxTime - this.gameTimer));
            this.timeText.setText(remainingTime.toString());
            
            // 时间到
            if (remainingTime <= 0) {
                this.player.takeDamage();
            }
        }
    }
    
    /**
     * 检查游戏状态
     */
    checkGameState() {
        // 检查是否到达终点
        if (this.player && this.player.getSprite()) {
            const playerX = this.player.getSprite().x;
            
            if (playerX >= Level1.info.goalX) {
                // 关卡完成
                this.scene.start('WinScene', {
                    score: window.GameState.score,
                    coins: window.GameState.coins,
                    level: window.GameState.currentLevel
                });
            }
        }
    }
    
    /**
     * 检查玩家是否掉落
     */
    checkFall() {
        if (this.player && this.player.getSprite()) {
            const playerY = this.player.getSprite().y;
            
            // 掉出屏幕底部
            if (playerY > GameConfig.height + 100) {
                this.player.die();
            }
        }
    }
    
    /**
     * 重新开始关卡
     */
    restartLevel() {
        // 保留玩家大小和无敌状态
        const savedSize = window.GameState.playerSize;
        const savedInvincible = window.GameState.isInvincible;
        
        // 重置分数不重置，只重置位置
        
        // 重新启动场景
        this.scene.restart();
    }
}
