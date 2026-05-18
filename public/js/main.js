/**
 * 游戏主入口文件
 * 初始化 Phaser 游戏实例并启动场景
 */

// 强制重置所有游戏状态（防止浏览器缓存
(function() {
    // 清除所有可能的存储
    try {
        localStorage.clear();
        sessionStorage.clear();
    } catch(e) {}
    
    // 重置游戏状态
    window.GameState = {
        score: 0,
        coins: 0,
        lives: 3,
        currentLevel: 1,
        playerSize: 'small',
        isInvincible: false,
        gameTime: 0
    };
})();

/**
 * 游戏主类
 * 负责初始化 Phaser 游戏和管理场景
 */
class Game {
    constructor() {
        // 添加时间戳防止缓存
        this.timestamp = Date.now();
        this.config = this.createConfig();
        this.game = new Phaser.Game(this.config);
    }
    
    /**
     * 创建游戏配置
     */
    createConfig() {
        return {
            type: Phaser.AUTO,
            width: GameConfig.width,
            height: GameConfig.height,
            parent: GameConfig.parent,
            physics: GameConfig.physics,
            scene: [BootScene, PreloadScene, GameScene, GameOverScene, WinScene],
            backgroundColor: Constants.Colors.SKY_BLUE,
            pixelArt: true,
            antialias: false,
            disableContextMenu: true
        };
    }
}

// 等待 DOM 加载完成后初始化游戏
window.addEventListener('DOMContentLoaded', () => {
    new Game();
});
