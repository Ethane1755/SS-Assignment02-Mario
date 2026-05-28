
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/Scripts/Player.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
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
                    }
                    if (nodeEnv) {
                        __define(__module.exports, __require, __module);
                    }
                    else {
                        __quick_compile_project__.registerModuleFunc(__filename, function () {
                            __define(__module.exports, __require, __module);
                        });
                    }
                })();
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9TY3JpcHRzL1BsYXllci50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsY0FBYztBQUNSLElBQUEsS0FBd0IsRUFBRSxDQUFDLFVBQVUsRUFBbkMsT0FBTyxhQUFBLEVBQUUsUUFBUSxjQUFrQixDQUFDO0FBRzVDO0lBQW9DLDBCQUFZO0lBQWhEO1FBQUEscUVBeVlDO1FBdllHLHdCQUFrQixHQUFZLElBQUksQ0FBQztRQUduQyxpQkFBVyxHQUFXLEdBQUcsQ0FBQztRQUcxQixjQUFRLEdBQVcsR0FBRyxDQUFDO1FBR3ZCLGtCQUFZLEdBQVcsR0FBRyxDQUFDO1FBRzNCLHdCQUFrQixHQUFXLElBQUksQ0FBQztRQUdsQyxxQkFBZSxHQUFXLEdBQUcsQ0FBQztRQUc5Qix3QkFBa0IsR0FBVyxJQUFJLENBQUM7UUFHbEMsbUJBQWEsR0FBVyxHQUFHLENBQUM7UUFHNUIscUJBQWUsR0FBVyxJQUFJLENBQUM7UUFHL0IsY0FBUSxHQUFpQixJQUFJLENBQUM7UUFHOUIsZUFBUyxHQUFpQixJQUFJLENBQUM7UUFHL0IsYUFBTyxHQUFZLElBQUksQ0FBQztRQUd4QixlQUFTLEdBQW1CLElBQUksQ0FBQztRQUVqQyxjQUFRLEdBQVksS0FBSyxDQUFDO1FBRWxCLFFBQUUsR0FBaUIsSUFBSSxDQUFDO1FBQ3hCLG9CQUFjLEdBQVcsQ0FBQyxDQUFDO1FBQzNCLGdCQUFVLEdBQVksS0FBSyxDQUFDO1FBQzVCLGlCQUFXLEdBQVksS0FBSyxDQUFDO1FBQzdCLGFBQU8sR0FBWSxLQUFLLENBQUM7UUFDekIsY0FBUSxHQUFZLEtBQUssQ0FBQztRQUMxQixjQUFRLEdBQVksS0FBSyxDQUFDO1FBQzFCLG1CQUFhLEdBQVcsQ0FBQyxDQUFDO1FBQzFCLG9CQUFjLEdBQVcsQ0FBQyxDQUFDO1FBQzNCLGVBQVMsR0FBWSxLQUFLLENBQUM7UUFDM0IsY0FBUSxHQUFXLENBQUMsQ0FBQztRQUNyQixvQkFBYyxHQUFXLENBQUMsQ0FBQztRQUMzQixlQUFTLEdBQVcsQ0FBQyxDQUFDO1FBQ3RCLGlCQUFXLEdBQVcsQ0FBQyxDQUFDO1FBQ3hCLGVBQVMsR0FBWSxFQUFFLENBQUMsRUFBRSxDQUFDLENBQUMsR0FBRyxFQUFFLENBQUMsR0FBRyxDQUFDLENBQUM7UUFDdkMsVUFBSSxHQUFXLENBQUMsS0FBSyxDQUFDO1FBQ3RCLFVBQUksR0FBVyxLQUFLLENBQUM7UUFFckIsZ0JBQVUsR0FBYyxJQUFJLENBQUM7UUFDN0IscUJBQWUsR0FBbUIsSUFBSSxDQUFDO1FBQ3ZDLG1CQUFhLEdBQW1CLElBQUksQ0FBQztRQUNyQyxtQkFBYSxHQUFXLENBQUMsQ0FBQztRQUMxQixpQkFBVyxHQUFXLENBQUMsQ0FBQztRQUNmLHVCQUFpQixHQUFHLENBQUMsZUFBZSxFQUFFLGVBQWUsRUFBRSxnQkFBZ0IsQ0FBQyxDQUFDO1FBQ3pFLHNCQUFnQixHQUFHLGVBQWUsQ0FBQztRQUNuQyxzQkFBZ0IsR0FBRyxlQUFlLENBQUM7UUFDbkMscUJBQWUsR0FBRyxDQUFDLGNBQWMsRUFBRSxjQUFjLEVBQUUsY0FBYyxDQUFDLENBQUM7UUFDbkUsb0JBQWMsR0FBRyxhQUFhLENBQUM7UUFDL0Isb0JBQWMsR0FBRyxhQUFhLENBQUM7UUFDL0IsdUJBQWlCLEdBQUc7WUFDakMsSUFBSSxFQUFFLENBQUMsS0FBSyxDQUFDLEdBQUcsRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFLEdBQUcsQ0FBQztZQUNoQyxJQUFJLEVBQUUsQ0FBQyxLQUFLLENBQUMsR0FBRyxFQUFFLEdBQUcsRUFBRSxFQUFFLEVBQUUsR0FBRyxDQUFDO1lBQy9CLElBQUksRUFBRSxDQUFDLEtBQUssQ0FBQyxHQUFHLEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRSxHQUFHLENBQUM7WUFDaEMsSUFBSSxFQUFFLENBQUMsS0FBSyxDQUFDLEdBQUcsRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFLEdBQUcsQ0FBQztTQUNuQyxDQUFDOztJQTZUTixDQUFDO0lBM1RHLHNCQUFLLEdBQUw7UUFBQSxpQkFxQkM7UUFwQkcsSUFBSSxDQUFDLEVBQUUsR0FBRyxJQUFJLENBQUMsWUFBWSxDQUFDLEVBQUUsQ0FBQyxTQUFTLENBQUMsQ0FBQztRQUMxQyxJQUFJLENBQUMsVUFBVSxHQUFHLElBQUksQ0FBQyxZQUFZLENBQUMsRUFBRSxDQUFDLE1BQU0sQ0FBQyxDQUFDO1FBQy9DLElBQUksSUFBSSxDQUFDLFVBQVUsRUFBRTtZQUNqQixJQUFJLENBQUMsVUFBVSxDQUFDLFFBQVEsR0FBRyxFQUFFLENBQUMsTUFBTSxDQUFDLFFBQVEsQ0FBQyxHQUFHLENBQUM7U0FDckQ7UUFDRCxFQUFFLENBQUMsV0FBVyxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsV0FBVyxDQUFDLFNBQVMsQ0FBQyxRQUFRLEVBQUUsSUFBSSxDQUFDLFNBQVMsRUFBRSxJQUFJLENBQUMsQ0FBQztRQUMzRSxFQUFFLENBQUMsV0FBVyxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsV0FBVyxDQUFDLFNBQVMsQ0FBQyxNQUFNLEVBQUUsSUFBSSxDQUFDLE9BQU8sRUFBRSxJQUFJLENBQUMsQ0FBQztRQUV2RSxFQUFFLENBQUMsTUFBTSxDQUFDLE9BQU8sQ0FBQyxhQUFhLEVBQUUsRUFBRSxDQUFDLFdBQVcsRUFBRSxVQUFDLEdBQVUsRUFBRSxLQUFxQjtZQUMvRSxJQUFJLEdBQUcsSUFBSSxDQUFDLEtBQUssRUFBRTtnQkFBRSxFQUFFLENBQUMsSUFBSSxDQUFDLHlDQUF5QyxFQUFFLEdBQUcsQ0FBQyxDQUFDO2dCQUFDLE9BQU87YUFBRTtZQUN2RixLQUFJLENBQUMsZUFBZSxHQUFHLEtBQUssQ0FBQztZQUM3QixJQUFJLEtBQUksQ0FBQyxVQUFVLElBQUksQ0FBQyxLQUFJLENBQUMsU0FBUyxFQUFFO2dCQUNwQyxLQUFJLENBQUMsVUFBVSxDQUFDLFdBQVcsR0FBRyxLQUFLLENBQUMsY0FBYyxDQUFDLEtBQUksQ0FBQyxnQkFBZ0IsQ0FBQyxDQUFDO2FBQzdFO1FBQ0wsQ0FBQyxDQUFDLENBQUM7UUFFSCxFQUFFLENBQUMsTUFBTSxDQUFDLE9BQU8sQ0FBQyxXQUFXLEVBQUUsRUFBRSxDQUFDLFdBQVcsRUFBRSxVQUFDLEdBQVUsRUFBRSxLQUFxQjtZQUM3RSxJQUFJLEdBQUcsSUFBSSxDQUFDLEtBQUssRUFBRTtnQkFBRSxFQUFFLENBQUMsSUFBSSxDQUFDLHVDQUF1QyxFQUFFLEdBQUcsQ0FBQyxDQUFDO2dCQUFDLE9BQU87YUFBRTtZQUNyRixLQUFJLENBQUMsYUFBYSxHQUFHLEtBQUssQ0FBQztRQUMvQixDQUFDLENBQUMsQ0FBQztJQUNQLENBQUM7SUFFRCwwQkFBUyxHQUFUO1FBQ0ksRUFBRSxDQUFDLFdBQVcsQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLFdBQVcsQ0FBQyxTQUFTLENBQUMsUUFBUSxFQUFFLElBQUksQ0FBQyxTQUFTLEVBQUUsSUFBSSxDQUFDLENBQUM7UUFDNUUsRUFBRSxDQUFDLFdBQVcsQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLFdBQVcsQ0FBQyxTQUFTLENBQUMsTUFBTSxFQUFFLElBQUksQ0FBQyxPQUFPLEVBQUUsSUFBSSxDQUFDLENBQUM7SUFDNUUsQ0FBQztJQUVELHVCQUFNLEdBQU4sVUFBTyxFQUFVO1FBQ2IsSUFBSSxDQUFDLGNBQWMsR0FBRyxJQUFJLENBQUMsR0FBRyxDQUFDLENBQUMsRUFBRSxJQUFJLENBQUMsY0FBYyxHQUFHLEVBQUUsQ0FBQyxDQUFDO1FBQzVELElBQUksQ0FBQyxRQUFRLEdBQUcsSUFBSSxDQUFDLEdBQUcsQ0FBQyxDQUFDLEVBQUUsSUFBSSxDQUFDLFFBQVEsR0FBRyxFQUFFLENBQUMsQ0FBQztRQUVoRCxJQUFNLEtBQUssR0FBRyxJQUFJLENBQUMsbUJBQW1CLENBQUMsRUFBRSxDQUFDLElBQUksSUFBSSxDQUFDLG1CQUFtQixDQUFDLENBQUMsRUFBRSxDQUFDLENBQUM7UUFDNUUsSUFBSSxDQUFDLFFBQVEsR0FBRyxDQUFDLEtBQUssQ0FBQztRQUV2QixJQUFNLE9BQU8sR0FBRyxDQUFDLElBQUksQ0FBQyxXQUFXLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLEdBQUcsQ0FBQyxJQUFJLENBQUMsVUFBVSxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDO1FBQ3ZFLElBQUksT0FBTyxLQUFLLENBQUMsRUFBRTtZQUNmLElBQUksQ0FBQyxTQUFTLEdBQUcsT0FBTyxJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQztTQUMxQztRQUNELElBQUksQ0FBQyxJQUFJLENBQUMsTUFBTSxHQUFHLElBQUksQ0FBQyxTQUFTLEdBQUcsSUFBSSxDQUFDLFdBQVcsQ0FBQztRQUNyRCxJQUFJLENBQUMsSUFBSSxDQUFDLE1BQU0sR0FBRyxJQUFJLENBQUMsV0FBVyxDQUFDO1FBQ3BDLElBQUksQ0FBQyxnQkFBZ0IsQ0FBQyxFQUFFLENBQUMsQ0FBQztRQUUxQixJQUFJLEVBQUUsR0FBRyxJQUFJLENBQUMsRUFBRSxDQUFDLGNBQWMsQ0FBQyxDQUFDLENBQUM7UUFDbEMsSUFBTSxXQUFXLEdBQUcsQ0FBQyxJQUFJLENBQUMsT0FBTyxDQUFDLENBQUMsQ0FBQyxJQUFJLENBQUMsUUFBUSxDQUFDLENBQUMsQ0FBQyxJQUFJLENBQUMsV0FBVyxDQUFDLEdBQUcsT0FBTyxDQUFDO1FBQ2hGLElBQU0sS0FBSyxHQUFHLElBQUksQ0FBQyxRQUFRLENBQUMsQ0FBQyxDQUFDLElBQUksQ0FBQyxlQUFlLENBQUMsQ0FBQyxDQUFDLElBQUksQ0FBQyxrQkFBa0IsQ0FBQztRQUU3RSxJQUFJLE9BQU8sS0FBSyxDQUFDLEVBQUU7WUFDZixFQUFFLEdBQUcsSUFBSSxDQUFDLFVBQVUsQ0FBQyxFQUFFLEVBQUUsV0FBVyxFQUFFLEtBQUssR0FBRyxFQUFFLENBQUMsQ0FBQztTQUNyRDthQUFNLElBQUksQ0FBQyxJQUFJLENBQUMsUUFBUSxFQUFFO1lBQ3ZCLEVBQUUsR0FBRyxJQUFJLENBQUMsVUFBVSxDQUFDLEVBQUUsRUFBRSxDQUFDLEVBQUUsSUFBSSxDQUFDLGtCQUFrQixHQUFHLEVBQUUsQ0FBQyxDQUFDO1NBQzdEO1FBRUQsSUFBSSxDQUFDLElBQUksQ0FBQyxRQUFRLEVBQUU7WUFDaEIsRUFBRSxJQUFJLElBQUksQ0FBQyxjQUFjLENBQUM7U0FDN0I7UUFFRCxJQUFJLENBQUMsRUFBRSxDQUFDLGNBQWMsR0FBRyxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsRUFBRSxJQUFJLENBQUMsRUFBRSxDQUFDLGNBQWMsQ0FBQyxDQUFDLENBQUMsQ0FBQztRQUU3RCxJQUFJLElBQUksQ0FBQyxRQUFRLElBQUksQ0FBQyxJQUFJLENBQUMsUUFBUSxFQUFFO1lBQ2pDLElBQUksQ0FBQyxFQUFFLENBQUMsY0FBYyxHQUFHLEVBQUUsQ0FBQyxFQUFFLENBQUMsSUFBSSxDQUFDLEVBQUUsQ0FBQyxjQUFjLENBQUMsQ0FBQyxFQUFFLElBQUksQ0FBQyxZQUFZLENBQUMsQ0FBQztZQUM1RSxJQUFJLENBQUMsYUFBYSxHQUFHLENBQUMsQ0FBQztZQUN2QixJQUFJLElBQUksQ0FBQyxTQUFTLEVBQUU7Z0JBQ2hCLEVBQUUsQ0FBQyxXQUFXLENBQUMsVUFBVSxDQUFDLElBQUksQ0FBQyxTQUFTLEVBQUUsS0FBSyxDQUFDLENBQUM7YUFDcEQ7U0FDSjtRQUVELElBQUksSUFBSSxDQUFDLFFBQVEsSUFBSSxJQUFJLENBQUMsRUFBRSxDQUFDLGNBQWMsQ0FBQyxDQUFDLEdBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQyxhQUFhLEdBQUcsSUFBSSxDQUFDLGVBQWUsRUFBRTtZQUM1RixJQUFJLENBQUMsYUFBYSxJQUFJLEVBQUUsQ0FBQztZQUN6QixJQUFJLENBQUMsRUFBRSxDQUFDLGNBQWMsR0FBRyxFQUFFLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQyxFQUFFLENBQUMsY0FBYyxDQUFDLENBQUMsRUFBRSxJQUFJLENBQUMsRUFBRSxDQUFDLGNBQWMsQ0FBQyxDQUFDLEdBQUcsSUFBSSxDQUFDLGFBQWEsR0FBRyxFQUFFLENBQUMsQ0FBQztTQUNoSDtRQUVELElBQUksQ0FBQyxRQUFRLEdBQUcsS0FBSyxDQUFDO1FBRXRCLElBQUksSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFDLEdBQUcsSUFBSSxDQUFDLElBQUksRUFBRTtZQUN6QixJQUFJLENBQUMsSUFBSSxDQUFDLENBQUMsR0FBRyxJQUFJLENBQUMsSUFBSSxDQUFDO1lBQ3hCLElBQUksQ0FBQyxFQUFFLENBQUMsY0FBYyxHQUFHLEVBQUUsQ0FBQyxFQUFFLENBQUMsSUFBSSxDQUFDLEdBQUcsQ0FBQyxDQUFDLEVBQUUsSUFBSSxDQUFDLEVBQUUsQ0FBQyxjQUFjLENBQUMsQ0FBQyxDQUFDLEVBQUUsSUFBSSxDQUFDLEVBQUUsQ0FBQyxjQUFjLENBQUMsQ0FBQyxDQUFDLENBQUM7U0FDbkc7UUFFRCxJQUFJLElBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQyxHQUFHLElBQUksQ0FBQyxJQUFJLEVBQUU7WUFDekIsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFDLEdBQUcsSUFBSSxDQUFDLElBQUksQ0FBQztZQUN4QixJQUFJLENBQUMsRUFBRSxDQUFDLGNBQWMsR0FBRyxFQUFFLENBQUMsRUFBRSxDQUFDLENBQUMsRUFBRSxJQUFJLENBQUMsRUFBRSxDQUFDLGNBQWMsQ0FBQyxDQUFDLENBQUMsQ0FBQztTQUMvRDtRQUVELElBQUksQ0FBQyxlQUFlLENBQUMsRUFBRSxDQUFDLENBQUM7SUFDN0IsQ0FBQztJQUVELGtDQUFpQixHQUFqQixVQUFrQixNQUFjO1FBQzVCLElBQUksQ0FBQyxjQUFjLEdBQUcsTUFBTSxDQUFDO0lBQ2pDLENBQUM7SUFFRCxrQ0FBaUIsR0FBakIsVUFBa0IsR0FBWTtRQUMxQixJQUFJLENBQUMsU0FBUyxHQUFHLEdBQUcsQ0FBQztJQUN6QixDQUFDO0lBRUQsb0NBQW1CLEdBQW5CLFVBQW9CLElBQVksRUFBRSxJQUFZO1FBQzFDLElBQUksQ0FBQyxJQUFJLEdBQUcsSUFBSSxDQUFDO1FBQ2pCLElBQUksQ0FBQyxJQUFJLEdBQUcsSUFBSSxDQUFDO0lBQ3JCLENBQUM7SUFFRCx1QkFBTSxHQUFOO1FBQ0ksSUFBSSxDQUFDLElBQUksQ0FBQyxRQUFRLEdBQUcsSUFBSSxDQUFDLFNBQVMsQ0FBQztRQUNwQyxJQUFJLENBQUMsRUFBRSxDQUFDLGNBQWMsR0FBRyxFQUFFLENBQUMsRUFBRSxFQUFFLENBQUM7UUFDakMscUVBQXFFO1FBQ3JFLHNFQUFzRTtRQUN0RSxxRUFBcUU7UUFDckUsSUFBSSxDQUFDLFNBQVMsR0FBRyxLQUFLLENBQUM7UUFDdkIsSUFBSSxDQUFDLFFBQVEsR0FBRyxDQUFDLENBQUM7UUFDbEIsSUFBSSxDQUFDLGNBQWMsR0FBRyxDQUFDLENBQUM7UUFDeEIsSUFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDO1FBQ25CLElBQUksQ0FBQyxjQUFjLEdBQUcsR0FBRyxDQUFDO1FBQzFCLElBQUksQ0FBQyxRQUFRLEdBQUcsS0FBSyxDQUFDO1FBQ3RCLElBQUksQ0FBQyxRQUFRLEdBQUcsS0FBSyxDQUFDO0lBQzFCLENBQUM7SUFFRCwwQkFBUyxHQUFUO1FBQ0ksRUFBRSxDQUFDLFdBQVcsQ0FBQyxVQUFVLENBQUMsSUFBSSxDQUFDLFFBQVEsRUFBRSxLQUFLLENBQUMsQ0FBQztJQUNwRCxDQUFDO0lBRUQsa0NBQWlCLEdBQWpCO1FBQ0ksSUFBSSxJQUFJLENBQUMsa0JBQWtCLEVBQUU7WUFDekIsRUFBRSxDQUFDLEdBQUcsQ0FBQyxzRUFBc0UsQ0FBQyxDQUFDO1NBQ2xGO1FBQ0QsSUFBSSxDQUFDLFNBQVMsR0FBRyxJQUFJLENBQUM7UUFDdEIsSUFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDO0lBQ3ZCLENBQUM7SUFFRCwrQkFBYyxHQUFkLFVBQWUsT0FBZTtRQUMxQixJQUFJLENBQUMsUUFBUSxHQUFHLElBQUksQ0FBQyxHQUFHLENBQUMsSUFBSSxDQUFDLFFBQVEsRUFBRSxPQUFPLENBQUMsQ0FBQztRQUNqRCxJQUFJLENBQUMsY0FBYyxHQUFHLElBQUksQ0FBQyxHQUFHLENBQUMsSUFBSSxDQUFDLGNBQWMsRUFBRSxPQUFPLENBQUMsQ0FBQztRQUM3RCxJQUFJLENBQUMsV0FBVyxFQUFFLENBQUM7SUFDdkIsQ0FBQztJQUVELGtDQUFpQixHQUFqQixVQUFrQixLQUFhLEVBQUUsUUFBZ0I7UUFDN0MsSUFBSSxJQUFJLENBQUMsa0JBQWtCLEVBQUU7WUFDekIsRUFBRSxDQUFDLEdBQUcsQ0FBQyxzQ0FBb0MsS0FBSyxrQkFBYSxRQUFVLENBQUMsQ0FBQztTQUM1RTtRQUNELElBQUksQ0FBQyxJQUFJLENBQUMsS0FBSyxHQUFHLEtBQUssQ0FBQztRQUN4QixJQUFJLENBQUMsVUFBVSxDQUFDLElBQUksQ0FBQyxjQUFjLENBQUMsQ0FBQztRQUNyQyxJQUFJLENBQUMsWUFBWSxDQUFDLElBQUksQ0FBQyxjQUFjLEVBQUUsUUFBUSxDQUFDLENBQUM7SUFDckQsQ0FBQztJQUVPLCtCQUFjLEdBQXRCO1FBQ0ksSUFBSSxDQUFDLElBQUksQ0FBQyxLQUFLLEdBQUcsSUFBSSxDQUFDLFNBQVMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUM7UUFDekMsSUFBSSxJQUFJLENBQUMsa0JBQWtCLEVBQUU7WUFDekIsRUFBRSxDQUFDLEdBQUcsQ0FBQywyQ0FBMkMsQ0FBQyxDQUFDO1NBQ3ZEO0lBQ0wsQ0FBQztJQUVELDhCQUFhLEdBQWI7UUFDSSxPQUFPLElBQUksQ0FBQyxTQUFTLElBQUksSUFBSSxDQUFDLFFBQVEsR0FBRyxDQUFDLENBQUM7SUFDL0MsQ0FBQztJQUVELHdCQUFPLEdBQVA7UUFDSSxJQUFJLElBQUksQ0FBQyxrQkFBa0IsRUFBRTtZQUN6QixFQUFFLENBQUMsR0FBRyxDQUFDLDRDQUEwQyxJQUFJLENBQUMsY0FBYyxDQUFDLE9BQU8sQ0FBQyxDQUFDLENBQUMsbUJBQWMsSUFBSSxDQUFDLFNBQVcsQ0FBQyxDQUFDO1NBQ2xIO1FBRUQsSUFBSSxJQUFJLENBQUMsY0FBYyxHQUFHLENBQUMsRUFBRTtZQUN6QixJQUFJLElBQUksQ0FBQyxrQkFBa0IsRUFBRTtnQkFDekIsRUFBRSxDQUFDLEdBQUcsQ0FBQyxzQ0FBc0MsQ0FBQyxDQUFDO2FBQ2xEO1lBQ0QsT0FBTyxLQUFLLENBQUM7U0FDaEI7UUFFRCxJQUFJLElBQUksQ0FBQyxTQUFTLEVBQUU7WUFDaEIsSUFBSSxDQUFDLFNBQVMsR0FBRyxLQUFLLENBQUM7WUFDdkIsSUFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDO1lBQ25CLElBQUksQ0FBQyxjQUFjLEdBQUcsQ0FBQyxDQUFDO1lBQ3hCLElBQUksSUFBSSxDQUFDLFVBQVUsSUFBSSxJQUFJLENBQUMsZUFBZSxFQUFFO2dCQUN6QyxJQUFJLENBQUMsVUFBVSxDQUFDLFdBQVcsR0FBRyxJQUFJLENBQUMsZUFBZSxDQUFDLGNBQWMsQ0FBQyxJQUFJLENBQUMsZ0JBQWdCLENBQUMsQ0FBQzthQUM1RjtZQUNELElBQUksSUFBSSxDQUFDLGtCQUFrQixFQUFFO2dCQUN6QixFQUFFLENBQUMsR0FBRyxDQUFDLG9FQUFvRSxDQUFDLENBQUM7YUFDaEY7WUFDRCxPQUFPLEtBQUssQ0FBQztTQUNoQjtRQUVELElBQUksQ0FBQyxjQUFjLEdBQUcsR0FBRyxDQUFDO1FBQzFCLElBQUksSUFBSSxDQUFDLGtCQUFrQixFQUFFO1lBQ3pCLEVBQUUsQ0FBQyxHQUFHLENBQUMsNENBQTRDLENBQUMsQ0FBQztTQUN4RDtRQUNELE9BQU8sSUFBSSxDQUFDO0lBQ2hCLENBQUM7SUFFRCxnQ0FBZSxHQUFmLFVBQWdCLE9BQWU7UUFDM0IsSUFBSSxDQUFDLGNBQWMsR0FBRyxJQUFJLENBQUMsR0FBRyxDQUFDLElBQUksQ0FBQyxjQUFjLEVBQUUsT0FBTyxDQUFDLENBQUM7SUFDakUsQ0FBQztJQUVELCtCQUFjLEdBQWQsVUFBZSxPQUEwQixFQUFFLFlBQWdDLEVBQUUsYUFBaUM7UUFDMUcsSUFBSSxDQUFDLElBQUksQ0FBQyxrQkFBa0IsRUFBRTtZQUMxQixPQUFPO1NBQ1Y7UUFFRCxJQUFNLFFBQVEsR0FBRyxPQUFPLENBQUMsZ0JBQWdCLEVBQUUsQ0FBQztRQUM1QyxJQUFNLE1BQU0sR0FBRyxRQUFRLENBQUMsQ0FBQyxDQUFDLFFBQVEsQ0FBQyxNQUFNLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxFQUFFLEVBQUUsQ0FBQztRQUNwRCxFQUFFLENBQUMsR0FBRyxDQUNGLGtDQUFnQyxZQUFZLENBQUMsSUFBSSxDQUFDLElBQUksZUFBVSxhQUFhLENBQUMsSUFBSSxDQUFDLElBQUksaUJBQVksTUFBTSxDQUFDLENBQUMsQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDLFVBQUssTUFBTSxDQUFDLENBQUMsQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDLGVBQVUsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUMsT0FBTyxDQUFDLENBQUMsQ0FBQyxVQUFLLElBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLE9BQU8sQ0FBQyxDQUFDLENBQUMsZUFBVSxJQUFJLENBQUMsRUFBRSxDQUFDLGNBQWMsQ0FBQyxDQUFDLENBQUMsT0FBTyxDQUFDLENBQUMsQ0FBQyxVQUFLLElBQUksQ0FBQyxFQUFFLENBQUMsY0FBYyxDQUFDLENBQUMsQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDLE1BQUcsQ0FDcFMsQ0FBQztJQUNOLENBQUM7SUFFTyxvQ0FBbUIsR0FBM0IsVUFBNEIsT0FBZTtRQUN2QyxJQUFJLEtBQUssR0FBRyxFQUFFLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQyxFQUFFLElBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUM7UUFDNUMsS0FBSyxDQUFDLE9BQU8sQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLE9BQU8sRUFBRSxDQUFDLENBQUMsQ0FBQyxDQUFDO1FBQ2pDLEtBQUssR0FBRyxJQUFJLENBQUMsSUFBSSxDQUFDLE1BQU0sQ0FBQyxxQkFBcUIsQ0FBQyxLQUFLLENBQUMsQ0FBQztRQUN0RCxPQUFPLElBQUksQ0FBQyxXQUFXLENBQUMsS0FBSyxFQUFFLEVBQUUsQ0FBQyxFQUFFLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQztJQUNqRCxDQUFDO0lBRU8sNEJBQVcsR0FBbkIsVUFBb0IsS0FBYyxFQUFFLFNBQWtCO1FBQ2xELElBQU0sR0FBRyxHQUFRLElBQUksQ0FBQyxPQUFPLENBQUMsWUFBWSxDQUFDLFNBQVMsQ0FBQyxDQUFDO1FBQ3RELElBQU0sTUFBTSxHQUFHLEdBQUcsQ0FBQyxhQUFhLENBQUMsT0FBTyxDQUFDLEtBQUssRUFBRSxLQUFLLENBQUMsR0FBRyxDQUFDLFNBQVMsQ0FBQyxFQUFFLEVBQUUsQ0FBQyxXQUFXLENBQUMsVUFBVSxDQUFDLENBQUM7UUFDakcsS0FBSyxJQUFJLENBQUMsR0FBRyxDQUFDLEVBQUUsQ0FBQyxHQUFHLE1BQU0sQ0FBQyxNQUFNLEVBQUUsQ0FBQyxFQUFFLEVBQUU7WUFDcEMsSUFBSSxNQUFNLENBQUMsQ0FBQyxDQUFDLENBQUMsUUFBUSxDQUFDLElBQUksS0FBSyxJQUFJLENBQUMsSUFBSSxFQUFFO2dCQUN2QyxPQUFPLElBQUksQ0FBQzthQUNmO1NBQ0o7UUFDRCxPQUFPLEtBQUssQ0FBQztJQUNqQixDQUFDO0lBRU8sMkJBQVUsR0FBbEIsVUFBbUIsT0FBZSxFQUFFLE1BQWMsRUFBRSxRQUFnQjtRQUNoRSxJQUFJLElBQUksQ0FBQyxHQUFHLENBQUMsTUFBTSxHQUFHLE9BQU8sQ0FBQyxJQUFJLFFBQVEsRUFBRTtZQUN4QyxPQUFPLE1BQU0sQ0FBQztTQUNqQjtRQUNELE9BQU8sT0FBTyxHQUFHLElBQUksQ0FBQyxJQUFJLENBQUMsTUFBTSxHQUFHLE9BQU8sQ0FBQyxHQUFHLFFBQVEsQ0FBQztJQUM1RCxDQUFDO0lBRU8sMEJBQVMsR0FBakIsVUFBa0IsS0FBNkI7UUFDM0MsSUFBSSxLQUFLLENBQUMsT0FBTyxLQUFLLEVBQUUsQ0FBQyxLQUFLLENBQUMsR0FBRyxDQUFDLENBQUMsSUFBSSxLQUFLLENBQUMsT0FBTyxLQUFLLEVBQUUsQ0FBQyxLQUFLLENBQUMsR0FBRyxDQUFDLElBQUksRUFBRTtZQUN6RSxJQUFJLENBQUMsVUFBVSxHQUFHLElBQUksQ0FBQztTQUMxQjthQUFNLElBQUksS0FBSyxDQUFDLE9BQU8sS0FBSyxFQUFFLENBQUMsS0FBSyxDQUFDLEdBQUcsQ0FBQyxDQUFDLElBQUksS0FBSyxDQUFDLE9BQU8sS0FBSyxFQUFFLENBQUMsS0FBSyxDQUFDLEdBQUcsQ0FBQyxLQUFLLEVBQUU7WUFDakYsSUFBSSxDQUFDLFdBQVcsR0FBRyxJQUFJLENBQUM7U0FDM0I7YUFBTSxJQUFJLEtBQUssQ0FBQyxPQUFPLEtBQUssRUFBRSxDQUFDLEtBQUssQ0FBQyxHQUFHLENBQUMsS0FBSyxFQUFFO1lBQzdDLElBQUksQ0FBQyxPQUFPLEdBQUcsSUFBSSxDQUFDO1NBQ3ZCO2FBQU0sSUFBSSxLQUFLLENBQUMsT0FBTyxLQUFLLEVBQUUsQ0FBQyxLQUFLLENBQUMsR0FBRyxDQUFDLENBQUMsSUFBSSxLQUFLLENBQUMsT0FBTyxLQUFLLEVBQUUsQ0FBQyxLQUFLLENBQUMsR0FBRyxDQUFDLEVBQUUsSUFBSSxLQUFLLENBQUMsT0FBTyxLQUFLLEVBQUUsQ0FBQyxLQUFLLENBQUMsR0FBRyxDQUFDLEtBQUssRUFBRTtZQUN0SCxJQUFJLENBQUMsUUFBUSxHQUFHLElBQUksQ0FBQztZQUNyQixJQUFJLENBQUMsUUFBUSxHQUFHLElBQUksQ0FBQztTQUN4QjtJQUNMLENBQUM7SUFFTyx3QkFBTyxHQUFmLFVBQWdCLEtBQTZCO1FBQ3pDLElBQUksS0FBSyxDQUFDLE9BQU8sS0FBSyxFQUFFLENBQUMsS0FBSyxDQUFDLEdBQUcsQ0FBQyxDQUFDLElBQUksS0FBSyxDQUFDLE9BQU8sS0FBSyxFQUFFLENBQUMsS0FBSyxDQUFDLEdBQUcsQ0FBQyxJQUFJLEVBQUU7WUFDekUsSUFBSSxDQUFDLFVBQVUsR0FBRyxLQUFLLENBQUM7U0FDM0I7YUFBTSxJQUFJLEtBQUssQ0FBQyxPQUFPLEtBQUssRUFBRSxDQUFDLEtBQUssQ0FBQyxHQUFHLENBQUMsQ0FBQyxJQUFJLEtBQUssQ0FBQyxPQUFPLEtBQUssRUFBRSxDQUFDLEtBQUssQ0FBQyxHQUFHLENBQUMsS0FBSyxFQUFFO1lBQ2pGLElBQUksQ0FBQyxXQUFXLEdBQUcsS0FBSyxDQUFDO1NBQzVCO2FBQU0sSUFBSSxLQUFLLENBQUMsT0FBTyxLQUFLLEVBQUUsQ0FBQyxLQUFLLENBQUMsR0FBRyxDQUFDLEtBQUssRUFBRTtZQUM3QyxJQUFJLENBQUMsT0FBTyxHQUFHLEtBQUssQ0FBQztTQUN4QjthQUFNLElBQUksS0FBSyxDQUFDLE9BQU8sS0FBSyxFQUFFLENBQUMsS0FBSyxDQUFDLEdBQUcsQ0FBQyxDQUFDLElBQUksS0FBSyxDQUFDLE9BQU8sS0FBSyxFQUFFLENBQUMsS0FBSyxDQUFDLEdBQUcsQ0FBQyxFQUFFLElBQUksS0FBSyxDQUFDLE9BQU8sS0FBSyxFQUFFLENBQUMsS0FBSyxDQUFDLEdBQUcsQ0FBQyxLQUFLLEVBQUU7WUFDdEgsSUFBSSxDQUFDLFFBQVEsR0FBRyxLQUFLLENBQUM7U0FDekI7SUFDTCxDQUFDO0lBRU8sZ0NBQWUsR0FBdkIsVUFBd0IsRUFBVTtRQUM5QixJQUFNLFNBQVMsR0FBRyxJQUFJLENBQUMsU0FBUyxJQUFJLElBQUksQ0FBQyxRQUFRLEdBQUcsQ0FBQyxDQUFDO1FBQ3RELElBQU0sS0FBSyxHQUFHLFNBQVMsQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLGFBQWEsQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLGVBQWUsQ0FBQztRQUNwRSxJQUFJLENBQUMsS0FBSyxJQUFJLENBQUMsSUFBSSxDQUFDLFVBQVU7WUFBRSxPQUFPO1FBRXZDLElBQU0sU0FBUyxHQUFHLFNBQVMsQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLGNBQWMsQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLGdCQUFnQixDQUFDO1FBQzFFLElBQU0sU0FBUyxHQUFHLFNBQVMsQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLGNBQWMsQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLGdCQUFnQixDQUFDO1FBQzFFLElBQU0sVUFBVSxHQUFHLFNBQVMsQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLGVBQWUsQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLGlCQUFpQixDQUFDO1FBRTdFLElBQU0sVUFBVSxHQUFHLElBQUksQ0FBQyxJQUFJLENBQUMsY0FBYyxDQUFDLFFBQVEsQ0FBQyxDQUFDO1FBQ3RELElBQUksVUFBVTtZQUFFLFVBQVUsQ0FBQyxNQUFNLEdBQUcsS0FBSyxDQUFDO1FBRTFDLElBQUksSUFBSSxDQUFDLFFBQVEsRUFBRTtZQUNmLElBQU0sQ0FBQyxHQUFHLEtBQUssQ0FBQyxjQUFjLENBQUMsU0FBUyxDQUFDLENBQUM7WUFDMUMsSUFBSSxDQUFDO2dCQUFFLElBQUksQ0FBQyxVQUFVLENBQUMsV0FBVyxHQUFHLENBQUMsQ0FBQztZQUN2QyxPQUFPO1NBQ1Y7UUFFRCxJQUFJLElBQUksQ0FBQyxHQUFHLENBQUMsSUFBSSxDQUFDLEVBQUUsQ0FBQyxjQUFjLENBQUMsQ0FBQyxDQUFDLEdBQUcsQ0FBQyxFQUFFO1lBQ3hDLElBQUksQ0FBQyxXQUFXLEdBQUcsQ0FBQyxDQUFDO1lBQ3JCLElBQUksQ0FBQyxhQUFhLEdBQUcsQ0FBQyxDQUFDO1lBQ3ZCLElBQU0sQ0FBQyxHQUFHLEtBQUssQ0FBQyxjQUFjLENBQUMsU0FBUyxDQUFDLENBQUM7WUFDMUMsSUFBSSxDQUFDO2dCQUFFLElBQUksQ0FBQyxVQUFVLENBQUMsV0FBVyxHQUFHLENBQUMsQ0FBQztZQUN2QyxPQUFPO1NBQ1Y7UUFFRCxvQkFBb0I7UUFDcEIsSUFBSSxDQUFDLGFBQWEsSUFBSSxFQUFFLENBQUM7UUFDekIsSUFBSSxJQUFJLENBQUMsYUFBYSxJQUFJLEdBQUcsRUFBRTtZQUMzQixJQUFJLENBQUMsYUFBYSxHQUFHLENBQUMsQ0FBQztZQUN2QixJQUFJLENBQUMsV0FBVyxHQUFHLENBQUMsSUFBSSxDQUFDLFdBQVcsR0FBRyxDQUFDLENBQUMsR0FBRyxVQUFVLENBQUMsTUFBTSxDQUFDO1lBQzlELElBQU0sQ0FBQyxHQUFHLEtBQUssQ0FBQyxjQUFjLENBQUMsVUFBVSxDQUFDLElBQUksQ0FBQyxXQUFXLENBQUMsQ0FBQyxDQUFDO1lBQzdELElBQUksQ0FBQztnQkFBRSxJQUFJLENBQUMsVUFBVSxDQUFDLFdBQVcsR0FBRyxDQUFDLENBQUM7U0FDMUM7SUFDTCxDQUFDO0lBRU8sNEJBQVcsR0FBbkI7UUFDSSxJQUFNLFNBQVMsR0FBRyxJQUFJLENBQUMsU0FBUyxJQUFJLElBQUksQ0FBQyxRQUFRLEdBQUcsQ0FBQyxDQUFDO1FBQ3RELElBQUksQ0FBQyxXQUFXLEdBQUcsU0FBUyxDQUFDLENBQUMsQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQztRQUN4QyxJQUFJLENBQUMsSUFBSSxDQUFDLE1BQU0sR0FBRyxJQUFJLENBQUMsU0FBUyxHQUFHLElBQUksQ0FBQyxXQUFXLENBQUM7UUFDckQsSUFBSSxDQUFDLElBQUksQ0FBQyxNQUFNLEdBQUcsSUFBSSxDQUFDLFdBQVcsQ0FBQztRQUNwQyxJQUFJLENBQUMsSUFBSSxDQUFDLFVBQVUsRUFBRTtZQUNsQixPQUFPO1NBQ1Y7UUFDRCxJQUFJLFNBQVMsSUFBSSxJQUFJLENBQUMsYUFBYSxFQUFFO1lBQ2pDLElBQUksQ0FBQyxVQUFVLENBQUMsV0FBVyxHQUFHLElBQUksQ0FBQyxhQUFhLENBQUMsY0FBYyxDQUFDLElBQUksQ0FBQyxjQUFjLENBQUMsQ0FBQztTQUN4RjthQUFNLElBQUksQ0FBQyxTQUFTLElBQUksSUFBSSxDQUFDLGVBQWUsRUFBRTtZQUMzQyxJQUFJLENBQUMsVUFBVSxDQUFDLFdBQVcsR0FBRyxJQUFJLENBQUMsZUFBZSxDQUFDLGNBQWMsQ0FBQyxJQUFJLENBQUMsZ0JBQWdCLENBQUMsQ0FBQztTQUM1RjtJQUNMLENBQUM7SUFFTyxpQ0FBZ0IsR0FBeEIsVUFBeUIsRUFBVTtRQUMvQixJQUFJLENBQUMsSUFBSSxDQUFDLFVBQVUsRUFBRTtZQUNsQixPQUFPO1NBQ1Y7UUFDRCxJQUFJLElBQUksQ0FBQyxRQUFRLEdBQUcsQ0FBQyxFQUFFO1lBQ25CLElBQUksQ0FBQyxjQUFjLElBQUksRUFBRSxDQUFDO1lBQzFCLElBQU0sR0FBRyxHQUFHLElBQUksQ0FBQyxLQUFLLENBQUMsSUFBSSxDQUFDLGNBQWMsR0FBRyxJQUFJLENBQUMsR0FBRyxJQUFJLENBQUMsaUJBQWlCLENBQUMsTUFBTSxDQUFDO1lBQ25GLElBQUksQ0FBQyxJQUFJLENBQUMsS0FBSyxHQUFHLElBQUksQ0FBQyxpQkFBaUIsQ0FBQyxHQUFHLENBQUMsQ0FBQztTQUNqRDthQUFNO1lBQ0gsSUFBSSxDQUFDLGNBQWMsR0FBRyxDQUFDLENBQUM7WUFDeEIsSUFBSSxDQUFDLElBQUksQ0FBQyxLQUFLLEdBQUcsRUFBRSxDQUFDLEtBQUssQ0FBQyxLQUFLLENBQUM7U0FDcEM7SUFDTCxDQUFDO0lBdFlEO1FBREMsUUFBUSxFQUFFO3NEQUN3QjtJQUduQztRQURDLFFBQVEsRUFBRTsrQ0FDZTtJQUcxQjtRQURDLFFBQVEsRUFBRTs0Q0FDWTtJQUd2QjtRQURDLFFBQVEsRUFBRTtnREFDZ0I7SUFHM0I7UUFEQyxRQUFRLEVBQUU7c0RBQ3VCO0lBR2xDO1FBREMsUUFBUSxFQUFFO21EQUNtQjtJQUc5QjtRQURDLFFBQVEsRUFBRTtzREFDdUI7SUFHbEM7UUFEQyxRQUFRLEVBQUU7aURBQ2lCO0lBRzVCO1FBREMsUUFBUSxFQUFFO21EQUNvQjtJQUcvQjtRQURDLFFBQVEsQ0FBQyxFQUFFLElBQUksRUFBRSxFQUFFLENBQUMsU0FBUyxFQUFFLENBQUM7NENBQ0g7SUFHOUI7UUFEQyxRQUFRLENBQUMsRUFBRSxJQUFJLEVBQUUsRUFBRSxDQUFDLFNBQVMsRUFBRSxDQUFDOzZDQUNGO0lBRy9CO1FBREMsUUFBUSxDQUFDLEVBQUUsQ0FBQyxJQUFJLENBQUM7MkNBQ007SUFHeEI7UUFEQyxRQUFRLENBQUMsRUFBRSxDQUFDLFdBQVcsQ0FBQzs2Q0FDUTtJQXRDaEIsTUFBTTtRQUQxQixPQUFPO09BQ2EsTUFBTSxDQXlZMUI7SUFBRCxhQUFDO0NBellELEFBeVlDLENBelltQyxFQUFFLENBQUMsU0FBUyxHQXlZL0M7a0JBellvQixNQUFNIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiLy8gQHRzLW5vY2hlY2tcbmNvbnN0IHsgY2NjbGFzcywgcHJvcGVydHkgfSA9IGNjLl9kZWNvcmF0b3I7XG5cbkBjY2NsYXNzXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBQbGF5ZXIgZXh0ZW5kcyBjYy5Db21wb25lbnQge1xuICAgIEBwcm9wZXJ0eSgpXG4gICAgZGVidWdDb2xsaXNpb25Mb2dzOiBib29sZWFuID0gdHJ1ZTtcblxuICAgIEBwcm9wZXJ0eSgpXG4gICAgcGxheWVyU3BlZWQ6IG51bWJlciA9IDE1MDtcblxuICAgIEBwcm9wZXJ0eSgpXG4gICAgcnVuU3BlZWQ6IG51bWJlciA9IDI0MDtcblxuICAgIEBwcm9wZXJ0eSgpXG4gICAganVtcFZlbG9jaXR5OiBudW1iZXIgPSAzNjA7XG5cbiAgICBAcHJvcGVydHkoKVxuICAgIGdyb3VuZEFjY2VsZXJhdGlvbjogbnVtYmVyID0gMTIwMDtcblxuICAgIEBwcm9wZXJ0eSgpXG4gICAgYWlyQWNjZWxlcmF0aW9uOiBudW1iZXIgPSA2NTA7XG5cbiAgICBAcHJvcGVydHkoKVxuICAgIGdyb3VuZERlY2VsZXJhdGlvbjogbnVtYmVyID0gMTUwMDtcblxuICAgIEBwcm9wZXJ0eSgpXG4gICAganVtcEhvbGRGb3JjZTogbnVtYmVyID0gNzIwO1xuXG4gICAgQHByb3BlcnR5KClcbiAgICBtYXhKdW1wSG9sZFRpbWU6IG51bWJlciA9IDAuMTg7XG5cbiAgICBAcHJvcGVydHkoeyB0eXBlOiBjYy5BdWRpb0NsaXAgfSlcbiAgICBkaWVTb3VuZDogY2MuQXVkaW9DbGlwID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IGNjLkF1ZGlvQ2xpcCB9KVxuICAgIGp1bXBTb3VuZDogY2MuQXVkaW9DbGlwID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eShjYy5Ob2RlKVxuICAgIGdhbWVNZ3I6IGNjLk5vZGUgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KGNjLlNwcml0ZUZyYW1lKVxuICAgIGp1bXBGcmFtZTogY2MuU3ByaXRlRnJhbWUgPSBudWxsO1xuXG4gICAgZmFsbERvd246IGJvb2xlYW4gPSBmYWxzZTtcblxuICAgIHByaXZhdGUgcmI6IGNjLlJpZ2lkQm9keSA9IG51bGw7XG4gICAgcHJpdmF0ZSBjb252ZXlvckZhY3RvcjogbnVtYmVyID0gMTtcbiAgICBwcml2YXRlIG1vdmluZ0xlZnQ6IGJvb2xlYW4gPSBmYWxzZTtcbiAgICBwcml2YXRlIG1vdmluZ1JpZ2h0OiBib29sZWFuID0gZmFsc2U7XG4gICAgcHJpdmF0ZSBydW5IZWxkOiBib29sZWFuID0gZmFsc2U7XG4gICAgcHJpdmF0ZSB3YW50SnVtcDogYm9vbGVhbiA9IGZhbHNlO1xuICAgIHByaXZhdGUganVtcEhlbGQ6IGJvb2xlYW4gPSBmYWxzZTtcbiAgICBwcml2YXRlIGp1bXBIb2xkVGltZXI6IG51bWJlciA9IDA7XG4gICAgcHJpdmF0ZSBpbnZpbmNpYmxlVGltZTogbnVtYmVyID0gMDtcbiAgICBwcml2YXRlIHBvd2VyZWRVcDogYm9vbGVhbiA9IGZhbHNlO1xuICAgIHByaXZhdGUgc3RhclRpbWU6IG51bWJlciA9IDA7XG4gICAgcHJpdmF0ZSBzdGFyRmxhc2hUaW1lcjogbnVtYmVyID0gMDtcbiAgICBwcml2YXRlIGZhY2luZ0RpcjogbnVtYmVyID0gMTtcbiAgICBwcml2YXRlIHZpc3VhbFNjYWxlOiBudW1iZXIgPSAxO1xuICAgIHByaXZhdGUgcmVib3JuUG9zOiBjYy5WZWMyID0gY2MudjIoLTEyMCwgLTEyMCk7XG4gICAgcHJpdmF0ZSBtaW5YOiBudW1iZXIgPSAtOTk5OTk7XG4gICAgcHJpdmF0ZSBtYXhYOiBudW1iZXIgPSA5OTk5OTtcblxuICAgIHByaXZhdGUgc3ByaXRlQ29tcDogY2MuU3ByaXRlID0gbnVsbDtcbiAgICBwcml2YXRlIG1hcmlvU21hbGxBdGxhczogY2MuU3ByaXRlQXRsYXMgPSBudWxsO1xuICAgIHByaXZhdGUgbWFyaW9CaWdBdGxhczogY2MuU3ByaXRlQXRsYXMgPSBudWxsO1xuICAgIHByaXZhdGUgd2Fsa0FuaW1UaW1lcjogbnVtYmVyID0gMDtcbiAgICBwcml2YXRlIHdhbGtBbmltSWR4OiBudW1iZXIgPSAwO1xuICAgIHByaXZhdGUgcmVhZG9ubHkgU01BTExfV0FMS19GUkFNRVMgPSBbJ21hcmlvX3NtYWxsXzEnLCAnbWFyaW9fc21hbGxfOCcsICdtYXJpb19zbWFsbF8xNSddO1xuICAgIHByaXZhdGUgcmVhZG9ubHkgU01BTExfSURMRV9GUkFNRSA9ICdtYXJpb19zbWFsbF8wJztcbiAgICBwcml2YXRlIHJlYWRvbmx5IFNNQUxMX0pVTVBfRlJBTUUgPSAnbWFyaW9fc21hbGxfNCc7XG4gICAgcHJpdmF0ZSByZWFkb25seSBCSUdfV0FMS19GUkFNRVMgPSBbJ21hcmlvX2JpZ18xMCcsICdtYXJpb19iaWdfMTEnLCAnbWFyaW9fYmlnXzEyJ107XG4gICAgcHJpdmF0ZSByZWFkb25seSBCSUdfSURMRV9GUkFNRSA9ICdtYXJpb19iaWdfMCc7XG4gICAgcHJpdmF0ZSByZWFkb25seSBCSUdfSlVNUF9GUkFNRSA9ICdtYXJpb19iaWdfMSc7XG4gICAgcHJpdmF0ZSByZWFkb25seSBTVEFSX0ZMQVNIX0NPTE9SUyA9IFtcbiAgICAgICAgbmV3IGNjLkNvbG9yKDI1NSwgMjU1LCAyNTUsIDI1NSksXG4gICAgICAgIG5ldyBjYy5Db2xvcigyNTUsIDI0NCwgOTIsIDI1NSksXG4gICAgICAgIG5ldyBjYy5Db2xvcigxMjAsIDI1NSwgMjU1LCAyNTUpLFxuICAgICAgICBuZXcgY2MuQ29sb3IoMjU1LCAxNDAsIDIyMCwgMjU1KSxcbiAgICBdO1xuXG4gICAgc3RhcnQoKSB7XG4gICAgICAgIHRoaXMucmIgPSB0aGlzLmdldENvbXBvbmVudChjYy5SaWdpZEJvZHkpO1xuICAgICAgICB0aGlzLnNwcml0ZUNvbXAgPSB0aGlzLmdldENvbXBvbmVudChjYy5TcHJpdGUpO1xuICAgICAgICBpZiAodGhpcy5zcHJpdGVDb21wKSB7XG4gICAgICAgICAgICB0aGlzLnNwcml0ZUNvbXAuc2l6ZU1vZGUgPSBjYy5TcHJpdGUuU2l6ZU1vZGUuUkFXO1xuICAgICAgICB9XG4gICAgICAgIGNjLnN5c3RlbUV2ZW50Lm9uKGNjLlN5c3RlbUV2ZW50LkV2ZW50VHlwZS5LRVlfRE9XTiwgdGhpcy5vbktleURvd24sIHRoaXMpO1xuICAgICAgICBjYy5zeXN0ZW1FdmVudC5vbihjYy5TeXN0ZW1FdmVudC5FdmVudFR5cGUuS0VZX1VQLCB0aGlzLm9uS2V5VXAsIHRoaXMpO1xuXG4gICAgICAgIGNjLmxvYWRlci5sb2FkUmVzKCdtYXJpb19zbWFsbCcsIGNjLlNwcml0ZUF0bGFzLCAoZXJyOiBFcnJvciwgYXRsYXM6IGNjLlNwcml0ZUF0bGFzKSA9PiB7XG4gICAgICAgICAgICBpZiAoZXJyIHx8ICFhdGxhcykgeyBjYy53YXJuKCdbUGxheWVyXSBtYXJpb19zbWFsbCBhdGxhcyBsb2FkIGZhaWxlZDonLCBlcnIpOyByZXR1cm47IH1cbiAgICAgICAgICAgIHRoaXMubWFyaW9TbWFsbEF0bGFzID0gYXRsYXM7XG4gICAgICAgICAgICBpZiAodGhpcy5zcHJpdGVDb21wICYmICF0aGlzLnBvd2VyZWRVcCkge1xuICAgICAgICAgICAgICAgIHRoaXMuc3ByaXRlQ29tcC5zcHJpdGVGcmFtZSA9IGF0bGFzLmdldFNwcml0ZUZyYW1lKHRoaXMuU01BTExfSURMRV9GUkFNRSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuXG4gICAgICAgIGNjLmxvYWRlci5sb2FkUmVzKCdtYXJpb19iaWcnLCBjYy5TcHJpdGVBdGxhcywgKGVycjogRXJyb3IsIGF0bGFzOiBjYy5TcHJpdGVBdGxhcykgPT4ge1xuICAgICAgICAgICAgaWYgKGVyciB8fCAhYXRsYXMpIHsgY2Mud2FybignW1BsYXllcl0gbWFyaW9fYmlnIGF0bGFzIGxvYWQgZmFpbGVkOicsIGVycik7IHJldHVybjsgfVxuICAgICAgICAgICAgdGhpcy5tYXJpb0JpZ0F0bGFzID0gYXRsYXM7XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIG9uRGVzdHJveSgpIHtcbiAgICAgICAgY2Muc3lzdGVtRXZlbnQub2ZmKGNjLlN5c3RlbUV2ZW50LkV2ZW50VHlwZS5LRVlfRE9XTiwgdGhpcy5vbktleURvd24sIHRoaXMpO1xuICAgICAgICBjYy5zeXN0ZW1FdmVudC5vZmYoY2MuU3lzdGVtRXZlbnQuRXZlbnRUeXBlLktFWV9VUCwgdGhpcy5vbktleVVwLCB0aGlzKTtcbiAgICB9XG5cbiAgICB1cGRhdGUoZHQ6IG51bWJlcikge1xuICAgICAgICB0aGlzLmludmluY2libGVUaW1lID0gTWF0aC5tYXgoMCwgdGhpcy5pbnZpbmNpYmxlVGltZSAtIGR0KTtcbiAgICAgICAgdGhpcy5zdGFyVGltZSA9IE1hdGgubWF4KDAsIHRoaXMuc3RhclRpbWUgLSBkdCk7XG5cbiAgICAgICAgY29uc3QgaXNIaXQgPSB0aGlzLnJheWNhc3RUZXN0QXRPZmZzZXQoMTIpIHx8IHRoaXMucmF5Y2FzdFRlc3RBdE9mZnNldCgtMTIpO1xuICAgICAgICB0aGlzLmZhbGxEb3duID0gIWlzSGl0O1xuXG4gICAgICAgIGNvbnN0IG1vdmVEaXIgPSAodGhpcy5tb3ZpbmdSaWdodCA/IDEgOiAwKSAtICh0aGlzLm1vdmluZ0xlZnQgPyAxIDogMCk7XG4gICAgICAgIGlmIChtb3ZlRGlyICE9PSAwKSB7XG4gICAgICAgICAgICB0aGlzLmZhY2luZ0RpciA9IG1vdmVEaXIgPj0gMCA/IDEgOiAtMTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLm5vZGUuc2NhbGVYID0gdGhpcy5mYWNpbmdEaXIgKiB0aGlzLnZpc3VhbFNjYWxlO1xuICAgICAgICB0aGlzLm5vZGUuc2NhbGVZID0gdGhpcy52aXN1YWxTY2FsZTtcbiAgICAgICAgdGhpcy51cGRhdGVTdGFyVmlzdWFsKGR0KTtcblxuICAgICAgICBsZXQgdnggPSB0aGlzLnJiLmxpbmVhclZlbG9jaXR5Lng7XG4gICAgICAgIGNvbnN0IHRhcmdldFNwZWVkID0gKHRoaXMucnVuSGVsZCA/IHRoaXMucnVuU3BlZWQgOiB0aGlzLnBsYXllclNwZWVkKSAqIG1vdmVEaXI7XG4gICAgICAgIGNvbnN0IGFjY2VsID0gdGhpcy5mYWxsRG93biA/IHRoaXMuYWlyQWNjZWxlcmF0aW9uIDogdGhpcy5ncm91bmRBY2NlbGVyYXRpb247XG5cbiAgICAgICAgaWYgKG1vdmVEaXIgIT09IDApIHtcbiAgICAgICAgICAgIHZ4ID0gdGhpcy5tb3ZlVG93YXJkKHZ4LCB0YXJnZXRTcGVlZCwgYWNjZWwgKiBkdCk7XG4gICAgICAgIH0gZWxzZSBpZiAoIXRoaXMuZmFsbERvd24pIHtcbiAgICAgICAgICAgIHZ4ID0gdGhpcy5tb3ZlVG93YXJkKHZ4LCAwLCB0aGlzLmdyb3VuZERlY2VsZXJhdGlvbiAqIGR0KTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICghdGhpcy5mYWxsRG93bikge1xuICAgICAgICAgICAgdnggKj0gdGhpcy5jb252ZXlvckZhY3RvcjtcbiAgICAgICAgfVxuXG4gICAgICAgIHRoaXMucmIubGluZWFyVmVsb2NpdHkgPSBjYy52Mih2eCwgdGhpcy5yYi5saW5lYXJWZWxvY2l0eS55KTtcblxuICAgICAgICBpZiAodGhpcy53YW50SnVtcCAmJiAhdGhpcy5mYWxsRG93bikge1xuICAgICAgICAgICAgdGhpcy5yYi5saW5lYXJWZWxvY2l0eSA9IGNjLnYyKHRoaXMucmIubGluZWFyVmVsb2NpdHkueCwgdGhpcy5qdW1wVmVsb2NpdHkpO1xuICAgICAgICAgICAgdGhpcy5qdW1wSG9sZFRpbWVyID0gMDtcbiAgICAgICAgICAgIGlmICh0aGlzLmp1bXBTb3VuZCkge1xuICAgICAgICAgICAgICAgIGNjLmF1ZGlvRW5naW5lLnBsYXlFZmZlY3QodGhpcy5qdW1wU291bmQsIGZhbHNlKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGlmICh0aGlzLmp1bXBIZWxkICYmIHRoaXMucmIubGluZWFyVmVsb2NpdHkueSA+IDAgJiYgdGhpcy5qdW1wSG9sZFRpbWVyIDwgdGhpcy5tYXhKdW1wSG9sZFRpbWUpIHtcbiAgICAgICAgICAgIHRoaXMuanVtcEhvbGRUaW1lciArPSBkdDtcbiAgICAgICAgICAgIHRoaXMucmIubGluZWFyVmVsb2NpdHkgPSBjYy52Mih0aGlzLnJiLmxpbmVhclZlbG9jaXR5LngsIHRoaXMucmIubGluZWFyVmVsb2NpdHkueSArIHRoaXMuanVtcEhvbGRGb3JjZSAqIGR0KTtcbiAgICAgICAgfVxuXG4gICAgICAgIHRoaXMud2FudEp1bXAgPSBmYWxzZTtcblxuICAgICAgICBpZiAodGhpcy5ub2RlLnggPCB0aGlzLm1pblgpIHtcbiAgICAgICAgICAgIHRoaXMubm9kZS54ID0gdGhpcy5taW5YO1xuICAgICAgICAgICAgdGhpcy5yYi5saW5lYXJWZWxvY2l0eSA9IGNjLnYyKE1hdGgubWF4KDAsIHRoaXMucmIubGluZWFyVmVsb2NpdHkueCksIHRoaXMucmIubGluZWFyVmVsb2NpdHkueSk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAodGhpcy5ub2RlLnggPiB0aGlzLm1heFgpIHtcbiAgICAgICAgICAgIHRoaXMubm9kZS54ID0gdGhpcy5tYXhYO1xuICAgICAgICAgICAgdGhpcy5yYi5saW5lYXJWZWxvY2l0eSA9IGNjLnYyKDAsIHRoaXMucmIubGluZWFyVmVsb2NpdHkueSk7XG4gICAgICAgIH1cblxuICAgICAgICB0aGlzLnBsYXllckFuaW1hdGlvbihkdCk7XG4gICAgfVxuXG4gICAgc2V0Q29udmV5b3JGYWN0b3IoZmFjdG9yOiBudW1iZXIpIHtcbiAgICAgICAgdGhpcy5jb252ZXlvckZhY3RvciA9IGZhY3RvcjtcbiAgICB9XG5cbiAgICBzZXRSZWJvcm5Qb3NpdGlvbihwb3M6IGNjLlZlYzIpIHtcbiAgICAgICAgdGhpcy5yZWJvcm5Qb3MgPSBwb3M7XG4gICAgfVxuXG4gICAgc2V0SG9yaXpvbnRhbEJvdW5kcyhtaW5YOiBudW1iZXIsIG1heFg6IG51bWJlcikge1xuICAgICAgICB0aGlzLm1pblggPSBtaW5YO1xuICAgICAgICB0aGlzLm1heFggPSBtYXhYO1xuICAgIH1cblxuICAgIHJlYm9ybigpIHtcbiAgICAgICAgdGhpcy5ub2RlLnBvc2l0aW9uID0gdGhpcy5yZWJvcm5Qb3M7XG4gICAgICAgIHRoaXMucmIubGluZWFyVmVsb2NpdHkgPSBjYy52MigpO1xuICAgICAgICAvLyBEbyBOT1QgY2xlYXIgbW92aW5nTGVmdC9tb3ZpbmdSaWdodC9ydW5IZWxkIOKAlCB0aGV5IG1pcnJvciBwaHlzaWNhbFxuICAgICAgICAvLyBrZXlib2FyZCBzdGF0ZS4gQ2xlYXJpbmcgdGhlbSB3aGlsZSBhIGtleSBpcyBoZWxkIHdvdWxkIGxlYXZlIE1hcmlvXG4gICAgICAgIC8vIGZyb3plbiBiZWNhdXNlIG5vIG5ldyBrZXlEb3duIGV2ZW50IGZpcmVzIGZvciBhbiBhbHJlYWR5LWhlbGQga2V5LlxuICAgICAgICB0aGlzLnBvd2VyZWRVcCA9IGZhbHNlO1xuICAgICAgICB0aGlzLnN0YXJUaW1lID0gMDtcbiAgICAgICAgdGhpcy5jb252ZXlvckZhY3RvciA9IDE7XG4gICAgICAgIHRoaXMucmVmcmVzaEZvcm0oKTtcbiAgICAgICAgdGhpcy5pbnZpbmNpYmxlVGltZSA9IDEuMjtcbiAgICAgICAgdGhpcy5qdW1wSGVsZCA9IGZhbHNlO1xuICAgICAgICB0aGlzLndhbnRKdW1wID0gZmFsc2U7XG4gICAgfVxuXG4gICAgcGxheWVyRGllKCkge1xuICAgICAgICBjYy5hdWRpb0VuZ2luZS5wbGF5RWZmZWN0KHRoaXMuZGllU291bmQsIGZhbHNlKTtcbiAgICB9XG5cbiAgICBhcHBseU11c2hyb29tQnVmZigpIHtcbiAgICAgICAgaWYgKHRoaXMuZGVidWdDb2xsaXNpb25Mb2dzKSB7XG4gICAgICAgICAgICBjYy5sb2coJ1tQbGF5ZXJdIGFwcGx5TXVzaHJvb21CdWZmIC0+IHBvd2VyZWRVcD10cnVlLCBzd2l0Y2hpbmcgdG8gbWFyaW9fYmlnJyk7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5wb3dlcmVkVXAgPSB0cnVlO1xuICAgICAgICB0aGlzLnJlZnJlc2hGb3JtKCk7XG4gICAgfVxuXG4gICAgZ3JhbnRTdGFyUG93ZXIoc2Vjb25kczogbnVtYmVyKSB7XG4gICAgICAgIHRoaXMuc3RhclRpbWUgPSBNYXRoLm1heCh0aGlzLnN0YXJUaW1lLCBzZWNvbmRzKTtcbiAgICAgICAgdGhpcy5pbnZpbmNpYmxlVGltZSA9IE1hdGgubWF4KHRoaXMuaW52aW5jaWJsZVRpbWUsIHNlY29uZHMpO1xuICAgICAgICB0aGlzLnJlZnJlc2hGb3JtKCk7XG4gICAgfVxuXG4gICAgYXBwbHlUZW1wU2l6ZUJ1ZmYoc2NhbGU6IG51bWJlciwgZHVyYXRpb246IG51bWJlcikge1xuICAgICAgICBpZiAodGhpcy5kZWJ1Z0NvbGxpc2lvbkxvZ3MpIHtcbiAgICAgICAgICAgIGNjLmxvZyhgW1BsYXllcl0gYXBwbHlUZW1wU2l6ZUJ1ZmYgc2NhbGU9JHtzY2FsZX0gZHVyYXRpb249JHtkdXJhdGlvbn1gKTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLm5vZGUuc2NhbGUgPSBzY2FsZTtcbiAgICAgICAgdGhpcy51bnNjaGVkdWxlKHRoaXMucmV2ZXJ0VGVtcFNpemUpO1xuICAgICAgICB0aGlzLnNjaGVkdWxlT25jZSh0aGlzLnJldmVydFRlbXBTaXplLCBkdXJhdGlvbik7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSByZXZlcnRUZW1wU2l6ZSgpIHtcbiAgICAgICAgdGhpcy5ub2RlLnNjYWxlID0gdGhpcy5wb3dlcmVkVXAgPyAxIDogMTtcbiAgICAgICAgaWYgKHRoaXMuZGVidWdDb2xsaXNpb25Mb2dzKSB7XG4gICAgICAgICAgICBjYy5sb2coJ1tQbGF5ZXJdIHJldmVydFRlbXBTaXplIC0+IHNjYWxlIHJlc3RvcmVkJyk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBjYW5CcmVha0JyaWNrKCk6IGJvb2xlYW4ge1xuICAgICAgICByZXR1cm4gdGhpcy5wb3dlcmVkVXAgfHwgdGhpcy5zdGFyVGltZSA+IDA7XG4gICAgfVxuXG4gICAgdGFrZUhpdCgpOiBib29sZWFuIHtcbiAgICAgICAgaWYgKHRoaXMuZGVidWdDb2xsaXNpb25Mb2dzKSB7XG4gICAgICAgICAgICBjYy5sb2coYFtQbGF5ZXJdIHRha2VIaXQgY2FsbGVkIGludmluY2libGVUaW1lPSR7dGhpcy5pbnZpbmNpYmxlVGltZS50b0ZpeGVkKDIpfSBwb3dlcmVkVXA9JHt0aGlzLnBvd2VyZWRVcH1gKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICh0aGlzLmludmluY2libGVUaW1lID4gMCkge1xuICAgICAgICAgICAgaWYgKHRoaXMuZGVidWdDb2xsaXNpb25Mb2dzKSB7XG4gICAgICAgICAgICAgICAgY2MubG9nKFwiW1BsYXllcl0gdGFrZUhpdCBpZ25vcmVkOiBpbnZpbmNpYmxlXCIpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHRoaXMucG93ZXJlZFVwKSB7XG4gICAgICAgICAgICB0aGlzLnBvd2VyZWRVcCA9IGZhbHNlO1xuICAgICAgICAgICAgdGhpcy5yZWZyZXNoRm9ybSgpO1xuICAgICAgICAgICAgdGhpcy5pbnZpbmNpYmxlVGltZSA9IDE7XG4gICAgICAgICAgICBpZiAodGhpcy5zcHJpdGVDb21wICYmIHRoaXMubWFyaW9TbWFsbEF0bGFzKSB7XG4gICAgICAgICAgICAgICAgdGhpcy5zcHJpdGVDb21wLnNwcml0ZUZyYW1lID0gdGhpcy5tYXJpb1NtYWxsQXRsYXMuZ2V0U3ByaXRlRnJhbWUodGhpcy5TTUFMTF9JRExFX0ZSQU1FKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmICh0aGlzLmRlYnVnQ29sbGlzaW9uTG9ncykge1xuICAgICAgICAgICAgICAgIGNjLmxvZyhcIltQbGF5ZXJdIHRha2VIaXQgY29uc3VtZWQgcG93ZXItdXAgLT4gcGxheWVyIHNocmlua3MsIG5vIGxpZmUgbG9zc1wiKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgfVxuXG4gICAgICAgIHRoaXMuaW52aW5jaWJsZVRpbWUgPSAxLjI7XG4gICAgICAgIGlmICh0aGlzLmRlYnVnQ29sbGlzaW9uTG9ncykge1xuICAgICAgICAgICAgY2MubG9nKFwiW1BsYXllcl0gdGFrZUhpdCAtPiBsaWZlIHNob3VsZCBiZSByZWR1Y2VkXCIpO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cblxuICAgIGdyYW50SW52aW5jaWJsZShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgICAgdGhpcy5pbnZpbmNpYmxlVGltZSA9IE1hdGgubWF4KHRoaXMuaW52aW5jaWJsZVRpbWUsIHNlY29uZHMpO1xuICAgIH1cblxuICAgIG9uQmVnaW5Db250YWN0KGNvbnRhY3Q6IGNjLlBoeXNpY3NDb250YWN0LCBzZWxmQ29sbGlkZXI6IGNjLlBoeXNpY3NDb2xsaWRlciwgb3RoZXJDb2xsaWRlcjogY2MuUGh5c2ljc0NvbGxpZGVyKSB7XG4gICAgICAgIGlmICghdGhpcy5kZWJ1Z0NvbGxpc2lvbkxvZ3MpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IG1hbmlmb2xkID0gY29udGFjdC5nZXRXb3JsZE1hbmlmb2xkKCk7XG4gICAgICAgIGNvbnN0IG5vcm1hbCA9IG1hbmlmb2xkID8gbWFuaWZvbGQubm9ybWFsIDogY2MudjIoKTtcbiAgICAgICAgY2MubG9nKFxuICAgICAgICAgICAgYFtQbGF5ZXJdIG9uQmVnaW5Db250YWN0IHNlbGY9JHtzZWxmQ29sbGlkZXIubm9kZS5uYW1lfSBvdGhlcj0ke290aGVyQ29sbGlkZXIubm9kZS5uYW1lfSBub3JtYWw9KCR7bm9ybWFsLngudG9GaXhlZCgyKX0sICR7bm9ybWFsLnkudG9GaXhlZCgyKX0pIHBvcz0oJHt0aGlzLm5vZGUueC50b0ZpeGVkKDEpfSwgJHt0aGlzLm5vZGUueS50b0ZpeGVkKDEpfSkgdmVsPSgke3RoaXMucmIubGluZWFyVmVsb2NpdHkueC50b0ZpeGVkKDEpfSwgJHt0aGlzLnJiLmxpbmVhclZlbG9jaXR5LnkudG9GaXhlZCgxKX0pYCxcbiAgICAgICAgKTtcbiAgICB9XG5cbiAgICBwcml2YXRlIHJheWNhc3RUZXN0QXRPZmZzZXQob2Zmc2V0WDogbnVtYmVyKTogYm9vbGVhbiB7XG4gICAgICAgIGxldCBwb2ludCA9IGNjLnYyKHRoaXMubm9kZS54LCB0aGlzLm5vZGUueSk7XG4gICAgICAgIHBvaW50LmFkZFNlbGYoY2MudjIob2Zmc2V0WCwgMikpO1xuICAgICAgICBwb2ludCA9IHRoaXMubm9kZS5wYXJlbnQuY29udmVydFRvV29ybGRTcGFjZUFSKHBvaW50KTtcbiAgICAgICAgcmV0dXJuIHRoaXMucmF5Y2FzdFRlc3QocG9pbnQsIGNjLnYyKDAsIC02KSk7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSByYXljYXN0VGVzdChzdGFydDogY2MuVmVjMiwgZGlyZWN0aW9uOiBjYy5WZWMyKTogYm9vbGVhbiB7XG4gICAgICAgIGNvbnN0IG1ncjogYW55ID0gdGhpcy5nYW1lTWdyLmdldENvbXBvbmVudCgnR2FtZU1ncicpO1xuICAgICAgICBjb25zdCByZXN1bHQgPSBtZ3IucGh5c2ljTWFuYWdlci5yYXlDYXN0KHN0YXJ0LCBzdGFydC5hZGQoZGlyZWN0aW9uKSwgY2MuUmF5Q2FzdFR5cGUuQWxsQ2xvc2VzdCk7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgcmVzdWx0Lmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgICBpZiAocmVzdWx0W2ldLmNvbGxpZGVyLm5vZGUgIT09IHRoaXMubm9kZSkge1xuICAgICAgICAgICAgICAgIHJldHVybiB0cnVlO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICBwcml2YXRlIG1vdmVUb3dhcmQoY3VycmVudDogbnVtYmVyLCB0YXJnZXQ6IG51bWJlciwgbWF4RGVsdGE6IG51bWJlcik6IG51bWJlciB7XG4gICAgICAgIGlmIChNYXRoLmFicyh0YXJnZXQgLSBjdXJyZW50KSA8PSBtYXhEZWx0YSkge1xuICAgICAgICAgICAgcmV0dXJuIHRhcmdldDtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gY3VycmVudCArIE1hdGguc2lnbih0YXJnZXQgLSBjdXJyZW50KSAqIG1heERlbHRhO1xuICAgIH1cblxuICAgIHByaXZhdGUgb25LZXlEb3duKGV2ZW50OiBjYy5FdmVudC5FdmVudEtleWJvYXJkKSB7XG4gICAgICAgIGlmIChldmVudC5rZXlDb2RlID09PSBjYy5tYWNyby5LRVkuYSB8fCBldmVudC5rZXlDb2RlID09PSBjYy5tYWNyby5LRVkubGVmdCkge1xuICAgICAgICAgICAgdGhpcy5tb3ZpbmdMZWZ0ID0gdHJ1ZTtcbiAgICAgICAgfSBlbHNlIGlmIChldmVudC5rZXlDb2RlID09PSBjYy5tYWNyby5LRVkuZCB8fCBldmVudC5rZXlDb2RlID09PSBjYy5tYWNyby5LRVkucmlnaHQpIHtcbiAgICAgICAgICAgIHRoaXMubW92aW5nUmlnaHQgPSB0cnVlO1xuICAgICAgICB9IGVsc2UgaWYgKGV2ZW50LmtleUNvZGUgPT09IGNjLm1hY3JvLktFWS5zaGlmdCkge1xuICAgICAgICAgICAgdGhpcy5ydW5IZWxkID0gdHJ1ZTtcbiAgICAgICAgfSBlbHNlIGlmIChldmVudC5rZXlDb2RlID09PSBjYy5tYWNyby5LRVkudyB8fCBldmVudC5rZXlDb2RlID09PSBjYy5tYWNyby5LRVkudXAgfHwgZXZlbnQua2V5Q29kZSA9PT0gY2MubWFjcm8uS0VZLnNwYWNlKSB7XG4gICAgICAgICAgICB0aGlzLndhbnRKdW1wID0gdHJ1ZTtcbiAgICAgICAgICAgIHRoaXMuanVtcEhlbGQgPSB0cnVlO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBvbktleVVwKGV2ZW50OiBjYy5FdmVudC5FdmVudEtleWJvYXJkKSB7XG4gICAgICAgIGlmIChldmVudC5rZXlDb2RlID09PSBjYy5tYWNyby5LRVkuYSB8fCBldmVudC5rZXlDb2RlID09PSBjYy5tYWNyby5LRVkubGVmdCkge1xuICAgICAgICAgICAgdGhpcy5tb3ZpbmdMZWZ0ID0gZmFsc2U7XG4gICAgICAgIH0gZWxzZSBpZiAoZXZlbnQua2V5Q29kZSA9PT0gY2MubWFjcm8uS0VZLmQgfHwgZXZlbnQua2V5Q29kZSA9PT0gY2MubWFjcm8uS0VZLnJpZ2h0KSB7XG4gICAgICAgICAgICB0aGlzLm1vdmluZ1JpZ2h0ID0gZmFsc2U7XG4gICAgICAgIH0gZWxzZSBpZiAoZXZlbnQua2V5Q29kZSA9PT0gY2MubWFjcm8uS0VZLnNoaWZ0KSB7XG4gICAgICAgICAgICB0aGlzLnJ1bkhlbGQgPSBmYWxzZTtcbiAgICAgICAgfSBlbHNlIGlmIChldmVudC5rZXlDb2RlID09PSBjYy5tYWNyby5LRVkudyB8fCBldmVudC5rZXlDb2RlID09PSBjYy5tYWNyby5LRVkudXAgfHwgZXZlbnQua2V5Q29kZSA9PT0gY2MubWFjcm8uS0VZLnNwYWNlKSB7XG4gICAgICAgICAgICB0aGlzLmp1bXBIZWxkID0gZmFsc2U7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwcml2YXRlIHBsYXllckFuaW1hdGlvbihkdDogbnVtYmVyKSB7XG4gICAgICAgIGNvbnN0IGlzQmlnRm9ybSA9IHRoaXMucG93ZXJlZFVwIHx8IHRoaXMuc3RhclRpbWUgPiAwO1xuICAgICAgICBjb25zdCBhdGxhcyA9IGlzQmlnRm9ybSA/IHRoaXMubWFyaW9CaWdBdGxhcyA6IHRoaXMubWFyaW9TbWFsbEF0bGFzO1xuICAgICAgICBpZiAoIWF0bGFzIHx8ICF0aGlzLnNwcml0ZUNvbXApIHJldHVybjtcblxuICAgICAgICBjb25zdCBpZGxlRnJhbWUgPSBpc0JpZ0Zvcm0gPyB0aGlzLkJJR19JRExFX0ZSQU1FIDogdGhpcy5TTUFMTF9JRExFX0ZSQU1FO1xuICAgICAgICBjb25zdCBqdW1wRnJhbWUgPSBpc0JpZ0Zvcm0gPyB0aGlzLkJJR19KVU1QX0ZSQU1FIDogdGhpcy5TTUFMTF9KVU1QX0ZSQU1FO1xuICAgICAgICBjb25zdCB3YWxrRnJhbWVzID0gaXNCaWdGb3JtID8gdGhpcy5CSUdfV0FMS19GUkFNRVMgOiB0aGlzLlNNQUxMX1dBTEtfRlJBTUVTO1xuXG4gICAgICAgIGNvbnN0IGVmZmVjdE5vZGUgPSB0aGlzLm5vZGUuZ2V0Q2hpbGRCeU5hbWUoJ2VmZmVjdCcpO1xuICAgICAgICBpZiAoZWZmZWN0Tm9kZSkgZWZmZWN0Tm9kZS5hY3RpdmUgPSBmYWxzZTtcblxuICAgICAgICBpZiAodGhpcy5mYWxsRG93bikge1xuICAgICAgICAgICAgY29uc3QgZiA9IGF0bGFzLmdldFNwcml0ZUZyYW1lKGp1bXBGcmFtZSk7XG4gICAgICAgICAgICBpZiAoZikgdGhpcy5zcHJpdGVDb21wLnNwcml0ZUZyYW1lID0gZjtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChNYXRoLmFicyh0aGlzLnJiLmxpbmVhclZlbG9jaXR5LngpIDwgOCkge1xuICAgICAgICAgICAgdGhpcy53YWxrQW5pbUlkeCA9IDA7XG4gICAgICAgICAgICB0aGlzLndhbGtBbmltVGltZXIgPSAwO1xuICAgICAgICAgICAgY29uc3QgZiA9IGF0bGFzLmdldFNwcml0ZUZyYW1lKGlkbGVGcmFtZSk7XG4gICAgICAgICAgICBpZiAoZikgdGhpcy5zcHJpdGVDb21wLnNwcml0ZUZyYW1lID0gZjtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIHdhbGtpbmcgYW5pbWF0aW9uXG4gICAgICAgIHRoaXMud2Fsa0FuaW1UaW1lciArPSBkdDtcbiAgICAgICAgaWYgKHRoaXMud2Fsa0FuaW1UaW1lciA+PSAwLjEpIHtcbiAgICAgICAgICAgIHRoaXMud2Fsa0FuaW1UaW1lciA9IDA7XG4gICAgICAgICAgICB0aGlzLndhbGtBbmltSWR4ID0gKHRoaXMud2Fsa0FuaW1JZHggKyAxKSAlIHdhbGtGcmFtZXMubGVuZ3RoO1xuICAgICAgICAgICAgY29uc3QgZiA9IGF0bGFzLmdldFNwcml0ZUZyYW1lKHdhbGtGcmFtZXNbdGhpcy53YWxrQW5pbUlkeF0pO1xuICAgICAgICAgICAgaWYgKGYpIHRoaXMuc3ByaXRlQ29tcC5zcHJpdGVGcmFtZSA9IGY7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwcml2YXRlIHJlZnJlc2hGb3JtKCkge1xuICAgICAgICBjb25zdCBpc0JpZ0Zvcm0gPSB0aGlzLnBvd2VyZWRVcCB8fCB0aGlzLnN0YXJUaW1lID4gMDtcbiAgICAgICAgdGhpcy52aXN1YWxTY2FsZSA9IGlzQmlnRm9ybSA/IDEuNDUgOiAxO1xuICAgICAgICB0aGlzLm5vZGUuc2NhbGVYID0gdGhpcy5mYWNpbmdEaXIgKiB0aGlzLnZpc3VhbFNjYWxlO1xuICAgICAgICB0aGlzLm5vZGUuc2NhbGVZID0gdGhpcy52aXN1YWxTY2FsZTtcbiAgICAgICAgaWYgKCF0aGlzLnNwcml0ZUNvbXApIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBpZiAoaXNCaWdGb3JtICYmIHRoaXMubWFyaW9CaWdBdGxhcykge1xuICAgICAgICAgICAgdGhpcy5zcHJpdGVDb21wLnNwcml0ZUZyYW1lID0gdGhpcy5tYXJpb0JpZ0F0bGFzLmdldFNwcml0ZUZyYW1lKHRoaXMuQklHX0lETEVfRlJBTUUpO1xuICAgICAgICB9IGVsc2UgaWYgKCFpc0JpZ0Zvcm0gJiYgdGhpcy5tYXJpb1NtYWxsQXRsYXMpIHtcbiAgICAgICAgICAgIHRoaXMuc3ByaXRlQ29tcC5zcHJpdGVGcmFtZSA9IHRoaXMubWFyaW9TbWFsbEF0bGFzLmdldFNwcml0ZUZyYW1lKHRoaXMuU01BTExfSURMRV9GUkFNRSk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwcml2YXRlIHVwZGF0ZVN0YXJWaXN1YWwoZHQ6IG51bWJlcikge1xuICAgICAgICBpZiAoIXRoaXMuc3ByaXRlQ29tcCkge1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGlmICh0aGlzLnN0YXJUaW1lID4gMCkge1xuICAgICAgICAgICAgdGhpcy5zdGFyRmxhc2hUaW1lciArPSBkdDtcbiAgICAgICAgICAgIGNvbnN0IGlkeCA9IE1hdGguZmxvb3IodGhpcy5zdGFyRmxhc2hUaW1lciAvIDAuMDgpICUgdGhpcy5TVEFSX0ZMQVNIX0NPTE9SUy5sZW5ndGg7XG4gICAgICAgICAgICB0aGlzLm5vZGUuY29sb3IgPSB0aGlzLlNUQVJfRkxBU0hfQ09MT1JTW2lkeF07XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0aGlzLnN0YXJGbGFzaFRpbWVyID0gMDtcbiAgICAgICAgICAgIHRoaXMubm9kZS5jb2xvciA9IGNjLkNvbG9yLldISVRFO1xuICAgICAgICB9XG4gICAgfVxufVxuIl19