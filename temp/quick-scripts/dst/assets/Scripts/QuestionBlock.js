
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/Scripts/QuestionBlock.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '7fbc2tq+ZJMuqBAAduPY1P3', 'QuestionBlock');
// Scripts/QuestionBlock.ts

Object.defineProperty(exports, "__esModule", { value: true });
// @ts-nocheck
var Mushroom_1 = require("./Mushroom");
var Star_1 = require("./Star");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var QBLOCK_ANIM_FRAMES = ['items_10', 'items_11', 'items_12', 'items_13'];
var QBLOCK_USED_FRAME = 'items_14';
var QuestionBlock = /** @class */ (function (_super) {
    __extends(QuestionBlock, _super);
    function QuestionBlock() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.bumpHeight = 8;
        _this.hitSound = null;
        _this.mushroomSound = null;
        _this.starSound = null;
        _this.debugLogs = true;
        _this.used = false;
        _this.animFrameIdx = 0;
        _this.atlas = null;
        _this.spriteComp = null;
        return _this;
    }
    QuestionBlock.prototype.start = function () {
        var _this = this;
        this.spriteComp = this.getComponent(cc.Sprite) || this.node.addComponent(cc.Sprite);
        this.spriteComp.sizeMode = cc.Sprite.SizeMode.RAW;
        this.node.width = 16;
        this.node.height = 16;
        cc.loader.loadRes('items', cc.SpriteAtlas, function (err, atlas) {
            if (err || !cc.isValid(_this.node))
                return;
            _this.atlas = atlas;
            _this.setFrame(QBLOCK_ANIM_FRAMES[0]);
            if (!_this.used) {
                _this.schedule(_this.advanceFrame, 0.25);
            }
        });
    };
    QuestionBlock.prototype.setFrame = function (frameName) {
        if (!this.atlas || !this.spriteComp)
            return;
        var frame = this.atlas.getSpriteFrame(frameName);
        if (frame) {
            this.spriteComp.spriteFrame = frame;
        }
    };
    QuestionBlock.prototype.advanceFrame = function () {
        this.animFrameIdx = (this.animFrameIdx + 1) % QBLOCK_ANIM_FRAMES.length;
        this.setFrame(QBLOCK_ANIM_FRAMES[this.animFrameIdx]);
    };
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
        this.unschedule(this.advanceFrame);
        if (this.atlas) {
            this.setFrame(QBLOCK_USED_FRAME);
        }
        if (this.hitSound) {
            cc.audioEngine.playEffect(this.hitSound, false);
        }
        var mgrNode = cc.find('Canvas/Main Camera/GameMgr');
        var mgr = mgrNode && mgrNode.getComponent('GameMgr');
        if (mgr && typeof mgr.onQuestionBlockTriggered === 'function') {
            mgr.onQuestionBlockTriggered();
        }
        selfCollider.enabled = false;
        if (this.debugLogs) {
            cc.log("[QuestionBlock] triggered: spawning reward and breaking block");
        }
        this.spawnReward();
        this.node.runAction(cc.sequence(cc.moveBy(0.06, cc.v2(0, this.bumpHeight)), cc.moveBy(0.08, cc.v2(0, -this.bumpHeight)), cc.callFunc(function () { _this.node.active = false; })));
    };
    QuestionBlock.prototype.resetState = function () {
        if (!cc.isValid(this.node))
            return;
        this.node.stopAllActions();
        this.used = false;
        this.node.active = true;
        var col = this.getComponent(cc.PhysicsBoxCollider);
        if (col) {
            col.enabled = true;
        }
        this.animFrameIdx = 0;
        this.unschedule(this.advanceFrame);
        if (this.atlas && this.spriteComp) {
            this.setFrame(QBLOCK_ANIM_FRAMES[0]);
            this.schedule(this.advanceFrame, 0.25);
        }
    };
    QuestionBlock.prototype.spawnReward = function () {
        var rollStar = Math.random() < 0.35;
        var node = new cc.Node(rollStar ? 'Star' : 'Mushroom');
        node.parent = this.node.parent;
        node.setPosition(this.node.x, this.node.y + 20);
        node.width = 16;
        node.height = 16;
        var rb = node.addComponent(cc.RigidBody);
        rb.type = cc.RigidBodyType.Dynamic;
        rb.gravityScale = 1;
        rb.fixedRotation = true;
        rb.enabledContactListener = true;
        var col = node.addComponent(cc.PhysicsBoxCollider);
        col.size = cc.size(14, 14);
        col.apply();
        node.addComponent(cc.Sprite);
        if (rollStar) {
            var star = node.addComponent(Star_1.default);
            if (star) {
                star.pickupSound = this.starSound;
            }
        }
        else {
            var mushroom = node.addComponent(Mushroom_1.default);
            if (mushroom) {
                mushroom.pickupSound = this.mushroomSound;
            }
        }
        // Pop the reward upward on spawn
        this.scheduleOnce(function () {
            if (cc.isValid(node)) {
                var rewardRb = node.getComponent(cc.RigidBody);
                if (rewardRb) {
                    rewardRb.linearVelocity = cc.v2(0, 90);
                }
            }
        }, 0.05);
    };
    QuestionBlock.prototype.getPlayerFromCollider = function (collider) {
        var direct = collider.getComponent('Player');
        if (direct) {
            return direct;
        }
        if (collider.node.parent) {
            return collider.node.parent.getComponent('Player');
        }
        return null;
    };
    __decorate([
        property()
    ], QuestionBlock.prototype, "bumpHeight", void 0);
    __decorate([
        property({ type: cc.AudioClip })
    ], QuestionBlock.prototype, "hitSound", void 0);
    __decorate([
        property({ type: cc.AudioClip })
    ], QuestionBlock.prototype, "mushroomSound", void 0);
    __decorate([
        property({ type: cc.AudioClip })
    ], QuestionBlock.prototype, "starSound", void 0);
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9TY3JpcHRzL1F1ZXN0aW9uQmxvY2sudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLGNBQWM7QUFDZCx1Q0FBa0M7QUFDbEMsK0JBQTBCO0FBRXBCLElBQUEsS0FBd0IsRUFBRSxDQUFDLFVBQVUsRUFBbkMsT0FBTyxhQUFBLEVBQUUsUUFBUSxjQUFrQixDQUFDO0FBRTVDLElBQU0sa0JBQWtCLEdBQUcsQ0FBQyxVQUFVLEVBQUUsVUFBVSxFQUFFLFVBQVUsRUFBRSxVQUFVLENBQUMsQ0FBQztBQUM1RSxJQUFNLGlCQUFpQixHQUFHLFVBQVUsQ0FBQztBQUdyQztJQUEyQyxpQ0FBWTtJQUF2RDtRQUFBLHFFQWtLQztRQWhLRyxnQkFBVSxHQUFXLENBQUMsQ0FBQztRQUd2QixjQUFRLEdBQWlCLElBQVcsQ0FBQztRQUdyQyxtQkFBYSxHQUFpQixJQUFXLENBQUM7UUFHMUMsZUFBUyxHQUFpQixJQUFXLENBQUM7UUFHdEMsZUFBUyxHQUFZLElBQUksQ0FBQztRQUVsQixVQUFJLEdBQVksS0FBSyxDQUFDO1FBQ3RCLGtCQUFZLEdBQVcsQ0FBQyxDQUFDO1FBQ3pCLFdBQUssR0FBbUIsSUFBVyxDQUFDO1FBQ3BDLGdCQUFVLEdBQWMsSUFBVyxDQUFDOztJQStJaEQsQ0FBQztJQTdJRyw2QkFBSyxHQUFMO1FBQUEsaUJBY0M7UUFiRyxJQUFJLENBQUMsVUFBVSxHQUFHLElBQUksQ0FBQyxZQUFZLENBQUMsRUFBRSxDQUFDLE1BQU0sQ0FBQyxJQUFJLElBQUksQ0FBQyxJQUFJLENBQUMsWUFBWSxDQUFDLEVBQUUsQ0FBQyxNQUFNLENBQUMsQ0FBQztRQUNwRixJQUFJLENBQUMsVUFBVSxDQUFDLFFBQVEsR0FBRyxFQUFFLENBQUMsTUFBTSxDQUFDLFFBQVEsQ0FBQyxHQUFHLENBQUM7UUFDbEQsSUFBSSxDQUFDLElBQUksQ0FBQyxLQUFLLEdBQUcsRUFBRSxDQUFDO1FBQ3JCLElBQUksQ0FBQyxJQUFJLENBQUMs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QyxZQUFZLENBQUMsRUFBRSxDQUFDLFNBQVMsQ0FBQyxDQUFDO2dCQUNqRCxJQUFJLFFBQVEsRUFBRTtvQkFBRSxRQUFRLENBQUMsY0FBYyxHQUFHLEVBQUUsQ0FBQyxFQUFFLENBQUMsQ0FBQyxFQUFFLEVBQUUsQ0FBQyxDQUFDO2lCQUFFO2FBQzVEO1FBQ0wsQ0FBQyxFQUFFLElBQUksQ0FBQyxDQUFDO0lBQ2IsQ0FBQztJQUVPLDZDQUFxQixHQUE3QixVQUE4QixRQUE0QjtRQUN0RCxJQUFNLE1BQU0sR0FBRyxRQUFRLENBQUMsWUFBWSxDQUFDLFFBQVEsQ0FBQyxDQUFDO1FBQy9DLElBQUksTUFBTSxFQUFFO1lBQUUsT0FBTyxNQUFNLENBQUM7U0FBRTtRQUM5QixJQUFJLFFBQVEsQ0FBQyxJQUFJLENBQUMsTUFBTSxFQUFFO1lBQUUsT0FBTyxRQUFRLENBQUMsSUFBSSxDQUFDLE1BQU0sQ0FBQyxZQUFZLENBQUMsUUFBUSxDQUFDLENBQUM7U0FBRTtRQUNqRixPQUFPLElBQUksQ0FBQztJQUNoQixDQUFDO0lBL0pEO1FBREMsUUFBUSxFQUFFO3FEQUNZO0lBR3ZCO1FBREMsUUFBUSxDQUFDLEVBQUUsSUFBSSxFQUFFLEVBQUUsQ0FBQyxTQUFTLEVBQUUsQ0FBQzttREFDSTtJQUdyQztRQURDLFFBQVEsQ0FBQyxFQUFFLElBQUksRUFBRSxFQUFFLENBQUMsU0FBUyxFQUFFLENBQUM7d0RBQ1M7SUFHMUM7UUFEQyxRQUFRLENBQUMsRUFBRSxJQUFJLEVBQUUsRUFBRSxDQUFDLFNBQVMsRUFBRSxDQUFDO29EQUNLO0lBR3RDO1FBREMsUUFBUSxFQUFFO29EQUNlO0lBZFQsYUFBYTtRQURqQyxPQUFPO09BQ2EsYUFBYSxDQWtLakM7SUFBRCxvQkFBQztDQWxLRCxBQWtLQyxDQWxLMEMsRUFBRSxDQUFDLFNBQVMsR0FrS3REO2tCQWxLb0IsYUFBYSIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbIi8vIEB0cy1ub2NoZWNrXG5pbXBvcnQgTXVzaHJvb20gZnJvbSBcIi4vTXVzaHJvb21cIjtcbmltcG9ydCBTdGFyIGZyb20gXCIuL1N0YXJcIjtcblxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gY2MuX2RlY29yYXRvcjtcblxuY29uc3QgUUJMT0NLX0FOSU1fRlJBTUVTID0gWydpdGVtc18xMCcsICdpdGVtc18xMScsICdpdGVtc18xMicsICdpdGVtc18xMyddO1xuY29uc3QgUUJMT0NLX1VTRURfRlJBTUUgPSAnaXRlbXNfMTQnO1xuXG5AY2NjbGFzc1xuZXhwb3J0IGRlZmF1bHQgY2xhc3MgUXVlc3Rpb25CbG9jayBleHRlbmRzIGNjLkNvbXBvbmVudCB7XG4gICAgQHByb3BlcnR5KClcbiAgICBidW1wSGVpZ2h0OiBudW1iZXIgPSA4O1xuXG4gICAgQHByb3BlcnR5KHsgdHlwZTogY2MuQXVkaW9DbGlwIH0pXG4gICAgaGl0U291bmQ6IGNjLkF1ZGlvQ2xpcCA9IG51bGwgYXMgYW55O1xuXG4gICAgQHByb3BlcnR5KHsgdHlwZTogY2MuQXVkaW9DbGlwIH0pXG4gICAgbXVzaHJvb21Tb3VuZDogY2MuQXVkaW9DbGlwID0gbnVsbCBhcyBhbnk7XG5cbiAgICBAcHJvcGVydHkoeyB0eXBlOiBjYy5BdWRpb0NsaXAgfSlcbiAgICBzdGFyU291bmQ6IGNjLkF1ZGlvQ2xpcCA9IG51bGwgYXMgYW55O1xuXG4gICAgQHByb3BlcnR5KClcbiAgICBkZWJ1Z0xvZ3M6IGJvb2xlYW4gPSB0cnVlO1xuXG4gICAgcHJpdmF0ZSB1c2VkOiBib29sZWFuID0gZmFsc2U7XG4gICAgcHJpdmF0ZSBhbmltRnJhbWVJZHg6IG51bWJlciA9IDA7XG4gICAgcHJpdmF0ZSBhdGxhczogY2MuU3ByaXRlQXRsYXMgPSBudWxsIGFzIGFueTtcbiAgICBwcml2YXRlIHNwcml0ZUNvbXA6IGNjLlNwcml0ZSA9IG51bGwgYXMgYW55O1xuXG4gICAgc3RhcnQoKSB7XG4gICAgICAgIHRoaXMuc3ByaXRlQ29tcCA9IHRoaXMuZ2V0Q29tcG9uZW50KGNjLlNwcml0ZSkgfHwgdGhpcy5ub2RlLmFkZENvbXBvbmVudChjYy5TcHJpdGUpO1xuICAgICAgICB0aGlzLnNwcml0ZUNvbXAuc2l6ZU1vZGUgPSBjYy5TcHJpdGUuU2l6ZU1vZGUuUkFXO1xuICAgICAgICB0aGlzLm5vZGUud2lkdGggPSAxNjtcbiAgICAgICAgdGhpcy5ub2RlLmhlaWdodCA9IDE2O1xuXG4gICAgICAgIGNjLmxvYWRlci5sb2FkUmVzKCdpdGVtcycsIGNjLlNwcml0ZUF0bGFzLCAoZXJyOiBFcnJvciwgYXRsYXM6IGNjLlNwcml0ZUF0bGFzKSA9PiB7XG4gICAgICAgICAgICBpZiAoZXJyIHx8ICFjYy5pc1ZhbGlkKHRoaXMubm9kZSkpIHJldHVybjtcbiAgICAgICAgICAgIHRoaXMuYXRsYXMgPSBhdGxhcztcbiAgICAgICAgICAgIHRoaXMuc2V0RnJhbWUoUUJMT0NLX0FOSU1fRlJBTUVTWzBdKTtcbiAgICAgICAgICAgIGlmICghdGhpcy51c2VkKSB7XG4gICAgICAgICAgICAgICAgdGhpcy5zY2hlZHVsZSh0aGlzLmFkdmFuY2VGcmFtZSwgMC4yNSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIHByaXZhdGUgc2V0RnJhbWUoZnJhbWVOYW1lOiBzdHJpbmcpIHtcbiAgICAgICAgaWYgKCF0aGlzLmF0bGFzIHx8ICF0aGlzLnNwcml0ZUNvbXApIHJldHVybjtcbiAgICAgICAgY29uc3QgZnJhbWUgPSB0aGlzLmF0bGFzLmdldFNwcml0ZUZyYW1lKGZyYW1lTmFtZSk7XG4gICAgICAgIGlmIChmcmFtZSkgeyB0aGlzLnNwcml0ZUNvbXAuc3ByaXRlRnJhbWUgPSBmcmFtZTsgfVxuICAgIH1cblxuICAgIHByaXZhdGUgYWR2YW5jZUZyYW1lKCkge1xuICAgICAgICB0aGlzLmFuaW1GcmFtZUlkeCA9ICh0aGlzLmFuaW1GcmFtZUlkeCArIDEpICUgUUJMT0NLX0FOSU1fRlJBTUVTLmxlbmd0aDtcbiAgICAgICAgdGhpcy5zZXRGcmFtZShRQkxPQ0tfQU5JTV9GUkFNRVNbdGhpcy5hbmltRnJhbWVJZHhdKTtcbiAgICB9XG5cbiAgICBvbkJlZ2luQ29udGFjdChjb250YWN0OiBjYy5QaHlzaWNzQ29udGFjdCwgc2VsZkNvbGxpZGVyOiBjYy5QaHlzaWNzQ29sbGlkZXIsIG90aGVyQ29sbGlkZXI6IGNjLlBoeXNpY3NDb2xsaWRlcikge1xuICAgICAgICBpZiAodGhpcy5kZWJ1Z0xvZ3MpIHtcbiAgICAgICAgICAgIGNjLmxvZyhgW1F1ZXN0aW9uQmxvY2tdIGNvbnRhY3Qgd2l0aD0ke290aGVyQ29sbGlkZXIubm9kZS5uYW1lfSB1c2VkPSR7dGhpcy51c2VkfWApO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHRoaXMudXNlZCkgcmV0dXJuO1xuXG4gICAgICAgIGNvbnN0IHBsYXllciA9IHRoaXMuZ2V0UGxheWVyRnJvbUNvbGxpZGVyKG90aGVyQ29sbGlkZXIpO1xuICAgICAgICBpZiAoIXBsYXllcikge1xuICAgICAgICAgICAgaWYgKHRoaXMuZGVidWdMb2dzKSB7XG4gICAgICAgICAgICAgICAgY2MubG9nKFwiW1F1ZXN0aW9uQmxvY2tdIGlnbm9yZWQ6IGNvbGxpZGVyIGlzIG5vdCBwbGF5ZXIgKG9yIHBhcmVudCBoYXMgbm8gUGxheWVyIGNvbXBvbmVudClcIik7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBub3JtYWwgPSBjb250YWN0LmdldFdvcmxkTWFuaWZvbGQoKS5ub3JtYWw7XG4gICAgICAgIGNvbnN0IGhpdEZyb21CZWxvdyA9IG5vcm1hbC55IDwgLTAuNDU7XG4gICAgICAgIGlmICh0aGlzLmRlYnVnTG9ncykge1xuICAgICAgICAgICAgY2MubG9nKGBbUXVlc3Rpb25CbG9ja10gbm9ybWFsPSgke25vcm1hbC54LnRvRml4ZWQoMil9LCAke25vcm1hbC55LnRvRml4ZWQoMil9KSBoaXRGcm9tQmVsb3c9JHtoaXRGcm9tQmVsb3d9YCk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKCFoaXRGcm9tQmVsb3cpIHtcbiAgICAgICAgICAgIGlmICh0aGlzLmRlYnVnTG9ncykge1xuICAgICAgICAgICAgICAgIGNjLmxvZyhcIltRdWVzdGlvbkJsb2NrXSBpZ25vcmVkOiBub3QgaGl0IGZyb20gYmVsb3dcIik7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICB0aGlzLnVzZWQgPSB0cnVlO1xuICAgICAgICB0aGlzLnVuc2NoZWR1bGUodGhpcy5hZHZhbmNlRnJhbWUpO1xuICAgICAgICBpZiAodGhpcy5hdGxhcykgeyB0aGlzLnNldEZyYW1lKFFCTE9DS19VU0VEX0ZSQU1FKTsgfVxuICAgICAgICBpZiAodGhpcy5oaXRTb3VuZCkge1xuICAgICAgICAgICAgY2MuYXVkaW9FbmdpbmUucGxheUVmZmVjdCh0aGlzLmhpdFNvdW5kLCBmYWxzZSk7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgbWdyTm9kZSA9IGNjLmZpbmQoJ0NhbnZhcy9NYWluIENhbWVyYS9HYW1lTWdyJyk7XG4gICAgICAgIGNvbnN0IG1ncjogYW55ID0gbWdyTm9kZSAmJiBtZ3JOb2RlLmdldENvbXBvbmVudCgnR2FtZU1ncicpO1xuICAgICAgICBpZiAobWdyICYmIHR5cGVvZiBtZ3Iub25RdWVzdGlvbkJsb2NrVHJpZ2dlcmVkID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgICAgICBtZ3Iub25RdWVzdGlvbkJsb2NrVHJpZ2dlcmVkKCk7XG4gICAgICAgIH1cbiAgICAgICAgc2VsZkNvbGxpZGVyLmVuYWJsZWQgPSBmYWxzZTtcbiAgICAgICAgaWYgKHRoaXMuZGVidWdMb2dzKSB7XG4gICAgICAgICAgICBjYy5sb2coXCJbUXVlc3Rpb25CbG9ja10gdHJpZ2dlcmVkOiBzcGF3bmluZyByZXdhcmQgYW5kIGJyZWFraW5nIGJsb2NrXCIpO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuc3Bhd25SZXdhcmQoKTtcblxuICAgICAgICB0aGlzLm5vZGUucnVuQWN0aW9uKFxuICAgICAgICAgICAgY2Muc2VxdWVuY2UoXG4gICAgICAgICAgICAgICAgY2MubW92ZUJ5KDAuMDYsIGNjLnYyKDAsIHRoaXMuYnVtcEhlaWdodCkpLFxuICAgICAgICAgICAgICAgIGNjLm1vdmVCeSgwLjA4LCBjYy52MigwLCAtdGhpcy5idW1wSGVpZ2h0KSksXG4gICAgICAgICAgICAgICAgY2MuY2FsbEZ1bmMoKCkgPT4geyB0aGlzLm5vZGUuYWN0aXZlID0gZmFsc2U7IH0pLFxuICAgICAgICAgICAgKSxcbiAgICAgICAgKTtcbiAgICB9XG5cbiAgICBwdWJsaWMgcmVzZXRTdGF0ZSgpIHtcbiAgICAgICAgaWYgKCFjYy5pc1ZhbGlkKHRoaXMubm9kZSkpIHJldHVybjtcbiAgICAgICAgdGhpcy5ub2RlLnN0b3BBbGxBY3Rpb25zKCk7XG4gICAgICAgIHRoaXMudXNlZCA9IGZhbHNlO1xuICAgICAgICB0aGlzLm5vZGUuYWN0aXZlID0gdHJ1ZTtcbiAgICAgICAgY29uc3QgY29sID0gdGhpcy5nZXRDb21wb25lbnQoY2MuUGh5c2ljc0JveENvbGxpZGVyKTtcbiAgICAgICAgaWYgKGNvbCkgeyBjb2wuZW5hYmxlZCA9IHRydWU7IH1cbiAgICAgICAgdGhpcy5hbmltRnJhbWVJZHggPSAwO1xuICAgICAgICB0aGlzLnVuc2NoZWR1bGUodGhpcy5hZHZhbmNlRnJhbWUpO1xuICAgICAgICBpZiAodGhpcy5hdGxhcyAmJiB0aGlzLnNwcml0ZUNvbXApIHtcbiAgICAgICAgICAgIHRoaXMuc2V0RnJhbWUoUUJMT0NLX0FOSU1fRlJBTUVTWzBdKTtcbiAgICAgICAgICAgIHRoaXMuc2NoZWR1bGUodGhpcy5hZHZhbmNlRnJhbWUsIDAuMjUpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBzcGF3blJld2FyZCgpIHtcbiAgICAgICAgY29uc3Qgcm9sbFN0YXIgPSBNYXRoLnJhbmRvbSgpIDwgMC4zNTtcbiAgICAgICAgY29uc3Qgbm9kZSA9IG5ldyBjYy5Ob2RlKHJvbGxTdGFyID8gJ1N0YXInIDogJ011c2hyb29tJyk7XG4gICAgICAgIG5vZGUucGFyZW50ID0gdGhpcy5ub2RlLnBhcmVudDtcbiAgICAgICAgbm9kZS5zZXRQb3NpdGlvbih0aGlzLm5vZGUueCwgdGhpcy5ub2RlLnkgKyAyMCk7XG4gICAgICAgIG5vZGUud2lkdGggPSAxNjtcbiAgICAgICAgbm9kZS5oZWlnaHQgPSAxNjtcblxuICAgICAgICBjb25zdCByYiA9IG5vZGUuYWRkQ29tcG9uZW50KGNjLlJpZ2lkQm9keSk7XG4gICAgICAgIHJiLnR5cGUgPSBjYy5SaWdpZEJvZHlUeXBlLkR5bmFtaWM7XG4gICAgICAgIHJiLmdyYXZpdHlTY2FsZSA9IDE7XG4gICAgICAgIHJiLmZpeGVkUm90YXRpb24gPSB0cnVlO1xuICAgICAgICByYi5lbmFibGVkQ29udGFjdExpc3RlbmVyID0gdHJ1ZTtcblxuICAgICAgICBjb25zdCBjb2wgPSBub2RlLmFkZENvbXBvbmVudChjYy5QaHlzaWNzQm94Q29sbGlkZXIpO1xuICAgICAgICBjb2wuc2l6ZSA9IGNjLnNpemUoMTQsIDE0KTtcbiAgICAgICAgY29sLmFwcGx5KCk7XG5cbiAgICAgICAgbm9kZS5hZGRDb21wb25lbnQoY2MuU3ByaXRlKTtcbiAgICAgICAgaWYgKHJvbGxTdGFyKSB7XG4gICAgICAgICAgICBjb25zdCBzdGFyOiBhbnkgPSBub2RlLmFkZENvbXBvbmVudChTdGFyKTtcbiAgICAgICAgICAgIGlmIChzdGFyKSB7XG4gICAgICAgICAgICAgICAgc3Rhci5waWNrdXBTb3VuZCA9IHRoaXMuc3RhclNvdW5kO1xuICAgICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgY29uc3QgbXVzaHJvb206IGFueSA9IG5vZGUuYWRkQ29tcG9uZW50KE11c2hyb29tKTtcbiAgICAgICAgICAgIGlmIChtdXNocm9vbSkge1xuICAgICAgICAgICAgICAgIG11c2hyb29tLnBpY2t1cFNvdW5kID0gdGhpcy5tdXNocm9vbVNvdW5kO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgLy8gUG9wIHRoZSByZXdhcmQgdXB3YXJkIG9uIHNwYXduXG4gICAgICAgIHRoaXMuc2NoZWR1bGVPbmNlKCgpID0+IHtcbiAgICAgICAgICAgIGlmIChjYy5pc1ZhbGlkKG5vZGUpKSB7XG4gICAgICAgICAgICAgICAgY29uc3QgcmV3YXJkUmIgPSBub2RlLmdldENvbXBvbmVudChjYy5SaWdpZEJvZHkpO1xuICAgICAgICAgICAgICAgIGlmIChyZXdhcmRSYikgeyByZXdhcmRSYi5saW5lYXJWZWxvY2l0eSA9IGNjLnYyKDAsIDkwKTsgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9LCAwLjA1KTtcbiAgICB9XG5cbiAgICBwcml2YXRlIGdldFBsYXllckZyb21Db2xsaWRlcihjb2xsaWRlcjogY2MuUGh5c2ljc0NvbGxpZGVyKTogYW55IHtcbiAgICAgICAgY29uc3QgZGlyZWN0ID0gY29sbGlkZXIuZ2V0Q29tcG9uZW50KCdQbGF5ZXInKTtcbiAgICAgICAgaWYgKGRpcmVjdCkgeyByZXR1cm4gZGlyZWN0OyB9XG4gICAgICAgIGlmIChjb2xsaWRlci5ub2RlLnBhcmVudCkgeyByZXR1cm4gY29sbGlkZXIubm9kZS5wYXJlbnQuZ2V0Q29tcG9uZW50KCdQbGF5ZXInKTsgfVxuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG59XG4iXX0=