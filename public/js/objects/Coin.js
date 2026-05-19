/**
 * 金币类（Coin）
 * 继承自 Item 基类，实现金币的特定行为
 */

class Coin extends Item {
    /**
     * 构造函数
     * @param {Phaser.Scene} scene - 场景引用
     * @param {number} x - 初始X坐标
     * @param {number} y - 初始Y坐标
     * @param {boolean} isFromBlock - 是否来自问号块（需要先隐藏）
     */
    constructor(scene, x, y, isFromBlock = false) {
        super(scene, x, y, 'coin');
        
        this.score = GameConfig.item.coin.score;
        this.isFromBlock = isFromBlock;
        this.rotationAngle = 0;
        
        this.createSprite(x, y);
    }
    
    /**
     * 创建金币精灵
     */
    createSprite(x, y) {
        this.sprite = this.scene.physics.add.sprite(x, y, 'coin');
        this.sprite.setOrigin(0.5, 1);
        
        // 设置碰撞体 - 使用 center=true 自动居中
        this.sprite.body.setSize(12, 12, true);
        
        this.sprite.setCollideWorldBounds(true);
        this.sprite.setImmovable(false);
        
        if (this.isFromBlock) {
            this.isActive = false;
            this.sprite.visible = false;
            this.sprite.body.enable = false;
        }
        
        this.sprite.setData('type', Constants.CollisionType.COIN);
        this.sprite.setData('instance', this);
    }
    
    /**
     * 更新金币（每帧调用）
     */
    update(time, delta) {
        if (!this.isActive) return;
    }
    
    /**
     * 被收集
     * @param {Player} player - 玩家实例
     */
    collect(player) {
        if (this.isCollected) return;

        if (player && player.playerId) {
            GameManager.getInstance().addCoin(player.playerId);
        }

        super.collect(player);
    }
    
    /**
     * 播放收集动画
     */
    playCollectAnimation() {
        this.scene.tweens.add({
            targets: this.sprite,
            y: this.sprite.y - 80,
            alpha: 0,
            duration: 400,
            ease: 'Quad.easeOut',
            onComplete: () => {
                this.destroy();
            }
        });
    }
    
    /**
     * 激活金币（从问号块中弹出）
     */
    activate() {
        this.isActive = true;
        this.sprite.visible = true;
        this.sprite.body.enable = false;
        
        const originalY = this.sprite.y;
        
        this.scene.tweens.add({
            targets: this.sprite,
            y: this.sprite.y - 64,
            duration: 200,
            ease: 'Quad.easeOut',
            yoyo: false,
            onComplete: () => {
                this.scene.tweens.add({
                    targets: this.sprite,
                    y: originalY,
                    duration: 200,
                    ease: 'Quad.easeIn',
                    onComplete: () => {
                        this.collect(null);
                    }
                });
            }
        });
    }
}
