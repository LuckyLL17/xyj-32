/**
 * 游戏主场景
 * 整合所有游戏组件，实现游戏的核心逻辑
 * 支持单人/双人模式，同屏/分屏显示
 */

class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });

        this.players = [];
        this.enemies = [];
        this.items = [];
        this.tiles = [];
        this.coins = [];

        this.uiTexts = {};
        this.gameTimer = 0;
        this.maxTime = 300;
    }

    init() {
        console.log('GameScene: 初始化...');
        GameManager.getInstance().resetPlayers();

        this.enemies = [];
        this.items = [];
        this.tiles = [];
        this.coins = [];
        this.players = [];
    }

    preload() {
        console.log('GameScene: 预加载中...');
    }

    create() {
        console.log('GameScene: 创建游戏...');

        this.physics.world.setBounds(0, 0, Level1.info.width, Level1.info.height);

        this.createBackground();
        this.createTerrain();
        this.createEnemies();
        this.createCoins();
        this.createPlayers();
        this.createUI();
        this.setupCollisions();
        this.setupCameras();
    }

    createBackground() {
        this.cameras.main.setBackgroundColor(Constants.Colors.SKY_BLUE);

        Level1.background.clouds.forEach(cloud => {
            const cloudGraphics = this.add.graphics();
            cloudGraphics.fillStyle(Constants.Colors.CLOUD_WHITE, 0.9);
            cloudGraphics.fillEllipse(cloud.x, cloud.y, 40 * cloud.scale, 20 * cloud.scale);
            cloudGraphics.fillEllipse(cloud.x - 30 * cloud.scale, cloud.y + 5, 30 * cloud.scale, 15 * cloud.scale);
            cloudGraphics.fillEllipse(cloud.x + 30 * cloud.scale, cloud.y + 5, 30 * cloud.scale, 15 * cloud.scale);
            cloudGraphics.generateTexture(`cloud_${cloud.x}`, 100, 50);
            const cloudSprite = this.add.sprite(cloud.x, cloud.y, `cloud_${cloud.x}`);
            cloudSprite.setOrigin(0.5, 0.5);
            cloudGraphics.destroy();
        });

        Level1.background.hills.forEach(hill => {
            const hillGraphics = this.add.graphics();
            hillGraphics.fillStyle(Constants.Colors.GROUND_GREEN);
            hillGraphics.beginPath();
            hillGraphics.moveTo(hill.x, hill.y);
            hillGraphics.lineTo(hill.x + hill.width, hill.y);
            hillGraphics.lineTo(hill.x + hill.width / 2, hill.y - 60);
            hillGraphics.closePath();
            hillGraphics.fillPath();
            hillGraphics.generateTexture(`hill_${hill.x}`, hill.width + 10, 70);
            const hillSprite = this.add.sprite(hill.x + hill.width / 2, hill.y - 30, `hill_${hill.x}`);
            hillSprite.setOrigin(0.5, 0.5);
            hillGraphics.destroy();
        });
    }

    createTerrain() {
        const tileSize = GameConfig.game.tileSize;

        Level1.terrain.forEach(terrain => {
            if (terrain.type === 'ground_row') {
                for (let i = 0; i < terrain.length; i++) {
                    const x = terrain.x + i * terrain.tileSize + terrain.tileSize / 2;
                    const y = terrain.y;
                    const tile = new Tile(this, x, y, Constants.CollisionType.GROUND);
                    this.tiles.push(tile);
                }
            } else if (terrain.type === 'platform') {
                for (let i = 0; i < terrain.width; i++) {
                    const x = terrain.x + i * terrain.tileSize + terrain.tileSize / 2;
                    const y = terrain.y;
                    const tile = new Tile(this, x, y, Constants.CollisionType.PLATFORM);
                    this.tiles.push(tile);
                }
            }
        });

        Level1.blocks.forEach(block => {
            const type = block.type === 'question'
                ? Constants.CollisionType.QUESTION
                : Constants.CollisionType.BRICK;

            const tile = new Tile(
                this,
                block.x + tileSize / 2,
                block.y,
                type
            );

            if (block.type === 'question' && block.item) {
                if (block.item === 'mushroom') {
                    const mushroom = new Mushroom(
                        this,
                        block.x + tileSize / 2,
                        block.y - tileSize,
                        true
                    );
                    this.items.push(mushroom);
                    tile.setItem(mushroom);
                }
            }

            this.tiles.push(tile);
        });

        Level1.pipes.forEach(pipe => {
            for (let h = 0; h < pipe.height; h++) {
                const x = pipe.x + 32;
                const y = pipe.y - h * 64;
                const tile = new Tile(this, x, y, Constants.CollisionType.PIPE);
                this.tiles.push(tile);
            }
        });
    }

    createEnemies() {
        Level1.enemies.forEach(enemyData => {
            let enemy;
            if (enemyData.type === 'goomba') {
                enemy = new Goomba(this, enemyData.x, enemyData.y);
            } else if (enemyData.type === 'koopa') {
                enemy = new Koopa(this, enemyData.x, enemyData.y);
            }
            if (enemy) {
                this.enemies.push(enemy);
            }
        });
    }

    createCoins() {
        Level1.coins.forEach(coinData => {
            const coin = new Coin(this, coinData.x, coinData.y, false);
            this.coins.push(coin);
        });
    }

    createPlayers() {
        const gameManager = GameManager.getInstance();

        this.players.push(new Player(
            this,
            Level1.info.startX,
            Level1.info.startY,
            Constants.PlayerId.ONE
        ));

        if (gameManager.isMultiPlayer()) {
            this.players.push(new Player(
                this,
                Level1.info.startX + 50,
                Level1.info.startY,
                Constants.PlayerId.TWO
            ));
        }
    }

    createUI() {
        const textStyle = {
            fontSize: '16px',
            fill: '#ffffff',
            fontFamily: 'Arial',
            fontWeight: 'bold',
            stroke: '#000000',
            strokeThickness: 2
        };

        const gameManager = GameManager.getInstance();

        if (gameManager.isSinglePlayer()) {
            this.createSinglePlayerUI(textStyle);
        } else {
            this.createMultiPlayerUI(textStyle);
        }
    }

    createSinglePlayerUI(textStyle) {
        this.add.text(20, 10, '得分', textStyle).setScrollFactor(0);
        this.uiTexts.score = this.add.text(20, 35, '0', textStyle).setScrollFactor(0);

        this.add.text(200, 10, '金币', textStyle).setScrollFactor(0);
        this.uiTexts.coin = this.add.text(200, 35, '0', textStyle).setScrollFactor(0);

        this.add.text(380, 10, '生命', textStyle).setScrollFactor(0);
        this.uiTexts.lives = this.add.text(380, 35, 'x3', textStyle).setScrollFactor(0);

        this.add.text(560, 10, '时间', textStyle).setScrollFactor(0);
        this.uiTexts.time = this.add.text(560, 35, '300', textStyle).setScrollFactor(0);
    }

    createMultiPlayerUI(textStyle) {
        const p1Style = { ...textStyle, fill: '#ff6666' };
        const p2Style = { ...textStyle, fill: '#66ff66' };

        this.add.text(20, 10, 'P1 得分', p1Style).setScrollFactor(0);
        this.uiTexts.p1Score = this.add.text(20, 35, '0', p1Style).setScrollFactor(0);

        this.add.text(150, 10, 'P1 金币', p1Style).setScrollFactor(0);
        this.uiTexts.p1Coin = this.add.text(150, 35, '0', p1Style).setScrollFactor(0);

        this.add.text(280, 10, 'P1 生命', p1Style).setScrollFactor(0);
        this.uiTexts.p1Lives = this.add.text(280, 35, 'x3', p1Style).setScrollFactor(0);

        this.add.text(420, 10, 'P2 得分', p2Style).setScrollFactor(0);
        this.uiTexts.p2Score = this.add.text(420, 35, '0', p2Style).setScrollFactor(0);

        this.add.text(550, 10, 'P2 金币', p2Style).setScrollFactor(0);
        this.uiTexts.p2Coin = this.add.text(550, 35, '0', p2Style).setScrollFactor(0);

        this.add.text(680, 10, 'P2 生命', p2Style).setScrollFactor(0);
        this.uiTexts.p2Lives = this.add.text(680, 35, 'x3', p2Style).setScrollFactor(0);

        this.add.text(380, 55, '时间', textStyle).setScrollFactor(0).setOrigin(0.5, 0);
        this.uiTexts.time = this.add.text(380, 80, '300', textStyle).setScrollFactor(0).setOrigin(0.5, 0);
    }

    setupCameras() {
        const gameManager = GameManager.getInstance();

        if (gameManager.isSplitScreen()) {
            this.setupSplitScreen();
        } else {
            this.setupSingleCamera();
        }
    }

    setupSingleCamera() {
        this.cameras.main.setBounds(0, 0, Level1.info.width, Level1.info.height);

        if (this.players.length === 1) {
            this.cameras.main.startFollow(this.players[0].getSprite(), false, 0.1, 0.1);
        } else {
            this.cameras.main.startFollow(this.players[0].getSprite(), false, 0.1, 0.1);
        }
    }

    setupSplitScreen() {
        const width = GameConfig.width;
        const height = GameConfig.height;
        const halfWidth = width / 2;

        this.cameras.main.setSize(halfWidth, height);
        this.cameras.main.setPosition(0, 0);
        this.cameras.main.setBounds(0, 0, Level1.info.width, Level1.info.height);
        this.cameras.main.startFollow(this.players[0].getSprite(), false, 0.1, 0.1);
        this.cameras.main.setBackgroundColor(Constants.Colors.SKY_BLUE);

        this.camera2 = this.cameras.add(halfWidth, 0, halfWidth, height);
        this.camera2.setBounds(0, 0, Level1.info.width, Level1.info.height);
        this.camera2.startFollow(this.players[1].getSprite(), false, 0.1, 0.1);
        this.camera2.setBackgroundColor(Constants.Colors.SKY_BLUE);

        const divider = this.add.graphics();
        divider.fillStyle(0x000000, 1);
        divider.fillRect(halfWidth - 1, 0, 2, height);
        divider.setScrollFactor(0);
        divider.setDepth(1000);
    }

    setupCollisions() {
        this.players.forEach(player => {
            const playerSprite = player.getSprite();

            this.tiles.forEach(tile => {
                const tileSprite = tile.getSprite();

                this.physics.add.collider(playerSprite, tileSprite,
                    (p, t) => this.onPlayerTileCollision(p, t),
                    null,
                    this
                );

                this.enemies.forEach(enemy => {
                    this.physics.add.collider(enemy.getSprite(), tileSprite);
                });

                this.items.forEach(item => {
                    this.physics.add.collider(item.getSprite(), tileSprite);
                });
            });

            this.enemies.forEach(enemy => {
                this.physics.add.overlap(
                    playerSprite,
                    enemy.getSprite(),
                    (p, e) => this.onPlayerEnemyCollision(p, e),
                    null,
                    this
                );
            });

            this.coins.forEach(coin => {
                this.physics.add.overlap(
                    playerSprite,
                    coin.getSprite(),
                    (p, c) => this.onPlayerCoinCollision(p, c),
                    null,
                    this
                );
            });

            this.items.forEach(item => {
                this.physics.add.overlap(
                    playerSprite,
                    item.getSprite(),
                    (p, i) => this.onPlayerItemCollision(p, i),
                    null,
                    this
                );
            });
        });

        for (let i = 0; i < this.enemies.length; i++) {
            for (let j = i + 1; j < this.enemies.length; j++) {
                this.physics.add.collider(
                    this.enemies[i].getSprite(),
                    this.enemies[j].getSprite(),
                    (e1, e2) => this.onEnemyEnemyCollision(e1, e2),
                    null,
                    this
                );
            }
        }
    }

    onPlayerTileCollision(playerSprite, tileSprite) {
        const tile = tileSprite.getData('instance');
        const player = playerSprite.getData('instance');

        if (!tile || !player) return;

        const tileType = tileSprite.getData('type');
        if (tileType !== Constants.CollisionType.QUESTION &&
            tileType !== Constants.CollisionType.BRICK) {
            return;
        }

        const playerBody = playerSprite.body;
        const isMovingUp = playerBody.velocity.y < 0;
        const isBelow = playerSprite.y > tileSprite.y;
        const playerTop = playerSprite.y - playerBody.height;
        const tileBottom = tileSprite.y;
        const verticalDistance = Math.abs(tileBottom - playerTop);
        const isCloseEnough = verticalDistance < 40;

        if ((isMovingUp && isBelow && isCloseEnough) || playerBody.touching.up) {
            tile.hitFromBelow(player);
        }
    }

    onPlayerEnemyCollision(playerSprite, enemySprite) {
        const player = playerSprite.getData('instance');
        const enemy = enemySprite.getData('instance');

        if (!player || !enemy) return;

        const playerBottom = playerSprite.y;
        const enemyTop = enemySprite.y - enemySprite.height;

        if (playerSprite.body.velocity.y > 0 &&
            playerBottom - 10 < enemyTop + 10) {
            enemy.stomp(player);
            playerSprite.setVelocityY(GameConfig.player.jumpForce * 0.5);
        } else {
            enemy.collideWithPlayer(player);
        }
    }

    onPlayerCoinCollision(playerSprite, coinSprite) {
        const player = playerSprite.getData('instance');
        const coin = coinSprite.getData('instance');
        if (!player || !coin) return;
        coin.collect(player);
    }

    onPlayerItemCollision(playerSprite, itemSprite) {
        const player = playerSprite.getData('instance');
        const item = itemSprite.getData('instance');
        if (!player || !item) return;
        item.collect(player);
    }

    onEnemyEnemyCollision(enemy1Sprite, enemy2Sprite) {
        const enemy1 = enemy1Sprite.getData('instance');
        const enemy2 = enemy2Sprite.getData('instance');
        if (!enemy1 || !enemy2) return;
        enemy1.collideWithEnemy(enemy2);
        enemy2.collideWithEnemy(enemy1);
    }

    update(time, delta) {
        this.players.forEach(player => {
            if (player && player.getSprite() && player.getSprite().scene) {
                player.update(time, delta);
            }
        });

        this.enemies.forEach(enemy => {
            if (enemy.getSprite() && enemy.getSprite().scene) {
                enemy.update(time, delta);
            }
        });

        this.items.forEach(item => {
            if (item.getSprite() && item.getSprite().scene) {
                item.update(time, delta);
            }
        });

        this.coins.forEach(coin => {
            if (coin.getSprite() && coin.getSprite().scene) {
                coin.update(time, delta);
            }
        });

        this.updateUI();
        this.checkGameState();
        this.checkFall();
        this.gameTimer += delta / 1000;
    }

    updateUI() {
        const gameManager = GameManager.getInstance();
        const p1State = gameManager.getPlayerState(1);
        const p2State = gameManager.getPlayerState(2);

        if (gameManager.isSinglePlayer()) {
            if (this.uiTexts.score && p1State) {
                this.uiTexts.score.setText(p1State.score.toString());
            }
            if (this.uiTexts.coin && p1State) {
                this.uiTexts.coin.setText(p1State.coins.toString());
            }
            if (this.uiTexts.lives && p1State) {
                this.uiTexts.lives.setText(`x${p1State.lives}`);
            }
        } else {
            if (this.uiTexts.p1Score && p1State) {
                this.uiTexts.p1Score.setText(p1State.score.toString());
            }
            if (this.uiTexts.p1Coin && p1State) {
                this.uiTexts.p1Coin.setText(p1State.coins.toString());
            }
            if (this.uiTexts.p1Lives && p1State) {
                this.uiTexts.p1Lives.setText(`x${p1State.lives}`);
            }
            if (this.uiTexts.p2Score && p2State) {
                this.uiTexts.p2Score.setText(p2State.score.toString());
            }
            if (this.uiTexts.p2Coin && p2State) {
                this.uiTexts.p2Coin.setText(p2State.coins.toString());
            }
            if (this.uiTexts.p2Lives && p2State) {
                this.uiTexts.p2Lives.setText(`x${p2State.lives}`);
            }
        }

        if (this.uiTexts.time) {
            const remainingTime = Math.max(0, Math.floor(this.maxTime - this.gameTimer));
            this.uiTexts.time.setText(remainingTime.toString());

            if (remainingTime <= 0) {
                this.players.forEach(player => {
                    const state = gameManager.getPlayerState(player.playerId);
                    if (state && state.isAlive) {
                        player.takeDamage();
                    }
                });
            }
        }
    }

    checkGameState() {
        this.players.forEach(player => {
            if (player && player.getSprite()) {
                const playerX = player.getSprite().x;
                if (playerX >= Level1.info.goalX) {
                    const gameManager = GameManager.getInstance();
                    this.scene.start('WinScene', {
                        score: gameManager.getTotalScore(),
                        coins: gameManager.getTotalCoins(),
                        level: 1
                    });
                }
            }
        });
    }

    checkFall() {
        this.players.forEach(player => {
            if (player && player.getSprite()) {
                const playerY = player.getSprite().y;
                if (playerY > GameConfig.height + 100) {
                    const state = GameManager.getInstance().getPlayerState(player.playerId);
                    if (state && state.isAlive) {
                        player.die();
                    }
                }
            }
        });
    }

    checkPlayerStates() {
        if (GameManager.getInstance().areAllPlayersDead()) {
            this.scene.start('GameOverScene', {
                score: GameManager.getInstance().getTotalScore(),
                coins: GameManager.getInstance().getTotalCoins()
            });
        }
    }

    restartLevel() {
        this.scene.restart();
    }
}
