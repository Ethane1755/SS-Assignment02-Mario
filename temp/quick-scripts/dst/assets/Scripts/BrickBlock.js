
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9TY3JpcHRzL0JyaWNrQmxvY2sudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLG1DQUE4QjtBQUV0QixJQUFBLE9BQU8sR0FBSyxFQUFFLENBQUMsVUFBVSxRQUFsQixDQUFtQjtBQUdsQztJQUF3Qyw4QkFBWTtJQUFwRDtRQUFBLHFFQTRCQztRQTNCVyxZQUFNLEdBQVksS0FBSyxDQUFDOztJQTJCcEMsQ0FBQztJQXpCRyxtQ0FBYyxHQUFkLFVBQWUsT0FBMEIsRUFBRSxZQUFnQyxFQUFFLGFBQWlDO1FBQzFHLElBQUksSUFBSSxDQUFDLE1BQU0sSUFBSSxhQUFhLENBQUMsSUFBSSxDQUFDLElBQUksS0FBSyxRQUFRLEVBQUU7WUFDckQsT0FBTztTQUNWO1FBRUQsSUFBTSxNQUFNLEdBQUcsT0FBTyxDQUFDLGdCQUFnQixFQUFFLENBQUMsTUFBTSxDQUFDO1FBQ2pELElBQU0sWUFBWSxHQUFHLE1BQU0sQ0FBQyxDQUFDLEdBQUcsQ0FBQyxHQUFHLENBQUM7UUFDckMsSUFBSSxDQUFDLFlBQVksRUFBRTtZQUNmLE9BQU87U0FDVjtRQUVELElBQU0sTUFBTSxHQUFHLGFBQWEsQ0FBQyxZQUFZLENBQUMsZ0JBQU0sQ0FBQyxDQUFDO1FBQ2xELElBQUksTUFBTSxJQUFJLE1BQU0sQ0FBQyxhQUFhLEVBQUUsRUFBRTtZQUNsQyxJQUFJLENBQUMsTUFBTSxHQUFHLElBQUksQ0FBQztZQUNuQixJQUFJLENBQUMsSUFBSSxDQUFDLE9BQU8sRUFBRSxDQUFDO1lBQ3BCLE9BQU87U0FDVjtRQUVELElBQUksQ0FBQyxJQUFJLENBQUMsU0FBUyxDQUNmLEVBQUUsQ0FBQyxRQUFRLENBQ1AsRUFBRSxDQUFDLE1BQU0sQ0FBQyxJQUFJLEVBQUUsRUFBRSxDQUFDLEVBQUUsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUMsRUFDNUIsRUFBRSxDQUFDLE1BQU0sQ0FBQyxJQUFJLEVBQUUsRUFBRSxDQUFDLEVBQUUsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUNoQyxDQUNKLENBQUM7SUFDTixDQUFDO0lBM0JnQixVQUFVO1FBRDlCLE9BQU87T0FDYSxVQUFVLENBNEI5QjtJQUFELGlCQUFDO0NBNUJELEFBNEJDLENBNUJ1QyxFQUFFLENBQUMsU0FBUyxHQTRCbkQ7a0JBNUJvQixVQUFVIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IFBsYXllciBmcm9tIFwiLi9QbGF5ZXJcIjtcblxuY29uc3QgeyBjY2NsYXNzIH0gPSBjYy5fZGVjb3JhdG9yO1xuXG5AY2NjbGFzc1xuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQnJpY2tCbG9jayBleHRlbmRzIGNjLkNvbXBvbmVudCB7XG4gICAgcHJpdmF0ZSBicm9rZW46IGJvb2xlYW4gPSBmYWxzZTtcblxuICAgIG9uQmVnaW5Db250YWN0KGNvbnRhY3Q6IGNjLlBoeXNpY3NDb250YWN0LCBzZWxmQ29sbGlkZXI6IGNjLlBoeXNpY3NDb2xsaWRlciwgb3RoZXJDb2xsaWRlcjogY2MuUGh5c2ljc0NvbGxpZGVyKSB7XG4gICAgICAgIGlmICh0aGlzLmJyb2tlbiB8fCBvdGhlckNvbGxpZGVyLm5vZGUubmFtZSAhPT0gXCJwbGF5ZXJcIikge1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3Qgbm9ybWFsID0gY29udGFjdC5nZXRXb3JsZE1hbmlmb2xkKCkubm9ybWFsO1xuICAgICAgICBjb25zdCBoaXRGcm9tQmVsb3cgPSBub3JtYWwueSA8IC0wLjU7XG4gICAgICAgIGlmICghaGl0RnJvbUJlbG93KSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBwbGF5ZXIgPSBvdGhlckNvbGxpZGVyLmdldENvbXBvbmVudChQbGF5ZXIpO1xuICAgICAgICBpZiAocGxheWVyICYmIHBsYXllci5jYW5CcmVha0JyaWNrKCkpIHtcbiAgICAgICAgICAgIHRoaXMuYnJva2VuID0gdHJ1ZTtcbiAgICAgICAgICAgIHRoaXMubm9kZS5kZXN0cm95KCk7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICB0aGlzLm5vZGUucnVuQWN0aW9uKFxuICAgICAgICAgICAgY2Muc2VxdWVuY2UoXG4gICAgICAgICAgICAgICAgY2MubW92ZUJ5KDAuMDUsIGNjLnYyKDAsIDQpKSxcbiAgICAgICAgICAgICAgICBjYy5tb3ZlQnkoMC4wNSwgY2MudjIoMCwgLTQpKSxcbiAgICAgICAgICAgICksXG4gICAgICAgICk7XG4gICAgfVxufVxuIl19