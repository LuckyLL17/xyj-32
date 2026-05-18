/**
 * 蘑菇类（Mushroom）
 * 继承自 Item 基类，实现蘑菇的特定行为
 * 吃蘑菇后玩家会变大
 */

class Mushroom extends Item {
    /**
     * 构造函数
     * @param {Phaser.Scene} scene - 场景引用
     * @param {number} x - 初始X坐标
     * @param {number} y - 初始Y坐标
     * @param {boolean} isFromBlock - 是否来自问号块（需要先隐藏）
     */
    constructor(scene, x, y, isFromBlock = false) {
        super(scene, x, y, 'mushroom');
        
        this.score = GameConfig.item.mushroom.score;
        this.speed = GameConfig.item.mushroom.speed;
        this.direction = Constants.Direction.RIGHT;
        this.isFromBlock = isFromBlock;
        this.isGrounded = false;
        
        this.createSprite(x, y);
    }
    
    /**
     * 创建蘑菇精灵
     */
    createSprite(x, y) {
        this.sprite = this.scene.physics.add.sprite(x, y, 'mushroom');
        this.sprite.setOrigin(0.5, 1);
        
        // 设置碰撞体 - 使用 center=true 自动居中
        this.sprite.body.setSize(14, 14, true);
        
        // 设置物理属性
        this.sprite.setCollideWorldBounds(true);
        this.sprite.setBounce(0);
        this.sprite.setGravityY(GameConfig.game.gravity);
        
        // 如果来自问号块，先隐藏并禁用物理
        if (this.isFromBlock) {
            this.isActive = false;
            this.sprite.visible = false;
            this.sprite.body.enable = false;
        }
        
        // 设置精灵数据
        this.sprite.setData('type', Constants.CollisionType.MUSHROOM);
        this.sprite.setData('instance', this);
    }
    
    /**
     * 更新蘑菇（每帧调用）
     * @param {number} time - 当前时间
     * @param {number} delta - 与上一帧的时间差
     */
    update(time, delta) {
        if (!this.isActive) return;
        
        // 检查是否在地面
        this.isGrounded = this.sprite.body.touching.down || this.sprite.body.onFloor();
        
        // 移动
        this.move();
        
        // 检查墙壁碰撞
        this.checkWall();
        
        // 更新动画
        this.updateAnimation();
    }
    
    /**
     * 移动
     */
    move() {
        // 蘑菇始终水平移动，不管是否在地面上
        if (this.direction === Constants.Direction.LEFT) {
            this.sprite.setVelocityX(-this.speed);
        } else {
            this.sprite.setVelocityX(this.speed);
        }
    }
    
    /**
     * 检查墙壁
     */
    checkWall() {
        // 检查是否碰到左右墙壁
        if (this.sprite.body.blocked.left || this.sprite.body.blocked.right) {
            this.turnAround();
        }
        
        // 或者碰到其他障碍物
        if (this.sprite.body.touching.left || this.sprite.body.touching.right) {
            // 忽略和玩家的碰撞
            // 其他情况就转向
        }
    }
    
    /**
     * 转身
     */
    turnAround() {
        this.direction = -this.direction;
    }
    
    /**
     * 更新动画
     */
    updateAnimation() {
        // 蘑菇没有复杂动画，这里可以添加一些简单的浮动效果
    }
    
    /**
     * 被收集
     * @param {Player} player - 玩家实例
     */
    collect(player) {
        if (this.isCollected) return;
        
        this.isCollected = true;
        
        // 让玩家变大
        if (player) {
            player.grow();
        }
        
        // 添加分数
        window.GameState.score += this.score;
        
        // 播放收集动画
        this.playCollectAnimation();
    }
    
    /**
     * 播放收集动画
     */
    playCollectAnimation() {
        // 蘑菇被收集时的动画：闪烁然后消失
        this.scene.tweens.add({
            targets: this.sprite,
            scale: 1.5,
            alpha: 0,
            duration: 300,
            ease: 'Quad.easeOut',
            onComplete: () => {
                this.destroy();
            }
        });
    }
    
    /**
     * 激活蘑菇（从问号块中弹出）
     */
    activate() {
        console.log('[DEBUG] Mushroom.activate 被调用');
        this.isActive = true;
        this.sprite.visible = true;
        this.sprite.body.enable = true;
        
        // 先向上弹出一点，然后受重力下落
        this.sprite.setVelocityY(-150);
        console.log('[DEBUG] 蘑菇已激活, visible:', this.sprite.visible, 'body.enable:', this.sprite.body.enable, 'velocityY:', this.sprite.body.velocity.y);
    }
    
    /**
     * 与地形碰撞
     * @param {Phaser.GameObjects.GameObject} tile - 碰撞的地形块
     */
    collideWithTile(tile) {
        // 如果碰到墙壁，转向
        // 这里简化处理，在 update 中已经处理了
    }
}
