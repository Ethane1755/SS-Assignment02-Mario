
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/Scripts/BrickBlock.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9TY3JpcHRzL0JyaWNrQmxvY2sudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLGNBQWM7QUFDZCxtQ0FBOEI7QUFFdEIsSUFBQSxPQUFPLEdBQUssRUFBRSxDQUFDLFVBQVUsUUFBbEIsQ0FBbUI7QUFHbEM7SUFBd0MsOEJBQVk7SUFBcEQ7UUFBQSxxRUE0QkM7UUEzQlcsWUFBTSxHQUFZLEtBQUssQ0FBQzs7SUEyQnBDLENBQUM7SUF6QkcsbUNBQWMsR0FBZCxVQUFlLE9BQTBCLEVBQUUsWUFBZ0MsRUFBRSxhQUFpQztRQUMxRyxJQUFJLElBQUksQ0FBQyxNQUFNLElBQUksYUFBYSxDQUFDLElBQUksQ0FBQyxJQUFJLEtBQUssUUFBUSxFQUFFO1lBQ3JELE9BQU87U0FDVjtRQUVELElBQU0sTUFBTSxHQUFHLE9BQU8sQ0FBQyxnQkFBZ0IsRUFBRSxDQUFDLE1BQU0sQ0FBQztRQUNqRCxJQUFNLFlBQVksR0FBRyxNQUFNLENBQUMsQ0FBQyxHQUFHLENBQUMsR0FBRyxDQUFDO1FBQ3JDLElBQUksQ0FBQyxZQUFZLEVBQUU7WUFDZixPQUFPO1NBQ1Y7UUFFRCxJQUFNLE1BQU0sR0FBRyxhQUFhLENBQUMsWUFBWSxDQUFDLGdCQUFNLENBQUMsQ0FBQztRQUNsRCxJQUFJLE1BQU0sSUFBSSxNQUFNLENBQUMsYUFBYSxFQUFFLEVBQUU7WUFDbEMsSUFBSSxDQUFDLE1BQU0sR0FBRyxJQUFJLENBQUM7WUFDbkIsSUFBSSxDQUFDLElBQUksQ0FBQyxPQUFPLEVBQUUsQ0FBQztZQUNwQixPQUFPO1NBQ1Y7UUFFRCxJQUFJLENBQUMsSUFBSSxDQUFDLFNBQVMsQ0FDZixFQUFFLENBQUMsUUFBUSxDQUNQLEVBQUUsQ0FBQyxNQUFNLENBQUMsSUFBSSxFQUFFLEVBQUUsQ0FBQyxFQUFFLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLEVBQzVCLEVBQUUsQ0FBQyxNQUFNLENBQUMsSUFBSSxFQUFFLEVBQUUsQ0FBQyxFQUFFLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FDaEMsQ0FDSixDQUFDO0lBQ04sQ0FBQztJQTNCZ0IsVUFBVTtRQUQ5QixPQUFPO09BQ2EsVUFBVSxDQTRCOUI7SUFBRCxpQkFBQztDQTVCRCxBQTRCQyxDQTVCdUMsRUFBRSxDQUFDLFNBQVMsR0E0Qm5EO2tCQTVCb0IsVUFBVSIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbIi8vIEB0cy1ub2NoZWNrXG5pbXBvcnQgUGxheWVyIGZyb20gXCIuL1BsYXllclwiO1xuXG5jb25zdCB7IGNjY2xhc3MgfSA9IGNjLl9kZWNvcmF0b3I7XG5cbkBjY2NsYXNzXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBCcmlja0Jsb2NrIGV4dGVuZHMgY2MuQ29tcG9uZW50IHtcbiAgICBwcml2YXRlIGJyb2tlbjogYm9vbGVhbiA9IGZhbHNlO1xuXG4gICAgb25CZWdpbkNvbnRhY3QoY29udGFjdDogY2MuUGh5c2ljc0NvbnRhY3QsIHNlbGZDb2xsaWRlcjogY2MuUGh5c2ljc0NvbGxpZGVyLCBvdGhlckNvbGxpZGVyOiBjYy5QaHlzaWNzQ29sbGlkZXIpIHtcbiAgICAgICAgaWYgKHRoaXMuYnJva2VuIHx8IG90aGVyQ29sbGlkZXIubm9kZS5uYW1lICE9PSBcInBsYXllclwiKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBub3JtYWwgPSBjb250YWN0LmdldFdvcmxkTWFuaWZvbGQoKS5ub3JtYWw7XG4gICAgICAgIGNvbnN0IGhpdEZyb21CZWxvdyA9IG5vcm1hbC55IDwgLTAuNTtcbiAgICAgICAgaWYgKCFoaXRGcm9tQmVsb3cpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IHBsYXllciA9IG90aGVyQ29sbGlkZXIuZ2V0Q29tcG9uZW50KFBsYXllcik7XG4gICAgICAgIGlmIChwbGF5ZXIgJiYgcGxheWVyLmNhbkJyZWFrQnJpY2soKSkge1xuICAgICAgICAgICAgdGhpcy5icm9rZW4gPSB0cnVlO1xuICAgICAgICAgICAgdGhpcy5ub2RlLmRlc3Ryb3koKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIHRoaXMubm9kZS5ydW5BY3Rpb24oXG4gICAgICAgICAgICBjYy5zZXF1ZW5jZShcbiAgICAgICAgICAgICAgICBjYy5tb3ZlQnkoMC4wNSwgY2MudjIoMCwgNCkpLFxuICAgICAgICAgICAgICAgIGNjLm1vdmVCeSgwLjA1LCBjYy52MigwLCAtNCkpLFxuICAgICAgICAgICAgKSxcbiAgICAgICAgKTtcbiAgICB9XG59XG4iXX0=