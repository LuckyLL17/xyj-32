/**
 * 游戏主入口文件
 * 初始化 Phaser 游戏实例并启动场景
 */

(function() {
    try {
        localStorage.clear();
        sessionStorage.clear();
    } catch(e) {}

    window.GameManager = GameManager.getInstance();
})();

class Game {
    constructor() {
        this.timestamp = Date.now();
        this.config = this.createConfig();
        this.game = new Phaser.Game(this.config);
    }

    createConfig() {
        return {
            type: Phaser.AUTO,
            width: GameConfig.width,
            height: GameConfig.height,
            parent: GameConfig.parent,
            physics: GameConfig.physics,
            scene: [BootScene, PreloadScene, ModeSelectScene, GameScene, GameOverScene, WinScene],
            backgroundColor: Constants.Colors.SKY_BLUE,
            pixelArt: true,
            antialias: false,
            disableContextMenu: true
        };
    }
}

window.addEventListener('DOMContentLoaded', () => {
    new Game();
});
