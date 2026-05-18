/**
 * 胜利场景
 * 显示关卡完成界面和继续选项
 */

class WinScene extends Phaser.Scene {
    constructor() {
        super({ key: 'WinScene' });
    }
    
    /**
     * 初始化场景
     */
    init(data) {
        this.finalScore = data.score || 0;
        this.finalCoins = data.coins || 0;
        this.level = data.level || 1;
    }
    
    /**
     * 创建场景内容
     */
    create() {
        const centerX = GameConfig.width / 2;
        const centerY = GameConfig.height / 2;
        
        // 背景遮罩
        this.add.rectangle(centerX, centerY, GameConfig.width, GameConfig.height, 0x000000, 0.7);
        
        // 胜利标题
        const title = this.add.text(centerX, centerY - 100, '关卡完成!', {
            fontSize: '48px',
            fill: '#fdd000',
            fontFamily: 'Arial',
            fontWeight: 'bold'
        }).setOrigin(0.5);
        
        // 闪烁效果
        this.tweens.add({
            targets: title,
            scale: 1.1,
            duration: 500,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
        
        // 显示关卡
        this.add.text(centerX, centerY - 40, `第 ${this.level} 关`, {
            fontSize: '28px',
            fill: '#ffffff',
            fontFamily: 'Arial'
        }).setOrigin(0.5);
        
        // 显示分数
        this.add.text(centerX, centerY, `得分: ${this.finalScore}`, {
            fontSize: '24px',
            fill: '#ffffff',
            fontFamily: 'Arial'
        }).setOrigin(0.5);
        
        // 显示金币
        this.add.text(centerX, centerY + 40, `金币: ${this.finalCoins}`, {
            fontSize: '24px',
            fill: '#ffd700',
            fontFamily: 'Arial'
        }).setOrigin(0.5);
        
        // 继续按钮
        const continueButton = this.add.text(centerX, centerY + 100, '按空格键继续', {
            fontSize: '28px',
            fill: '#ffffff',
            fontFamily: 'Arial',
            backgroundColor: '#00aa00',
            padding: { left: 20, right: 20, top: 10, bottom: 10 }
        }).setOrigin(0.5).setInteractive();
        
        // 悬停效果
        continueButton.on('pointerover', () => {
            continueButton.setBackgroundColor('#00ff00');
        });
        
        continueButton.on('pointerout', () => {
            continueButton.setBackgroundColor('#00aa00');
        });
        
        // 点击事件
        continueButton.on('pointerdown', () => {
            this.nextLevel();
        });
        
        // 键盘事件
        this.input.keyboard.once('keydown-SPACE', () => {
            this.nextLevel();
        });
        
        this.input.keyboard.once('keydown-ENTER', () => {
            this.nextLevel();
        });
        
        // 添加庆祝粒子效果
        this.createParticles(centerX, centerY - 150);
    }
    
    /**
     * 创建庆祝粒子效果
     */
    createParticles(x, y) {
        const particles = this.add.particles(x, y, {
            speed: { min: 100, max: 200 },
            angle: { min: 0, max: 360 },
            scale: { start: 0.5, end: 0 },
            lifespan: 2000,
            gravityY: 300,
            tint: [0xff0000, 0x00ff00, 0x0000ff, 0xffff00, 0xff00ff]
        });
        
        // 播放一次粒子效果
        particles.explode(30);
        
        // 3秒后停止
        this.time.delayedCall(3000, () => {
            particles.destroy();
        });
    }
    
    /**
     * 进入下一关
     */
    nextLevel() {
        // 增加关卡
        window.GameState.currentLevel++;
        
        // 这里可以根据关卡数决定是否有下一关
        // 目前只有1关，所以直接重新开始游戏
        if (window.GameState.currentLevel > 1) {
            // 显示祝贺信息
            this.add.text(GameConfig.width / 2, GameConfig.height / 2 + 150, '恭喜通关！即将重新开始...', {
                fontSize: '20px',
                fill: '#ffffff',
                fontFamily: 'Arial'
            }).setOrigin(0.5);
            
            // 2秒后重新开始
            this.time.delayedCall(2000, () => {
                window.GameState.currentLevel = 1;
                this.scene.start('GameScene');
            });
        } else {
            // 启动下一关
            this.scene.start('GameScene');
        }
    }
}
