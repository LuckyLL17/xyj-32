/**
 * 启动场景
 * 负责游戏初始化和基本设置
 */

class BootScene extends Phaser.Scene {
    constructor() {
        super({ key: 'BootScene' });
    }
    
    /**
     * 初始化场景参数
     */
    init() {
        console.log('BootScene: 初始化...');
        
        // 强制重置所有游戏状态
        window.GameState = {
            score: 0,
            coins: 0,
            lives: 3,
            currentLevel: 1,
            playerSize: 'small',
            isInvincible: false,
            gameTime: 0
        };
        
        // 停止所有其他场景
        this.scene.stop('GameOverScene');
        this.scene.stop('WinScene');
        this.scene.stop('GameScene');
        this.scene.stop('PreloadScene');
    }
    
    /**
     * 预加载资源（这里只加载预加载场景需要的资源）
     */
    preload() {
        console.log('BootScene: 预加载中...');
    }
    
    /**
     * 创建场景内容
     */
    create() {
        console.log('BootScene: 创建完成');
        console.log('GameState.lives =', window.GameState.lives);
        
        // 配置输入设备
        this.input.keyboard.enabled = true;
        
        // 配置物理世界
        this.physics.world.setBounds(0, 0, GameConfig.game.worldWidth, GameConfig.game.worldHeight);
        
        // 启动预加载场景
        this.scene.start('PreloadScene');
    }
    
    /**
     * 更新场景（每帧调用）
     * @param {number} time - 当前时间
     * @param {number} delta - 与上一帧的时间差
     */
    update(time, delta) {
        // 启动场景不需要更新
    }
}
