/**
 * 道具基类
 * 所有道具的通用逻辑
 */

class Item {
    /**
     * 构造函数
     * @param {Phaser.Scene} scene - 场景引用
     * @param {number} x - 初始X坐标
     * @param {number} y - 初始Y坐标
     * @param {string} type - 道具类型
     */
    constructor(scene, x, y, type) {
        this.scene = scene;
        this.type = type;
        
        // 物理属性
        this.isCollected = false;
        this.isActive = true;
        
        // 子类需要实现这些
        this.sprite = null;
        this.score = 0;
    }
    
    /**
     * 创建精灵（子类实现）
     */
    createSprite(x, y) {
        // 子类需要覆盖此方法
    }
    
    /**
     * 更新道具（每帧调用）
     * @param {number} time - 当前时间
     * @param {number} delta - 与上一帧的时间差
     */
    update(time, delta) {
        if (!this.isActive) return;
        
        // 更新动画
        this.updateAnimation();
    }
    
    /**
     * 更新动画（子类实现）
     */
    updateAnimation() {
        // 子类需要覆盖此方法
    }
    
    /**
     * 被收集
     * @param {Player} player - 玩家实例
     */
    collect(player) {
        if (this.isCollected) return;

        this.isCollected = true;

        if (player && player.playerId) {
            GameManager.getInstance().addScore(player.playerId, this.score);
        }

        this.playCollectAnimation();
    }
    
    /**
     * 播放收集动画
     */
    playCollectAnimation() {
        // 默认是向上浮动然后消失
        this.scene.tweens.add({
            targets: this.sprite,
            y: this.sprite.y - 50,
            alpha: 0,
            duration: 300,
            onComplete: () => {
                this.destroy();
            }
        });
    }
    
    /**
     * 检查是否被收集
     */
    isCollected() {
        return this.isCollected;
    }
    
    /**
     * 获取精灵
     */
    getSprite() {
        return this.sprite;
    }
    
    /**
     * 激活道具（从问号块中弹出）
     */
    activate() {
        this.isActive = true;
        this.sprite.body.enable = true;
        
        // 播放弹出动画
        this.scene.tweens.add({
            targets: this.sprite,
            y: this.sprite.y - 32,
            duration: 200,
            ease: 'Quad.easeOut'
        });
    }
    
    /**
     * 销毁道具
     */
    destroy() {
        this.isActive = false;
        if (this.sprite) {
            this.sprite.destroy();
        }
    }
}
