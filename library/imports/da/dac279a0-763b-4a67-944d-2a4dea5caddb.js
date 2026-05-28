"use strict";
cc._RF.push(module, 'dac27mgdjtKZ5RNKk3qXK3b', 'Coin');
// Scripts/Coin.ts

Object.defineProperty(exports, "__esModule", { value: true });
// @ts-nocheck
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var Coin = /** @class */ (function (_super) {
    __extends(Coin, _super);
    function Coin() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.collectSound = null;
        return _this;
    }
    Coin.prototype.start = function () {
        var _this = this;
        var rb = this.getComponent(cc.RigidBody);
        if (rb) {
            rb.enabledContactListener = true;
        }
        cc.loader.loadRes('items', cc.SpriteAtlas, function (err, atlas) {
            if (err || !atlas) {
                cc.warn('[Coin] items atlas not loaded:', err);
                return;
            }
            var sp = _this.node.getComponent(cc.Sprite) || _this.node.addComponent(cc.Sprite);
            sp.sizeMode = cc.Sprite.SizeMode.RAW;
            var frame = atlas.getSpriteFrame('items_1');
            if (frame) {
                sp.spriteFrame = frame;
            }
        });
    };
    Coin.prototype.onBeginContact = function (_contact, _self, other) {
        if (!other.node.getComponent('Player')) {
            return;
        }
        if (this.collectSound) {
            cc.audioEngine.playEffect(this.collectSound, false);
        }
        var mgrNode = cc.find('Canvas/Main Camera/GameMgr');
        if (mgrNode) {
            mgrNode.getComponent('GameMgr').onCoinCollected();
        }
        this.node.destroy();
    };
    __decorate([
        property({ type: cc.AudioClip })
    ], Coin.prototype, "collectSound", void 0);
    Coin = __decorate([
        ccclass
    ], Coin);
    return Coin;
}(cc.Component));
exports.default = Coin;

cc._RF.pop();