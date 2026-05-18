/**
 * 游戏常量定义
 * 包含游戏中使用的所有常量
 */

const Constants = {
    // 游戏状态
    GameState: {
        BOOT: 'boot',
        PRELOAD: 'preload',
        MENU: 'menu',
        PLAYING: 'playing',
        PAUSED: 'paused',
        GAME_OVER: 'gameOver',
        WIN: 'win'
    },
    
    // 玩家状态
    PlayerState: {
        IDLE: 'idle',
        WALK: 'walk',
        RUN: 'run',
        JUMP: 'jump',
        CROUCH: 'crouch',
        SLIDE: 'slide',
        GROW: 'grow',
        SHRINK: 'shrink',
        INVINCIBLE: 'invincible',
        DEAD: 'dead'
    },
    
    // 玩家大小
    PlayerSize: {
        SMALL: 'small',
        BIG: 'big',
        FIRE: 'fire'
    },
    
    // 敌人状态
    EnemyState: {
        PATROL: 'patrol',
        DEAD: 'dead',
        SHELL: 'shell',
        SHELL_MOVING: 'shellMoving'
    },
    
    // 方向
    Direction: {
        LEFT: -1,
        RIGHT: 1,
        UP: -1,
        DOWN: 1,
        NONE: 0
    },
    
    // 碰撞类型
    CollisionType: {
        GROUND: 'ground',
        PLATFORM: 'platform',
        WALL: 'wall',
        PIPE: 'pipe',
        BRICK: 'brick',
        QUESTION: 'question',
        COIN: 'coin',
        MUSHROOM: 'mushroom',
        GOOMBA: 'goomba',
        KOOPA: 'koopa',
        PLAYER: 'player'
    },
    
    // 颜色定义 (马里奥风格)
    Colors: {
        SKY_BLUE: 0x5c94fc,
        GROUND_BROWN: 0x8b4513,
        GROUND_GREEN: 0x228b22,
        BRICK_ORANGE: 0xcd7f32,
        QUESTION_YELLOW: 0xfdd000,
        PIPE_GREEN: 0x00aa00,
        PIPE_DARK_GREEN: 0x005500,
        MARIO_RED: 0xff0000,
        MARIO_BROWN: 0x8b4513,
        MARIO_SKIN: 0xffdab9,
        MARIO_BLUE: 0x0000ff,
        GOOMBA_BROWN: 0x8b4513,
        GOOMBA_TAN: 0xd2b48c,
        KOOPA_GREEN: 0x00aa00,
        KOOPA_YELLOW: 0xffff00,
        MUSHROOM_RED: 0xff0000,
        MUSHROOM_WHITE: 0xffffff,
        COIN_GOLD: 0xffd700,
        CLOUD_WHITE: 0xffffff,
        BLACK: 0x000000,
        WHITE: 0xffffff
    },
    
    // 输入键
    InputKeys: {
        W: 'w',
        A: 'a',
        S: 's',
        D: 'd',
        UP: 'up',
        DOWN: 'down',
        LEFT: 'left',
        RIGHT: 'right',
        SPACE: 'space',
        SHIFT: 'shift'
    },
    
    // 动画键
    Animations: {
        PLAYER: {
            SMALL_IDLE: 'small_idle',
            SMALL_WALK: 'small_walk',
            SMALL_JUMP: 'small_jump',
            SMALL_CROUCH: 'small_crouch',
            BIG_IDLE: 'big_idle',
            BIG_WALK: 'big_walk',
            BIG_JUMP: 'big_jump',
            BIG_CROUCH: 'big_crouch',
            GROW: 'grow',
            SHRINK: 'shrink',
            DEAD: 'dead'
        },
        GOOMBA: {
            WALK: 'goomba_walk',
            FLAT: 'goomba_flat'
        },
        KOOPA: {
            WALK: 'koopa_walk',
            SHELL: 'koopa_shell'
        },
        COIN: {
            SPIN: 'coin_spin'
        },
        MUSHROOM: {
            BOUNCE: 'mushroom_bounce'
        }
    },
    
    // 精灵表键
    Sprites: {
        PLAYER_SMALL: 'player_small',
        PLAYER_BIG: 'player_big',
        GOOMBA: 'goomba',
        KOOPA: 'koopa',
        COIN: 'coin',
        MUSHROOM: 'mushroom',
        TILES: 'tiles',
        BACKGROUND: 'background'
    },
    
    // 声音键
    Sounds: {
        JUMP: 'jump',
        COIN: 'coin',
        POWER_UP: 'power_up',
        POWER_DOWN: 'power_down',
        STOMP: 'stomp',
        KICK: 'kick',
        DEATH: 'death',
        GAME_OVER: 'game_over',
        WIN: 'win',
        BACKGROUND: 'background'
    }
};

// 如果在 Node.js 环境下导出
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Constants;
}
