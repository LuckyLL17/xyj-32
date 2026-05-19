/**
 * 预加载场景
 * 负责生成所有游戏精灵图形（使用代码生成，无需外部资源）
 */

class PreloadScene extends Phaser.Scene {
    constructor() {
        super({ key: 'PreloadScene' });
    }
    
    /**
     * 生成游戏精灵
     */
    create() {
        console.log('PreloadScene: 开始生成游戏精灵...');
        
        // 生成所有精灵
        this.generatePlayerSprites();
        this.generateEnemySprites();
        this.generateItemSprites();
        this.generateTileSprites();
        
        console.log('PreloadScene: 精灵生成完成');
        
        // 启动模式选择场景
        this.scene.start('ModeSelectScene');
    }
    
    /**
     * 生成玩家精灵（小马里奥和大马里奥）
     */
    generatePlayerSprites() {
        const tileSize = GameConfig.game.tileSize;
        
        // 小马里奥 (16x16)
        const smallGraphics = this.add.graphics();
        
        // 站立帧
        smallGraphics.fillStyle(Constants.Colors.MARIO_RED);
        smallGraphics.fillRect(4, 0, 8, 4);
        smallGraphics.fillStyle(Constants.Colors.MARIO_SKIN);
        smallGraphics.fillRect(4, 4, 8, 4);
        smallGraphics.fillStyle(Constants.Colors.MARIO_BROWN);
        smallGraphics.fillRect(4, 8, 4, 4);
        smallGraphics.fillStyle(Constants.Colors.MARIO_BLUE);
        smallGraphics.fillRect(8, 8, 4, 4);
        smallGraphics.fillStyle(Constants.Colors.MARIO_RED);
        smallGraphics.fillRect(4, 12, 4, 4);
        smallGraphics.fillStyle(Constants.Colors.MARIO_RED);
        smallGraphics.fillRect(8, 12, 4, 4);
        
        smallGraphics.generateTexture('player_small_idle', 16, 16);
        smallGraphics.clear();
        
        // 大马里奥 (16x32)
        const bigGraphics = this.add.graphics();
        
        // 站立帧
        bigGraphics.fillStyle(Constants.Colors.MARIO_RED);
        bigGraphics.fillRect(4, 0, 8, 4);
        bigGraphics.fillStyle(Constants.Colors.MARIO_SKIN);
        bigGraphics.fillRect(4, 4, 8, 6);
        bigGraphics.fillStyle(Constants.Colors.MARIO_RED);
        bigGraphics.fillRect(4, 10, 8, 6);
        bigGraphics.fillStyle(Constants.Colors.MARIO_BLUE);
        bigGraphics.fillRect(4, 16, 8, 10);
        bigGraphics.fillStyle(Constants.Colors.MARIO_RED);
        bigGraphics.fillRect(4, 26, 4, 6);
        bigGraphics.fillStyle(Constants.Colors.MARIO_RED);
        bigGraphics.fillRect(8, 26, 4, 6);
        
        bigGraphics.generateTexture('player_big_idle', 16, 32);
        bigGraphics.clear();
        
        // 跳跃帧
        bigGraphics.fillStyle(Constants.Colors.MARIO_RED);
        bigGraphics.fillRect(4, 0, 8, 4);
        bigGraphics.fillStyle(Constants.Colors.MARIO_SKIN);
        bigGraphics.fillRect(4, 4, 8, 6);
        bigGraphics.fillStyle(Constants.Colors.MARIO_RED);
        bigGraphics.fillRect(4, 10, 8, 6);
        bigGraphics.fillStyle(Constants.Colors.MARIO_BLUE);
        bigGraphics.fillRect(0, 16, 4, 8);
        bigGraphics.fillStyle(Constants.Colors.MARIO_BLUE);
        bigGraphics.fillRect(12, 16, 4, 8);
        bigGraphics.fillStyle(Constants.Colors.MARIO_RED);
        bigGraphics.fillRect(0, 24, 4, 4);
        bigGraphics.fillStyle(Constants.Colors.MARIO_RED);
        bigGraphics.fillRect(12, 24, 4, 4);
        
        bigGraphics.generateTexture('player_jump', 16, 32);
        bigGraphics.destroy();
    }
    
    /**
     * 生成敌人精灵（板栗仔和乌龟）
     */
    generateEnemySprites() {
        // 板栗仔 (16x16)
        const goombaGraphics = this.add.graphics();
        
        // 正常帧
        goombaGraphics.fillStyle(Constants.Colors.GOOMBA_TAN);
        goombaGraphics.fillRect(2, 0, 12, 8);
        goombaGraphics.fillStyle(Constants.Colors.GOOMBA_BROWN);
        goombaGraphics.fillRect(2, 8, 12, 8);
        goombaGraphics.fillStyle(Constants.Colors.BLACK);
        goombaGraphics.fillRect(4, 2, 2, 2);
        goombaGraphics.fillRect(10, 2, 2, 2);
        goombaGraphics.fillStyle(Constants.Colors.WHITE);
        goombaGraphics.fillRect(4, 10, 2, 2);
        goombaGraphics.fillRect(10, 10, 2, 2);
        
        goombaGraphics.generateTexture('goomba', 16, 16);
        goombaGraphics.clear();
        
        // 被踩扁帧
        goombaGraphics.fillStyle(Constants.Colors.GOOMBA_TAN);
        goombaGraphics.fillRect(0, 12, 16, 4);
        goombaGraphics.fillStyle(Constants.Colors.GOOMBA_BROWN);
        goombaGraphics.fillRect(0, 8, 16, 4);
        
        goombaGraphics.generateTexture('goomba_flat', 16, 16);
        goombaGraphics.destroy();
        
        // 乌龟 (16x24)
        const koopaGraphics = this.add.graphics();
        
        // 正常帧
        koopaGraphics.fillStyle(Constants.Colors.KOOPA_GREEN);
        koopaGraphics.fillRect(4, 0, 8, 8);
        koopaGraphics.fillStyle(Constants.Colors.KOOPA_YELLOW);
        koopaGraphics.fillRect(0, 4, 16, 16);
        koopaGraphics.fillStyle(Constants.Colors.BLACK);
        koopaGraphics.fillRect(6, 4, 2, 2);
        koopaGraphics.fillRect(10, 4, 2, 2);
        
        koopaGraphics.generateTexture('koopa', 16, 24);
        koopaGraphics.clear();
        
        // 龟壳帧
        koopaGraphics.fillStyle(Constants.Colors.KOOPA_GREEN);
        koopaGraphics.fillRect(0, 0, 16, 16);
        koopaGraphics.fillStyle(Constants.Colors.KOOPA_YELLOW);
        koopaGraphics.fillRect(4, 4, 8, 8);
        
        koopaGraphics.generateTexture('koopa_shell', 16, 16);
        koopaGraphics.destroy();
    }
    
    /**
     * 生成道具精灵（金币和蘑菇）
     */
    generateItemSprites() {
        // 金币 (16x16)
        const coinGraphics = this.add.graphics();
        
        coinGraphics.fillStyle(Constants.Colors.COIN_GOLD);
        coinGraphics.fillRect(4, 0, 8, 16);
        coinGraphics.fillStyle(0xffa500);
        coinGraphics.fillRect(6, 2, 4, 12);
        coinGraphics.fillStyle(Constants.Colors.COIN_GOLD);
        coinGraphics.fillRect(7, 4, 2, 8);
        
        coinGraphics.generateTexture('coin', 16, 16);
        coinGraphics.destroy();
        
        // 蘑菇 (16x16)
        const mushroomGraphics = this.add.graphics();
        
        mushroomGraphics.fillStyle(Constants.Colors.MUSHROOM_RED);
        mushroomGraphics.fillRect(2, 0, 12, 8);
        mushroomGraphics.fillStyle(Constants.Colors.MUSHROOM_WHITE);
        mushroomGraphics.fillRect(4, 2, 2, 2);
        mushroomGraphics.fillRect(10, 2, 2, 2);
        mushroomGraphics.fillRect(7, 4, 2, 2);
        mushroomGraphics.fillStyle(Constants.Colors.MUSHROOM_WHITE);
        mushroomGraphics.fillRect(4, 8, 8, 8);
        mushroomGraphics.fillStyle(Constants.Colors.BLACK);
        mushroomGraphics.fillRect(6, 10, 2, 2);
        mushroomGraphics.fillRect(10, 10, 2, 2);
        
        mushroomGraphics.generateTexture('mushroom', 16, 16);
        mushroomGraphics.destroy();
    }
    
    /**
     * 生成地形精灵（地面、砖块、问号块、管道等）
     */
    generateTileSprites() {
        const tileSize = GameConfig.game.tileSize;
        
        // 地面块 (32x32)
        const groundGraphics = this.add.graphics();
        
        groundGraphics.fillStyle(Constants.Colors.GROUND_GREEN);
        groundGraphics.fillRect(0, 0, tileSize, tileSize);
        groundGraphics.fillStyle(Constants.Colors.GROUND_BROWN);
        groundGraphics.fillRect(0, 8, tileSize, tileSize - 8);
        
        // 添加纹理细节
        groundGraphics.fillStyle(0x654321);
        for (let x = 0; x < tileSize; x += 8) {
            for (let y = 8; y < tileSize; y += 8) {
                if ((x + y) % 16 === 0) {
                    groundGraphics.fillRect(x, y, 4, 4);
                }
            }
        }
        
        groundGraphics.generateTexture('ground', tileSize, tileSize);
        groundGraphics.clear();
        
        // 砖块 (32x32)
        const brickGraphics = this.add.graphics();
        
        brickGraphics.fillStyle(Constants.Colors.BRICK_ORANGE);
        brickGraphics.fillRect(0, 0, tileSize, tileSize);
        
        // 砖块纹理
        brickGraphics.fillStyle(0x8b4513);
        for (let x = 0; x < tileSize; x += 16) {
            brickGraphics.fillRect(x, 0, 1, tileSize);
        }
        for (let y = 0; y < tileSize; y += 16) {
            brickGraphics.fillRect(0, y, tileSize, 1);
        }
        for (let y = 8; y < tileSize; y += 16) {
            for (let x = 8; x < tileSize; x += 16) {
                brickGraphics.fillRect(x, y, 1, 16);
            }
        }
        
        brickGraphics.generateTexture('brick', tileSize, tileSize);
        brickGraphics.clear();
        
        // 问号块 (32x32)
        const questionGraphics = this.add.graphics();
        
        questionGraphics.fillStyle(Constants.Colors.QUESTION_YELLOW);
        questionGraphics.fillRect(0, 0, tileSize, tileSize);
        
        // 问号
        questionGraphics.fillStyle(Constants.Colors.WHITE);
        questionGraphics.fillRect(12, 6, 8, 4);
        questionGraphics.fillRect(16, 10, 4, 6);
        questionGraphics.fillRect(12, 16, 8, 4);
        questionGraphics.fillRect(16, 22, 4, 4);
        
        // 边框
        questionGraphics.fillStyle(0x8b4513);
        questionGraphics.fillRect(0, 0, tileSize, 2);
        questionGraphics.fillRect(0, tileSize - 2, tileSize, 2);
        questionGraphics.fillRect(0, 0, 2, tileSize);
        questionGraphics.fillRect(tileSize - 2, 0, 2, tileSize);
        
        questionGraphics.generateTexture('question', tileSize, tileSize);
        questionGraphics.clear();
        
        // 管道 (64x64)
        const pipeGraphics = this.add.graphics();
        
        pipeGraphics.fillStyle(Constants.Colors.PIPE_GREEN);
        pipeGraphics.fillRect(0, 0, 64, 64);
        
        // 管道细节
        pipeGraphics.fillStyle(Constants.Colors.PIPE_DARK_GREEN);
        pipeGraphics.fillRect(0, 0, 64, 8);
        pipeGraphics.fillRect(0, 0, 8, 64);
        pipeGraphics.fillRect(56, 0, 8, 64);
        
        // 高光
        pipeGraphics.fillStyle(0x00ff00);
        pipeGraphics.fillRect(8, 8, 8, 48);
        
        pipeGraphics.generateTexture('pipe', 64, 64);
        pipeGraphics.destroy();
    }
}
