
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/Scripts/FlowerEnemy.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '04e04XvKV1D0K4AcygPzEwr', 'FlowerEnemy');
// Scripts/FlowerEnemy.ts

Object.defineProperty(exports, "__esModule", { value: true });
// @ts-nocheck
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var FlowerEnemy = /** @class */ (function (_super) {
    __extends(FlowerEnemy, _super);
    function FlowerEnemy() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.touchSound = null;
        _this.debugLogs = true;
        _this.dead = false;
        return _this;
    }
    FlowerEnemy.prototype.start = function () {
        var _this = this;
        var sprite = this.getComponent(cc.Sprite) || this.node.addComponent(cc.Sprite);
        sprite.sizeMode = cc.Sprite.SizeMode.RAW;
        this.node.runAction(cc.repeatForever(cc.sequence(cc.moveBy(0.45, cc.v2(0, 4)), cc.moveBy(0.45, cc.v2(0, -4)))));
        cc.loader.loadRes('items', cc.SpriteAtlas, function (err, atlas) {
            if (err || !atlas || !cc.isValid(_this.node)) {
                return;
            }
            var frame = atlas.getSpriteFrame('items_48');
            if (frame) {
                sprite.spriteFrame = frame;
                _this.node.width = 16;
                _this.node.height = 16;
            }
        });
    };
    FlowerEnemy.prototype.onBeginContact = function (_contact, _self, other) {
        var _this = this;
        if (this.dead) {
            return;
        }
        var player = other.getComponent('Player')
            || (other.node.parent && other.node.parent.getComponent('Player'));
        if (!player) {
            return;
        }
        var mgrNode = cc.find('Canvas/Main Camera/GameMgr');
        var mgr = mgrNode && mgrNode.getComponent('GameMgr');
        if (!mgr) {
            return;
        }
        var playerRb = player.getComponent(cc.RigidBody) || other.getComponent(cc.RigidBody);
        var getWorldY = function (n) {
            if (n.parent) {
                var wp = n.parent.convertToWorldSpaceAR(cc.v2(n.x, n.y));
                return wp.y;
            }
            return n.y;
        };
        var stomp = getWorldY(player.node) > getWorldY(this.node) + 4;
        var pushDir = player.node.x >= this.node.x ? 1 : -1;
        if (stomp) {
            this.dead = true;
            this.node.stopAllActions();
            if (playerRb) {
                playerRb.linearVelocity = cc.v2(playerRb.linearVelocity.x, 260);
            }
            this.node.runAction(cc.sequence(cc.scaleTo(0.08, 1.1, 0.5), cc.delayTime(0.18), cc.callFunc(function () { _this.node.active = false; })));
            mgr.onEnemyKilled();
            return;
        }
        var shouldLoseLife = typeof player.takeHit === 'function' ? player.takeHit() : true;
        if (playerRb) {
            playerRb.linearVelocity = cc.v2(170 * pushDir, 140);
        }
        if (this.debugLogs) {
            cc.log("[FlowerEnemy] player touched flower -> player.takeHit()=" + shouldLoseLife);
        }
        if (shouldLoseLife) {
            if (this.touchSound) {
                cc.audioEngine.playEffect(this.touchSound, false);
            }
            this.scheduleOnce(function () { mgr.onPlayerDamaged(); }, 0);
        }
    };
    __decorate([
        property({ type: cc.AudioClip })
    ], FlowerEnemy.prototype, "touchSound", void 0);
    __decorate([
        property()
    ], FlowerEnemy.prototype, "debugLogs", void 0);
    FlowerEnemy = __decorate([
        ccclass
    ], FlowerEnemy);
    return FlowerEnemy;
}(cc.Component));
exports.default = FlowerEnemy;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9TY3JpcHRzL0Zsb3dlckVuZW15LnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSxjQUFjO0FBQ1IsSUFBQSxLQUF3QixFQUFFLENBQUMsVUFBVSxFQUFuQyxPQUFPLGFBQUEsRUFBRSxRQUFRLGNBQWtCLENBQUM7QUFHNUM7SUFBeUMsK0JBQVk7SUFBckQ7UUFBQSxxRUEwRkM7UUF4RkcsZ0JBQVUsR0FBaUIsSUFBSSxDQUFDO1FBR2hDLGVBQVMsR0FBWSxJQUFJLENBQUM7UUFFbEIsVUFBSSxHQUFZLEtBQUssQ0FBQzs7SUFtRmxDLENBQUM7SUFqRkcsMkJBQUssR0FBTDtRQUFBLGlCQXNCQztRQXJCRyxJQUFNLE1BQU0sR0FBRyxJQUFJLENBQUMsWUFBWSxDQUFDLEVBQUUsQ0FBQyxNQUFNLENBQUMsSUFBSSxJQUFJLENBQUMsSUFBSSxDQUFDLFlBQVksQ0FBQyxFQUFFLENBQUMsTUFBTSxDQUFDLENBQUM7UUFDakYsTUFBTSxDQUFDLFFBQVEsR0FBRyxFQUFFLENBQUMsTUFBTSxDQUFDLFFBQVEsQ0FBQyxHQUFHLENBQUM7UUFDekMsSUFBSSxDQUFDLElBQUksQ0FBQyxTQUFTLENBQ2YsRUFBRSxDQUFDLGFBQWEsQ0FDWixFQUFFLENBQUMsUUFBUSxDQUNQLEVBQUUsQ0FBQyxNQUFNLENBQUMsSUFBSSxFQUFFLEVBQUUsQ0FBQyxFQUFFLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLEVBQzVCLEVBQUUsQ0FBQyxNQUFNLENBQUMsSUFBSSxFQUFFLEVBQUUsQ0FBQyxFQUFFLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FDaEMsQ0FDSixDQUNKLENBQUM7UUFDRixFQUFFLENBQUMsTUFBTSxDQUFDLE9BQU8sQ0FBQyxPQUFPLEVBQUUsRUFBRSxDQUFDLFdBQVcsRUFBRSxVQUFDLEdBQVUsRUFBRSxLQUFxQjtZQUN6RSxJQUFJLEdBQUcsSUFBSSxDQUFDLEtBQUssSUFBSSxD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QyxDQUFDLENBQUMsQ0FBQyxDQUNuRCxDQUNKLENBQUM7WUFDRixHQUFHLENBQUMsYUFBYSxFQUFFLENBQUM7WUFDcEIsT0FBTztTQUNWO1FBRUQsSUFBTSxjQUFjLEdBQUcsT0FBTyxNQUFNLENBQUMsT0FBTyxLQUFLLFVBQVUsQ0FBQyxDQUFDLENBQUMsTUFBTSxDQUFDLE9BQU8sRUFBRSxDQUFDLENBQUMsQ0FBQyxJQUFJLENBQUM7UUFDdEYsSUFBSSxRQUFRLEVBQUU7WUFDVixRQUFRLENBQUMsY0FBYyxHQUFHLEVBQUUsQ0FBQyxFQUFFLENBQUMsR0FBRyxHQUFHLE9BQU8sRUFBRSxHQUFHLENBQUMsQ0FBQztTQUN2RDtRQUNELElBQUksSUFBSSxDQUFDLFNBQVMsRUFBRTtZQUNoQixFQUFFLENBQUMsR0FBRyxDQUFDLDZEQUEyRCxjQUFnQixDQUFDLENBQUM7U0FDdkY7UUFDRCxJQUFJLGNBQWMsRUFBRTtZQUNoQixJQUFJLElBQUksQ0FBQyxVQUFVLEVBQUU7Z0JBQ2pCLEVBQUUsQ0FBQyxXQUFXLENBQUMsVUFBVSxDQUFDLElBQUksQ0FBQyxVQUFVLEVBQUUsS0FBSyxDQUFDLENBQUM7YUFDckQ7WUFDRCxJQUFJLENBQUMsWUFBWSxDQUFDLGNBQVEsR0FBRyxDQUFDLGVBQWUsRUFBRSxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDO1NBQzFEO0lBQ0wsQ0FBQztJQXZGRDtRQURDLFFBQVEsQ0FBQyxFQUFFLElBQUksRUFBRSxFQUFFLENBQUMsU0FBUyxFQUFFLENBQUM7bURBQ0Q7SUFHaEM7UUFEQyxRQUFRLEVBQUU7a0RBQ2U7SUFMVCxXQUFXO1FBRC9CLE9BQU87T0FDYSxXQUFXLENBMEYvQjtJQUFELGtCQUFDO0NBMUZELEFBMEZDLENBMUZ3QyxFQUFFLENBQUMsU0FBUyxHQTBGcEQ7a0JBMUZvQixXQUFXIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiLy8gQHRzLW5vY2hlY2tcbmNvbnN0IHsgY2NjbGFzcywgcHJvcGVydHkgfSA9IGNjLl9kZWNvcmF0b3I7XG5cbkBjY2NsYXNzXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBGbG93ZXJFbmVteSBleHRlbmRzIGNjLkNvbXBvbmVudCB7XG4gICAgQHByb3BlcnR5KHsgdHlwZTogY2MuQXVkaW9DbGlwIH0pXG4gICAgdG91Y2hTb3VuZDogY2MuQXVkaW9DbGlwID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSgpXG4gICAgZGVidWdMb2dzOiBib29sZWFuID0gdHJ1ZTtcblxuICAgIHByaXZhdGUgZGVhZDogYm9vbGVhbiA9IGZhbHNlO1xuXG4gICAgc3RhcnQoKSB7XG4gICAgICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuZ2V0Q29tcG9uZW50KGNjLlNwcml0ZSkgfHwgdGhpcy5ub2RlLmFkZENvbXBvbmVudChjYy5TcHJpdGUpO1xuICAgICAgICBzcHJpdGUuc2l6ZU1vZGUgPSBjYy5TcHJpdGUuU2l6ZU1vZGUuUkFXO1xuICAgICAgICB0aGlzLm5vZGUucnVuQWN0aW9uKFxuICAgICAgICAgICAgY2MucmVwZWF0Rm9yZXZlcihcbiAgICAgICAgICAgICAgICBjYy5zZXF1ZW5jZShcbiAgICAgICAgICAgICAgICAgICAgY2MubW92ZUJ5KDAuNDUsIGNjLnYyKDAsIDQpKSxcbiAgICAgICAgICAgICAgICAgICAgY2MubW92ZUJ5KDAuNDUsIGNjLnYyKDAsIC00KSksXG4gICAgICAgICAgICAgICAgKSxcbiAgICAgICAgICAgICksXG4gICAgICAgICk7XG4gICAgICAgIGNjLmxvYWRlci5sb2FkUmVzKCdpdGVtcycsIGNjLlNwcml0ZUF0bGFzLCAoZXJyOiBFcnJvciwgYXRsYXM6IGNjLlNwcml0ZUF0bGFzKSA9PiB7XG4gICAgICAgICAgICBpZiAoZXJyIHx8ICFhdGxhcyB8fCAhY2MuaXNWYWxpZCh0aGlzLm5vZGUpKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY29uc3QgZnJhbWUgPSBhdGxhcy5nZXRTcHJpdGVGcmFtZSgnaXRlbXNfNDgnKTtcbiAgICAgICAgICAgIGlmIChmcmFtZSkge1xuICAgICAgICAgICAgICAgIHNwcml0ZS5zcHJpdGVGcmFtZSA9IGZyYW1lO1xuICAgICAgICAgICAgICAgIHRoaXMubm9kZS53aWR0aCA9IDE2O1xuICAgICAgICAgICAgICAgIHRoaXMubm9kZS5oZWlnaHQgPSAxNjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgb25CZWdpbkNvbnRhY3QoX2NvbnRhY3Q6IGNjLlBoeXNpY3NDb250YWN0LCBfc2VsZjogY2MuUGh5c2ljc0NvbGxpZGVyLCBvdGhlcjogY2MuUGh5c2ljc0NvbGxpZGVyKSB7XG4gICAgICAgIGlmICh0aGlzLmRlYWQpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBwbGF5ZXI6IGFueSA9IG90aGVyLmdldENvbXBvbmVudCgnUGxheWVyJylcbiAgICAgICAgICAgIHx8IChvdGhlci5ub2RlLnBhcmVudCAmJiBvdGhlci5ub2RlLnBhcmVudC5nZXRDb21wb25lbnQoJ1BsYXllcicpKTtcbiAgICAgICAgaWYgKCFwbGF5ZXIpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IG1nck5vZGUgPSBjYy5maW5kKCdDYW52YXMvTWFpbiBDYW1lcmEvR2FtZU1ncicpO1xuICAgICAgICBjb25zdCBtZ3I6IGFueSA9IG1nck5vZGUgJiYgbWdyTm9kZS5nZXRDb21wb25lbnQoJ0dhbWVNZ3InKTtcbiAgICAgICAgaWYgKCFtZ3IpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IHBsYXllclJiID0gcGxheWVyLmdldENvbXBvbmVudChjYy5SaWdpZEJvZHkpIHx8IG90aGVyLmdldENvbXBvbmVudChjYy5SaWdpZEJvZHkpO1xuICAgICAgICBjb25zdCBnZXRXb3JsZFkgPSAobjogY2MuTm9kZSk6IG51bWJlciA9PiB7XG4gICAgICAgICAgICBpZiAobi5wYXJlbnQpIHtcbiAgICAgICAgICAgICAgICBjb25zdCB3cCA9IG4ucGFyZW50LmNvbnZlcnRUb1dvcmxkU3BhY2VBUihjYy52MihuLngsIG4ueSkpO1xuICAgICAgICAgICAgICAgIHJldHVybiB3cC55O1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmV0dXJuIG4ueTtcbiAgICAgICAgfTtcbiAgICAgICAgY29uc3Qgc3RvbXAgPSBnZXRXb3JsZFkocGxheWVyLm5vZGUpID4gZ2V0V29ybGRZKHRoaXMubm9kZSkgKyA0O1xuICAgICAgICBjb25zdCBwdXNoRGlyID0gcGxheWVyLm5vZGUueCA+PSB0aGlzLm5vZGUueCA/IDEgOiAtMTtcbiAgICAgICAgaWYgKHN0b21wKSB7XG4gICAgICAgICAgICB0aGlzLmRlYWQgPSB0cnVlO1xuICAgICAgICAgICAgdGhpcy5ub2RlLnN0b3BBbGxBY3Rpb25zKCk7XG4gICAgICAgICAgICBpZiAocGxheWVyUmIpIHtcbiAgICAgICAgICAgICAgICBwbGF5ZXJSYi5saW5lYXJWZWxvY2l0eSA9IGNjLnYyKHBsYXllclJiLmxpbmVhclZlbG9jaXR5LngsIDI2MCk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICB0aGlzLm5vZGUucnVuQWN0aW9uKFxuICAgICAgICAgICAgICAgIGNjLnNlcXVlbmNlKFxuICAgICAgICAgICAgICAgICAgICBjYy5zY2FsZVRvKDAuMDgsIDEuMSwgMC41KSxcbiAgICAgICAgICAgICAgICAgICAgY2MuZGVsYXlUaW1lKDAuMTgpLFxuICAgICAgICAgICAgICAgICAgICBjYy5jYWxsRnVuYygoKSA9PiB7IHRoaXMubm9kZS5hY3RpdmUgPSBmYWxzZTsgfSksXG4gICAgICAgICAgICAgICAgKSxcbiAgICAgICAgICAgICk7XG4gICAgICAgICAgICBtZ3Iub25FbmVteUtpbGxlZCgpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3Qgc2hvdWxkTG9zZUxpZmUgPSB0eXBlb2YgcGxheWVyLnRha2VIaXQgPT09ICdmdW5jdGlvbicgPyBwbGF5ZXIudGFrZUhpdCgpIDogdHJ1ZTtcbiAgICAgICAgaWYgKHBsYXllclJiKSB7XG4gICAgICAgICAgICBwbGF5ZXJSYi5saW5lYXJWZWxvY2l0eSA9IGNjLnYyKDE3MCAqIHB1c2hEaXIsIDE0MCk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHRoaXMuZGVidWdMb2dzKSB7XG4gICAgICAgICAgICBjYy5sb2coYFtGbG93ZXJFbmVteV0gcGxheWVyIHRvdWNoZWQgZmxvd2VyIC0+IHBsYXllci50YWtlSGl0KCk9JHtzaG91bGRMb3NlTGlmZX1gKTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoc2hvdWxkTG9zZUxpZmUpIHtcbiAgICAgICAgICAgIGlmICh0aGlzLnRvdWNoU291bmQpIHtcbiAgICAgICAgICAgICAgICBjYy5hdWRpb0VuZ2luZS5wbGF5RWZmZWN0KHRoaXMudG91Y2hTb3VuZCwgZmFsc2UpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgdGhpcy5zY2hlZHVsZU9uY2UoKCkgPT4geyBtZ3Iub25QbGF5ZXJEYW1hZ2VkKCk7IH0sIDApO1xuICAgICAgICB9XG4gICAgfVxufVxuIl19