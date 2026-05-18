/**
 * 玩家类（马里奥）
 * 负责玩家的移动、跳跃、蹲下、成长等逻辑
 */

class Player {
    /**
     * 构造函数
     * @param {Phaser.Scene} scene - 场景引用
     * @param {number} x - 初始X坐标
     * @param {number} y - 初始Y坐标
     */
    constructor(scene, x, y) {
        this.scene = scene;
        
        // 玩家状态
        this.size = window.GameState.playerSize || 'small'; // small, big
        this.state = Constants.PlayerState.IDLE;
        this.direction = Constants.Direction.RIGHT;
        this.isInvincible = window.GameState.isInvincible || false;
        this.invincibleTimer = 0;
        
        // 物理属性
        this.speed = GameConfig.player.speed;
        this.jumpForce = GameConfig.player.jumpForce;
        this.isGrounded = false;
        this.isJumping = false;
        this.isCrouching = false;
        
        // 创建精灵
        this.createSprite(x, y);
        
        // 创建输入控制
        this.createControls();
    }
    
    /**
     * 创建玩家精灵
     */
    createSprite(x, y) {
        const texture = this.size === 'big' ? 'player_big_idle' : 'player_small_idle';
        
        this.sprite = this.scene.physics.add.sprite(x, y, texture);
        this.sprite.setOrigin(0.5, 1);
        
        // 设置碰撞检测
        this.updateCollider();
        
        // 设置边界碰撞（防止移出屏幕底部即死亡
        this.sprite.setCollideWorldBounds(true);
        
        // 设置精灵数据
        this.sprite.setData('type', Constants.CollisionType.PLAYER);
        this.sprite.setData('instance', this);
    }
    
    /**
     * 更新碰撞体大小
     * 使用 center=true 让碰撞体自动居中
     */
    updateCollider() {
        if (this.size === 'big') {
            this.sprite.body.setSize(14, 28, true);
        } else {
            this.sprite.body.setSize(14, 14, true);
        }
    }
    
    /**
     * 创建输入控制
     */
    createControls() {
        this.cursors = this.scene.input.keyboard.addKeys({
            up: Phaser.Input.Keyboard.KeyCodes.W,
            down: Phaser.Input.Keyboard.KeyCodes.S,
            left: Phaser.Input.Keyboard.KeyCodes.A,
            right: Phaser.Input.Keyboard.KeyCodes.D,
            jump: Phaser.Input.Keyboard.KeyCodes.W
        });
    }
    
    /**
     * 更新玩家（每帧调用）
     * @param {number} time - 当前时间
     * @param {number} delta - 与上一帧的时间差
     */
    update(time, delta) {
        // 检查是否在地面
        this.isGrounded = this.sprite.body.touching.down || this.sprite.body.onFloor();
        
        // 更新无敌状态
        this.updateInvincibility(delta);
        
        // 如果正在成长或死亡，不处理输入
        if (this.state === Constants.PlayerState.GROW || 
            this.state === Constants.PlayerState.SHRINK ||
            this.state === Constants.PlayerState.DEAD) {
            return;
        }
        
        // 处理输入
        this.handleInput();
        
        // 更新状态
        this.updateState();
        
        // 更新动画
        this.updateAnimation();
    }
    
    /**
     * 处理输入
     */
    handleInput() {
        // 蹲下（只有大马里奥才能蹲下）
        if (this.size === 'big' && this.cursors.down.isDown && this.isGrounded) {
            this.crouch();
        } else if (this.isCrouching) {
            // 检查上方是否有空间可以站起来
            if (!this.cursors.down.isDown) {
                this.standUp();
            }
        }
        
        // 如果在蹲下状态，不处理左右移动
        if (this.isCrouching) {
            this.stopMoving();
            return;
        }
        
        // 左右移动
        if (this.cursors.left.isDown) {
            this.moveLeft();
        } else if (this.cursors.right.isDown) {
            this.moveRight();
        } else {
            this.stopMoving();
        }
        
        // 跳跃
        if (this.cursors.up.isDown && this.isGrounded && !this.isCrouching) {
            this.jump();
        }
    }
    
    /**
     * 向左移动
     */
    moveLeft() {
        this.direction = Constants.Direction.LEFT;
        this.sprite.setFlipX(true);
        this.sprite.setVelocityX(-this.speed);
    }
    
    /**
     * 向右移动
     */
    moveRight() {
        this.direction = Constants.Direction.RIGHT;
        this.sprite.setFlipX(false);
        this.sprite.setVelocityX(this.speed);
    }
    
    /**
     * 停止移动
     */
    stopMoving() {
        this.sprite.setVelocityX(0);
    }
    
    /**
     * 跳跃
     */
    jump() {
        this.isJumping = true;
        this.sprite.setVelocityY(this.jumpForce);
        this.state = Constants.PlayerState.JUMP;
    }
    
    /**
     * 蹲下（只有大马里奥才能蹲下）
     */
    crouch() {
        if (this.isCrouching) return;
        if (this.size !== 'big') return;
        
        this.isCrouching = true;
        this.state = Constants.PlayerState.CROUCH;
        this.stopMoving();
        
        // 大马里奥精灵高度约为 28
        // 蹲下时碰撞体高度变为 16（大约小马里奥高度
        // 精灵原点在 (0.5, 1) 即底部中心
        // 精灵左上角 = (x - width/2, y - 28)
        // 碰撞体需要从底部向上 16 像素
        // offsetY = 精灵高度 - 碰撞体高度 = 28 - 16 = 12
        
        const spriteWidth = this.sprite.width;
        const spriteHeight = this.sprite.height;
        const colliderWidth = 14;
        const colliderHeight = 16;
        
        this.sprite.body.setSize(colliderWidth, colliderHeight, false);
        
        // 计算偏移
        // offsetX = (spriteWidth - colliderWidth) / 2
        // offsetY = spriteHeight - colliderHeight
        const offsetX = (spriteWidth - colliderWidth) / 2;
        const offsetY = spriteHeight - colliderHeight;
        this.sprite.body.setOffset(offsetX, offsetY);
    }
    
    /**
     * 站起来
     */
    standUp() {
        if (!this.isCrouching) return;
        
        this.isCrouching = false;
        
        // 恢复原始碰撞体
        this.updateCollider();
    }
    
    /**
     * 更新状态
     */
    updateState() {
        if (this.isJumping && !this.isGrounded) {
            this.state = Constants.PlayerState.JUMP;
        } else if (this.isCrouching) {
            this.state = Constants.PlayerState.CROUCH;
        } else if (Math.abs(this.sprite.body.velocity.x) > 10) {
            this.state = Constants.PlayerState.WALK;
        } else if (this.isGrounded) {
            this.state = Constants.PlayerState.IDLE;
        }
    }
    
    /**
     * 更新动画
     */
    updateAnimation() {
        // 简单的动画切换逻辑
        // 由于我们使用的是简单的图形，这里只是简单地缩放或旋转
    }
    
    /**
     * 吃蘑菇（变大）
     */
    grow() {
        if (this.size === 'big') return;
        
        this.state = Constants.PlayerState.GROW;
        this.size = 'big';
        window.GameState.playerSize = 'big';
        
        // 保存当前位置
        const x = this.sprite.x;
        const y = this.sprite.y;
        
        // 销毁旧精灵
        this.sprite.destroy();
        
        // 创建新的大马里奥精灵
        this.createSprite(x, y);
        
        // 添加成长动画效果
        this.sprite.setScale(0.1);
        this.scene.tweens.add({
            targets: this.sprite,
            scale: 1,
            duration: 300,
            yoyo: true,
            repeat: 2,
            onComplete: () => {
                this.state = Constants.PlayerState.IDLE;
            }
        });
    }
    
    /**
     * 受伤（变小或死亡）
     */
    takeDamage() {
        if (this.isInvincible) return;
        
        if (this.size === 'big') {
            // 大马里奥 -> 小马里奥
            this.shrink();
        } else {
            // 小马里奥 -> 死亡
            this.die();
        }
    }
    
    /**
     * 变小
     */
    shrink() {
        this.state = Constants.PlayerState.SHRINK;
        this.size = 'small';
        window.GameState.playerSize = 'small';
        
        // 保存当前位置
        const x = this.sprite.x;
        const y = this.sprite.y;
        
        // 销毁旧精灵
        this.sprite.destroy();
        
        // 创建新的小马里奥精灵
        this.createSprite(x, y);
        
        // 进入无敌状态
        this.makeInvincible(2000);
        
        this.state = Constants.PlayerState.IDLE;
    }
    
    /**
     * 死亡
     */
    die() {
        this.state = Constants.PlayerState.DEAD;
        window.GameState.lives--;
        
        // 禁用物理
        this.sprite.body.enable = false;
        
        // 死亡动画：向上跳起然后下落
        this.scene.tweens.add({
            targets: this.sprite,
            y: this.sprite.y - 100,
            duration: 300,
            yoyo: false,
            onComplete: () => {
                this.scene.tweens.add({
                    targets: this.sprite,
                    y: GameConfig.height + 100,
                    duration: 500,
                    onComplete: () => {
                        // 检查是否还有生命
                        if (window.GameState.lives <= 0) {
                            // 游戏结束
                            this.scene.scene.start('GameOverScene', {
                                score: window.GameState.score,
                                coins: window.GameState.coins
                            });
                        } else {
                            // 重新开始当前关卡
                            this.scene.restartLevel();
                        }
                    }
                });
            }
        });
    }
    
    /**
     * 进入无敌状态
     * @param {number} duration - 无敌持续时间（毫秒）
     */
    makeInvincible(duration = 2000) {
        this.isInvincible = true;
        window.GameState.isInvincible = true;
        this.invincibleTimer = duration;
        
        // 闪烁效果
        this.blinkTimer = this.scene.time.addEvent({
            delay: 100,
            callback: () => {
                this.sprite.alpha = this.sprite.alpha === 1 ? 0.5 : 1;
            },
            loop: true
        });
    }
    
    /**
     * 更新无敌状态
     * @param {number} delta - 时间增量
     */
    updateInvincibility(delta) {
        if (!this.isInvincible) return;
        
        this.invincibleTimer -= delta;
        
        if (this.invincibleTimer <= 0) {
            this.isInvincible = false;
            window.GameState.isInvincible = false;
            this.sprite.alpha = 1;
            
            if (this.blinkTimer) {
                this.blinkTimer.remove();
                this.blinkTimer = null;
            }
        }
    }
    
    /**
     * 获取精灵
     */
    getSprite() {
        return this.sprite;
    }
    
    /**
     * 销毁玩家
     */
    destroy() {
        if (this.sprite) {
            this.sprite.destroy();
        }
    }
}
