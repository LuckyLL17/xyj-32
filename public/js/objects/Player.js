/**
 * 玩家类（马里奥）
 * 负责玩家的移动、跳跃、蹲下、成长等逻辑
 * 支持多玩家模式，每个玩家有独立的ID、键位和颜色
 */

class Player {
    constructor(scene, x, y, playerId = Constants.PlayerId.ONE) {
        this.scene = scene;
        this.playerId = playerId;

        const state = GameManager.getInstance().getPlayerState(playerId);
        this.size = state ? state.playerSize : 'small';
        this.state = Constants.PlayerState.IDLE;
        this.direction = Constants.Direction.RIGHT;
        this.isInvincible = state ? state.isInvincible : false;
        this.invincibleTimer = 0;

        this.speed = GameConfig.player.speed;
        this.jumpForce = GameConfig.player.jumpForce;
        this.isGrounded = false;
        this.isJumping = false;
        this.isCrouching = false;

        this.colors = playerId === Constants.PlayerId.ONE
            ? Constants.PlayerColors.PLAYER1
            : Constants.PlayerColors.PLAYER2;

        this.createSprite(x, y);
        this.createControls();
        GameManager.getInstance().addPlayer(this);
    }

    createSprite(x, y) {
        const texture = this.size === 'big' ? 'player_big_idle' : 'player_small_idle';

        this.sprite = this.scene.physics.add.sprite(x, y, texture);
        this.sprite.setOrigin(0.5, 1);
        this.sprite.setTint(this.colors.primary);

        this.updateCollider();
        this.sprite.setCollideWorldBounds(true);
        this.sprite.setData('type', Constants.CollisionType.PLAYER);
        this.sprite.setData('instance', this);
        this.sprite.setData('playerId', this.playerId);
    }

    updateCollider() {
        if (this.size === 'big') {
            this.sprite.body.setSize(14, 28, true);
        } else {
            this.sprite.body.setSize(14, 14, true);
        }
    }

    createControls() {
        const controls = this.playerId === Constants.PlayerId.ONE
            ? Constants.PlayerControls.PLAYER1
            : Constants.PlayerControls.PLAYER2;

        this.cursors = this.scene.input.keyboard.addKeys({
            up: controls.up,
            down: controls.down,
            left: controls.left,
            right: controls.right,
            jump: controls.jump
        });
    }

    update(time, delta) {
        const state = GameManager.getInstance().getPlayerState(this.playerId);
        if (!state || !state.isAlive) return;

        this.isGrounded = this.sprite.body.touching.down || this.sprite.body.onFloor();
        this.updateInvincibility(delta);

        if (this.state === Constants.PlayerState.GROW ||
            this.state === Constants.PlayerState.SHRINK ||
            this.state === Constants.PlayerState.DEAD) {
            return;
        }

        this.handleInput();
        this.updateState();
        this.updateAnimation();
    }

    handleInput() {
        if (this.size === 'big' && this.cursors.down.isDown && this.isGrounded) {
            this.crouch();
        } else if (this.isCrouching) {
            if (!this.cursors.down.isDown) {
                this.standUp();
            }
        }

        if (this.isCrouching) {
            this.stopMoving();
            return;
        }

        if (this.cursors.left.isDown) {
            this.moveLeft();
        } else if (this.cursors.right.isDown) {
            this.moveRight();
        } else {
            this.stopMoving();
        }

        if (this.cursors.up.isDown && this.isGrounded && !this.isCrouching) {
            this.jump();
        }
    }

    moveLeft() {
        this.direction = Constants.Direction.LEFT;
        this.sprite.setFlipX(true);
        this.sprite.setVelocityX(-this.speed);
    }

    moveRight() {
        this.direction = Constants.Direction.RIGHT;
        this.sprite.setFlipX(false);
        this.sprite.setVelocityX(this.speed);
    }

    stopMoving() {
        this.sprite.setVelocityX(0);
    }

    jump() {
        this.isJumping = true;
        this.sprite.setVelocityY(this.jumpForce);
        this.state = Constants.PlayerState.JUMP;
    }

    crouch() {
        if (this.isCrouching) return;
        if (this.size !== 'big') return;

        this.isCrouching = true;
        this.state = Constants.PlayerState.CROUCH;
        this.stopMoving();

        const spriteWidth = this.sprite.width;
        const spriteHeight = this.sprite.height;
        const colliderWidth = 14;
        const colliderHeight = 16;

        this.sprite.body.setSize(colliderWidth, colliderHeight, false);

        const offsetX = (spriteWidth - colliderWidth) / 2;
        const offsetY = spriteHeight - colliderHeight;
        this.sprite.body.setOffset(offsetX, offsetY);
    }

    standUp() {
        if (!this.isCrouching) return;

        this.isCrouching = false;
        this.updateCollider();
    }

    updateState() {
        if (this.isJumping && !this.isGrounded) {
            this.state = Constants.PlayerState.JUMP;
        } else if (this.isCrouching) {
            this.state = Constants.PlayerState.CROUCH;
        } else if (Math.abs(this.sprite.body.velocity.x) > 10) {
            this.state = Constants.PlayerState.WALK;
        } else if (this.isGrounded) {
            this.state = Constants.PlayerState.IDLE;
        }
    }

    updateAnimation() {
    }

    grow() {
        if (this.size === 'big') return;

        this.state = Constants.PlayerState.GROW;
        this.size = 'big';
        GameManager.getInstance().updatePlayerState(this.playerId, { playerSize: 'big' });

        const x = this.sprite.x;
        const y = this.sprite.y;

        this.sprite.destroy();
        this.createSprite(x, y);

        this.sprite.setScale(0.1);
        this.scene.tweens.add({
            targets: this.sprite,
            scale: 1,
            duration: 300,
            yoyo: true,
            repeat: 2,
            onComplete: () => {
                this.state = Constants.PlayerState.IDLE;
            }
        });
    }

    takeDamage() {
        if (this.isInvincible) return;

        if (this.size === 'big') {
            this.shrink();
        } else {
            this.die();
        }
    }

    shrink() {
        this.state = Constants.PlayerState.SHRINK;
        this.size = 'small';
        GameManager.getInstance().updatePlayerState(this.playerId, { playerSize: 'small' });

        const x = this.sprite.x;
        const y = this.sprite.y;

        this.sprite.destroy();
        this.createSprite(x, y);

        this.makeInvincible(2000);
        this.state = Constants.PlayerState.IDLE;
    }

    die() {
        this.state = Constants.PlayerState.DEAD;
        GameManager.getInstance().loseLife(this.playerId);

        this.sprite.body.enable = false;

        this.scene.tweens.add({
            targets: this.sprite,
            y: this.sprite.y - 100,
            duration: 300,
            yoyo: false,
            onComplete: () => {
                this.scene.tweens.add({
                    targets: this.sprite,
                    y: GameConfig.height + 100,
                    duration: 500,
                    onComplete: () => {
                        GameManager.getInstance().updatePlayerState(this.playerId, { isAlive: false });
                        this.scene.checkPlayerStates();
                    }
                });
            }
        });
    }

    makeInvincible(duration = 2000) {
        this.isInvincible = true;
        GameManager.getInstance().updatePlayerState(this.playerId, { isInvincible: true });
        this.invincibleTimer = duration;

        this.blinkTimer = this.scene.time.addEvent({
            delay: 100,
            callback: () => {
                this.sprite.alpha = this.sprite.alpha === 1 ? 0.5 : 1;
            },
            loop: true
        });
    }

    updateInvincibility(delta) {
        if (!this.isInvincible) return;

        this.invincibleTimer -= delta;

        if (this.invincibleTimer <= 0) {
            this.isInvincible = false;
            GameManager.getInstance().updatePlayerState(this.playerId, { isInvincible: false });
            this.sprite.alpha = 1;

            if (this.blinkTimer) {
                this.blinkTimer.remove();
                this.blinkTimer = null;
            }
        }
    }

    getSprite() {
        return this.sprite;
    }

    destroy() {
        if (this.sprite) {
            this.sprite.destroy();
        }
    }
}
