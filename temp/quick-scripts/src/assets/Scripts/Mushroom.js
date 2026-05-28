"use strict";
cc._RF.push(module, 'bda07Iv9NpGGKnkjQCW+6f9', 'Mushroom');
// Scripts/Mushroom.ts

Object.defineProperty(exports, "__esModule", { value: true });
// @ts-nocheck
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var Mushroom = /** @class */ (function (_super) {
    __extends(Mushroom, _super);
    function Mushroom() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.moveSpeed = 45;
        _this.pickupSound = null;
        _this.dir = 1;
        _this.rb = null;
        return _this;
    }
    Mushroom.prototype.start = function () {
        var _this = this;
        this.rb = this.getComponent(cc.RigidBody);
        this.dir = Math.random() > 0.5 ? 1 : -1;
        // Load items atlas and set mushroom sprite frame
        cc.loader.loadRes('items', cc.SpriteAtlas, function (err, atlas) {
            if (err || !cc.isValid(_this.node))
                return;
            var spriteComp = _this.getComponent(cc.Sprite) || _this.node.addComponent(cc.Sprite);
            spriteComp.sizeMode = cc.Sprite.SizeMode.RAW;
            var frame = atlas.getSpriteFrame('items_46');
            if (frame) {
                spriteComp.spriteFrame = frame;
                _this.node.width = 16;
                _this.node.height = 16;
            }
        });
        this.scheduleOnce(function () {
            if (cc.isValid(_this.node))
                _this.node.destroy();
        }, 12);
    };
    Mushroom.prototype.update = function () {
        if (!this.rb)
            return;
        this.rb.linearVelocity = cc.v2(this.moveSpeed * this.dir, this.rb.linearVelocity.y);
    };
    Mushroom.prototype.onBeginContact = function (contact, selfCollider, otherCollider) {
        // Use string-based lookup to avoid a circular import chain
        var playerComp = otherCollider.getComponent('Player')
            || (otherCollider.node.parent && otherCollider.node.parent.getComponent('Player'));
        if (playerComp) {
            if (this.pickupSound) {
                cc.audioEngine.playEffect(this.pickupSound, false);
            }
            var mgrNode = cc.find('Canvas/Main Camera/GameMgr');
            var mgr = mgrNode && mgrNode.getComponent('GameMgr');
            if (mgr && typeof mgr.onMushroomCollected === 'function') {
                mgr.onMushroomCollected();
            }
            if (typeof playerComp.applyMushroomBuff === 'function') {
                playerComp.applyMushroomBuff();
            }
            else if (typeof playerComp.applyTempSizeBuff === 'function') {
                playerComp.applyTempSizeBuff(1.5, 5);
            }
            this.node.destroy();
            return;
        }
        // Bounce off any horizontal wall/solid
        var normal = contact.getWorldManifold().normal;
        if (Math.abs(normal.x) > 0.5) {
            this.dir *= -1;
        }
    };
    __decorate([
        property()
    ], Mushroom.prototype, "moveSpeed", void 0);
    __decorate([
        property({ type: cc.AudioClip })
    ], Mushroom.prototype, "pickupSound", void 0);
    Mushroom = __decorate([
        ccclass
    ], Mushroom);
    return Mushroom;
}(cc.Component));
exports.default = Mushroom;

cc._RF.pop();