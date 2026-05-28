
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9TY3JpcHRzL1F1ZXN0aW9uQmxvY2sudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7OztBQUVNLElBQUEsS0FBd0IsRUFBRSxDQUFDLFVBQVUsRUFBbkMsT0FBTyxhQUFBLEVBQUUsUUFBUSxjQUFrQixDQUFDO0FBRzVDO0lBQTJDLGlDQUFZO0lBQXZEO1FBQUEscUVBZ0VDO1FBOURHLGdCQUFVLEdBQVcsQ0FBQyxDQUFDO1FBR3ZCLGVBQVMsR0FBWSxJQUFJLENBQUM7UUFFbEIsVUFBSSxHQUFZLEtBQUssQ0FBQzs7SUF5RGxDLENBQUM7SUF2REcsc0NBQWMsR0FBZCxVQUFlLE9BQTBCLEVBQUUsWUFBZ0MsRUFBRSxhQUFpQztRQUE5RyxpQkF5Q0M7UUF4Q0csSUFBSSxJQUFJLENBQUMsU0FBUyxFQUFFO1lBQ2hCLEVBQUUsQ0FBQyxHQUFHLENBQUMsa0NBQWdDLGFBQWEsQ0FBQyxJQUFJLENBQUMsSUFBSSxjQUFTLElBQUksQ0FBQyxJQUFNLENBQUMsQ0FBQztTQUN2RjtRQUVELElBQUksSUFBSSxDQUFDLElBQUk7WUFBRSxPQUFPO1FBRXRCLElBQU0sTUFBTSxHQUFHLElBQUksQ0FBQyxxQkFBcUIsQ0FBQyxhQUFhLENBQUMsQ0FBQztRQUN6RCxJQUFJLENBQUMsTUFBTSxFQUFFO1lBQ1QsSUFBSSxJQUFJLENBQUMsU0FBUyxFQUFFO2dCQUNoQixFQUFFLENBQUMsR0FBRyxDQUFDLHFGQUFxRixDQUFDLENBQUM7YUFDakc7WUFDRCxPQUFPO1NBQ1Y7UUFFRCxJQUFNLE1BQU0sR0FBRyxPQUFPLENBQUMsZ0JBQWdCLEVBQUUsQ0FBQyxNQUFNLENBQUM7UUFDakQsSUFBTSxZQUFZLEdBQUcsTUFBTSxDQUFDLENBQUMsR0FBRyxDQUFDLElBQUksQ0FBQztRQUN0QyxJQUFJLElBQUksQ0FBQyxTQUFTLEVBQUU7WUFDaEIsRUFBRSxDQUFDLEdBQUcsQ0FBQyw2QkFBMkIsTUFBTSxDQUFDLENBQUMsQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDLFVBQUssTUFBTSxDQUFDLENBQUMsQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDLHVCQUFrQixZQUFjLENBQUMsQ0FBQztTQUNsSDtRQUNELElBQUksQ0FBQyxZQUFZLEVBQUU7WUFDZixJQUFJLElBQUksQ0FBQyxTQUFTLEVBQUU7Z0JBQ2hCLEVBQUUsQ0FBQyxHQUFHLENBQUMsNkNBQTZDLENBQUMsQ0FBQzthQUN6RDtZQUNELE9BQU87U0FDVjtRQUVELElBQUksQ0FBQyxJQUFJLEdBQUcsSUFBSSxDQUFDO1FBQ2pCLFlBQVksQ0FBQyxPQUFPLEdBQUcsS0FBSyxDQUFDO1FBQzdCLElBQUksSUFBSSxDQUFDLFNBQVMsRUFBRTtZQUNoQixFQUFFLENBQUMsR0FBRyxDQUFDLHNFQUFzRSxDQUFDLENBQUM7U0FDbEY7UUFDRCxNQUFNLENBQUMsaUJBQWlCLEVBQUUsQ0FBQztRQUUzQixJQUFJLENBQUMsSUFBSSxDQUFDLFNBQVMsQ0FDZixFQUFFLENBQUMsUUFBUSxDQUNQLEVBQUUsQ0FBQyxNQUFNLENBQUMsSUFBSSxFQUFFLEVBQUUsQ0FBQyxFQUFFLENBQUMsQ0FBQyxFQUFFLElBQUksQ0FBQyxVQUFVLENBQUMsQ0FBQyxFQUMxQyxFQUFFLENBQUMsTUFBTSxDQUFDLElBQUksRUFBRSxFQUFFLENBQUMsRUFBRSxDQUFDLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQyxVQUFVLENBQUMsQ0FBQyxFQUMzQyxFQUFFLENBQUMsUUFBUSxDQUFDLGNBQU0sT0FBQSxLQUFJLENBQUMsSUFBSSxDQUFDLE9BQU8sRUFBRSxFQUFuQixDQUFtQixDQUFDLENBQ3pDLENBQ0osQ0FBQztJQUNOLENBQUM7SUFFTyw2Q0FBcUIsR0FBN0IsVUFBOEIsUUFBNEI7UUFDdEQsSUFBTSxNQUFNLEdBQUcsUUFBUSxDQUFDLFlBQVksQ0FBQyxRQUFRLENBQVcsQ0FBQztRQUN6RCxJQUFJLE1BQU0sRUFBRTtZQUNSLE9BQU8sTUFBTSxDQUFDO1NBQ2pCO1FBRUQsSUFBSSxRQUFRLENBQUMsSUFBSSxDQUFDLE1BQU0sRUFBRTtZQUN0QixPQUFPLFFBQVEsQ0FBQyxJQUFJLENBQUMsTUFBTSxDQUFDLFlBQVksQ0FBQyxRQUFRLENBQVcsQ0FBQztTQUNoRTtRQUVELE9BQU8sSUFBSSxDQUFDO0lBQ2hCLENBQUM7SUE3REQ7UUFEQyxRQUFRLEVBQUU7cURBQ1k7SUFHdkI7UUFEQyxRQUFRLEVBQUU7b0RBQ2U7SUFMVCxhQUFhO1FBRGpDLE9BQU87T0FDYSxhQUFhLENBZ0VqQztJQUFELG9CQUFDO0NBaEVELEFBZ0VDLENBaEUwQyxFQUFFLENBQUMsU0FBUyxHQWdFdEQ7a0JBaEVvQixhQUFhIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IFBsYXllciBmcm9tIFwiLi9QbGF5ZXJcIjtcblxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFF1ZXN0aW9uQmxvY2sgZXh0ZW5kcyBjYy5Db21wb25lbnQge1xuICAgIEBwcm9wZXJ0eSgpXG4gICAgYnVtcEhlaWdodDogbnVtYmVyID0gODtcblxuICAgIEBwcm9wZXJ0eSgpXG4gICAgZGVidWdMb2dzOiBib29sZWFuID0gdHJ1ZTtcblxuICAgIHByaXZhdGUgdXNlZDogYm9vbGVhbiA9IGZhbHNlO1xuXG4gICAgb25CZWdpbkNvbnRhY3QoY29udGFjdDogY2MuUGh5c2ljc0NvbnRhY3QsIHNlbGZDb2xsaWRlcjogY2MuUGh5c2ljc0NvbGxpZGVyLCBvdGhlckNvbGxpZGVyOiBjYy5QaHlzaWNzQ29sbGlkZXIpIHtcbiAgICAgICAgaWYgKHRoaXMuZGVidWdMb2dzKSB7XG4gICAgICAgICAgICBjYy5sb2coYFtRdWVzdGlvbkJsb2NrXSBjb250YWN0IHdpdGg9JHtvdGhlckNvbGxpZGVyLm5vZGUubmFtZX0gdXNlZD0ke3RoaXMudXNlZH1gKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICh0aGlzLnVzZWQpIHJldHVybjtcblxuICAgICAgICBjb25zdCBwbGF5ZXIgPSB0aGlzLmdldFBsYXllckZyb21Db2xsaWRlcihvdGhlckNvbGxpZGVyKTtcbiAgICAgICAgaWYgKCFwbGF5ZXIpIHtcbiAgICAgICAgICAgIGlmICh0aGlzLmRlYnVnTG9ncykge1xuICAgICAgICAgICAgICAgIGNjLmxvZyhcIltRdWVzdGlvbkJsb2NrXSBpZ25vcmVkOiBjb2xsaWRlciBpcyBub3QgcGxheWVyIChvciBwYXJlbnQgaGFzIG5vIFBsYXllciBjb21wb25lbnQpXCIpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3Qgbm9ybWFsID0gY29udGFjdC5nZXRXb3JsZE1hbmlmb2xkKCkubm9ybWFsO1xuICAgICAgICBjb25zdCBoaXRGcm9tQmVsb3cgPSBub3JtYWwueSA8IC0wLjQ1O1xuICAgICAgICBpZiAodGhpcy5kZWJ1Z0xvZ3MpIHtcbiAgICAgICAgICAgIGNjLmxvZyhgW1F1ZXN0aW9uQmxvY2tdIG5vcm1hbD0oJHtub3JtYWwueC50b0ZpeGVkKDIpfSwgJHtub3JtYWwueS50b0ZpeGVkKDIpfSkgaGl0RnJvbUJlbG93PSR7aGl0RnJvbUJlbG93fWApO1xuICAgICAgICB9XG4gICAgICAgIGlmICghaGl0RnJvbUJlbG93KSB7XG4gICAgICAgICAgICBpZiAodGhpcy5kZWJ1Z0xvZ3MpIHtcbiAgICAgICAgICAgICAgICBjYy5sb2coXCJbUXVlc3Rpb25CbG9ja10gaWdub3JlZDogbm90IGhpdCBmcm9tIGJlbG93XCIpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgdGhpcy51c2VkID0gdHJ1ZTtcbiAgICAgICAgc2VsZkNvbGxpZGVyLmVuYWJsZWQgPSBmYWxzZTtcbiAgICAgICAgaWYgKHRoaXMuZGVidWdMb2dzKSB7XG4gICAgICAgICAgICBjYy5sb2coXCJbUXVlc3Rpb25CbG9ja10gdHJpZ2dlcmVkOiBhcHBseWluZyBtdXNocm9vbSBidWZmIGFuZCBicmVha2luZyBibG9ja1wiKTtcbiAgICAgICAgfVxuICAgICAgICBwbGF5ZXIuYXBwbHlNdXNocm9vbUJ1ZmYoKTtcblxuICAgICAgICB0aGlzLm5vZGUucnVuQWN0aW9uKFxuICAgICAgICAgICAgY2Muc2VxdWVuY2UoXG4gICAgICAgICAgICAgICAgY2MubW92ZUJ5KDAuMDYsIGNjLnYyKDAsIHRoaXMuYnVtcEhlaWdodCkpLFxuICAgICAgICAgICAgICAgIGNjLm1vdmVCeSgwLjA4LCBjYy52MigwLCAtdGhpcy5idW1wSGVpZ2h0KSksXG4gICAgICAgICAgICAgICAgY2MuY2FsbEZ1bmMoKCkgPT4gdGhpcy5ub2RlLmRlc3Ryb3koKSksXG4gICAgICAgICAgICApLFxuICAgICAgICApO1xuICAgIH1cblxuICAgIHByaXZhdGUgZ2V0UGxheWVyRnJvbUNvbGxpZGVyKGNvbGxpZGVyOiBjYy5QaHlzaWNzQ29sbGlkZXIpOiBQbGF5ZXIgfCBudWxsIHtcbiAgICAgICAgY29uc3QgZGlyZWN0ID0gY29sbGlkZXIuZ2V0Q29tcG9uZW50KFwiUGxheWVyXCIpIGFzIFBsYXllcjtcbiAgICAgICAgaWYgKGRpcmVjdCkge1xuICAgICAgICAgICAgcmV0dXJuIGRpcmVjdDtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChjb2xsaWRlci5ub2RlLnBhcmVudCkge1xuICAgICAgICAgICAgcmV0dXJuIGNvbGxpZGVyLm5vZGUucGFyZW50LmdldENvbXBvbmVudChcIlBsYXllclwiKSBhcyBQbGF5ZXI7XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG59XG4iXX0=