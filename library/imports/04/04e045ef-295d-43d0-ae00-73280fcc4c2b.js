"use strict";
cc._RF.push(module, '04e04XvKV1D0K4AcygPzEwr', 'FlowerEnemy');
// Scripts/FlowerEnemy.ts

Object.defineProperty(exports, "__esModule", { value: true });
// @ts-nocheck
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var FlowerEnemy = /** @class */ (function (_super) {
    __extends(FlowerEnemy, _super);
    function FlowerEnemy() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.touchSound = null;
        _this.debugLogs = true;
        _this.dead = false;
        return _this;
    }
    FlowerEnemy.prototype.start = function () {
        var _this = this;
        var sprite = this.getComponent(cc.Sprite) || this.node.addComponent(cc.Sprite);
        sprite.sizeMode = cc.Sprite.SizeMode.RAW;
        this.node.runAction(cc.repeatForever(cc.sequence(cc.moveBy(0.45, cc.v2(0, 4)), cc.moveBy(0.45, cc.v2(0, -4)))));
        cc.loader.loadRes('items', cc.SpriteAtlas, function (err, atlas) {
            if (err || !atlas || !cc.isValid(_this.node)) {
                return;
            }
            var frame = atlas.getSpriteFrame('items_48');
            if (frame) {
                sprite.spriteFrame = frame;
                _this.node.width = 16;
                _this.node.height = 16;
            }
        });
    };
    FlowerEnemy.prototype.onBeginContact = function (_contact, _self, other) {
        var _this = this;
        if (this.dead) {
            return;
        }
        var player = other.getComponent('Player')
            || (other.node.parent && other.node.parent.getComponent('Player'));
        if (!player) {
            return;
        }
        var mgrNode = cc.find('Canvas/Main Camera/GameMgr');
        var mgr = mgrNode && mgrNode.getComponent('GameMgr');
        if (!mgr) {
            return;
        }
        var playerRb = player.getComponent(cc.RigidBody) || other.getComponent(cc.RigidBody);
        var getWorldY = function (n) {
            if (n.parent) {
                var wp = n.parent.convertToWorldSpaceAR(cc.v2(n.x, n.y));
                return wp.y;
            }
            return n.y;
        };
        var stomp = getWorldY(player.node) > getWorldY(this.node) + 4;
        var pushDir = player.node.x >= this.node.x ? 1 : -1;
        if (stomp) {
            this.dead = true;
            this.node.stopAllActions();
            if (playerRb) {
                playerRb.linearVelocity = cc.v2(playerRb.linearVelocity.x, 260);
            }
            this.node.runAction(cc.sequence(cc.scaleTo(0.08, 1.1, 0.5), cc.delayTime(0.18), cc.callFunc(function () { _this.node.active = false; })));
            mgr.onEnemyKilled();
            return;
        }
        var shouldLoseLife = typeof player.takeHit === 'function' ? player.takeHit() : true;
        if (playerRb) {
            playerRb.linearVelocity = cc.v2(170 * pushDir, 140);
        }
        if (this.debugLogs) {
            cc.log("[FlowerEnemy] player touched flower -> player.takeHit()=" + shouldLoseLife);
        }
        if (shouldLoseLife) {
            if (this.touchSound) {
                cc.audioEngine.playEffect(this.touchSound, false);
            }
            this.scheduleOnce(function () { mgr.onPlayerDamaged(); }, 0);
        }
    };
    __decorate([
        property({ type: cc.AudioClip })
    ], FlowerEnemy.prototype, "touchSound", void 0);
    __decorate([
        property()
    ], FlowerEnemy.prototype, "debugLogs", void 0);
    FlowerEnemy = __decorate([
        ccclass
    ], FlowerEnemy);
    return FlowerEnemy;
}(cc.Component));
exports.default = FlowerEnemy;

cc._RF.pop();