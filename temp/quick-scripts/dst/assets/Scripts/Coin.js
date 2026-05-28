
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/Scripts/Coin.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'dac27mgdjtKZ5RNKk3qXK3b', 'Coin');
// Scripts/Coin.ts

Object.defineProperty(exports, "__esModule", { value: true });
var ccclass = cc._decorator.ccclass;
var Coin = /** @class */ (function (_super) {
    __extends(Coin, _super);
    function Coin() {
        return _super !== null && _super.apply(this, arguments) || this;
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
        var mgrNode = cc.find('Canvas/Main Camera/GameMgr');
        if (mgrNode) {
            mgrNode.getComponent('GameMgr').onCoinCollected();
        }
        this.node.destroy();
    };
    Coin = __decorate([
        ccclass
    ], Coin);
    return Coin;
}(cc.Component));
exports.default = Coin;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9TY3JpcHRzL0NvaW4udHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7OztBQUFRLElBQUEsT0FBTyxHQUFLLEVBQUUsQ0FBQyxVQUFVLFFBQWxCLENBQW1CO0FBR2xDO0lBQWtDLHdCQUFZO0lBQTlDOztJQW9DQSxDQUFDO0lBbENHLG9CQUFLLEdBQUw7UUFBQSxpQkFrQkM7UUFqQkcsSUFBTSxFQUFFLEdBQUcsSUFBSSxDQUFDLFlBQVksQ0FBQyxFQUFFLENBQUMsU0FBUyxDQUFDLENBQUM7UUFDM0MsSUFBSSxFQUFFLEVBQUU7WUFDSixFQUFFLENBQUMsc0JBQXNCLEdBQUcsSUFBSSxDQUFDO1NBQ3BDO1FBRUQsRUFBRSxDQUFDLE1BQU0sQ0FBQyxPQUFPLENBQUMsT0FBTyxFQUFFLEVBQUUsQ0FBQyxXQUFXLEVBQUUsVUFBQyxHQUFVLEVBQUUsS0FBcUI7WUFDekUsSUFBSSxHQUFHLElBQUksQ0FBQyxLQUFLLEVBQUU7Z0JBQ2YsRUFBRSxDQUFDLElBQUksQ0FBQyxnQ0FBZ0MsRUFBRSxHQUFHLENBQUMsQ0FBQztnQkFDL0MsT0FBTzthQUNWO1lBQ0QsSUFBTSxFQUFFLEdBQUcsS0FBSSxDQUFDLElBQUksQ0FBQyxZQUFZLENBQUMsRUFBRSxDQUFDLE1BQU0sQ0FBQyxJQUFJLEtBQUksQ0FBQyxJQUFJLENBQUMsWUFBWSxDQUFDLEVBQUUsQ0FBQyxNQUFNLENBQUMsQ0FBQztZQUNsRixFQUFFLENBQUMsUUFBUSxHQUFHLEVBQUUsQ0FBQyxNQUFNLENBQUMsUUFBUSxDQUFDLEdBQUcsQ0FBQztZQUNyQyxJQUFNLEtBQUssR0FBRyxLQUFLLENBQUMsY0FBYyxDQUFDLFNBQVMsQ0FBQyxDQUFDO1lBQzlDLElBQUksS0FBSyxFQUFFO2dCQUNQLEVBQUUsQ0FBQyxXQUFXLEdBQUcsS0FBSyxDQUFDO2FBQzFCO1FBQ0wsQ0FBQyxDQUFDLENBQUM7SUFDUCxDQUFDO0lBRUQsNkJBQWMsR0FBZCxVQUNJLFFBQTJCLEVBQzNCLEtBQXlCLEVBQ3pCLEtBQXlCO1FBRXpCLElBQUksQ0FBQyxLQUFLLENBQUMsSUFBSSxDQUFDLFlBQVksQ0FBQyxRQUFRLENBQUMsRUFBRTtZQUNwQyxPQUFPO1NBQ1Y7UUFDRCxJQUFNLE9BQU8sR0FBRyxFQUFFLENBQUMsSUFBSSxDQUFDLDRCQUE0QixDQUFDLENBQUM7UUFDdEQsSUFBSSxPQUFPLEVBQUU7WUFDUixPQUFPLENBQUMsWUFBWSxDQUFDLFNBQVMsQ0FBUyxDQUFDLGVBQWUsRUFBRSxDQUFDO1NBQzlEO1FBQ0QsSUFBSSxDQUFDLElBQUksQ0FBQyxPQUFPLEVBQUUsQ0FBQztJQUN4QixDQUFDO0lBbkNnQixJQUFJO1FBRHhCLE9BQU87T0FDYSxJQUFJLENBb0N4QjtJQUFELFdBQUM7Q0FwQ0QsQUFvQ0MsQ0FwQ2lDLEVBQUUsQ0FBQyxTQUFTLEdBb0M3QztrQkFwQ29CLElBQUkiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJjb25zdCB7IGNjY2xhc3MgfSA9IGNjLl9kZWNvcmF0b3I7XG5cbkBjY2NsYXNzXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBDb2luIGV4dGVuZHMgY2MuQ29tcG9uZW50IHtcblxuICAgIHN0YXJ0KCkge1xuICAgICAgICBjb25zdCByYiA9IHRoaXMuZ2V0Q29tcG9uZW50KGNjLlJpZ2lkQm9keSk7XG4gICAgICAgIGlmIChyYikge1xuICAgICAgICAgICAgcmIuZW5hYmxlZENvbnRhY3RMaXN0ZW5lciA9IHRydWU7XG4gICAgICAgIH1cblxuICAgICAgICBjYy5sb2FkZXIubG9hZFJlcygnaXRlbXMnLCBjYy5TcHJpdGVBdGxhcywgKGVycjogRXJyb3IsIGF0bGFzOiBjYy5TcHJpdGVBdGxhcykgPT4ge1xuICAgICAgICAgICAgaWYgKGVyciB8fCAhYXRsYXMpIHtcbiAgICAgICAgICAgICAgICBjYy53YXJuKCdbQ29pbl0gaXRlbXMgYXRsYXMgbm90IGxvYWRlZDonLCBlcnIpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNvbnN0IHNwID0gdGhpcy5ub2RlLmdldENvbXBvbmVudChjYy5TcHJpdGUpIHx8IHRoaXMubm9kZS5hZGRDb21wb25lbnQoY2MuU3ByaXRlKTtcbiAgICAgICAgICAgIHNwLnNpemVNb2RlID0gY2MuU3ByaXRlLlNpemVNb2RlLlJBVztcbiAgICAgICAgICAgIGNvbnN0IGZyYW1lID0gYXRsYXMuZ2V0U3ByaXRlRnJhbWUoJ2l0ZW1zXzEnKTtcbiAgICAgICAgICAgIGlmIChmcmFtZSkge1xuICAgICAgICAgICAgICAgIHNwLnNwcml0ZUZyYW1lID0gZnJhbWU7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIG9uQmVnaW5Db250YWN0KFxuICAgICAgICBfY29udGFjdDogY2MuUGh5c2ljc0NvbnRhY3QsXG4gICAgICAgIF9zZWxmOiBjYy5QaHlzaWNzQ29sbGlkZXIsXG4gICAgICAgIG90aGVyOiBjYy5QaHlzaWNzQ29sbGlkZXIsXG4gICAgKSB7XG4gICAgICAgIGlmICghb3RoZXIubm9kZS5nZXRDb21wb25lbnQoJ1BsYXllcicpKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgbWdyTm9kZSA9IGNjLmZpbmQoJ0NhbnZhcy9NYWluIENhbWVyYS9HYW1lTWdyJyk7XG4gICAgICAgIGlmIChtZ3JOb2RlKSB7XG4gICAgICAgICAgICAobWdyTm9kZS5nZXRDb21wb25lbnQoJ0dhbWVNZ3InKSBhcyBhbnkpLm9uQ29pbkNvbGxlY3RlZCgpO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMubm9kZS5kZXN0cm95KCk7XG4gICAgfVxufVxuIl19