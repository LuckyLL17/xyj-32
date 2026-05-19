/**
 * 模式选择场景
 * 允许玩家选择单人或双人模式，以及是否分屏
 */

class ModeSelectScene extends Phaser.Scene {
    constructor() {
        super({ key: 'ModeSelectScene' });
    }

    create() {
        const centerX = GameConfig.width / 2;
        const centerY = GameConfig.height / 2;

        this.add.text(centerX, 80, '选择游戏模式', {
            fontSize: '32px',
            fill: '#ffffff',
            fontWeight: 'bold',
            stroke: '#000000',
            strokeThickness: 3
        }).setOrigin(0.5);

        this.singleButton = this.createButton(centerX, centerY - 80, '单人模式', () => {
            GameManager.getInstance().setGameMode(Constants.GameMode.SINGLE, false);
            this.startGame();
        });

        this.multiNoSplitButton = this.createButton(centerX, centerY, '双人模式 - 同屏', () => {
            GameManager.getInstance().setGameMode(Constants.GameMode.MULTI, false);
            this.startGame();
        });

        this.multiSplitButton = this.createButton(centerX, centerY + 80, '双人模式 - 分屏', () => {
            GameManager.getInstance().setGameMode(Constants.GameMode.MULTI, true);
            this.startGame();
        });

        this.add.text(centerX, centerY + 160, '玩家1: WASD 移动 | 玩家2: 方向键移动', {
            fontSize: '16px',
            fill: '#ffffff',
            stroke: '#000000',
            strokeThickness: 2
        }).setOrigin(0.5);
    }

    createButton(x, y, text, callback) {
        const button = this.add.graphics();
        const buttonWidth = 280;
        const buttonHeight = 60;

        button.fillStyle(0x4488ff, 1);
        button.fillRoundedRect(x - buttonWidth / 2, y - buttonHeight / 2, buttonWidth, buttonHeight, 10);

        const textObj = this.add.text(x, y, text, {
            fontSize: '20px',
            fill: '#ffffff',
            fontWeight: 'bold'
        }).setOrigin(0.5);

        const hitArea = this.add.zone(x, y, buttonWidth, buttonHeight)
            .setInteractive({ useHandCursor: true });

        hitArea.on('pointerover', () => {
            button.clear();
            button.fillStyle(0x66aaff, 1);
            button.fillRoundedRect(x - buttonWidth / 2, y - buttonHeight / 2, buttonWidth, buttonHeight, 10);
        });

        hitArea.on('pointerout', () => {
            button.clear();
            button.fillStyle(0x4488ff, 1);
            button.fillRoundedRect(x - buttonWidth / 2, y - buttonHeight / 2, buttonWidth, buttonHeight, 10);
        });

        hitArea.on('pointerdown', () => {
            callback();
        });

        return { graphics: button, text: textObj, hitArea: hitArea };
    }

    startGame() {
        this.scene.start('GameScene');
    }
}
