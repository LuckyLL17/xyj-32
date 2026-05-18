/**
 * 乌龟类（Koopa）
 * 继承自 Enemy 基类，实现乌龟的特定行为
 */

class Koopa extends Enemy {
    /**
     * 构造函数
     * @param {Phaser.Scene} scene - 场景引用
     * @param {number} x - 初始X坐标
     * @param {number} y - 初始Y坐标
     */
    constructor(scene, x, y) {
        super(scene, x, y, 'koopa');
        
        this.speed = GameConfig.enemy.koopa.speed;
        this.shellSpeed = GameConfig.enemy.koopa.shellSpeed;
        this.score = GameConfig.enemy.koopa.score;
        
        this.createSprite(x, y);
    }
    
    /**
     * 创建乌龟精灵
     */
    createSprite(x, y) {
        this.sprite = this.scene.physics.add.sprite(x, y, 'koopa');
        this.sprite.setOrigin(0.5, 1);
        
        // 设置碰撞体 - 使用 center=true 自动居中
        this.sprite.body.setSize(14, 20, true);
        
        // 设置物理属性
        this.sprite.setCollideWorldBounds(true);
        this.sprite.setBounce(0);
        
        // 设置精灵数据
        this.sprite.setData('type', Constants.CollisionType.KOOPA);
        this.sprite.setData('instance', this);
    }
    
    /**
     * 更新乌龟（每帧调用）
     * @param {number} time - 当前时间
     * @param {number} delta - 与上一帧的时间差
     */
    update(time, delta) {
        // 龟壳移动时需要特殊处理
        if (this.state === Constants.EnemyState.SHELL_MOVING) {
            this.updateShellMoving();
            return;
        }
        
        // 龟壳静止时
        if (this.state === Constants.EnemyState.SHELL) {
            // 不移动，等待玩家再次踩踏
            this.sprite.setVelocityX(0);
            return;
        }
        
        // 正常巡逻
        super.update(time, delta);
    }
    
    /**
     * 更新移动的龟壳
     */
    updateShellMoving() {
        // 检查墙壁碰撞
        if (this.sprite.body.blocked.left || this.sprite.body.blocked.right) {
            this.turnAround();
        }
        
        // 持续移动
        if (this.direction === Constants.Direction.LEFT) {
            this.sprite.setVelocityX(-this.shellSpeed);
        } else {
            this.sprite.setVelocityX(this.shellSpeed);
        }
    }
    
    /**
     * 被玩家踩踏
     */
    stomp() {
        if (this.state === Constants.EnemyState.DEAD) return;
        
        if (this.state === Constants.EnemyState.PATROL) {
            // 正常状态 -> 龟壳
            this.enterShell();
        } else if (this.state === Constants.EnemyState.SHELL) {
            // 静止龟壳 -> 移动龟壳
            this.kickShell();
        } else if (this.state === Constants.EnemyState.SHELL_MOVING) {
            // 移动龟壳 -> 静止龟壳
            this.stopShell();
        }
    }
    
    /**
     * 进入龟壳状态
     */
    enterShell() {
        this.state = Constants.EnemyState.SHELL;
        
        // 切换到龟壳精灵
        this.sprite.setTexture('koopa_shell');
        
        // 调整碰撞体
        this.sprite.body.setSize(14, 14, true);
        this.sprite.body.setOffset(1, 2);
        
        // 添加分数
        window.GameState.score += this.getScore();
    }
    
    /**
     * 踢龟壳（使其移动）
     */
    kickShell() {
        this.state = Constants.EnemyState.SHELL_MOVING;
        
        // 向玩家相反方向移动
        // 这里简化为：向当前方向移动
        // 实际应该根据玩家位置决定方向
    }
    
    /**
     * 停止龟壳
     */
    stopShell() {
        this.state = Constants.EnemyState.SHELL;
        this.sprite.setVelocityX(0);
    }
    
    /**
     * 获取分数
     */
    getScore() {
        if (this.state === Constants.EnemyState.SHELL_MOVING) {
            return this.score * 2; // 移动的龟壳分数更高
        }
        return this.score;
    }
    
    /**
     * 与玩家侧面碰撞
     * @param {Player} player - 玩家实例
     */
    collideWithPlayer(player) {
        if (this.state === Constants.EnemyState.SHELL_MOVING) {
            // 被移动的龟壳撞到，玩家受伤
            player.takeDamage();
        } else if (this.state === Constants.EnemyState.SHELL) {
            // 碰到静止的龟壳，将其踢开
            this.kickShell();
            
            // 设定方向：向玩家相反方向
            if (player.sprite.x < this.sprite.x) {
                this.direction = Constants.Direction.RIGHT;
            } else {
                this.direction = Constants.Direction.LEFT;
            }
        } else {
            // 正常状态，玩家受伤
            player.takeDamage();
        }
    }
    
    /**
     * 更新动画
     */
    updateAnimation() {
        // 简单的移动动画
        if (this.state === Constants.EnemyState.PATROL && Math.abs(this.sprite.body.velocity.x) > 0) {
            // 这里可以添加简单的动画效果
        }
    }
}
