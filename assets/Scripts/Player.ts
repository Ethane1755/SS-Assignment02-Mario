// @ts-nocheck
const { ccclass, property } = cc._decorator;

@ccclass
export default class Player extends cc.Component {
    @property()
    debugCollisionLogs: boolean = true;

    @property()
    playerSpeed: number = 150;

    @property()
    runSpeed: number = 240;

    @property()
    jumpVelocity: number = 360;

    @property()
    groundAcceleration: number = 1200;

    @property()
    airAcceleration: number = 650;

    @property()
    groundDeceleration: number = 1500;

    @property()
    jumpHoldForce: number = 720;

    @property()
    maxJumpHoldTime: number = 0.18;

    @property({ type: cc.AudioClip })
    dieSound: cc.AudioClip = null;

    @property({ type: cc.AudioClip })
    jumpSound: cc.AudioClip = null;

    @property(cc.Node)
    gameMgr: cc.Node = null;

    @property(cc.SpriteFrame)
    jumpFrame: cc.SpriteFrame = null;

    fallDown: boolean = false;

    private rb: cc.RigidBody = null;
    private conveyorFactor: number = 1;
    private movingLeft: boolean = false;
    private movingRight: boolean = false;
    private runHeld: boolean = false;
    private wantJump: boolean = false;
    private jumpHeld: boolean = false;
    private jumpHoldTimer: number = 0;
    private invincibleTime: number = 0;
    private poweredUp: boolean = false;
    private starTime: number = 0;
    private starFlashTimer: number = 0;
    private facingDir: number = 1;
    private visualScale: number = 1;
    private rebornPos: cc.Vec2 = cc.v2(-120, -120);
    private minX: number = -99999;
    private maxX: number = 99999;

    private spriteComp: cc.Sprite = null;
    private marioSmallAtlas: cc.SpriteAtlas = null;
    private marioBigAtlas: cc.SpriteAtlas = null;
    private walkAnimTimer: number = 0;
    private walkAnimIdx: number = 0;
    private readonly SMALL_WALK_FRAMES = ['mario_small_1', 'mario_small_8', 'mario_small_15'];
    private readonly SMALL_IDLE_FRAME = 'mario_small_0';
    private readonly SMALL_JUMP_FRAME = 'mario_small_4';
    private readonly BIG_WALK_FRAMES = ['mario_big_10', 'mario_big_11', 'mario_big_12'];
    private readonly BIG_IDLE_FRAME = 'mario_big_0';
    private readonly BIG_JUMP_FRAME = 'mario_big_1';
    private readonly STAR_FLASH_COLORS = [
        new cc.Color(255, 255, 255, 255),
        new cc.Color(255, 244, 92, 255),
        new cc.Color(120, 255, 255, 255),
        new cc.Color(255, 140, 220, 255),
    ];

    start() {
        this.rb = this.getComponent(cc.RigidBody);
        this.spriteComp = this.getComponent(cc.Sprite);
        if (this.spriteComp) {
            this.spriteComp.sizeMode = cc.Sprite.SizeMode.RAW;
        }
        cc.systemEvent.on(cc.SystemEvent.EventType.KEY_DOWN, this.onKeyDown, this);
        cc.systemEvent.on(cc.SystemEvent.EventType.KEY_UP, this.onKeyUp, this);

        cc.loader.loadRes('mario_small', cc.SpriteAtlas, (err: Error, atlas: cc.SpriteAtlas) => {
            if (err || !atlas) { cc.warn('[Player] mario_small atlas load failed:', err); return; }
            this.marioSmallAtlas = atlas;
            if (this.spriteComp && !this.poweredUp) {
                this.spriteComp.spriteFrame = atlas.getSpriteFrame(this.SMALL_IDLE_FRAME);
            }
        });

        cc.loader.loadRes('mario_big', cc.SpriteAtlas, (err: Error, atlas: cc.SpriteAtlas) => {
            if (err || !atlas) { cc.warn('[Player] mario_big atlas load failed:', err); return; }
            this.marioBigAtlas = atlas;
        });
    }

    onDestroy() {
        cc.systemEvent.off(cc.SystemEvent.EventType.KEY_DOWN, this.onKeyDown, this);
        cc.systemEvent.off(cc.SystemEvent.EventType.KEY_UP, this.onKeyUp, this);
    }

    update(dt: number) {
        this.invincibleTime = Math.max(0, this.invincibleTime - dt);
        this.starTime = Math.max(0, this.starTime - dt);

        const isHit = this.raycastTestAtOffset(12) || this.raycastTestAtOffset(-12);
        this.fallDown = !isHit;

        const moveDir = (this.movingRight ? 1 : 0) - (this.movingLeft ? 1 : 0);
        if (moveDir !== 0) {
            this.facingDir = moveDir >= 0 ? 1 : -1;
        }
        this.node.scaleX = this.facingDir * this.visualScale;
        this.node.scaleY = this.visualScale;
        this.updateStarVisual(dt);

        let vx = this.rb.linearVelocity.x;
        const targetSpeed = (this.runHeld ? this.runSpeed : this.playerSpeed) * moveDir;
        const accel = this.fallDown ? this.airAcceleration : this.groundAcceleration;

        if (moveDir !== 0) {
            vx = this.moveToward(vx, targetSpeed, accel * dt);
        } else if (!this.fallDown) {
            vx = this.moveToward(vx, 0, this.groundDeceleration * dt);
        }

        if (!this.fallDown) {
            vx *= this.conveyorFactor;
        }

        this.rb.linearVelocity = cc.v2(vx, this.rb.linearVelocity.y);

        if (this.wantJump && !this.fallDown) {
            this.rb.linearVelocity = cc.v2(this.rb.linearVelocity.x, this.jumpVelocity);
            this.jumpHoldTimer = 0;
            if (this.jumpSound) {
                cc.audioEngine.playEffect(this.jumpSound, false);
            }
        }

        if (this.jumpHeld && this.rb.linearVelocity.y > 0 && this.jumpHoldTimer < this.maxJumpHoldTime) {
            this.jumpHoldTimer += dt;
            this.rb.linearVelocity = cc.v2(this.rb.linearVelocity.x, this.rb.linearVelocity.y + this.jumpHoldForce * dt);
        }

        this.wantJump = false;

        if (this.node.x < this.minX) {
            this.node.x = this.minX;
            this.rb.linearVelocity = cc.v2(Math.max(0, this.rb.linearVelocity.x), this.rb.linearVelocity.y);
        }

        if (this.node.x > this.maxX) {
            this.node.x = this.maxX;
            this.rb.linearVelocity = cc.v2(0, this.rb.linearVelocity.y);
        }

        this.playerAnimation(dt);
    }

    setConveyorFactor(factor: number) {
        this.conveyorFactor = factor;
    }

    setRebornPosition(pos: cc.Vec2) {
        this.rebornPos = pos;
    }

    setHorizontalBounds(minX: number, maxX: number) {
        this.minX = minX;
        this.maxX = maxX;
    }

    reborn() {
        this.node.position = this.rebornPos;
        this.rb.linearVelocity = cc.v2();
        // Do NOT clear movingLeft/movingRight/runHeld — they mirror physical
        // keyboard state. Clearing them while a key is held would leave Mario
        // frozen because no new keyDown event fires for an already-held key.
        this.poweredUp = false;
        this.starTime = 0;
        this.conveyorFactor = 1;
        this.refreshForm();
        this.invincibleTime = 1.2;
        this.jumpHeld = false;
        this.wantJump = false;
    }

    playerDie() {
        cc.audioEngine.playEffect(this.dieSound, false);
    }

    applyMushroomBuff() {
        if (this.debugCollisionLogs) {
            cc.log('[Player] applyMushroomBuff -> poweredUp=true, switching to mario_big');
        }
        this.poweredUp = true;
        this.refreshForm();
    }

    grantStarPower(seconds: number) {
        this.starTime = Math.max(this.starTime, seconds);
        this.invincibleTime = Math.max(this.invincibleTime, seconds);
        this.refreshForm();
    }

    applyTempSizeBuff(scale: number, duration: number) {
        if (this.debugCollisionLogs) {
            cc.log(`[Player] applyTempSizeBuff scale=${scale} duration=${duration}`);
        }
        this.node.scale = scale;
        this.unschedule(this.revertTempSize);
        this.scheduleOnce(this.revertTempSize, duration);
    }

    private revertTempSize() {
        this.node.scale = this.poweredUp ? 1 : 1;
        if (this.debugCollisionLogs) {
            cc.log('[Player] revertTempSize -> scale restored');
        }
    }

    canBreakBrick(): boolean {
        return this.poweredUp || this.starTime > 0;
    }

    takeHit(): boolean {
        if (this.debugCollisionLogs) {
            cc.log(`[Player] takeHit called invincibleTime=${this.invincibleTime.toFixed(2)} poweredUp=${this.poweredUp}`);
        }

        if (this.invincibleTime > 0) {
            if (this.debugCollisionLogs) {
                cc.log("[Player] takeHit ignored: invincible");
            }
            return false;
        }

        if (this.poweredUp) {
            this.poweredUp = false;
            this.refreshForm();
            this.invincibleTime = 1;
            if (this.spriteComp && this.marioSmallAtlas) {
                this.spriteComp.spriteFrame = this.marioSmallAtlas.getSpriteFrame(this.SMALL_IDLE_FRAME);
            }
            if (this.debugCollisionLogs) {
                cc.log("[Player] takeHit consumed power-up -> player shrinks, no life loss");
            }
            return false;
        }

        this.invincibleTime = 1.2;
        if (this.debugCollisionLogs) {
            cc.log("[Player] takeHit -> life should be reduced");
        }
        return true;
    }

    grantInvincible(seconds: number) {
        this.invincibleTime = Math.max(this.invincibleTime, seconds);
    }

    onBeginContact(contact: cc.PhysicsContact, selfCollider: cc.PhysicsCollider, otherCollider: cc.PhysicsCollider) {
        if (!this.debugCollisionLogs) {
            return;
        }

        const manifold = contact.getWorldManifold();
        const normal = manifold ? manifold.normal : cc.v2();
        cc.log(
            `[Player] onBeginContact self=${selfCollider.node.name} other=${otherCollider.node.name} normal=(${normal.x.toFixed(2)}, ${normal.y.toFixed(2)}) pos=(${this.node.x.toFixed(1)}, ${this.node.y.toFixed(1)}) vel=(${this.rb.linearVelocity.x.toFixed(1)}, ${this.rb.linearVelocity.y.toFixed(1)})`,
        );
    }

    private raycastTestAtOffset(offsetX: number): boolean {
        let point = cc.v2(this.node.x, this.node.y);
        point.addSelf(cc.v2(offsetX, 2));
        point = this.node.parent.convertToWorldSpaceAR(point);
        return this.raycastTest(point, cc.v2(0, -6));
    }

    private raycastTest(start: cc.Vec2, direction: cc.Vec2): boolean {
        const mgr: any = this.gameMgr.getComponent('GameMgr');
        const result = mgr.physicManager.rayCast(start, start.add(direction), cc.RayCastType.AllClosest);
        for (let i = 0; i < result.length; i++) {
            if (result[i].collider.node !== this.node) {
                return true;
            }
        }
        return false;
    }

    private moveToward(current: number, target: number, maxDelta: number): number {
        if (Math.abs(target - current) <= maxDelta) {
            return target;
        }
        return current + Math.sign(target - current) * maxDelta;
    }

    private onKeyDown(event: cc.Event.EventKeyboard) {
        if (event.keyCode === cc.macro.KEY.a || event.keyCode === cc.macro.KEY.left) {
            this.movingLeft = true;
        } else if (event.keyCode === cc.macro.KEY.d || event.keyCode === cc.macro.KEY.right) {
            this.movingRight = true;
        } else if (event.keyCode === cc.macro.KEY.shift) {
            this.runHeld = true;
        } else if (event.keyCode === cc.macro.KEY.w || event.keyCode === cc.macro.KEY.up || event.keyCode === cc.macro.KEY.space) {
            this.wantJump = true;
            this.jumpHeld = true;
        }
    }

    private onKeyUp(event: cc.Event.EventKeyboard) {
        if (event.keyCode === cc.macro.KEY.a || event.keyCode === cc.macro.KEY.left) {
            this.movingLeft = false;
        } else if (event.keyCode === cc.macro.KEY.d || event.keyCode === cc.macro.KEY.right) {
            this.movingRight = false;
        } else if (event.keyCode === cc.macro.KEY.shift) {
            this.runHeld = false;
        } else if (event.keyCode === cc.macro.KEY.w || event.keyCode === cc.macro.KEY.up || event.keyCode === cc.macro.KEY.space) {
            this.jumpHeld = false;
        }
    }

    private playerAnimation(dt: number) {
        const isBigForm = this.poweredUp || this.starTime > 0;
        const atlas = isBigForm ? this.marioBigAtlas : this.marioSmallAtlas;
        if (!atlas || !this.spriteComp) return;

        const idleFrame = isBigForm ? this.BIG_IDLE_FRAME : this.SMALL_IDLE_FRAME;
        const jumpFrame = isBigForm ? this.BIG_JUMP_FRAME : this.SMALL_JUMP_FRAME;
        const walkFrames = isBigForm ? this.BIG_WALK_FRAMES : this.SMALL_WALK_FRAMES;

        const effectNode = this.node.getChildByName('effect');
        if (effectNode) effectNode.active = false;

        if (this.fallDown) {
            const f = atlas.getSpriteFrame(jumpFrame);
            if (f) this.spriteComp.spriteFrame = f;
            return;
        }

        if (Math.abs(this.rb.linearVelocity.x) < 8) {
            this.walkAnimIdx = 0;
            this.walkAnimTimer = 0;
            const f = atlas.getSpriteFrame(idleFrame);
            if (f) this.spriteComp.spriteFrame = f;
            return;
        }

        // walking animation
        this.walkAnimTimer += dt;
        if (this.walkAnimTimer >= 0.1) {
            this.walkAnimTimer = 0;
            this.walkAnimIdx = (this.walkAnimIdx + 1) % walkFrames.length;
            const f = atlas.getSpriteFrame(walkFrames[this.walkAnimIdx]);
            if (f) this.spriteComp.spriteFrame = f;
        }
    }

    private refreshForm() {
        const isBigForm = this.poweredUp || this.starTime > 0;
        this.visualScale = isBigForm ? 1.45 : 1;
        this.node.scaleX = this.facingDir * this.visualScale;
        this.node.scaleY = this.visualScale;
        if (!this.spriteComp) {
            return;
        }
        if (isBigForm && this.marioBigAtlas) {
            this.spriteComp.spriteFrame = this.marioBigAtlas.getSpriteFrame(this.BIG_IDLE_FRAME);
        } else if (!isBigForm && this.marioSmallAtlas) {
            this.spriteComp.spriteFrame = this.marioSmallAtlas.getSpriteFrame(this.SMALL_IDLE_FRAME);
        }
    }

    private updateStarVisual(dt: number) {
        if (!this.spriteComp) {
            return;
        }
        if (this.starTime > 0) {
            this.starFlashTimer += dt;
            const idx = Math.floor(this.starFlashTimer / 0.08) % this.STAR_FLASH_COLORS.length;
            this.node.color = this.STAR_FLASH_COLORS[idx];
        } else {
            this.starFlashTimer = 0;
            this.node.color = cc.Color.WHITE;
        }
    }
}
