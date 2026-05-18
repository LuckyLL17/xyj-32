/**
 * 游戏结束场景
 * 显示游戏结束界面和重新开始选项
 */

class GameOverScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameOverScene' });
    }
    
    /**
     * 初始化场景
     */
    init(data) {
        this.finalScore = data.score || 0;
        this.finalCoins = data.coins || 0;
    }
    
    /**
     * 创建场景内容
     */
    create() {
        const centerX = GameConfig.width / 2;
        const centerY = GameConfig.height / 2;
        
        // 背景遮罩
        this.add.rectangle(centerX, centerY, GameConfig.width, GameConfig.height, 0x000000, 0.8);
        
        // 游戏结束标题
        const title = this.add.text(centerX, centerY - 100, 'GAME OVER', {
            fontSize: '48px',
            fill: '#ff0000',
            fontFamily: 'Arial',
            fontWeight: 'bold'
        }).setOrigin(0.5);
        
        // 闪烁效果
        this.tweens.add({
            targets: title,
            alpha: 0.5,
            duration: 500,
            yoyo: true,
            repeat: -1
        });
        
        // 显示分数
        this.add.text(centerX, centerY, `最终得分: ${this.finalScore}`, {
            fontSize: '24px',
            fill: '#ffffff',
            fontFamily: 'Arial'
        }).setOrigin(0.5);
        
        // 显示金币
        this.add.text(centerX, centerY + 40, `收集金币: ${this.finalCoins}`, {
            fontSize: '24px',
            fill: '#ffd700',
            fontFamily: 'Arial'
        }).setOrigin(0.5);
        
        // 重新开始按钮
        const restartButton = this.add.text(centerX, centerY + 100, '按空格键重新开始', {
            fontSize: '28px',
            fill: '#ffffff',
            fontFamily: 'Arial',
            backgroundColor: '#00aa00',
            padding: { left: 20, right: 20, top: 10, bottom: 10 }
        }).setOrigin(0.5).setInteractive();
        
        // 悬停效果
        restartButton.on('pointerover', () => {
            restartButton.setBackgroundColor('#00ff00');
        });
        
        restartButton.on('pointerout', () => {
            restartButton.setBackgroundColor('#00aa00');
        });
        
        // 点击事件
        restartButton.on('pointerdown', () => {
            this.restartGame();
        });
        
        // 键盘事件
        this.input.keyboard.once('keydown-SPACE', () => {
            this.restartGame();
        });
        
        this.input.keyboard.once('keydown-ENTER', () => {
            this.restartGame();
        });
    }
    
    /**
     * 重新开始游戏
     */
    restartGame() {
        // 重置游戏状态
        window.GameState.score = 0;
        window.GameState.coins = 0;
        window.GameState.lives = 3;
        window.GameState.currentLevel = 1;
        window.GameState.playerSize = 'small';
        window.GameState.isInvincible = false;
        window.GameState.gameTime = 0;
        
        // 启动游戏场景
        this.scene.start('GameScene');
    }
}
