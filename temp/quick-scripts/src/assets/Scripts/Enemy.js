"use strict";
cc._RF.push(module, '5c9ffcjlZdDFqcEs0et1IS3', 'Enemy');
// Scripts/Enemy.ts

Object.defineProperty(exports, "__esModule", { value: true });
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var Enemy = /** @class */ (function (_super) {
    __extends(Enemy, _super);
    function Enemy() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.speed = 55;
        _this.debugLogs = true;
        _this.dir = 1;
        _this.rb = null;
        _this.dead = false;
        _this.spriteComp = null;
        _this.walkFrames = [];
        _this.deadFrame = null;
        _this.walkIdx = 0;
        return _this;
    }
    Enemy.prototype.start = function () {
        var _this = this;
        this.rb = this.getComponent(cc.RigidBody);
        this.dir = Math.random() > 0.5 ? 1 : -1;
        // Add sprite component for Goomba texture
        this.spriteComp = this.node.addComponent(cc.Sprite);
        this.spriteComp.sizeMode = cc.Sprite.SizeMode.RAW;
        cc.loader.loadRes('Goomba', cc.SpriteAtlas, function (err, atlas) {
            if (err || !atlas) {
                cc.warn('[Enemy] Goomba atlas not loaded:', err);
                return;
            }
            _this.walkFrames = [
                atlas.getSpriteFrame('Goomba_0'),
                atlas.getSpriteFrame('Goomba_1'),
            ];
            _this.deadFrame = atlas.getSpriteFrame('Goomba_2');
            if (_this.walkFrames[0])
                _this.spriteComp.spriteFrame = _this.walkFrames[0];
            _this.schedule(_this.advanceWalkFrame, 0.25);
        });
    };
    Enemy.prototype.update = function () {
        if (this.dead || !this.rb)
            return;
        this.rb.linearVelocity = cc.v2(this.speed * this.dir, this.rb.linearVelocity.y);
    };
    Enemy.prototype.die = function () {
        var _this = this;
        if (this.dead)
            return;
        this.dead = true;
        this.rb.linearVelocity = cc.v2();
        this.unschedule(this.advanceWalkFrame);
        if (this.spriteComp && this.deadFrame) {
            this.spriteComp.spriteFrame = this.deadFrame;
        }
        this.node.runAction(cc.sequence(cc.delayTime(0.3), cc.callFunc(function () { _this.node.active = false; })));
    };
    Enemy.prototype.resetState = function () {
        if (!cc.isValid(this.node))
            return;
        this.node.stopAllActions();
        this.dead = false;
        this.node.active = true;
        if (this.rb) {
            this.rb.linearVelocity = cc.v2();
        }
        var col = this.getComponent(cc.PhysicsBoxCollider);
        if (col) {
            col.enabled = true;
        }
        this.dir = Math.random() > 0.5 ? 1 : -1;
        this.unschedule(this.advanceWalkFrame);
        this.walkIdx = 0;
        if (this.spriteComp && this.walkFrames.length > 0 && this.walkFrames[0]) {
            this.spriteComp.spriteFrame = this.walkFrames[0];
            this.schedule(this.advanceWalkFrame, 0.25);
        }
    };
    Enemy.prototype.advanceWalkFrame = function () {
        this.walkIdx = (this.walkIdx + 1) % 2;
        if (this.spriteComp && this.walkFrames[this.walkIdx]) {
            this.spriteComp.spriteFrame = this.walkFrames[this.walkIdx];
        }
    };
    Enemy.prototype.onBeginContact = function (contact, selfCollider, otherCollider) {
        if (this.dead)
            return;
        if (this.debugLogs) {
            cc.log("[Enemy] contact self=" + selfCollider.node.name + " other=" + otherCollider.node.name);
        }
        var player = this.getPlayerFromCollider(otherCollider);
        if (!player) {
            var normal_1 = contact.getWorldManifold().normal;
            if (this.debugLogs) {
                cc.log("[Enemy] non-player collision normal=(" + normal_1.x.toFixed(2) + ", " + normal_1.y.toFixed(2) + ")");
            }
            if (Math.abs(normal_1.x) > 0.5) {
                this.dir *= -1;
                if (this.debugLogs) {
                    cc.log("[Enemy] turned around, new dir=" + this.dir);
                }
            }
            return;
        }
        var mgr = cc.find("Canvas/Main Camera/GameMgr").getComponent("GameMgr");
        if (!player || !mgr)
            return;
        var playerRb = player.getComponent(cc.RigidBody) || otherCollider.getComponent(cc.RigidBody);
        var normal = contact.getWorldManifold().normal;
        // Compare world-space Y so nodes in different parent spaces are handled correctly
        var getWorldY = function (n) {
            if (n.parent) {
                var wp = n.parent.convertToWorldSpaceAR(cc.v2(n.x, n.y));
                return wp.y;
            }
            return n.y;
        };
        var playerWorldY = getWorldY(player.node);
        var enemyWorldY = getWorldY(this.node);
        // Stomp: player is anywhere above the enemy's centre
        var playerAbove = playerWorldY > enemyWorldY + 4;
        var stomp = playerAbove;
        var pushDir = player.node.x >= this.node.x ? 1 : -1;
        if (this.debugLogs) {
            cc.log("[Enemy] player collision playerWorldY=" + playerWorldY.toFixed(1) + " enemyWorldY=" + enemyWorldY.toFixed(1) + " playerAbove=" + playerAbove + " stomp=" + stomp);
        }
        if (stomp) {
            this.die();
            if (playerRb) {
                playerRb.linearVelocity = cc.v2(playerRb.linearVelocity.x, 260);
            }
            if (this.debugLogs) {
                cc.log("[Enemy] stomp confirmed -> enemy dies and player bounces");
            }
            mgr.onEnemyKilled();
            return;
        }
        var shouldLoseLife = player.takeHit();
        if (playerRb) {
            playerRb.linearVelocity = cc.v2(170 * pushDir, 140);
        }
        if (this.debugLogs) {
            cc.log("[Enemy] side/bad contact -> player.takeHit()=" + shouldLoseLife);
        }
        if (shouldLoseLife) {
            // Defer out of the physics callback so Box2D has finished its step
            // before reborn() moves the player node. Calling reborn() mid-step
            // causes the engine to overwrite the new position at step-end, leaving
            // Mario frozen at the goomba. invincibleTime is already set by takeHit(),
            // so re-contact cannot trigger damage again before this fires.
            this.scheduleOnce(function () { mgr.onPlayerDamaged(); }, 0);
        }
    };
    Enemy.prototype.getPlayerFromCollider = function (collider) {
        var direct = collider.getComponent("Player");
        if (direct) {
            return direct;
        }
        if (collider.node.parent) {
            return collider.node.parent.getComponent("Player");
        }
        return null;
    };
    __decorate([
        property()
    ], Enemy.prototype, "speed", void 0);
    __decorate([
        property()
    ], Enemy.prototype, "debugLogs", void 0);
    Enemy = __decorate([
        ccclass
    ], Enemy);
    return Enemy;
}(cc.Component));
exports.default = Enemy;

cc._RF.pop();