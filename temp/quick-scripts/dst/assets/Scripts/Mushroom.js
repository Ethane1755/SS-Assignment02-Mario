
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/Scripts/Mushroom.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9TY3JpcHRzL011c2hyb29tLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSxjQUFjO0FBQ1IsSUFBQSxLQUF3QixFQUFFLENBQUMsVUFBVSxFQUFuQyxPQUFPLGFBQUEsRUFBRSxRQUFRLGNBQWtCLENBQUM7QUFHNUM7SUFBc0MsNEJBQVk7SUFBbEQ7UUFBQSxxRUFpRUM7UUEvREcsZUFBUyxHQUFXLEVBQUUsQ0FBQztRQUd2QixpQkFBVyxHQUFpQixJQUFJLENBQUM7UUFFekIsU0FBRyxHQUFXLENBQUMsQ0FBQztRQUNoQixRQUFFLEdBQWlCLElBQUksQ0FBQzs7SUF5RHBDLENBQUM7SUF2REcsd0JBQUssR0FBTDtRQUFBLGlCQW9CQztRQW5CRyxJQUFJLENBQUMsRUFBRSxHQUFHLElBQUksQ0FBQyxZQUFZLENBQUMsRUFBRSxDQUFDLFNBQVMsQ0FBQyxDQUFDO1FBQzFDLElBQUksQ0FBQyxHQUFHLEdBQUcsSUFBSSxDQUFDLE1BQU0sRUFBRSxHQUFHLEdBQUcsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQztRQUV4QyxpREFBaUQ7UUFDakQsRUFBRSxDQUFDLE1BQU0sQ0FBQyxPQUFPLENBQUMsT0FBTyxFQUFFLEVBQUUsQ0FBQyxXQUFXLEVBQUUsVUFBQyxHQUFVLEVBQUUsS0FBcUI7WUFDekUsSUFBSSxHQUFHLElBQUksQ0FBQyxFQUFFLENBQUMsT0FBTyxDQUFDLEtBQUksQ0FBQyxJQUFJLENBQUM7Z0JBQUUsT0FBTztZQUMxQyxJQUFNLFVBQVUsR0FBRyxLQUFJLENBQUMsWUFBWSxDQUFDLEVBQUUsQ0FBQyxNQUFNLENBQUMsSUFBSSxLQUFJLENBQUMsSUFBSSxDQUFDLFlBQVksQ0FBQyxFQUFFLENBQUMsTUFBTSxDQUFDLENBQUM7WUFDckYsVUFBVSxDQUFDLFFBQVEsR0FBRyxFQUFFLENBQUMsTUFBTSxDQUFDLFFBQVEsQ0FBQyxHQUFHLENBQUM7WUFDN0MsSUFBTSxLQUFLLEdBQUcsS0FBSyxDQUFDLGNBQWMsQ0FBQyxVQUFVLENBQUMsQ0FBQztZQUMvQyxJQUFJLEtBQUssRUFBRTtnQkFDUCxVQUFVLENBQUMsV0FBVyxHQUFHLEtBQUssQ0FBQztnQkFDL0IsS0FBSSxDQUFDLElBQUksQ0FBQyxLQUFLLEdBQUcsRUFBRSxDQUFDO2dCQUNyQixLQUFJLENBQUMsSUFBSSxDQUFDLE1BQU0sR0FBRyxFQUFFLENBQUM7YUFDekI7UUFDTCxDQUFDLENBQUMsQ0FBQztRQUVILElBQUksQ0FBQyxZQUFZLENBQUM7WUFDZCxJQUFJLEVBQUUsQ0FBQyxPQUFPLENBQUMsS0FBSSxDQUFDLElBQUksQ0FBQztnQkFBRSxLQUFJLENBQUMsSUFBSSxDQUFDLE9BQU8sRUFBRSxDQUFDO1FBQ25ELENBQUMsRUFBRSxFQUFFLENBQUMsQ0FBQztJQUNYLENBQUM7SUFFRCx5QkFBTSxHQUFOO1FBQ0ksSUFBSSxDQUFDLElBQUksQ0FBQyxFQUFFO1lBQUUsT0FBTztRQUNyQixJQUFJLENBQUMsRUFBRSxDQUFDLGNBQWMsR0FBRyxFQUFFLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQyxTQUFTLEdBQUcsSUFBSSxDQUFDLEdBQUcsRUFBRSxJQUFJLENBQUMsRUFBRSxDQUFDLGNBQWMsQ0FBQyxDQUFDLENBQUMsQ0FBQztJQUN4RixDQUFDO0lBRUQsaUNBQWMsR0FBZCxVQUFlLE9BQTBCLEVBQUUsWUFBZ0MsRUFBRSxhQUFpQztRQUMxRywyREFBMkQ7UUFDM0QsSUFBTSxVQUFVLEdBQVEsYUFBYSxDQUFDLFlBQVksQ0FBQyxRQUFRLENBQUM7ZUFDckQsQ0FBQyxhQUFhLENBQUMsSUFBSSxDQUFDLE1BQU0sSUFBSSxhQUFhLENBQUMsSUFBSSxDQUFDLE1BQU0sQ0FBQyxZQUFZLENBQUMsUUFBUSxDQUFDLENBQUMsQ0FBQztRQUN2RixJQUFJLFVBQVUsRUFBRTtZQUNaLElBQUksSUFBSSxDQUFDLFdBQVcsRUFBRTtnQkFDbEIsRUFBRSxDQUFDLFdBQVcsQ0FBQyxVQUFVLENBQUMsSUFBSSxDQUFDLFdBQVcsRUFBRSxLQUFLLENBQUMsQ0FBQzthQUN0RDtZQUNELElBQU0sT0FBTyxHQUFHLEVBQUUsQ0FBQyxJQUFJLENBQUMsNEJBQTRCLENBQUMsQ0FBQztZQUN0RCxJQUFNLEdBQUcsR0FBUSxPQUFPLElBQUksT0FBTyxDQUFDLFlBQVksQ0FBQyxTQUFTLENBQUMsQ0FBQztZQUM1RCxJQUFJLEdBQUcsSUFBSSxPQUFPLEdBQUcsQ0FBQyxtQkFBbUIsS0FBSyxVQUFVLEVBQUU7Z0JBQ3RELEdBQUcsQ0FBQyxtQkFBbUIsRUFBRSxDQUFDO2FBQzdCO1lBQ0QsSUFBSSxPQUFPLFVBQVUsQ0FBQyxpQkFBaUIsS0FBSyxVQUFVLEVBQUU7Z0JBQ3BELFVBQVUsQ0FBQyxpQkFBaUIsRUFBRSxDQUFDO2FBQ2xDO2lCQUFNLElBQUksT0FBTyxVQUFVLENBQUMsaUJBQWlCLEtBQUssVUFBVSxFQUFFO2dCQUMzRCxVQUFVLENBQUMsaUJBQWlCLENBQUMsR0FBRyxFQUFFLENBQUMsQ0FBQyxDQUFDO2FBQ3hDO1lBQ0QsSUFBSSxDQUFDLElBQUksQ0FBQyxPQUFPLEVBQUUsQ0FBQztZQUNwQixPQUFPO1NBQ1Y7UUFFRCx1Q0FBdUM7UUFDdkMsSUFBTSxNQUFNLEdBQUcsT0FBTyxDQUFDLGdCQUFnQixFQUFFLENBQUMsTUFBTSxDQUFDO1FBQ2pELElBQUksSUFBSSxDQUFDLEdBQUcsQ0FBQyxNQUFNLENBQUMsQ0FBQyxDQUFDLEdBQUcsR0FBRyxFQUFFO1lBQzFCLElBQUksQ0FBQyxHQUFHLElBQUksQ0FBQyxDQUFDLENBQUM7U0FDbEI7SUFDTCxDQUFDO0lBOUREO1FBREMsUUFBUSxFQUFFOytDQUNZO0lBR3ZCO1FBREMsUUFBUSxDQUFDLEVBQUUsSUFBSSxFQUFFLEVBQUUsQ0FBQyxTQUFTLEVBQUUsQ0FBQztpREFDQTtJQUxoQixRQUFRO1FBRDVCLE9BQU87T0FDYSxRQUFRLENBaUU1QjtJQUFELGVBQUM7Q0FqRUQsQUFpRUMsQ0FqRXFDLEVBQUUsQ0FBQyxTQUFTLEdBaUVqRDtrQkFqRW9CLFFBQVEiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyIvLyBAdHMtbm9jaGVja1xuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIE11c2hyb29tIGV4dGVuZHMgY2MuQ29tcG9uZW50IHtcbiAgICBAcHJvcGVydHkoKVxuICAgIG1vdmVTcGVlZDogbnVtYmVyID0gNDU7XG5cbiAgICBAcHJvcGVydHkoeyB0eXBlOiBjYy5BdWRpb0NsaXAgfSlcbiAgICBwaWNrdXBTb3VuZDogY2MuQXVkaW9DbGlwID0gbnVsbDtcblxuICAgIHByaXZhdGUgZGlyOiBudW1iZXIgPSAxO1xuICAgIHByaXZhdGUgcmI6IGNjLlJpZ2lkQm9keSA9IG51bGw7XG5cbiAgICBzdGFydCgpIHtcbiAgICAgICAgdGhpcy5yYiA9IHRoaXMuZ2V0Q29tcG9uZW50KGNjLlJpZ2lkQm9keSk7XG4gICAgICAgIHRoaXMuZGlyID0gTWF0aC5yYW5kb20oKSA+IDAuNSA/IDEgOiAtMTtcblxuICAgICAgICAvLyBMb2FkIGl0ZW1zIGF0bGFzIGFuZCBzZXQgbXVzaHJvb20gc3ByaXRlIGZyYW1lXG4gICAgICAgIGNjLmxvYWRlci5sb2FkUmVzKCdpdGVtcycsIGNjLlNwcml0ZUF0bGFzLCAoZXJyOiBFcnJvciwgYXRsYXM6IGNjLlNwcml0ZUF0bGFzKSA9PiB7XG4gICAgICAgICAgICBpZiAoZXJyIHx8ICFjYy5pc1ZhbGlkKHRoaXMubm9kZSkpIHJldHVybjtcbiAgICAgICAgICAgIGNvbnN0IHNwcml0ZUNvbXAgPSB0aGlzLmdldENvbXBvbmVudChjYy5TcHJpdGUpIHx8IHRoaXMubm9kZS5hZGRDb21wb25lbnQoY2MuU3ByaXRlKTtcbiAgICAgICAgICAgIHNwcml0ZUNvbXAuc2l6ZU1vZGUgPSBjYy5TcHJpdGUuU2l6ZU1vZGUuUkFXO1xuICAgICAgICAgICAgY29uc3QgZnJhbWUgPSBhdGxhcy5nZXRTcHJpdGVGcmFtZSgnaXRlbXNfNDYnKTtcbiAgICAgICAgICAgIGlmIChmcmFtZSkge1xuICAgICAgICAgICAgICAgIHNwcml0ZUNvbXAuc3ByaXRlRnJhbWUgPSBmcmFtZTtcbiAgICAgICAgICAgICAgICB0aGlzLm5vZGUud2lkdGggPSAxNjtcbiAgICAgICAgICAgICAgICB0aGlzLm5vZGUuaGVpZ2h0ID0gMTY7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuXG4gICAgICAgIHRoaXMuc2NoZWR1bGVPbmNlKCgpID0+IHtcbiAgICAgICAgICAgIGlmIChjYy5pc1ZhbGlkKHRoaXMubm9kZSkpIHRoaXMubm9kZS5kZXN0cm95KCk7XG4gICAgICAgIH0sIDEyKTtcbiAgICB9XG5cbiAgICB1cGRhdGUoKSB7XG4gICAgICAgIGlmICghdGhpcy5yYikgcmV0dXJuO1xuICAgICAgICB0aGlzLnJiLmxpbmVhclZlbG9jaXR5ID0gY2MudjIodGhpcy5tb3ZlU3BlZWQgKiB0aGlzLmRpciwgdGhpcy5yYi5saW5lYXJWZWxvY2l0eS55KTtcbiAgICB9XG5cbiAgICBvbkJlZ2luQ29udGFjdChjb250YWN0OiBjYy5QaHlzaWNzQ29udGFjdCwgc2VsZkNvbGxpZGVyOiBjYy5QaHlzaWNzQ29sbGlkZXIsIG90aGVyQ29sbGlkZXI6IGNjLlBoeXNpY3NDb2xsaWRlcikge1xuICAgICAgICAvLyBVc2Ugc3RyaW5nLWJhc2VkIGxvb2t1cCB0byBhdm9pZCBhIGNpcmN1bGFyIGltcG9ydCBjaGFpblxuICAgICAgICBjb25zdCBwbGF5ZXJDb21wOiBhbnkgPSBvdGhlckNvbGxpZGVyLmdldENvbXBvbmVudCgnUGxheWVyJylcbiAgICAgICAgICAgIHx8IChvdGhlckNvbGxpZGVyLm5vZGUucGFyZW50ICYmIG90aGVyQ29sbGlkZXIubm9kZS5wYXJlbnQuZ2V0Q29tcG9uZW50KCdQbGF5ZXInKSk7XG4gICAgICAgIGlmIChwbGF5ZXJDb21wKSB7XG4gICAgICAgICAgICBpZiAodGhpcy5waWNrdXBTb3VuZCkge1xuICAgICAgICAgICAgICAgIGNjLmF1ZGlvRW5naW5lLnBsYXlFZmZlY3QodGhpcy5waWNrdXBTb3VuZCwgZmFsc2UpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY29uc3QgbWdyTm9kZSA9IGNjLmZpbmQoJ0NhbnZhcy9NYWluIENhbWVyYS9HYW1lTWdyJyk7XG4gICAgICAgICAgICBjb25zdCBtZ3I6IGFueSA9IG1nck5vZGUgJiYgbWdyTm9kZS5nZXRDb21wb25lbnQoJ0dhbWVNZ3InKTtcbiAgICAgICAgICAgIGlmIChtZ3IgJiYgdHlwZW9mIG1nci5vbk11c2hyb29tQ29sbGVjdGVkID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgICAgICAgICAgbWdyLm9uTXVzaHJvb21Db2xsZWN0ZWQoKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmICh0eXBlb2YgcGxheWVyQ29tcC5hcHBseU11c2hyb29tQnVmZiA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICAgICAgICAgIHBsYXllckNvbXAuYXBwbHlNdXNocm9vbUJ1ZmYoKTtcbiAgICAgICAgICAgIH0gZWxzZSBpZiAodHlwZW9mIHBsYXllckNvbXAuYXBwbHlUZW1wU2l6ZUJ1ZmYgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgICAgICAgICBwbGF5ZXJDb21wLmFwcGx5VGVtcFNpemVCdWZmKDEuNSwgNSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICB0aGlzLm5vZGUuZGVzdHJveSgpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gQm91bmNlIG9mZiBhbnkgaG9yaXpvbnRhbCB3YWxsL3NvbGlkXG4gICAgICAgIGNvbnN0IG5vcm1hbCA9IGNvbnRhY3QuZ2V0V29ybGRNYW5pZm9sZCgpLm5vcm1hbDtcbiAgICAgICAgaWYgKE1hdGguYWJzKG5vcm1hbC54KSA+IDAuNSkge1xuICAgICAgICAgICAgdGhpcy5kaXIgKj0gLTE7XG4gICAgICAgIH1cbiAgICB9XG59XG4iXX0=