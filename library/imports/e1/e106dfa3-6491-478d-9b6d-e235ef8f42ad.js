"use strict";
cc._RF.push(module, 'e106d+jZJFHjZtt4jXvj0Kt', 'BrickBlock');
// Scripts/BrickBlock.ts

Object.defineProperty(exports, "__esModule", { value: true });
// @ts-nocheck
var Player_1 = require("./Player");
var ccclass = cc._decorator.ccclass;
var BrickBlock = /** @class */ (function (_super) {
    __extends(BrickBlock, _super);
    function BrickBlock() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.broken = false;
        return _this;
    }
    BrickBlock.prototype.onBeginContact = function (contact, selfCollider, otherCollider) {
        if (this.broken || otherCollider.node.name !== "player") {
            return;
        }
        var normal = contact.getWorldManifold().normal;
        var hitFromBelow = normal.y < -0.5;
        if (!hitFromBelow) {
            return;
        }
        var player = otherCollider.getComponent(Player_1.default);
        if (player && player.canBreakBrick()) {
            this.broken = true;
            this.node.destroy();
            return;
        }
        this.node.runAction(cc.sequence(cc.moveBy(0.05, cc.v2(0, 4)), cc.moveBy(0.05, cc.v2(0, -4))));
    };
    BrickBlock = __decorate([
        ccclass
    ], BrickBlock);
    return BrickBlock;
}(cc.Component));
exports.default = BrickBlock;

cc._RF.pop();