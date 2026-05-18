/**
 * 游戏配置文件
 * 包含游戏的全局配置参数
 */

const GameConfig = {
    // 游戏画布配置
    width: 800,
    height: 600,
    parent: 'game-container',
    
    // 物理引擎配置
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 800 },
            debug: false
        }
    },
    
    // 场景配置
    scene: {
        active: [],
        key: [],
        visible: []
    },
    
    // 游戏参数
    game: {
        tileSize: 32,
        worldWidth: 3200,
        worldHeight: 600,
        gravity: 800,
        friction: 0.8,
        airResistance: 0.95
    },
    
    // 玩家参数
    player: {
        speed: 200,
        jumpForce: -400,
        maxJumpTime: 300,
        acceleration: 400,
        deceleration: 400,
        turnSpeed: 400,
        slideSpeed: 100,
        slideTime: 300
    },
    
    // 敌人参数
    enemy: {
        goomba: {
            speed: 60,
            score: 100
        },
        koopa: {
            speed: 80,
            score: 200,
            shellSpeed: 300
        }
    },
    
    // 道具参数
    item: {
        coin: {
            score: 200
        },
        mushroom: {
            speed: 80,
            score: 1000
        }
    },
    
    // 音效配置
    audio: {
        volume: 0.5,
        musicVolume: 0.3
    }
};

// 如果在 Node.js 环境下导出
if (typeof module !== 'undefined' && module.exports) {
    module.exports = GameConfig;
}
