"use strict";
cc._RF.push(module, '3cd2fFlgBpPIYNN/GI2S42+', 'Player');
// Scripts/Player.ts

Object.defineProperty(exports, "__esModule", { value: true });
// @ts-nocheck
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var Player = /** @class */ (function (_super) {
    __extends(Player, _super);
    function Player() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.debugCollisionLogs = true;
        _this.playerSpeed = 150;
        _this.runSpeed = 240;
        _this.jumpVelocity = 360;
        _this.groundAcceleration = 1200;
        _this.airAcceleration = 650;
        _this.groundDeceleration = 1500;
        _this.jumpHoldForce = 720;
        _this.maxJumpHoldTime = 0.18;
        _this.dieSound = null;
        _this.jumpSound = null;
        _this.gameMgr = null;
        _this.jumpFrame = null;
        _this.fallDown = false;
        _this.rb = null;
        _this.conveyorFactor = 1;
        _this.movingLeft = false;
        _this.movingRight = false;
        _this.runHeld = false;
        _this.wantJump = false;
        _this.jumpHeld = false;
        _this.jumpHoldTimer = 0;
        _this.invincibleTime = 0;
        _this.poweredUp = false;
        _this.starTime = 0;
        _this.starFlashTimer = 0;
        _this.facingDir = 1;
        _this.visualScale = 1;
        _this.rebornPos = cc.v2(-120, -120);
        _this.minX = -99999;
        _this.maxX = 99999;
        _this.spriteComp = null;
        _this.marioSmallAtlas = null;
        _this.marioBigAtlas = null;
        _this.walkAnimTimer = 0;
        _this.walkAnimIdx = 0;
        _this.SMALL_WALK_FRAMES = ['mario_small_1', 'mario_small_8', 'mario_small_15'];
        _this.SMALL_IDLE_FRAME = 'mario_small_0';
        _this.SMALL_JUMP_FRAME = 'mario_small_4';
        _this.BIG_WALK_FRAMES = ['mario_big_10', 'mario_big_11', 'mario_big_12'];
        _this.BIG_IDLE_FRAME = 'mario_big_0';
        _this.BIG_JUMP_FRAME = 'mario_big_1';
        _this.STAR_FLASH_COLORS = [
            new cc.Color(255, 255, 255, 255),
            new cc.Color(255, 244, 92, 255),
            new cc.Color(120, 255, 255, 255),
            new cc.Color(255, 140, 220, 255),
        ];
        return _this;
    }
    Player.prototype.start = function () {
        var _this = this;
        this.rb = this.getComponent(cc.RigidBody);
        this.spriteComp = this.getComponent(cc.Sprite);
        if (this.spriteComp) {
            this.spriteComp.sizeMode = cc.Sprite.SizeMode.RAW;
        }
        cc.systemEvent.on(cc.SystemEvent.EventType.KEY_DOWN, this.onKeyDown, this);
        cc.systemEvent.on(cc.SystemEvent.EventType.KEY_UP, this.onKeyUp, this);
        cc.loader.loadRes('mario_small', cc.SpriteAtlas, function (err, atlas) {
            if (err || !atlas) {
                cc.warn('[Player] mario_small atlas load failed:', err);
                return;
            }
            _this.marioSmallAtlas = atlas;
            if (_this.spriteComp && !_this.poweredUp) {
                _this.spriteComp.spriteFrame = atlas.getSpriteFrame(_this.SMALL_IDLE_FRAME);
            }
        });
        cc.loader.loadRes('mario_big', cc.SpriteAtlas, function (err, atlas) {
            if (err || !atlas) {
                cc.warn('[Player] mario_big atlas load failed:', err);
                return;
            }
            _this.marioBigAtlas = atlas;
        });
    };
    Player.prototype.onDestroy = function () {
        cc.systemEvent.off(cc.SystemEvent.EventType.KEY_DOWN, this.onKeyDown, this);
        cc.systemEvent.off(cc.SystemEvent.EventType.KEY_UP, this.onKeyUp, this);
    };
    Player.prototype.update = function (dt) {
        this.invincibleTime = Math.max(0, this.invincibleTime - dt);
        this.starTime = Math.max(0, this.starTime - dt);
        var isHit = this.raycastTestAtOffset(12) || this.raycastTestAtOffset(-12);
        this.fallDown = !isHit;
        var moveDir = (this.movingRight ? 1 : 0) - (this.movingLeft ? 1 : 0);
        if (moveDir !== 0) {
            this.facingDir = moveDir >= 0 ? 1 : -1;
        }
        this.node.scaleX = this.facingDir * this.visualScale;
        this.node.scaleY = this.visualScale;
        this.updateStarVisual(dt);
        var vx = this.rb.linearVelocity.x;
        var targetSpeed = (this.runHeld ? this.runSpeed : this.playerSpeed) * moveDir;
        var accel = this.fallDown ? this.airAcceleration : this.groundAcceleration;
        if (moveDir !== 0) {
            vx = this.moveToward(vx, targetSpeed, accel * dt);
        }
        else if (!this.fallDown) {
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
    };
    Player.prototype.setConveyorFactor = function (factor) {
        this.conveyorFactor = factor;
    };
    Player.prototype.setRebornPosition = function (pos) {
        this.rebornPos = pos;
    };
    Player.prototype.setHorizontalBounds = function (minX, maxX) {
        this.minX = minX;
        this.maxX = maxX;
    };
    Player.prototype.reborn = function () {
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
    };
    Player.prototype.playerDie = function () {
        cc.audioEngine.playEffect(this.dieSound, false);
    };
    Player.prototype.applyMushroomBuff = function () {
        if (this.debugCollisionLogs) {
            cc.log('[Player] applyMushroomBuff -> poweredUp=true, switching to mario_big');
        }
        this.poweredUp = true;
        this.refreshForm();
    };
    Player.prototype.grantStarPower = function (seconds) {
        this.starTime = Math.max(this.starTime, seconds);
        this.invincibleTime = Math.max(this.invincibleTime, seconds);
        this.refreshForm();
    };
    Player.prototype.applyTempSizeBuff = function (scale, duration) {
        if (this.debugCollisionLogs) {
            cc.log("[Player] applyTempSizeBuff scale=" + scale + " duration=" + duration);
        }
        this.node.scale = scale;
        this.unschedule(this.revertTempSize);
        this.scheduleOnce(this.revertTempSize, duration);
    };
    Player.prototype.revertTempSize = function () {
        this.node.scale = this.poweredUp ? 1 : 1;
        if (this.debugCollisionLogs) {
            cc.log('[Player] revertTempSize -> scale restored');
        }
    };
    Player.prototype.canBreakBrick = function () {
        return this.poweredUp || this.starTime > 0;
    };
    Player.prototype.takeHit = function () {
        if (this.debugCollisionLogs) {
            cc.log("[Player] takeHit called invincibleTime=" + this.invincibleTime.toFixed(2) + " poweredUp=" + this.poweredUp);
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
    };
    Player.prototype.grantInvincible = function (seconds) {
        this.invincibleTime = Math.max(this.invincibleTime, seconds);
    };
    Player.prototype.onBeginContact = function (contact, selfCollider, otherCollider) {
        if (!this.debugCollisionLogs) {
            return;
        }
        var manifold = contact.getWorldManifold();
        var normal = manifold ? manifold.normal : cc.v2();
        cc.log("[Player] onBeginContact self=" + selfCollider.node.name + " other=" + otherCollider.node.name + " normal=(" + normal.x.toFixed(2) + ", " + normal.y.toFixed(2) + ") pos=(" + this.node.x.toFixed(1) + ", " + this.node.y.toFixed(1) + ") vel=(" + this.rb.linearVelocity.x.toFixed(1) + ", " + this.rb.linearVelocity.y.toFixed(1) + ")");
    };
    Player.prototype.raycastTestAtOffset = function (offsetX) {
        var point = cc.v2(this.node.x, this.node.y);
        point.addSelf(cc.v2(offsetX, 2));
        point = this.node.parent.convertToWorldSpaceAR(point);
        return this.raycastTest(point, cc.v2(0, -6));
    };
    Player.prototype.raycastTest = function (start, direction) {
        var mgr = this.gameMgr.getComponent('GameMgr');
        var result = mgr.physicManager.rayCast(start, start.add(direction), cc.RayCastType.AllClosest);
        for (var i = 0; i < result.length; i++) {
            if (result[i].collider.node !== this.node) {
                return true;
            }
        }
        return false;
    };
    Player.prototype.moveToward = function (current, target, maxDelta) {
        if (Math.abs(target - current) <= maxDelta) {
            return target;
        }
        return current + Math.sign(target - current) * maxDelta;
    };
    Player.prototype.onKeyDown = function (event) {
        if (event.keyCode === cc.macro.KEY.a || event.keyCode === cc.macro.KEY.left) {
            this.movingLeft = true;
        }
        else if (event.keyCode === cc.macro.KEY.d || event.keyCode === cc.macro.KEY.right) {
            this.movingRight = true;
        }
        else if (event.keyCode === cc.macro.KEY.shift) {
            this.runHeld = true;
        }
        else if (event.keyCode === cc.macro.KEY.w || event.keyCode === cc.macro.KEY.up || event.keyCode === cc.macro.KEY.space) {
            this.wantJump = true;
            this.jumpHeld = true;
        }
    };
    Player.prototype.onKeyUp = function (event) {
        if (event.keyCode === cc.macro.KEY.a || event.keyCode === cc.macro.KEY.left) {
            this.movingLeft = false;
        }
        else if (event.keyCode === cc.macro.KEY.d || event.keyCode === cc.macro.KEY.right) {
            this.movingRight = false;
        }
        else if (event.keyCode === cc.macro.KEY.shift) {
            this.runHeld = false;
        }
        else if (event.keyCode === cc.macro.KEY.w || event.keyCode === cc.macro.KEY.up || event.keyCode === cc.macro.KEY.space) {
            this.jumpHeld = false;
        }
    };
    Player.prototype.playerAnimation = function (dt) {
        var isBigForm = this.poweredUp || this.starTime > 0;
        var atlas = isBigForm ? this.marioBigAtlas : this.marioSmallAtlas;
        if (!atlas || !this.spriteComp)
            return;
        var idleFrame = isBigForm ? this.BIG_IDLE_FRAME : this.SMALL_IDLE_FRAME;
        var jumpFrame = isBigForm ? this.BIG_JUMP_FRAME : this.SMALL_JUMP_FRAME;
        var walkFrames = isBigForm ? this.BIG_WALK_FRAMES : this.SMALL_WALK_FRAMES;
        var effectNode = this.node.getChildByName('effect');
        if (effectNode)
            effectNode.active = false;
        if (this.fallDown) {
            var f = atlas.getSpriteFrame(jumpFrame);
            if (f)
                this.spriteComp.spriteFrame = f;
            return;
        }
        if (Math.abs(this.rb.linearVelocity.x) < 8) {
            this.walkAnimIdx = 0;
            this.walkAnimTimer = 0;
            var f = atlas.getSpriteFrame(idleFrame);
            if (f)
                this.spriteComp.spriteFrame = f;
            return;
        }
        // walking animation
        this.walkAnimTimer += dt;
        if (this.walkAnimTimer >= 0.1) {
            this.walkAnimTimer = 0;
            this.walkAnimIdx = (this.walkAnimIdx + 1) % walkFrames.length;
            var f = atlas.getSpriteFrame(walkFrames[this.walkAnimIdx]);
            if (f)
                this.spriteComp.spriteFrame = f;
        }
    };
    Player.prototype.refreshForm = function () {
        var isBigForm = this.poweredUp || this.starTime > 0;
        this.visualScale = isBigForm ? 1.45 : 1;
        this.node.scaleX = this.facingDir * this.visualScale;
        this.node.scaleY = this.visualScale;
        if (!this.spriteComp) {
            return;
        }
        if (isBigForm && this.marioBigAtlas) {
            this.spriteComp.spriteFrame = this.marioBigAtlas.getSpriteFrame(this.BIG_IDLE_FRAME);
        }
        else if (!isBigForm && this.marioSmallAtlas) {
            this.spriteComp.spriteFrame = this.marioSmallAtlas.getSpriteFrame(this.SMALL_IDLE_FRAME);
        }
    };
    Player.prototype.updateStarVisual = function (dt) {
        if (!this.spriteComp) {
            return;
        }
        if (this.starTime > 0) {
            this.starFlashTimer += dt;
            var idx = Math.floor(this.starFlashTimer / 0.08) % this.STAR_FLASH_COLORS.length;
            this.node.color = this.STAR_FLASH_COLORS[idx];
        }
        else {
            this.starFlashTimer = 0;
            this.node.color = cc.Color.WHITE;
        }
    };
    __decorate([
        property()
    ], Player.prototype, "debugCollisionLogs", void 0);
    __decorate([
        property()
    ], Player.prototype, "playerSpeed", void 0);
    __decorate([
        property()
    ], Player.prototype, "runSpeed", void 0);
    __decorate([
        property()
    ], Player.prototype, "jumpVelocity", void 0);
    __decorate([
        property()
    ], Player.prototype, "groundAcceleration", void 0);
    __decorate([
        property()
    ], Player.prototype, "airAcceleration", void 0);
    __decorate([
        property()
    ], Player.prototype, "groundDeceleration", void 0);
    __decorate([
        property()
    ], Player.prototype, "jumpHoldForce", void 0);
    __decorate([
        property()
    ], Player.prototype, "maxJumpHoldTime", void 0);
    __decorate([
        property({ type: cc.AudioClip })
    ], Player.prototype, "dieSound", void 0);
    __decorate([
        property({ type: cc.AudioClip })
    ], Player.prototype, "jumpSound", void 0);
    __decorate([
        property(cc.Node)
    ], Player.prototype, "gameMgr", void 0);
    __decorate([
        property(cc.SpriteFrame)
    ], Player.prototype, "jumpFrame", void 0);
    Player = __decorate([
        ccclass
    ], Player);
    return Player;
}(cc.Component));
exports.default = Player;

cc._RF.pop();