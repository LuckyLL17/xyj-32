/**
 * 第一关关卡数据
 * 包含地形、敌人、道具等所有关卡元素的配置
 */

const Level1 = {
    // 关卡信息
    info: {
        name: '第一关 - 马里奥的冒险',
        width: 3200,
        height: 600,
        startX: 100,
        startY: 450,
        goalX: 3000,
        goalY: 480
    },
    
    // 地形配置
    terrain: [
        // 地面 - 从左到右的连续地面
        {
            type: 'ground_row',
            x: 0,
            y: 512,
            length: 15, // 15个地面块
            tileSize: 32
        },
        {
            type: 'ground_row',
            x: 608,
            y: 512,
            length: 8,
            tileSize: 32
        },
        {
            type: 'ground_row',
            x: 960,
            y: 512,
            length: 20,
            tileSize: 32
        },
        {
            type: 'ground_row',
            x: 1760,
            y: 512,
            length: 10,
            tileSize: 32
        },
        {
            type: 'ground_row',
            x: 2176,
            y: 512,
            length: 30,
            tileSize: 32
        },
        
        // 平台 - 悬空的平台
        {
            type: 'platform',
            x: 256,
            y: 384,
            width: 4, // 4个砖块宽
            tileSize: 32
        },
        {
            type: 'platform',
            x: 512,
            y: 320,
            width: 3,
            tileSize: 32
        },
        {
            type: 'platform',
            x: 800,
            y: 384,
            width: 5,
            tileSize: 32
        },
        {
            type: 'platform',
            x: 1200,
            y: 320,
            width: 4,
            tileSize: 32
        },
        {
            type: 'platform',
            x: 1500,
            y: 384,
            width: 3,
            tileSize: 32
        },
        {
            type: 'platform',
            x: 1900,
            y: 320,
            width: 5,
            tileSize: 32
        },
        {
            type: 'platform',
            x: 2400,
            y: 384,
            width: 4,
            tileSize: 32
        }
    ],
    
    // 砖块和问号块
    blocks: [
        // 普通砖块
        {
            type: 'brick',
            x: 320,
            y: 384
        },
        {
            type: 'brick',
            x: 352,
            y: 384
        },
        {
            type: 'brick',
            x: 864,
            y: 384
        },
        {
            type: 'brick',
            x: 1248,
            y: 320
        },
        {
            type: 'brick',
            x: 1952,
            y: 320
        },
        {
            type: 'brick',
            x: 2432,
            y: 384
        },
        
        // 问号块（包含道具或金币
        {
            type: 'question',
            x: 288,
            y: 384,
            item: 'coin' // 包含金币
        },
        {
            type: 'question',
            x: 544,
            y: 320,
            item: 'mushroom' // 包含蘑菇
        },
        {
            type: 'question',
            x: 832,
            y: 384,
            item: 'coin'
        },
        {
            type: 'question',
            x: 1216,
            y: 320,
            item: 'coin'
        },
        {
            type: 'question',
            x: 1536,
            y: 384,
            item: 'mushroom'
        },
        {
            type: 'question',
            x: 1920,
            y: 320,
            item: 'coin'
        },
        {
            type: 'question',
            x: 2464,
            y: 384,
            item: 'coin'
        }
    ],
    
    // 管道
    pipes: [
        {
            x: 448,
            y: 512,
            height: 2 // 2个管道块高
        },
        {
            x: 704,
            y: 512,
            height: 2
        },
        {
            x: 1088,
            y: 512,
            height: 3
        },
        {
            x: 1664,
            y: 512,
            height: 2
        },
        {
            x: 2624,
            y: 512,
            height: 2
        }
    ],
    
    // 敌人
    enemies: [
        // 板栗仔
        {
            type: 'goomba',
            x: 350,
            y: 480
        },
        {
            type: 'goomba',
            x: 650,
            y: 480
        },
        {
            type: 'goomba',
            x: 1000,
            y: 480
        },
        {
            type: 'goomba',
            x: 1300,
            y: 480
        },
        {
            type: 'goomba',
            x: 1800,
            y: 480
        },
        {
            type: 'goomba',
            x: 2200,
            y: 480
        },
        {
            type: 'goomba',
            x: 2500,
            y: 480
        },
        
        // 乌龟
        {
            type: 'koopa',
            x: 500,
            y: 480
        },
        {
            type: 'koopa',
            x: 1400,
            y: 480
        },
        {
            type: 'koopa',
            x: 2000,
            y: 480
        },
        {
            type: 'koopa',
            x: 2700,
            y: 480
        }
    ],
    
    // 金币（散落在地图上的
    coins: [
        {
            x: 280,
            y: 352
        },
        {
            x: 312,
            y: 352
        },
        {
            x: 344,
            y: 352
        },
        {
            x: 536,
            y: 288
        },
        {
            x: 568,
            y: 288
        },
        {
            x: 824,
            y: 352
        },
        {
            x: 856,
            y: 352
        },
        {
            x: 888,
            y: 352
        },
        {
            x: 1224,
            y: 288
        },
        {
            x: 1256,
            y: 288
        },
        {
            x: 1528,
            y: 352
        },
        {
            x: 1912,
            y: 288
        },
        {
            x: 1944,
            y: 288
        },
        {
            x: 1976,
            y: 288
        },
        {
            x: 2424,
            y: 352
        },
        {
            x: 2456,
            y: 352
        }
    ],
    
    // 背景装饰
    background: {
        // 云朵
        clouds: [
            { x: 200, y: 100, scale: 1.0 },
            { x: 600, y: 80, scale: 0.8 },
            { x: 1000, y: 120, scale: 1.2 },
            { x: 1500, y: 90, scale: 0.9 },
            { x: 2000, y: 110, scale: 1.1 },
            { x: 2500, y: 85, scale: 1.0 }
        ],
        
        // 山丘
        hills: [
            { x: 100, y: 448, width: 200 },
            { x: 500, y: 448, width: 150 },
            { x: 900, y: 448, width: 250 },
            { x: 1400, y: 448, width: 180 },
            { x: 1800, y: 448, width: 220 },
            { x: 2300, y: 448, width: 200 }
        ]
    }
};

// 如果在 Node.js 环境下导出
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Level1;
}
