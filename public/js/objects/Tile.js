/**
 * 地形块类（Tile）
 * 表示游戏中的各种地形块（地面、砖块、问号块、管道等）
 */

class Tile {
    /**
     * 构造函数
     * @param {Phaser.Scene} scene - 场景引用
     * @param {number} x - 初始X坐标
     * @param {number} y - 初始Y坐标
     * @param {string} type - 地形块类型
     * @param {object} properties - 额外属性
     */
    constructor(scene, x, y, type, properties = {}) {
        this.scene = scene;
        this.type = type;
        this.properties = properties;
        
        // 状态
        this.isHit = false;
        this.isDestroyed = false;
        this.containsItem = false;
        this.itemInstance = null;
        
        // 创建精灵
        this.createSprite(x, y);
    }
    
    /**
     * 创建地形块精灵
     */
    createSprite(x, y) {
        let textureKey = '';
        
        // 根据类型选择纹理
        switch (this.type) {
            case Constants.CollisionType.GROUND:
                textureKey = 'ground';
                break;
            case Constants.CollisionType.BRICK:
                textureKey = 'brick';
                break;
            case Constants.CollisionType.QUESTION:
                textureKey = 'question';
                break;
            case Constants.CollisionType.PIPE:
                textureKey = 'pipe';
                break;
            case Constants.CollisionType.PLATFORM:
                textureKey = 'brick'; // 平台使用砖块纹理
                break;
            default:
                textureKey = 'ground';
        }
        
        this.sprite = this.scene.physics.add.sprite(x, y, textureKey);
        this.sprite.setOrigin(0.5, 1);
        
        // 设置物理属性
        this.sprite.setImmovable(true);
        this.sprite.body.allowGravity = false;
        this.sprite.setCollideWorldBounds(true);
        
        // 设置碰撞体大小 - 覆盖整个精灵
        // 精灵原点为底部中心 (0.5, 1)
        // 使用 center=true 让碰撞体自动居中，简化计算
        if (this.type === Constants.CollisionType.PIPE) {
            this.sprite.body.setSize(64, 64, true);
        } else {
            this.sprite.body.setSize(32, 32, true);
        }
        
        // 设置精灵数据
        this.sprite.setData('type', this.type);
        this.sprite.setData('instance', this);
    }
    
    /**
     * 被玩家从下方撞击
     * @param {Player} player - 玩家实例
     */
    hitFromBelow(player) {
        console.log('[DEBUG] hitFromBelow 被调用, type:', this.type, 'isHit:', this.isHit);
        if (this.isHit) return;
        
        // 撞击动画
        this.hitAnimation();
        
        // 不同类型的块有不同的反应
        switch (this.type) {
            case Constants.CollisionType.QUESTION:
                this.handleQuestionBlock(player);
                break;
            case Constants.CollisionType.BRICK:
                this.handleBrickBlock(player);
                break;
            default:
                // 其他类型的块没有特殊反应
                break;
        }
    }
    
    /**
     * 撞击动画
     */
    hitAnimation() {
        // 简单的向上移动然后回落
        const originalY = this.sprite.y;
        
        this.scene.tweens.add({
            targets: this.sprite,
            y: originalY - 8,
            duration: 100,
            yoyo: true,
            repeat: 0,
            onComplete: () => {
                this.sprite.y = originalY;
            }
        });
    }
    
    /**
     * 处理问号块被撞击
     * @param {Player} player - 玩家实例
     */
    handleQuestionBlock(player) {
        console.log('[DEBUG] handleQuestionBlock 被调用');
        this.isHit = true;
        
        // 切换到已使用的纹理（使用砖块纹理代替
        this.sprite.setTexture('brick');
        
        // 如果包含道具，释放道具
        console.log('[DEBUG] containsItem:', this.containsItem, 'itemInstance:', this.itemInstance);
        if (this.containsItem && this.itemInstance) {
            console.log('[DEBUG] 调用 itemInstance.activate()');
            this.itemInstance.activate();
        }
        
        // 释放金币（每个问号块都有金币
        this.spawnCoin();
    }
    
    /**
     * 处理砖块被撞击
     * @param {Player} player - 玩家实例
     */
    handleBrickBlock(player) {
        // 如果是大马里奥，可以破坏砖块
        if (player.size === 'big') {
            this.destroy();
        } else {
            // 小马里奥只能顶起砖块
            this.hitAnimation();
        }
    }
    
    /**
     * 生成金币
     */
    spawnCoin() {
        const coin = new Coin(
            this.scene,
            this.sprite.x,
            this.sprite.y - 32,
            true
        );
        
        coin.activate();
    }
    
    /**
     * 销毁地形块
     */
    destroy() {
        this.isDestroyed = true;
        
        // 添加分数
        window.GameState.score += 50;
        
        // 销毁动画：碎块效果
        // 这里简化为直接消失
        this.scene.tweens.add({
            targets: this.sprite,
            alpha: 0,
            scale: 0.5,
            duration: 200,
            onComplete: () => {
                if (this.sprite && this.sprite.scene) {
                    this.sprite.destroy();
                }
            }
        });
    }
    
    /**
     * 设置包含的道具
     * @param {Item} item - 道具实例
     */
    setItem(item) {
        this.containsItem = true;
        this.itemInstance = item;
    }
    
    /**
     * 获取精灵
     */
    getSprite() {
        return this.sprite;
    }
}
