/**
 * 板栗仔类（Goomba）
 * 继承自 Enemy 基类，实现板栗仔的特定行为
 */

class Goomba extends Enemy {
    /**
     * 构造函数
     * @param {Phaser.Scene} scene - 场景引用
     * @param {number} x - 初始X坐标
     * @param {number} y - 初始Y坐标
     */
    constructor(scene, x, y) {
        super(scene, x, y, 'goomba');
        
        this.speed = GameConfig.enemy.goomba.speed;
        this.score = GameConfig.enemy.goomba.score;
        
        this.createSprite(x, y);
    }
    
    /**
     * 创建板栗仔精灵
     */
    createSprite(x, y) {
        this.sprite = this.scene.physics.add.sprite(x, y, 'goomba');
        this.sprite.setOrigin(0.5, 1);
        
        // 设置碰撞体 - 使用 center=true 自动居中
        this.sprite.body.setSize(14, 12, true);
        
        // 设置物理属性
        this.sprite.setCollideWorldBounds(true);
        this.sprite.setBounce(0);
        
        // 设置精灵数据
        this.sprite.setData('type', Constants.CollisionType.GOOMBA);
        this.sprite.setData('instance', this);
    }
    
    /**
     * 被玩家踩踏
     */
    stomp() {
        if (this.state === Constants.EnemyState.DEAD) return;
        
        // 切换到被踩扁的精灵
        this.sprite.setTexture('goomba_flat');
        
        // 调整碰撞体
        this.sprite.body.setSize(14, 4, true);
        this.sprite.body.setOffset(1, 12);
        
        // 禁用物理
        this.sprite.body.enable = false;
        
        // 死亡
        this.die();
    }
    
    /**
     * 获取分数
     */
    getScore() {
        return this.score;
    }
    
    /**
     * 更新动画
     */
    updateAnimation() {
        // 简单的移动动画：如果有移动速度，就轻微上下浮动
        if (this.state === Constants.EnemyState.PATROL && Math.abs(this.sprite.body.velocity.x) > 0) {
            // 这里可以添加简单的动画效果
            // 由于我们是用简单的图形，这里就不做复杂动画了
        }
    }
    
    /**
     * 与其他敌人碰撞
     * @param {Enemy} otherEnemy - 其他敌人
     */
    collideWithEnemy(otherEnemy) {
        // 如果是被移动的龟壳碰到，就死亡
        if (otherEnemy instanceof Koopa && otherEnemy.state === Constants.EnemyState.SHELL_MOVING) {
            this.dieFromShell();
        }
    }
    
    /**
     * 被龟壳撞死
     */
    dieFromShell() {
        this.state = Constants.EnemyState.DEAD;
        
        // 禁用物理但让精灵向上飞出屏幕
        this.sprite.body.enable = false;
        
        // 添加分数
        window.GameState.score += this.getScore() * 2; // 被龟壳撞死分数翻倍
        
        // 死亡动画：向上飞起然后下落出屏幕
        this.sprite.setVelocityY(-300);
        this.sprite.setFlipY(true);
        
        this.scene.tweens.add({
            targets: this.sprite,
            y: GameConfig.height + 100,
            duration: 1000,
            onComplete: () => {
                this.destroy();
            }
        });
    }
}
