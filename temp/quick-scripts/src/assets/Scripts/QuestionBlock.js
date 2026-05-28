"use strict";
cc._RF.push(module, '7fbc2tq+ZJMuqBAAduPY1P3', 'QuestionBlock');
// Scripts/QuestionBlock.ts

Object.defineProperty(exports, "__esModule", { value: true });
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var QuestionBlock = /** @class */ (function (_super) {
    __extends(QuestionBlock, _super);
    function QuestionBlock() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.bumpHeight = 8;
        _this.debugLogs = true;
        _this.used = false;
        return _this;
    }
    QuestionBlock.prototype.onBeginContact = function (contact, selfCollider, otherCollider) {
        var _this = this;
        if (this.debugLogs) {
            cc.log("[QuestionBlock] contact with=" + otherCollider.node.name + " used=" + this.used);
        }
        if (this.used)
            return;
        var player = this.getPlayerFromCollider(otherCollider);
        if (!player) {
            if (this.debugLogs) {
                cc.log("[QuestionBlock] ignored: collider is not player (or parent has no Player component)");
            }
            return;
        }
        var normal = contact.getWorldManifold().normal;
        var hitFromBelow = normal.y < -0.45;
        if (this.debugLogs) {
            cc.log("[QuestionBlock] normal=(" + normal.x.toFixed(2) + ", " + normal.y.toFixed(2) + ") hitFromBelow=" + hitFromBelow);
        }
        if (!hitFromBelow) {
            if (this.debugLogs) {
                cc.log("[QuestionBlock] ignored: not hit from below");
            }
            return;
        }
        this.used = true;
        selfCollider.enabled = false;
        if (this.debugLogs) {
            cc.log("[QuestionBlock] triggered: applying mushroom buff and breaking block");
        }
        player.applyMushroomBuff();
        this.node.runAction(cc.sequence(cc.moveBy(0.06, cc.v2(0, this.bumpHeight)), cc.moveBy(0.08, cc.v2(0, -this.bumpHeight)), cc.callFunc(function () { return _this.node.destroy(); })));
    };
    QuestionBlock.prototype.getPlayerFromCollider = function (collider) {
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
    ], QuestionBlock.prototype, "bumpHeight", void 0);
    __decorate([
        property()
    ], QuestionBlock.prototype, "debugLogs", void 0);
    QuestionBlock = __decorate([
        ccclass
    ], QuestionBlock);
    return QuestionBlock;
}(cc.Component));
exports.default = QuestionBlock;

cc._RF.pop();