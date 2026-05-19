/**
 * 敌人基类
 * 所有敌人的通用逻辑
 */

class Enemy {
    /**
     * 构造函数
     * @param {Phaser.Scene} scene - 场景引用
     * @param {number} x - 初始X坐标
     * @param {number} y - 初始Y坐标
     * @param {string} type - 敌人类型
     */
    constructor(scene, x, y, type) {
        this.scene = scene;
        this.type = type;
        
        // 敌人状态
        this.state = Constants.EnemyState.PATROL;
        this.direction = Constants.Direction.LEFT;
        
        // 物理属性
        this.speed = 0;
        this.isGrounded = false;
        
        // 子类需要实现这些
        this.sprite = null;
        this.body = null;
    }
    
    /**
     * 创建精灵（子类实现）
     */
    createSprite(x, y) {
        // 子类需要覆盖此方法
    }
    
    /**
     * 更新敌人（每帧调用）
     * @param {number} time - 当前时间
     * @param {number} delta - 与上一帧的时间差
     */
    update(time, delta) {
        if (this.state === Constants.EnemyState.DEAD) return;
        
        // 检查是否在地面
        this.isGrounded = this.sprite.body.touching.down || this.sprite.body.onFloor();
        
        // 巡逻移动
        if (this.state === Constants.EnemyState.PATROL) {
            this.patrol();
        }
        
        // 只有在地面时才检查障碍物
        if (this.isGrounded && this.state === Constants.EnemyState.PATROL) {
            // 检查悬崖
            this.checkCliff();
            
            // 检查墙壁碰撞
            this.checkWall();
        }
        
        // 更新动画
        this.updateAnimation();
    }
    
    /**
     * 巡逻逻辑
     */
    patrol() {
        if (this.direction === Constants.Direction.LEFT) {
            this.sprite.setVelocityX(-this.speed);
            // 向左时不翻转或根据需要翻转
        } else {
            this.sprite.setVelocityX(this.speed);
        }
    }
    
    /**
     * 检查悬崖（使用射线检测前方是否有地面）
     */
    checkCliff() {
        if (!this.isGrounded) return;
        
        const scene = this.scene;
        const sprite = this.sprite;
        const width = sprite.width;
        const height = sprite.height;
        
        // 计算检测点：敌人前方边缘的下方
        // 方向：向左(-1) 或 向右(1)
        // 敌人精灵原点在 (0.5, 1)，即底部中心
        const halfWidth = width / 2;
        const checkX = sprite.x + (this.direction * (halfWidth + 10)); // 前方 10px 处
        const checkY = sprite.y + 20; // 当前位置下方 20px 处（检测是否有地面
        
        // 使用场景的所有 tiles 来检测是否有地面
        // 简化方案：检测敌人是否在地面边缘
        // 由于敌人 sprite.body 检测左右被阻挡，我们需要更直接的方式
        
        // 检查身体两侧是否有地面支撑
        const body = sprite.body;
        
        // 如果身体底部只有部分接触地面，可能是在悬崖边缘
        // 这是一个简化的检测方式
        // 更好的方式是使用射线检测
        
        // 检查：当前是否在地面上，但下一个位置将没有地面
        // 由于我们没有 tilemap，我们需要检查场景中的所有地形
        
        // 简化方案：检测前方是否有"阻挡"（包括墙壁和悬崖）
        // 实际上，当敌人走到悬崖边缘时，body.onFloor() 可能会短暂返回 false
        
        // 另一种方式：检查敌人脚下左右是否都有地面
        // 但这需要知道 tile 的位置
        
        // 临时方案：使用更简单的检测
        // 如果敌人向前移动时，身体下方没有检测到地面，就转向
        // 这里我们使用一个简单的技巧：检测是否只有部分身体在地面上
        
        // 实际上，更好的检测是：检查敌人前方一点的位置是否有地形块
        
        // 由于我们没有 tilemap，我们需要手动检测
        // 检查场景中的 tiles 数组
        if (scene.tiles) {
            let hasGroundAhead = false;
            const checkTileX = checkX;
            const checkTileY = sprite.y; // 当前敌人底部 Y
            
            // 检查是否有地形块在前方下方
            scene.tiles.forEach(tile => {
                if (!tile.sprite) return;
                const tileSprite = tile.sprite;
                const tileX = tileSprite.x;
                const tileY = tileSprite.y; // 地形块底部 Y
                const tileHeight = tileSprite.height;
                const tileTop = tileY - tileHeight;
                
                // 检查：
                // 1. 地形块是否在检测点 X 附近
                // 2. 地形块顶部是否接近敌人底部（即敌人应该站在上面
                const xNear = Math.abs(tileX - checkTileX) < 20;
                // 地形块顶部应该在敌人底部或略低（敌人站在上面
                const yNear = (tileTop <= checkTileY + 5) && (tileTop >= checkTileY - 40);
                
                if (xNear && yNear) {
                    hasGroundAhead = true;
                }
            });
            
            // 如果前方没有地面，转向
            if (!hasGroundAhead) {
                this.turnAround();
            }
        }
    }
    
    /**
     * 检查墙壁（检查身体左右是否被阻挡）
     */
    checkWall() {
        const body = this.sprite.body;
        
        // 检测左右被阻挡
        // blocked.left/right 是被静态物体阻挡
        // touching.left/right 是与其他物体接触
        if (this.direction === Constants.Direction.LEFT) {
            // 向左移动时，检查左边是否被阻挡
            if (body.blocked.left || body.touching.left) {
                this.turnAround();
            }
        } else {
            // 向右移动时，检查右边是否被阻挡
            if (body.blocked.right || body.touching.right) {
                this.turnAround();
            }
        }
    }
    
    /**
     * 转身
     */
    turnAround() {
        this.direction = -this.direction;
    }
    
    /**
     * 更新动画（子类实现）
     */
    updateAnimation() {
        // 子类需要覆盖此方法
    }
    
    /**
     * 被玩家踩踏
     * @param {Player} player - 玩家实例
     */
    stomp(player = null) {
        this.die(player);
    }

    /**
     * 死亡
     * @param {Player} player - 击杀敌人的玩家实例
     */
    die(player = null) {
        this.state = Constants.EnemyState.DEAD;
        this.sprite.setVelocityX(0);

        if (player && player.playerId) {
            GameManager.getInstance().addScore(player.playerId, this.getScore());
        }

        this.scene.time.delayedCall(500, () => {
            if (this.sprite && this.sprite.scene) {
                this.sprite.destroy();
            }
        });
    }
    
    /**
     * 获取分数（子类实现）
     */
    getScore() {
        return 0;
    }
    
    /**
     * 与其他敌人碰撞（子类实现）
     * @param {Enemy} otherEnemy - 其他敌人
     */
    collideWithEnemy(otherEnemy) {
        // 默认实现：什么也不做
    }
    
    /**
     * 与玩家碰撞（子类实现）
     * @param {Player} player - 玩家实例
     */
    collideWithPlayer(player) {
        // 默认实现：玩家受伤
        if (player) {
            player.takeDamage();
        }
    }
    
    /**
     * 获取精灵
     */
    getSprite() {
        return this.sprite;
    }
    
    /**
     * 销毁敌人
     */
    destroy() {
        if (this.sprite) {
            this.sprite.destroy();
        }
    }
}
