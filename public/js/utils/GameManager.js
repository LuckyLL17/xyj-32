/**
 * 游戏管理器（单例模式）
 * 负责管理游戏模式、玩家状态、分数等全局状态
 */

class GameManager {
    constructor() {
        if (GameManager.instance) {
            return GameManager.instance;
        }

        this.gameMode = Constants.GameMode.SINGLE;
        this.splitScreen = false;
        this.players = [];
        this.playerStates = {};

        this.resetGameState();
        GameManager.instance = this;
    }

    static getInstance() {
        if (!GameManager.instance) {
            GameManager.instance = new GameManager();
        }
        return GameManager.instance;
    }

    resetGameState() {
        this.players = [];
        this.playerStates = {
            1: {
                score: 0,
                coins: 0,
                lives: 3,
                playerSize: 'small',
                isInvincible: false,
                isAlive: true
            },
            2: {
                score: 0,
                coins: 0,
                lives: 3,
                playerSize: 'small',
                isInvincible: false,
                isAlive: true
            }
        };
        this.gameTime = 0;
        this.currentLevel = 1;
    }

    setGameMode(mode, splitScreen = false) {
        this.gameMode = mode;
        this.splitScreen = splitScreen;
        this.resetGameState();
    }

    isSinglePlayer() {
        return this.gameMode === Constants.GameMode.SINGLE;
    }

    isMultiPlayer() {
        return this.gameMode === Constants.GameMode.MULTI;
    }

    isSplitScreen() {
        return this.splitScreen && this.isMultiPlayer();
    }

    addPlayer(player) {
        this.players.push(player);
    }

    getPlayer(playerId) {
        return this.players.find(p => p.playerId === playerId);
    }

    getAllPlayers() {
        return this.players;
    }

    updatePlayerState(playerId, updates) {
        if (this.playerStates[playerId]) {
            Object.assign(this.playerStates[playerId], updates);
        }
    }

    getPlayerState(playerId) {
        return this.playerStates[playerId] || null;
    }

    addScore(playerId, points) {
        if (this.playerStates[playerId]) {
            this.playerStates[playerId].score += points;
        }
    }

    addCoin(playerId) {
        if (this.playerStates[playerId]) {
            this.playerStates[playerId].coins++;
        }
    }

    loseLife(playerId) {
        if (this.playerStates[playerId]) {
            this.playerStates[playerId].lives--;
            if (this.playerStates[playerId].lives <= 0) {
                this.playerStates[playerId].isAlive = false;
            }
        }
    }

    hasAnyAlivePlayer() {
        if (this.isSinglePlayer()) {
            return this.playerStates[1].isAlive;
        }
        return this.playerStates[1].isAlive || this.playerStates[2].isAlive;
    }

    areAllPlayersDead() {
        if (this.isSinglePlayer()) {
            return !this.playerStates[1].isAlive;
        }
        return !this.playerStates[1].isAlive && !this.playerStates[2].isAlive;
    }

    getTotalScore() {
        if (this.isSinglePlayer()) {
            return this.playerStates[1].score;
        }
        return this.playerStates[1].score + this.playerStates[2].score;
    }

    getTotalCoins() {
        if (this.isSinglePlayer()) {
            return this.playerStates[1].coins;
        }
        return this.playerStates[1].coins + this.playerStates[2].coins;
    }

    updateGameTime(delta) {
        this.gameTime += delta;
    }

    getRemainingTime() {
        return Math.max(0, Math.floor(300 - this.gameTime));
    }

    resetPlayers() {
        this.players = [];
    }
}

GameManager.instance = null;

if (typeof module !== 'undefined' && module.exports) {
    module.exports = GameManager;
}
