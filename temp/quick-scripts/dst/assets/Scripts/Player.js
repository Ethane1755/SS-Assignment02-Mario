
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
var GameMgr_1 = require("./GameMgr");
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
        _this.anim = null;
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
        return _this;
    }
    Player.prototype.start = function () {
        var _this = this;
        this.anim = this.getComponent(cc.Animation);
        this.rb = this.getComponent(cc.RigidBody);
        this.spriteComp = this.getComponent(cc.Sprite);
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
        var isHit = this.raycastTestAtOffset(12) || this.raycastTestAtOffset(-12);
        this.fallDown = !isHit;
        var moveDir = (this.movingRight ? 1 : 0) - (this.movingLeft ? 1 : 0);
        if (moveDir !== 0) {
            this.node.scaleX = moveDir >= 0 ? 1 : -1;
        }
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
        this.poweredUp = false;
        this.node.scale = 1;
        this.invincibleTime = 1.2;
        this.jumpHeld = false;
        this.wantJump = false;
    };
    Player.prototype.playerJump = function (velocity) {
        if (!this.fallDown) {
            this.rb.linearVelocity = cc.v2(this.rb.linearVelocity.x, velocity);
            if (this.jumpSound) {
                cc.audioEngine.playEffect(this.jumpSound, false);
            }
        }
    };
    Player.prototype.playerDie = function () {
        cc.audioEngine.playEffect(this.dieSound, false);
    };
    Player.prototype.applyMushroomBuff = function () {
        if (this.debugCollisionLogs) {
            cc.log('[Player] applyMushroomBuff -> poweredUp=true, switching to mario_big');
        }
        this.poweredUp = true;
        this.node.scale = 1;
        if (this.spriteComp && this.marioBigAtlas) {
            this.spriteComp.spriteFrame = this.marioBigAtlas.getSpriteFrame(this.BIG_IDLE_FRAME);
        }
    };
    Player.prototype.canBreakBrick = function () {
        return this.poweredUp;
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
            this.node.scale = 1;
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
    Player.prototype.canTakeDamage = function () {
        return this.invincibleTime <= 0;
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
        var point = this.node.position;
        point.addSelf(cc.v2(offsetX, 2));
        point = this.node.parent.convertToWorldSpaceAR(point);
        return this.raycastTest(point, cc.v2(0, -6));
    };
    Player.prototype.raycastTest = function (start, direction) {
        var mgr = this.gameMgr.getComponent(GameMgr_1.default);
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
        var atlas = this.poweredUp ? this.marioBigAtlas : this.marioSmallAtlas;
        if (!atlas || !this.spriteComp)
            return;
        var idleFrame = this.poweredUp ? this.BIG_IDLE_FRAME : this.SMALL_IDLE_FRAME;
        var jumpFrame = this.poweredUp ? this.BIG_JUMP_FRAME : this.SMALL_JUMP_FRAME;
        var walkFrames = this.poweredUp ? this.BIG_WALK_FRAMES : this.SMALL_WALK_FRAMES;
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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O2lEQUNpQjtJQUc1QjtRQURDLFFBQVEsRUFBRTttREFDb0I7SUFHL0I7UUFEQyxRQUFRLENBQUMsRUFBRSxJQUFJLEVBQUUsRUFBRSxDQUFDLFNBQVMsRUFBRSxDQUFDOzRDQUNIO0lBRzlCO1FBREMsUUFBUSxDQUFDLEVBQUUsSUFBSSxFQUFFLEVBQUUsQ0FBQyxTQUFTLEVBQUUsQ0FBQzs2Q0FDRjtJQUcvQjtRQURDLFFBQVEsQ0FBQyxFQUFFLENBQUMsSUFBSSxDQUFDOzJDQUNNO0lBR3hCO1FBREMsUUFBUSxDQUFDLEVBQUUsQ0FBQyxXQUFXLENBQUM7NkNBQ1E7SUF0Q2hCLE1BQU07UUFEMUIsT0FBTztPQUNhLE1BQU0sQ0FpVjFCO0lBQUQsYUFBQztDQWpWRCxBQWlWQyxDQWpWbUMsRUFBRSxDQUFDLFNBQVMsR0FpVi9DO2tCQWpWb0IsTUFBTSIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBHYW1lTWdyIGZyb20gXCIuL0dhbWVNZ3JcIjtcblxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFBsYXllciBleHRlbmRzIGNjLkNvbXBvbmVudCB7XG4gICAgQHByb3BlcnR5KClcbiAgICBkZWJ1Z0NvbGxpc2lvbkxvZ3M6IGJvb2xlYW4gPSB0cnVlO1xuXG4gICAgQHByb3BlcnR5KClcbiAgICBwbGF5ZXJTcGVlZDogbnVtYmVyID0gMTUwO1xuXG4gICAgQHByb3BlcnR5KClcbiAgICBydW5TcGVlZDogbnVtYmVyID0gMjQwO1xuXG4gICAgQHByb3BlcnR5KClcbiAgICBqdW1wVmVsb2NpdHk6IG51bWJlciA9IDM2MDtcblxuICAgIEBwcm9wZXJ0eSgpXG4gICAgZ3JvdW5kQWNjZWxlcmF0aW9uOiBudW1iZXIgPSAxMjAwO1xuXG4gICAgQHByb3BlcnR5KClcbiAgICBhaXJBY2NlbGVyYXRpb246IG51bWJlciA9IDY1MDtcblxuICAgIEBwcm9wZXJ0eSgpXG4gICAgZ3JvdW5kRGVjZWxlcmF0aW9uOiBudW1iZXIgPSAxNTAwO1xuXG4gICAgQHByb3BlcnR5KClcbiAgICBqdW1wSG9sZEZvcmNlOiBudW1iZXIgPSA3MjA7XG5cbiAgICBAcHJvcGVydHkoKVxuICAgIG1heEp1bXBIb2xkVGltZTogbnVtYmVyID0gMC4xODtcblxuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IGNjLkF1ZGlvQ2xpcCB9KVxuICAgIGRpZVNvdW5kOiBjYy5BdWRpb0NsaXAgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHsgdHlwZTogY2MuQXVkaW9DbGlwIH0pXG4gICAganVtcFNvdW5kOiBjYy5BdWRpb0NsaXAgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KGNjLk5vZGUpXG4gICAgZ2FtZU1ncjogY2MuTm9kZSA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoY2MuU3ByaXRlRnJhbWUpXG4gICAganVtcEZyYW1lOiBjYy5TcHJpdGVGcmFtZSA9IG51bGw7XG5cbiAgICBmYWxsRG93bjogYm9vbGVhbiA9IGZhbHNlO1xuXG4gICAgcHJpdmF0ZSBhbmltOiBjYy5BbmltYXRpb24gPSBudWxsO1xuICAgIHByaXZhdGUgcmI6IGNjLlJpZ2lkQm9keSA9IG51bGw7XG4gICAgcHJpdmF0ZSBjb252ZXlvckZhY3RvcjogbnVtYmVyID0gMTtcbiAgICBwcml2YXRlIG1vdmluZ0xlZnQ6IGJvb2xlYW4gPSBmYWxzZTtcbiAgICBwcml2YXRlIG1vdmluZ1JpZ2h0OiBib29sZWFuID0gZmFsc2U7XG4gICAgcHJpdmF0ZSBydW5IZWxkOiBib29sZWFuID0gZmFsc2U7XG4gICAgcHJpdmF0ZSB3YW50SnVtcDogYm9vbGVhbiA9IGZhbHNlO1xuICAgIHByaXZhdGUganVtcEhlbGQ6IGJvb2xlYW4gPSBmYWxzZTtcbiAgICBwcml2YXRlIGp1bXBIb2xkVGltZXI6IG51bWJlciA9IDA7XG4gICAgcHJpdmF0ZSBpbnZpbmNpYmxlVGltZTogbnVtYmVyID0gMDtcbiAgICBwcml2YXRlIHBvd2VyZWRVcDogYm9vbGVhbiA9IGZhbHNlO1xuICAgIHByaXZhdGUgcmVib3JuUG9zOiBjYy5WZWMyID0gY2MudjIoLTEyMCwgLTEyMCk7XG4gICAgcHJpdmF0ZSBtaW5YOiBudW1iZXIgPSAtOTk5OTk7XG4gICAgcHJpdmF0ZSBtYXhYOiBudW1iZXIgPSA5OTk5OTtcblxuICAgIHByaXZhdGUgc3ByaXRlQ29tcDogY2MuU3ByaXRlID0gbnVsbDtcbiAgICBwcml2YXRlIG1hcmlvU21hbGxBdGxhczogY2MuU3ByaXRlQXRsYXMgPSBudWxsO1xuICAgIHByaXZhdGUgbWFyaW9CaWdBdGxhczogY2MuU3ByaXRlQXRsYXMgPSBudWxsO1xuICAgIHByaXZhdGUgd2Fsa0FuaW1UaW1lcjogbnVtYmVyID0gMDtcbiAgICBwcml2YXRlIHdhbGtBbmltSWR4OiBudW1iZXIgPSAwO1xuICAgIHByaXZhdGUgcmVhZG9ubHkgU01BTExfV0FMS19GUkFNRVMgPSBbJ21hcmlvX3NtYWxsXzEnLCAnbWFyaW9fc21hbGxfOCcsICdtYXJpb19zbWFsbF8xNSddO1xuICAgIHByaXZhdGUgcmVhZG9ubHkgU01BTExfSURMRV9GUkFNRSA9ICdtYXJpb19zbWFsbF8wJztcbiAgICBwcml2YXRlIHJlYWRvbmx5IFNNQUxMX0pVTVBfRlJBTUUgPSAnbWFyaW9fc21hbGxfNCc7XG4gICAgcHJpdmF0ZSByZWFkb25seSBCSUdfV0FMS19GUkFNRVMgPSBbJ21hcmlvX2JpZ18xMCcsICdtYXJpb19iaWdfMTEnLCAnbWFyaW9fYmlnXzEyJ107XG4gICAgcHJpdmF0ZSByZWFkb25seSBCSUdfSURMRV9GUkFNRSA9ICdtYXJpb19iaWdfMCc7XG4gICAgcHJpdmF0ZSByZWFkb25seSBCSUdfSlVNUF9GUkFNRSA9ICdtYXJpb19iaWdfMSc7XG5cbiAgICBzdGFydCgpIHtcbiAgICAgICAgdGhpcy5hbmltID0gdGhpcy5nZXRDb21wb25lbnQoY2MuQW5pbWF0aW9uKTtcbiAgICAgICAgdGhpcy5yYiA9IHRoaXMuZ2V0Q29tcG9uZW50KGNjLlJpZ2lkQm9keSk7XG4gICAgICAgIHRoaXMuc3ByaXRlQ29tcCA9IHRoaXMuZ2V0Q29tcG9uZW50KGNjLlNwcml0ZSk7XG4gICAgICAgIGNjLnN5c3RlbUV2ZW50Lm9uKGNjLlN5c3RlbUV2ZW50LkV2ZW50VHlwZS5LRVlfRE9XTiwgdGhpcy5vbktleURvd24sIHRoaXMpO1xuICAgICAgICBjYy5zeXN0ZW1FdmVudC5vbihjYy5TeXN0ZW1FdmVudC5FdmVudFR5cGUuS0VZX1VQLCB0aGlzLm9uS2V5VXAsIHRoaXMpO1xuXG4gICAgICAgIGNjLmxvYWRlci5sb2FkUmVzKCdtYXJpb19zbWFsbCcsIGNjLlNwcml0ZUF0bGFzLCAoZXJyOiBFcnJvciwgYXRsYXM6IGNjLlNwcml0ZUF0bGFzKSA9PiB7XG4gICAgICAgICAgICBpZiAoZXJyIHx8ICFhdGxhcykgeyBjYy53YXJuKCdbUGxheWVyXSBtYXJpb19zbWFsbCBhdGxhcyBsb2FkIGZhaWxlZDonLCBlcnIpOyByZXR1cm47IH1cbiAgICAgICAgICAgIHRoaXMubWFyaW9TbWFsbEF0bGFzID0gYXRsYXM7XG4gICAgICAgICAgICBpZiAodGhpcy5zcHJpdGVDb21wICYmICF0aGlzLnBvd2VyZWRVcCkge1xuICAgICAgICAgICAgICAgIHRoaXMuc3ByaXRlQ29tcC5zcHJpdGVGcmFtZSA9IGF0bGFzLmdldFNwcml0ZUZyYW1lKHRoaXMuU01BTExfSURMRV9GUkFNRSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuXG4gICAgICAgIGNjLmxvYWRlci5sb2FkUmVzKCdtYXJpb19iaWcnLCBjYy5TcHJpdGVBdGxhcywgKGVycjogRXJyb3IsIGF0bGFzOiBjYy5TcHJpdGVBdGxhcykgPT4ge1xuICAgICAgICAgICAgaWYgKGVyciB8fCAhYXRsYXMpIHsgY2Mud2FybignW1BsYXllcl0gbWFyaW9fYmlnIGF0bGFzIGxvYWQgZmFpbGVkOicsIGVycik7IHJldHVybjsgfVxuICAgICAgICAgICAgdGhpcy5tYXJpb0JpZ0F0bGFzID0gYXRsYXM7XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIG9uRGVzdHJveSgpIHtcbiAgICAgICAgY2Muc3lzdGVtRXZlbnQub2ZmKGNjLlN5c3RlbUV2ZW50LkV2ZW50VHlwZS5LRVlfRE9XTiwgdGhpcy5vbktleURvd24sIHRoaXMpO1xuICAgICAgICBjYy5zeXN0ZW1FdmVudC5vZmYoY2MuU3lzdGVtRXZlbnQuRXZlbnRUeXBlLktFWV9VUCwgdGhpcy5vbktleVVwLCB0aGlzKTtcbiAgICB9XG5cbiAgICB1cGRhdGUoZHQ6IG51bWJlcikge1xuICAgICAgICB0aGlzLmludmluY2libGVUaW1lID0gTWF0aC5tYXgoMCwgdGhpcy5pbnZpbmNpYmxlVGltZSAtIGR0KTtcblxuICAgICAgICBjb25zdCBpc0hpdCA9IHRoaXMucmF5Y2FzdFRlc3RBdE9mZnNldCgxMikgfHwgdGhpcy5yYXljYXN0VGVzdEF0T2Zmc2V0KC0xMik7XG4gICAgICAgIHRoaXMuZmFsbERvd24gPSAhaXNIaXQ7XG5cbiAgICAgICAgY29uc3QgbW92ZURpciA9ICh0aGlzLm1vdmluZ1JpZ2h0ID8gMSA6IDApIC0gKHRoaXMubW92aW5nTGVmdCA/IDEgOiAwKTtcbiAgICAgICAgaWYgKG1vdmVEaXIgIT09IDApIHtcbiAgICAgICAgICAgIHRoaXMubm9kZS5zY2FsZVggPSBtb3ZlRGlyID49IDAgPyAxIDogLTE7XG4gICAgICAgIH1cblxuICAgICAgICBsZXQgdnggPSB0aGlzLnJiLmxpbmVhclZlbG9jaXR5Lng7XG4gICAgICAgIGNvbnN0IHRhcmdldFNwZWVkID0gKHRoaXMucnVuSGVsZCA/IHRoaXMucnVuU3BlZWQgOiB0aGlzLnBsYXllclNwZWVkKSAqIG1vdmVEaXI7XG4gICAgICAgIGNvbnN0IGFjY2VsID0gdGhpcy5mYWxsRG93biA/IHRoaXMuYWlyQWNjZWxlcmF0aW9uIDogdGhpcy5ncm91bmRBY2NlbGVyYXRpb247XG5cbiAgICAgICAgaWYgKG1vdmVEaXIgIT09IDApIHtcbiAgICAgICAgICAgIHZ4ID0gdGhpcy5tb3ZlVG93YXJkKHZ4LCB0YXJnZXRTcGVlZCwgYWNjZWwgKiBkdCk7XG4gICAgICAgIH0gZWxzZSBpZiAoIXRoaXMuZmFsbERvd24pIHtcbiAgICAgICAgICAgIHZ4ID0gdGhpcy5tb3ZlVG93YXJkKHZ4LCAwLCB0aGlzLmdyb3VuZERlY2VsZXJhdGlvbiAqIGR0KTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICghdGhpcy5mYWxsRG93bikge1xuICAgICAgICAgICAgdnggKj0gdGhpcy5jb252ZXlvckZhY3RvcjtcbiAgICAgICAgfVxuXG4gICAgICAgIHRoaXMucmIubGluZWFyVmVsb2NpdHkgPSBjYy52Mih2eCwgdGhpcy5yYi5saW5lYXJWZWxvY2l0eS55KTtcblxuICAgICAgICBpZiAodGhpcy53YW50SnVtcCAmJiAhdGhpcy5mYWxsRG93bikge1xuICAgICAgICAgICAgdGhpcy5yYi5saW5lYXJWZWxvY2l0eSA9IGNjLnYyKHRoaXMucmIubGluZWFyVmVsb2NpdHkueCwgdGhpcy5qdW1wVmVsb2NpdHkpO1xuICAgICAgICAgICAgdGhpcy5qdW1wSG9sZFRpbWVyID0gMDtcbiAgICAgICAgICAgIGlmICh0aGlzLmp1bXBTb3VuZCkge1xuICAgICAgICAgICAgICAgIGNjLmF1ZGlvRW5naW5lLnBsYXlFZmZlY3QodGhpcy5qdW1wU291bmQsIGZhbHNlKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGlmICh0aGlzLmp1bXBIZWxkICYmIHRoaXMucmIubGluZWFyVmVsb2NpdHkueSA+IDAgJiYgdGhpcy5qdW1wSG9sZFRpbWVyIDwgdGhpcy5tYXhKdW1wSG9sZFRpbWUpIHtcbiAgICAgICAgICAgIHRoaXMuanVtcEhvbGRUaW1lciArPSBkdDtcbiAgICAgICAgICAgIHRoaXMucmIubGluZWFyVmVsb2NpdHkgPSBjYy52Mih0aGlzLnJiLmxpbmVhclZlbG9jaXR5LngsIHRoaXMucmIubGluZWFyVmVsb2NpdHkueSArIHRoaXMuanVtcEhvbGRGb3JjZSAqIGR0KTtcbiAgICAgICAgfVxuXG4gICAgICAgIHRoaXMud2FudEp1bXAgPSBmYWxzZTtcblxuICAgICAgICBpZiAodGhpcy5ub2RlLnggPCB0aGlzLm1pblgpIHtcbiAgICAgICAgICAgIHRoaXMubm9kZS54ID0gdGhpcy5taW5YO1xuICAgICAgICAgICAgdGhpcy5yYi5saW5lYXJWZWxvY2l0eSA9IGNjLnYyKE1hdGgubWF4KDAsIHRoaXMucmIubGluZWFyVmVsb2NpdHkueCksIHRoaXMucmIubGluZWFyVmVsb2NpdHkueSk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAodGhpcy5ub2RlLnggPiB0aGlzLm1heFgpIHtcbiAgICAgICAgICAgIHRoaXMubm9kZS54ID0gdGhpcy5tYXhYO1xuICAgICAgICAgICAgdGhpcy5yYi5saW5lYXJWZWxvY2l0eSA9IGNjLnYyKDAsIHRoaXMucmIubGluZWFyVmVsb2NpdHkueSk7XG4gICAgICAgIH1cblxuICAgICAgICB0aGlzLnBsYXllckFuaW1hdGlvbihkdCk7XG4gICAgfVxuXG4gICAgc2V0Q29udmV5b3JGYWN0b3IoZmFjdG9yOiBudW1iZXIpIHtcbiAgICAgICAgdGhpcy5jb252ZXlvckZhY3RvciA9IGZhY3RvcjtcbiAgICB9XG5cbiAgICBzZXRSZWJvcm5Qb3NpdGlvbihwb3M6IGNjLlZlYzIpIHtcbiAgICAgICAgdGhpcy5yZWJvcm5Qb3MgPSBwb3M7XG4gICAgfVxuXG4gICAgc2V0SG9yaXpvbnRhbEJvdW5kcyhtaW5YOiBudW1iZXIsIG1heFg6IG51bWJlcikge1xuICAgICAgICB0aGlzLm1pblggPSBtaW5YO1xuICAgICAgICB0aGlzLm1heFggPSBtYXhYO1xuICAgIH1cblxuICAgIHJlYm9ybigpIHtcbiAgICAgICAgdGhpcy5ub2RlLnBvc2l0aW9uID0gdGhpcy5yZWJvcm5Qb3M7XG4gICAgICAgIHRoaXMucmIubGluZWFyVmVsb2NpdHkgPSBjYy52MigpO1xuICAgICAgICB0aGlzLnBvd2VyZWRVcCA9IGZhbHNlO1xuICAgICAgICB0aGlzLm5vZGUuc2NhbGUgPSAxO1xuICAgICAgICB0aGlzLmludmluY2libGVUaW1lID0gMS4yO1xuICAgICAgICB0aGlzLmp1bXBIZWxkID0gZmFsc2U7XG4gICAgICAgIHRoaXMud2FudEp1bXAgPSBmYWxzZTtcbiAgICB9XG5cbiAgICBwbGF5ZXJKdW1wKHZlbG9jaXR5OiBudW1iZXIpIHtcbiAgICAgICAgaWYgKCF0aGlzLmZhbGxEb3duKSB7XG4gICAgICAgICAgICB0aGlzLnJiLmxpbmVhclZlbG9jaXR5ID0gY2MudjIodGhpcy5yYi5saW5lYXJWZWxvY2l0eS54LCB2ZWxvY2l0eSk7XG4gICAgICAgICAgICBpZiAodGhpcy5qdW1wU291bmQpIHtcbiAgICAgICAgICAgICAgICBjYy5hdWRpb0VuZ2luZS5wbGF5RWZmZWN0KHRoaXMuanVtcFNvdW5kLCBmYWxzZSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwbGF5ZXJEaWUoKSB7XG4gICAgICAgIGNjLmF1ZGlvRW5naW5lLnBsYXlFZmZlY3QodGhpcy5kaWVTb3VuZCwgZmFsc2UpO1xuICAgIH1cblxuICAgIGFwcGx5TXVzaHJvb21CdWZmKCkge1xuICAgICAgICBpZiAodGhpcy5kZWJ1Z0NvbGxpc2lvbkxvZ3MpIHtcbiAgICAgICAgICAgIGNjLmxvZygnW1BsYXllcl0gYXBwbHlNdXNocm9vbUJ1ZmYgLT4gcG93ZXJlZFVwPXRydWUsIHN3aXRjaGluZyB0byBtYXJpb19iaWcnKTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLnBvd2VyZWRVcCA9IHRydWU7XG4gICAgICAgIHRoaXMubm9kZS5zY2FsZSA9IDE7XG4gICAgICAgIGlmICh0aGlzLnNwcml0ZUNvbXAgJiYgdGhpcy5tYXJpb0JpZ0F0bGFzKSB7XG4gICAgICAgICAgICB0aGlzLnNwcml0ZUNvbXAuc3ByaXRlRnJhbWUgPSB0aGlzLm1hcmlvQmlnQXRsYXMuZ2V0U3ByaXRlRnJhbWUodGhpcy5CSUdfSURMRV9GUkFNRSk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBjYW5CcmVha0JyaWNrKCk6IGJvb2xlYW4ge1xuICAgICAgICByZXR1cm4gdGhpcy5wb3dlcmVkVXA7XG4gICAgfVxuXG4gICAgdGFrZUhpdCgpOiBib29sZWFuIHtcbiAgICAgICAgaWYgKHRoaXMuZGVidWdDb2xsaXNpb25Mb2dzKSB7XG4gICAgICAgICAgICBjYy5sb2coYFtQbGF5ZXJdIHRha2VIaXQgY2FsbGVkIGludmluY2libGVUaW1lPSR7dGhpcy5pbnZpbmNpYmxlVGltZS50b0ZpeGVkKDIpfSBwb3dlcmVkVXA9JHt0aGlzLnBvd2VyZWRVcH1gKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICh0aGlzLmludmluY2libGVUaW1lID4gMCkge1xuICAgICAgICAgICAgaWYgKHRoaXMuZGVidWdDb2xsaXNpb25Mb2dzKSB7XG4gICAgICAgICAgICAgICAgY2MubG9nKFwiW1BsYXllcl0gdGFrZUhpdCBpZ25vcmVkOiBpbnZpbmNpYmxlXCIpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHRoaXMucG93ZXJlZFVwKSB7XG4gICAgICAgICAgICB0aGlzLnBvd2VyZWRVcCA9IGZhbHNlO1xuICAgICAgICAgICAgdGhpcy5ub2RlLnNjYWxlID0gMTtcbiAgICAgICAgICAgIHRoaXMuaW52aW5jaWJsZVRpbWUgPSAxO1xuICAgICAgICAgICAgaWYgKHRoaXMuc3ByaXRlQ29tcCAmJiB0aGlzLm1hcmlvU21hbGxBdGxhcykge1xuICAgICAgICAgICAgICAgIHRoaXMuc3ByaXRlQ29tcC5zcHJpdGVGcmFtZSA9IHRoaXMubWFyaW9TbWFsbEF0bGFzLmdldFNwcml0ZUZyYW1lKHRoaXMuU01BTExfSURMRV9GUkFNRSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAodGhpcy5kZWJ1Z0NvbGxpc2lvbkxvZ3MpIHtcbiAgICAgICAgICAgICAgICBjYy5sb2coXCJbUGxheWVyXSB0YWtlSGl0IGNvbnN1bWVkIHBvd2VyLXVwIC0+IHBsYXllciBzaHJpbmtzLCBubyBsaWZlIGxvc3NcIik7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgIH1cblxuICAgICAgICB0aGlzLmludmluY2libGVUaW1lID0gMS4yO1xuICAgICAgICBpZiAodGhpcy5kZWJ1Z0NvbGxpc2lvbkxvZ3MpIHtcbiAgICAgICAgICAgIGNjLmxvZyhcIltQbGF5ZXJdIHRha2VIaXQgLT4gbGlmZSBzaG91bGQgYmUgcmVkdWNlZFwiKTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG5cbiAgICBjYW5UYWtlRGFtYWdlKCk6IGJvb2xlYW4ge1xuICAgICAgICByZXR1cm4gdGhpcy5pbnZpbmNpYmxlVGltZSA8PSAwO1xuICAgIH1cblxuICAgIGdyYW50SW52aW5jaWJsZShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgICAgdGhpcy5pbnZpbmNpYmxlVGltZSA9IE1hdGgubWF4KHRoaXMuaW52aW5jaWJsZVRpbWUsIHNlY29uZHMpO1xuICAgIH1cblxuICAgIG9uQmVnaW5Db250YWN0KGNvbnRhY3Q6IGNjLlBoeXNpY3NDb250YWN0LCBzZWxmQ29sbGlkZXI6IGNjLlBoeXNpY3NDb2xsaWRlciwgb3RoZXJDb2xsaWRlcjogY2MuUGh5c2ljc0NvbGxpZGVyKSB7XG4gICAgICAgIGlmICghdGhpcy5kZWJ1Z0NvbGxpc2lvbkxvZ3MpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IG1hbmlmb2xkID0gY29udGFjdC5nZXRXb3JsZE1hbmlmb2xkKCk7XG4gICAgICAgIGNvbnN0IG5vcm1hbCA9IG1hbmlmb2xkID8gbWFuaWZvbGQubm9ybWFsIDogY2MudjIoKTtcbiAgICAgICAgY2MubG9nKFxuICAgICAgICAgICAgYFtQbGF5ZXJdIG9uQmVnaW5Db250YWN0IHNlbGY9JHtzZWxmQ29sbGlkZXIubm9kZS5uYW1lfSBvdGhlcj0ke290aGVyQ29sbGlkZXIubm9kZS5uYW1lfSBub3JtYWw9KCR7bm9ybWFsLngudG9GaXhlZCgyKX0sICR7bm9ybWFsLnkudG9GaXhlZCgyKX0pIHBvcz0oJHt0aGlzLm5vZGUueC50b0ZpeGVkKDEpfSwgJHt0aGlzLm5vZGUueS50b0ZpeGVkKDEpfSkgdmVsPSgke3RoaXMucmIubGluZWFyVmVsb2NpdHkueC50b0ZpeGVkKDEpfSwgJHt0aGlzLnJiLmxpbmVhclZlbG9jaXR5LnkudG9GaXhlZCgxKX0pYCxcbiAgICAgICAgKTtcbiAgICB9XG5cbiAgICBwcml2YXRlIHJheWNhc3RUZXN0QXRPZmZzZXQob2Zmc2V0WDogbnVtYmVyKTogYm9vbGVhbiB7XG4gICAgICAgIGxldCBwb2ludCA9IHRoaXMubm9kZS5wb3NpdGlvbjtcbiAgICAgICAgcG9pbnQuYWRkU2VsZihjYy52MihvZmZzZXRYLCAyKSk7XG4gICAgICAgIHBvaW50ID0gdGhpcy5ub2RlLnBhcmVudC5jb252ZXJ0VG9Xb3JsZFNwYWNlQVIocG9pbnQpO1xuICAgICAgICByZXR1cm4gdGhpcy5yYXljYXN0VGVzdChwb2ludCwgY2MudjIoMCwgLTYpKTtcbiAgICB9XG5cbiAgICBwcml2YXRlIHJheWNhc3RUZXN0KHN0YXJ0OiBjYy5WZWMyLCBkaXJlY3Rpb246IGNjLlZlYzIpOiBib29sZWFuIHtcbiAgICAgICAgY29uc3QgbWdyID0gdGhpcy5nYW1lTWdyLmdldENvbXBvbmVudChHYW1lTWdyKTtcbiAgICAgICAgY29uc3QgcmVzdWx0ID0gbWdyLnBoeXNpY01hbmFnZXIucmF5Q2FzdChzdGFydCwgc3RhcnQuYWRkKGRpcmVjdGlvbiksIGNjLlJheUNhc3RUeXBlLkFsbENsb3Nlc3QpO1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHJlc3VsdC5sZW5ndGg7IGkrKykge1xuICAgICAgICAgICAgaWYgKHJlc3VsdFtpXS5jb2xsaWRlci5ub2RlICE9PSB0aGlzLm5vZGUpIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBtb3ZlVG93YXJkKGN1cnJlbnQ6IG51bWJlciwgdGFyZ2V0OiBudW1iZXIsIG1heERlbHRhOiBudW1iZXIpOiBudW1iZXIge1xuICAgICAgICBpZiAoTWF0aC5hYnModGFyZ2V0IC0gY3VycmVudCkgPD0gbWF4RGVsdGEpIHtcbiAgICAgICAgICAgIHJldHVybiB0YXJnZXQ7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIGN1cnJlbnQgKyBNYXRoLnNpZ24odGFyZ2V0IC0gY3VycmVudCkgKiBtYXhEZWx0YTtcbiAgICB9XG5cbiAgICBwcml2YXRlIG9uS2V5RG93bihldmVudDogY2MuRXZlbnQuRXZlbnRLZXlib2FyZCkge1xuICAgICAgICBpZiAoZXZlbnQua2V5Q29kZSA9PT0gY2MubWFjcm8uS0VZLmEgfHwgZXZlbnQua2V5Q29kZSA9PT0gY2MubWFjcm8uS0VZLmxlZnQpIHtcbiAgICAgICAgICAgIHRoaXMubW92aW5nTGVmdCA9IHRydWU7XG4gICAgICAgIH0gZWxzZSBpZiAoZXZlbnQua2V5Q29kZSA9PT0gY2MubWFjcm8uS0VZLmQgfHwgZXZlbnQua2V5Q29kZSA9PT0gY2MubWFjcm8uS0VZLnJpZ2h0KSB7XG4gICAgICAgICAgICB0aGlzLm1vdmluZ1JpZ2h0ID0gdHJ1ZTtcbiAgICAgICAgfSBlbHNlIGlmIChldmVudC5rZXlDb2RlID09PSBjYy5tYWNyby5LRVkuc2hpZnQpIHtcbiAgICAgICAgICAgIHRoaXMucnVuSGVsZCA9IHRydWU7XG4gICAgICAgIH0gZWxzZSBpZiAoZXZlbnQua2V5Q29kZSA9PT0gY2MubWFjcm8uS0VZLncgfHwgZXZlbnQua2V5Q29kZSA9PT0gY2MubWFjcm8uS0VZLnVwIHx8IGV2ZW50LmtleUNvZGUgPT09IGNjLm1hY3JvLktFWS5zcGFjZSkge1xuICAgICAgICAgICAgdGhpcy53YW50SnVtcCA9IHRydWU7XG4gICAgICAgICAgICB0aGlzLmp1bXBIZWxkID0gdHJ1ZTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHByaXZhdGUgb25LZXlVcChldmVudDogY2MuRXZlbnQuRXZlbnRLZXlib2FyZCkge1xuICAgICAgICBpZiAoZXZlbnQua2V5Q29kZSA9PT0gY2MubWFjcm8uS0VZLmEgfHwgZXZlbnQua2V5Q29kZSA9PT0gY2MubWFjcm8uS0VZLmxlZnQpIHtcbiAgICAgICAgICAgIHRoaXMubW92aW5nTGVmdCA9IGZhbHNlO1xuICAgICAgICB9IGVsc2UgaWYgKGV2ZW50LmtleUNvZGUgPT09IGNjLm1hY3JvLktFWS5kIHx8IGV2ZW50LmtleUNvZGUgPT09IGNjLm1hY3JvLktFWS5yaWdodCkge1xuICAgICAgICAgICAgdGhpcy5tb3ZpbmdSaWdodCA9IGZhbHNlO1xuICAgICAgICB9IGVsc2UgaWYgKGV2ZW50LmtleUNvZGUgPT09IGNjLm1hY3JvLktFWS5zaGlmdCkge1xuICAgICAgICAgICAgdGhpcy5ydW5IZWxkID0gZmFsc2U7XG4gICAgICAgIH0gZWxzZSBpZiAoZXZlbnQua2V5Q29kZSA9PT0gY2MubWFjcm8uS0VZLncgfHwgZXZlbnQua2V5Q29kZSA9PT0gY2MubWFjcm8uS0VZLnVwIHx8IGV2ZW50LmtleUNvZGUgPT09IGNjLm1hY3JvLktFWS5zcGFjZSkge1xuICAgICAgICAgICAgdGhpcy5qdW1wSGVsZCA9IGZhbHNlO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBwbGF5ZXJBbmltYXRpb24oZHQ6IG51bWJlcikge1xuICAgICAgICBjb25zdCBhdGxhcyA9IHRoaXMucG93ZXJlZFVwID8gdGhpcy5tYXJpb0JpZ0F0bGFzIDogdGhpcy5tYXJpb1NtYWxsQXRsYXM7XG4gICAgICAgIGlmICghYXRsYXMgfHwgIXRoaXMuc3ByaXRlQ29tcCkgcmV0dXJuO1xuXG4gICAgICAgIGNvbnN0IGlkbGVGcmFtZSA9IHRoaXMucG93ZXJlZFVwID8gdGhpcy5CSUdfSURMRV9GUkFNRSA6IHRoaXMuU01BTExfSURMRV9GUkFNRTtcbiAgICAgICAgY29uc3QganVtcEZyYW1lID0gdGhpcy5wb3dlcmVkVXAgPyB0aGlzLkJJR19KVU1QX0ZSQU1FIDogdGhpcy5TTUFMTF9KVU1QX0ZSQU1FO1xuICAgICAgICBjb25zdCB3YWxrRnJhbWVzID0gdGhpcy5wb3dlcmVkVXAgPyB0aGlzLkJJR19XQUxLX0ZSQU1FUyA6IHRoaXMuU01BTExfV0FMS19GUkFNRVM7XG5cbiAgICAgICAgY29uc3QgZWZmZWN0Tm9kZSA9IHRoaXMubm9kZS5nZXRDaGlsZEJ5TmFtZSgnZWZmZWN0Jyk7XG4gICAgICAgIGlmIChlZmZlY3ROb2RlKSBlZmZlY3ROb2RlLmFjdGl2ZSA9IGZhbHNlO1xuXG4gICAgICAgIGlmICh0aGlzLmZhbGxEb3duKSB7XG4gICAgICAgICAgICBjb25zdCBmID0gYXRsYXMuZ2V0U3ByaXRlRnJhbWUoanVtcEZyYW1lKTtcbiAgICAgICAgICAgIGlmIChmKSB0aGlzLnNwcml0ZUNvbXAuc3ByaXRlRnJhbWUgPSBmO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKE1hdGguYWJzKHRoaXMucmIubGluZWFyVmVsb2NpdHkueCkgPCA4KSB7XG4gICAgICAgICAgICB0aGlzLndhbGtBbmltSWR4ID0gMDtcbiAgICAgICAgICAgIHRoaXMud2Fsa0FuaW1UaW1lciA9IDA7XG4gICAgICAgICAgICBjb25zdCBmID0gYXRsYXMuZ2V0U3ByaXRlRnJhbWUoaWRsZUZyYW1lKTtcbiAgICAgICAgICAgIGlmIChmKSB0aGlzLnNwcml0ZUNvbXAuc3ByaXRlRnJhbWUgPSBmO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gd2Fsa2luZyBhbmltYXRpb25cbiAgICAgICAgdGhpcy53YWxrQW5pbVRpbWVyICs9IGR0O1xuICAgICAgICBpZiAodGhpcy53YWxrQW5pbVRpbWVyID49IDAuMSkge1xuICAgICAgICAgICAgdGhpcy53YWxrQW5pbVRpbWVyID0gMDtcbiAgICAgICAgICAgIHRoaXMud2Fsa0FuaW1JZHggPSAodGhpcy53YWxrQW5pbUlkeCArIDEpICUgd2Fsa0ZyYW1lcy5sZW5ndGg7XG4gICAgICAgICAgICBjb25zdCBmID0gYXRsYXMuZ2V0U3ByaXRlRnJhbWUod2Fsa0ZyYW1lc1t0aGlzLndhbGtBbmltSWR4XSk7XG4gICAgICAgICAgICBpZiAoZikgdGhpcy5zcHJpdGVDb21wLnNwcml0ZUZyYW1lID0gZjtcbiAgICAgICAgfVxuICAgIH1cbn1cbiJdfQ==