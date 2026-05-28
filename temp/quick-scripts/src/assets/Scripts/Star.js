"use strict";
cc._RF.push(module, 'f2d6bINUXVP0YTcj41XzEbG', 'Star');
// Scripts/Star.ts

Object.defineProperty(exports, "__esModule", { value: true });
// @ts-nocheck
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var STAR_FRAMES = ['items_49', 'items_50', 'items_51', 'items_58'];
var Star = /** @class */ (function (_super) {
    __extends(Star, _super);
    function Star() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.moveSpeed = 55;
        _this.pickupSound = null;
        _this.dir = 1;
        _this.rb = null;
        _this.spriteComp = null;
        _this.atlas = null;
        _this.frameIdx = 0;
        return _this;
    }
    Star.prototype.start = function () {
        var _this = this;
        this.rb = this.getComponent(cc.RigidBody);
        this.dir = Math.random() > 0.5 ? 1 : -1;
        this.spriteComp = this.getComponent(cc.Sprite) || this.node.addComponent(cc.Sprite);
        this.spriteComp.sizeMode = cc.Sprite.SizeMode.RAW;
        cc.loader.loadRes('items', cc.SpriteAtlas, function (err, atlas) {
            if (err || !atlas || !cc.isValid(_this.node)) {
                return;
            }
            _this.atlas = atlas;
            _this.applyFrame();
            _this.schedule(_this.advanceFrame, 0.12);
        });
        this.node.runAction(cc.repeatForever(cc.sequence(cc.scaleTo(0.12, 1.15, 0.9), cc.scaleTo(0.12, 0.92, 1.12), cc.scaleTo(0.12, 1, 1))));
        this.scheduleOnce(function () {
            if (cc.isValid(_this.node))
                _this.node.destroy();
        }, 12);
    };
    Star.prototype.update = function () {
        if (!this.rb)
            return;
        this.rb.linearVelocity = cc.v2(this.moveSpeed * this.dir, this.rb.linearVelocity.y);
    };
    Star.prototype.advanceFrame = function () {
        this.frameIdx = (this.frameIdx + 1) % STAR_FRAMES.length;
        this.applyFrame();
    };
    Star.prototype.applyFrame = function () {
        if (!this.atlas || !this.spriteComp)
            return;
        var frame = this.atlas.getSpriteFrame(STAR_FRAMES[this.frameIdx]);
        if (frame) {
            this.spriteComp.spriteFrame = frame;
            this.node.width = 16;
            this.node.height = 16;
        }
    };
    Star.prototype.onBeginContact = function (contact, _self, otherCollider) {
        var playerComp = otherCollider.getComponent('Player')
            || (otherCollider.node.parent && otherCollider.node.parent.getComponent('Player'));
        if (playerComp) {
            if (this.pickupSound) {
                cc.audioEngine.playEffect(this.pickupSound, false);
            }
            if (typeof playerComp.grantStarPower === 'function') {
                playerComp.grantStarPower(3);
            }
            else if (typeof playerComp.grantInvincible === 'function') {
                playerComp.grantInvincible(3);
            }
            var mgrNode = cc.find('Canvas/Main Camera/GameMgr');
            var mgr = mgrNode && mgrNode.getComponent('GameMgr');
            if (mgr && typeof mgr.onStarCollected === 'function') {
                mgr.onStarCollected();
            }
            this.node.destroy();
            return;
        }
        var normal = contact.getWorldManifold().normal;
        if (Math.abs(normal.x) > 0.5) {
            this.dir *= -1;
        }
    };
    __decorate([
        property()
    ], Star.prototype, "moveSpeed", void 0);
    __decorate([
        property({ type: cc.AudioClip })
    ], Star.prototype, "pickupSound", void 0);
    Star = __decorate([
        ccclass
    ], Star);
    return Star;
}(cc.Component));
exports.default = Star;

cc._RF.pop();