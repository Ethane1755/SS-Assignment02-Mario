
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/Scripts/Platform.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'a3e6dBne/JI4rscTjPZ8hyF', 'Platform');
// Scripts/Platform.ts

Object.defineProperty(exports, "__esModule", { value: true });
var Player_1 = require("./Player");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var Platform = /** @class */ (function (_super) {
    __extends(Platform, _super);
    function Platform() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.isTouched = false;
        _this.anim = null;
        _this.moveSpeed = 50;
        _this.camera = null;
        return _this;
    }
    Platform.prototype.start = function () {
        this.anim = this.getComponent(cc.Animation);
        this.camera = cc.find('Canvas/Main Camera');
        if (this.node.name == "Conveyor") {
            var sx = Math.abs(this.node.scaleX || 1);
            this.node.scaleX = (Math.random() >= 0.5) ? sx : -sx;
            this.moveSpeed *= this.node.scaleX;
        }
        else if (this.node.name == "Normal") {
            var canMove = (Math.random() > 0.8) ? true : false;
            if (canMove) {
                var moveDir = (Math.random() > 0.5) ? "v" : "h";
                var delayTime = Math.random() * 2;
                this.platformMove(moveDir, delayTime);
            }
        }
    };
    Platform.prototype.update = function (dt) {
        if (this.camera.x - this.node.x >= 300)
            this.platformDestroy();
    };
    Platform.prototype.playAnim = function () {
        if (this.anim)
            this.anim.play();
    };
    Platform.prototype.platformDestroy = function () {
        this.node.destroy();
    };
    Platform.prototype.platformMove = function (moveDir, delayTime) {
        var _this = this;
        var easeRate = 2;
        var delta = (moveDir === "v") ? cc.v2(0, 50) : cc.v2(50, 0);
        var move1 = cc.moveBy(2, delta).easing(cc.easeInOut(easeRate));
        var move2 = cc.moveBy(2, delta.neg()).easing(cc.easeInOut(easeRate));
        var action = cc.repeatForever(cc.sequence(move1, move2));
        this.scheduleOnce(function () {
            if (cc.isValid(_this.node)) {
                _this.node.runAction(action);
            }
        }, delayTime);
    };
    Platform.prototype.onBeginContact = function (contact, selfCollider, otherCollider) {
        if (otherCollider.node.name !== "player")
            return;
        this.isTouched = true;
    };
    Platform.prototype.onEndContact = function (contact, selfCollider, otherCollider) {
        if (otherCollider.node.name !== "player")
            return;
        this.isTouched = false;
        if (this.node.name === "Conveyor") {
            var player = otherCollider.getComponent(Player_1.default);
            if (player)
                player.setConveyorFactor(1);
            var rb = otherCollider.getComponent(cc.RigidBody);
            if (rb)
                rb.linearVelocity = cc.v2(0, rb.linearVelocity.y);
        }
    };
    Platform.prototype.onPreSolve = function (contact, selfCollider, otherCollider) {
        if (otherCollider.node.name !== "player")
            return;
        if (this.node.name === "Conveyor") {
            var player = otherCollider.getComponent(Player_1.default);
            if (player)
                player.setConveyorFactor(this.moveSpeed > 0 ? 1.35 : 0.65);
            var rb = otherCollider.getComponent(cc.RigidBody);
            if (rb)
                rb.linearVelocity = cc.v2(0, rb.linearVelocity.y);
        }
    };
    Platform = __decorate([
        ccclass
    ], Platform);
    return Platform;
}(cc.Component));
exports.default = Platform;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9TY3JpcHRzL1BsYXRmb3JtLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSxtQ0FBOEI7QUFFeEIsSUFBQSxLQUF3QixFQUFFLENBQUMsVUFBVSxFQUFuQyxPQUFPLGFBQUEsRUFBRSxRQUFRLGNBQWtCLENBQUM7QUFHNUM7SUFBc0MsNEJBQVk7SUFBbEQ7UUFBQSxxRUErRkM7UUE3RmEsZUFBUyxHQUFZLEtBQUssQ0FBQztRQUU3QixVQUFJLEdBQWlCLElBQUksQ0FBQztRQUUxQixlQUFTLEdBQVcsRUFBRSxDQUFDO1FBRXZCLFlBQU0sR0FBWSxJQUFJLENBQUM7O0lBdUZuQyxDQUFDO0lBckZHLHdCQUFLLEdBQUw7UUFDSSxJQUFJLENBQUMsSUFBSSxHQUFHLElBQUksQ0FBQyxZQUFZLENBQUMsRUFBRSxDQUFDLFNBQVMsQ0FBQyxDQUFDO1FBRTVDLElBQUksQ0FBQyxNQUFNLEdBQUcsRUFBRSxDQUFDLElBQUksQ0FBQyxvQkFBb0IsQ0FBQyxDQUFDO1FBRTVDLElBQUksSUFBSSxDQUFDLElBQUksQ0FBQyxJQUFJLElBQUksVUFBVSxFQUFFO1lBQzlCLElBQU0sRUFBRSxHQUFHLElBQUksQ0FBQyxHQUFHLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxNQUFNLElBQUksQ0FBQyxDQUFDLENBQUM7WUFDM0MsSUFBSSxDQUFDLElBQUksQ0FBQyxNQUFNLEdBQUcsQ0FBQyxJQUFJLENBQUMsTUFBTSxFQUFFLElBQUksR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUM7WUFDckQsSUFBSSxDQUFDLFNBQVMsSUFBSSxJQUFJLENBQUMsSUFBSSxDQUFDLE1BQU0sQ0FBQztTQUN0QzthQUNJLElBQUcsSUFBSSxDQUFDLElBQUksQ0FBQyxJQUFJLElBQUksUUFBUSxFQUNsQztZQUNJLElBQUksT0FBTyxHQUFHLENBQUMsSUFBSSxDQUFDLE1BQU0sRUFBRSxHQUFHLEdBQUcsQ0FBQyxDQUFDLENBQUMsQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLEtBQUssQ0FBQztZQUNuRCxJQUFHLE9BQU8sRUFDVjtnQkFDSSxJQUFJLE9BQU8sR0FBRyxDQUFDLElBQUksQ0FBQyxNQUFNLEVBQUUsR0FBRyxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxHQUFHLENBQUM7Z0JBQ2hELElBQUksU0FBUyxHQUFHLElBQUksQ0FBQyxNQUFNLEVBQUUsR0FBRyxDQUFDLENBQUM7Z0JBQ2xDLElBQUksQ0FBQyxZQUFZLENBQUMsT0FBTyxFQUFFLFNBQVMsQ0FBQyxDQUFDO2FBQ3pDO1NBQ0o7SUFDTCxDQUFDO0lBRUQseUJBQU0sR0FBTixVQUFPLEVBQUU7UUFFTCxJQUFHLElBQUksQ0FBQyxNQUFNLENBQUMsQ0FBQyxHQUFHLElBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQyxJQUFJLEdBQUc7WUFDakMsSUFBSSxDQUFDLGVBQWUsRUFBRSxDQUFDO0lBQy9CLENBQUM7SUFFRCwyQkFBUSxHQUFSO1FBQ0ksSUFBRyxJQUFJLENBQUMsSUFBSTtZQUNSLElBQUksQ0FBQyxJQUFJLENBQUMsSUFBSSxFQUFFLENBQUM7SUFDekIsQ0FBQztJQUVELGtDQUFlLEdBQWY7UUFFSSxJQUFJLENBQUMsSUFBSSxDQUFDLE9BQU8sRUFBRSxDQUFDO0lBQ3hCLENBQUM7SUFFRCwrQkFBWSxHQUFaLFVBQWEsT0FBZSxFQUFFLFNBQWlCO1FBQS9DLGlCQWVDO1FBYkcsSUFBSSxRQUFRLEdBQVcsQ0FBQyxDQUFDO1FBQ3pCLElBQU0sS0FBSyxHQUFHLENBQUMsT0FBTyxLQUFLLEdBQUcsQ0FBQyxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLENBQUMsRUFBRSxFQUFFLENBQUMsQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxFQUFFLEVBQUUsQ0FBQyxDQUFDLENBQUM7UUFFOUQsSUFBTSxLQUFLLEdBQUcsRUFBRSxDQUFDLE1BQU0sQ0FBQyxDQUFDLEVBQUUsS0FBSyxDQUFDLENBQUMsTUFBTSxDQUFDLEVBQUUsQ0FBQyxTQUFTLENBQUMsUUFBUSxDQUFDLENBQUMsQ0FBQztRQUNqRSxJQUFNLEtBQUssR0FBRyxFQUFFLENBQUMsTUFBTSxDQUFDLENBQUMsRUFBRSxLQUFLLENBQUMsR0FBRyxFQUFFLENBQUMsQ0FBQyxNQUFNLENBQUMsRUFBRSxDQUFDLFNBQVMsQ0FBQyxRQUFRLENBQUMsQ0FBQyxDQUFDO1FBRXZFLElBQU0sTUFBTSxHQUFHLEVBQUUsQ0FBQyxhQUFhLENBQUMsRUFBRSxDQUFDLFFBQVEsQ0FBQyxLQUFLLEVBQUUsS0FBSyxDQUFDLENBQUMsQ0FBQztRQUUzRCxJQUFJLENBQUMsWUFBWSxDQUFDO1lBQ2QsSUFBSSxFQUFFLENBQUMsT0FBTyxDQUFDLEtBQUksQ0FBQyxJQUFJLENBQUMsRUFBRTtnQkFDdkIsS0FBSSxDQUFDLElBQUksQ0FBQyxTQUFTLENBQUMsTUFBTSxDQUFDLENBQUM7YUFDL0I7UUFDTCxDQUFDLEVBQUUsU0FBUyxDQUFDLENBQUM7SUFDbEIsQ0FBQztJQUVILGlDQUFjLEdBQWQsVUFBZSxPQUEwQixFQUFFLFlBQWdDLEVBQUUsYUFBaUM7UUFDNUcsSUFBSSxhQUFhLENBQUMsSUFBSSxDQUFDLElBQUksS0FBSyxRQUFRO1lBQUUsT0FBTztRQUNqRCxJQUFJLENBQUMsU0FBUyxHQUFHLElBQUksQ0FBQztJQUMxQixDQUFDO0lBRUQsK0JBQVksR0FBWixVQUFhLE9BQTBCLEVBQUUsWUFBZ0MsRUFBRSxhQUFpQztRQUN4RyxJQUFJLGFBQWEsQ0FBQyxJQUFJLENBQUMsSUFBSSxLQUFLLFFBQVE7WUFBRSxPQUFPO1FBQ2pELElBQUksQ0FBQyxTQUFTLEdBQUcsS0FBSyxDQUFDO1FBRXZCLElBQUksSUFBSSxDQUFDLElBQUksQ0FBQyxJQUFJLEtBQUssVUFBVSxFQUFFO1lBQy9CLElBQU0sTUFBTSxHQUFHLGFBQWEsQ0FBQyxZQUFZLENBQUMsZ0JBQU0sQ0FBQyxDQUFDO1lBQ2xELElBQUksTUFBTTtnQkFBRSxNQUFNLENBQUMsaUJBQWlCLENBQUMsQ0FBQyxDQUFDLENBQUM7WUFFeEMsSUFBTSxFQUFFLEdBQUcsYUFBYSxDQUFDLFlBQVksQ0FBQyxFQUFFLENBQUMsU0FBUyxDQUFDLENBQUM7WUFDcEQsSUFBSSxFQUFFO2dCQUFFLEVBQUUsQ0FBQyxjQUFjLEdBQUcsRUFBRSxDQUFDLEVBQUUsQ0FBQyxDQUFDLEVBQUUsRUFBRSxDQUFDLGNBQWMsQ0FBQyxDQUFDLENBQUMsQ0FBQztTQUM3RDtJQUNMLENBQUM7SUFFRCw2QkFBVSxHQUFWLFVBQVcsT0FBMEIsRUFBRSxZQUFnQyxFQUFFLGFBQWlDO1FBQ3RHLElBQUksYUFBYSxDQUFDLElBQUksQ0FBQyxJQUFJLEtBQUssUUFBUTtZQUFFLE9BQU87UUFFakQsSUFBSSxJQUFJLENBQUMsSUFBSSxDQUFDLElBQUksS0FBSyxVQUFVLEVBQUU7WUFDL0IsSUFBTSxNQUFNLEdBQUcsYUFBYSxDQUFDLFlBQVksQ0FBQyxnQkFBTSxDQUFDLENBQUM7WUFDbEQsSUFBSSxNQUFNO2dCQUFFLE1BQU0sQ0FBQyxpQkFBaUIsQ0FBQyxJQUFJLENBQUMsU0FBUyxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQyxJQUFJLENBQUMsQ0FBQztZQUV2RSxJQUFNLEVBQUUsR0FBRyxhQUFhLENBQUMsWUFBWSxDQUFDLEVBQUUsQ0FBQyxTQUFTLENBQUMsQ0FBQztZQUNwRCxJQUFJLEVBQUU7Z0JBQUUsRUFBRSxDQUFDLGNBQWMsR0FBRyxFQUFFLENBQUMsRUFBRSxDQUFDLENBQUMsRUFBRSxFQUFFLENBQUMsY0FBYyxDQUFDLENBQUMsQ0FBQyxDQUFDO1NBQzdEO0lBQ0wsQ0FBQztJQTdGb0IsUUFBUTtRQUQ1QixPQUFPO09BQ2EsUUFBUSxDQStGNUI7SUFBRCxlQUFDO0NBL0ZELEFBK0ZDLENBL0ZxQyxFQUFFLENBQUMsU0FBUyxHQStGakQ7a0JBL0ZvQixRQUFRIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IFBsYXllciBmcm9tIFwiLi9QbGF5ZXJcIjtcclxuXHJcbmNvbnN0IHsgY2NjbGFzcywgcHJvcGVydHkgfSA9IGNjLl9kZWNvcmF0b3I7XHJcblxyXG5AY2NjbGFzc1xyXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBQbGF0Zm9ybSBleHRlbmRzIGNjLkNvbXBvbmVudCB7XHJcblxyXG4gICAgcHJvdGVjdGVkIGlzVG91Y2hlZDogYm9vbGVhbiA9IGZhbHNlO1xyXG5cclxuICAgIHByaXZhdGUgYW5pbTogY2MuQW5pbWF0aW9uID0gbnVsbDtcclxuXHJcbiAgICBwcml2YXRlIG1vdmVTcGVlZDogbnVtYmVyID0gNTA7XHJcblxyXG4gICAgcHJpdmF0ZSBjYW1lcmE6IGNjLk5vZGUgPSBudWxsO1xyXG5cclxuICAgIHN0YXJ0KCkge1xyXG4gICAgICAgIHRoaXMuYW5pbSA9IHRoaXMuZ2V0Q29tcG9uZW50KGNjLkFuaW1hdGlvbik7XHJcblxyXG4gICAgICAgIHRoaXMuY2FtZXJhID0gY2MuZmluZCgnQ2FudmFzL01haW4gQ2FtZXJhJyk7XHJcblxyXG4gICAgICAgIGlmICh0aGlzLm5vZGUubmFtZSA9PSBcIkNvbnZleW9yXCIpIHtcclxuICAgICAgICAgICAgY29uc3Qgc3ggPSBNYXRoLmFicyh0aGlzLm5vZGUuc2NhbGVYIHx8IDEpO1xyXG4gICAgICAgICAgICB0aGlzLm5vZGUuc2NhbGVYID0gKE1hdGgucmFuZG9tKCkgPj0gMC41KSA/IHN4IDogLXN4O1xyXG4gICAgICAgICAgICB0aGlzLm1vdmVTcGVlZCAqPSB0aGlzLm5vZGUuc2NhbGVYO1xyXG4gICAgICAgIH1cclxuICAgICAgICBlbHNlIGlmKHRoaXMubm9kZS5uYW1lID09IFwiTm9ybWFsXCIpXHJcbiAgICAgICAge1xyXG4gICAgICAgICAgICBsZXQgY2FuTW92ZSA9IChNYXRoLnJhbmRvbSgpID4gMC44KSA/IHRydWUgOiBmYWxzZTtcclxuICAgICAgICAgICAgaWYoY2FuTW92ZSlcclxuICAgICAgICAgICAge1xyXG4gICAgICAgICAgICAgICAgbGV0IG1vdmVEaXIgPSAoTWF0aC5yYW5kb20oKSA+IDAuNSkgPyBcInZcIiA6IFwiaFwiO1xyXG4gICAgICAgICAgICAgICAgbGV0IGRlbGF5VGltZSA9IE1hdGgucmFuZG9tKCkgKiAyO1xyXG4gICAgICAgICAgICAgICAgdGhpcy5wbGF0Zm9ybU1vdmUobW92ZURpciwgZGVsYXlUaW1lKTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICB1cGRhdGUoZHQpXHJcbiAgICB7ICAgXHJcbiAgICAgICAgaWYodGhpcy5jYW1lcmEueCAtIHRoaXMubm9kZS54ID49IDMwMClcclxuICAgICAgICAgICAgdGhpcy5wbGF0Zm9ybURlc3Ryb3koKTtcclxuICAgIH1cclxuXHJcbiAgICBwbGF5QW5pbSgpIHtcclxuICAgICAgICBpZih0aGlzLmFuaW0pXHJcbiAgICAgICAgICAgIHRoaXMuYW5pbS5wbGF5KCk7XHJcbiAgICB9XHJcblxyXG4gICAgcGxhdGZvcm1EZXN0cm95KClcclxuICAgIHtcclxuICAgICAgICB0aGlzLm5vZGUuZGVzdHJveSgpO1xyXG4gICAgfVxyXG5cclxuICAgIHBsYXRmb3JtTW92ZShtb3ZlRGlyOiBzdHJpbmcsIGRlbGF5VGltZTogbnVtYmVyKVxyXG4gICAge1xyXG4gICAgICAgIGxldCBlYXNlUmF0ZTogbnVtYmVyID0gMjtcclxuICAgICAgICBjb25zdCBkZWx0YSA9IChtb3ZlRGlyID09PSBcInZcIikgPyBjYy52MigwLCA1MCkgOiBjYy52Mig1MCwgMCk7XHJcblxyXG4gICAgICAgIGNvbnN0IG1vdmUxID0gY2MubW92ZUJ5KDIsIGRlbHRhKS5lYXNpbmcoY2MuZWFzZUluT3V0KGVhc2VSYXRlKSk7XHJcbiAgICAgICAgY29uc3QgbW92ZTIgPSBjYy5tb3ZlQnkoMiwgZGVsdGEubmVnKCkpLmVhc2luZyhjYy5lYXNlSW5PdXQoZWFzZVJhdGUpKTtcclxuXHJcbiAgICAgICAgY29uc3QgYWN0aW9uID0gY2MucmVwZWF0Rm9yZXZlcihjYy5zZXF1ZW5jZShtb3ZlMSwgbW92ZTIpKTtcclxuXHJcbiAgICAgICAgdGhpcy5zY2hlZHVsZU9uY2UoKCkgPT4ge1xyXG4gICAgICAgICAgICBpZiAoY2MuaXNWYWxpZCh0aGlzLm5vZGUpKSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLm5vZGUucnVuQWN0aW9uKGFjdGlvbik7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9LCBkZWxheVRpbWUpO1xyXG4gICAgfVxyXG5cclxuICBvbkJlZ2luQ29udGFjdChjb250YWN0OiBjYy5QaHlzaWNzQ29udGFjdCwgc2VsZkNvbGxpZGVyOiBjYy5QaHlzaWNzQ29sbGlkZXIsIG90aGVyQ29sbGlkZXI6IGNjLlBoeXNpY3NDb2xsaWRlcikge1xyXG4gICAgaWYgKG90aGVyQ29sbGlkZXIubm9kZS5uYW1lICE9PSBcInBsYXllclwiKSByZXR1cm47XHJcbiAgICB0aGlzLmlzVG91Y2hlZCA9IHRydWU7XHJcbn1cclxuXHJcbm9uRW5kQ29udGFjdChjb250YWN0OiBjYy5QaHlzaWNzQ29udGFjdCwgc2VsZkNvbGxpZGVyOiBjYy5QaHlzaWNzQ29sbGlkZXIsIG90aGVyQ29sbGlkZXI6IGNjLlBoeXNpY3NDb2xsaWRlcikge1xyXG4gICAgaWYgKG90aGVyQ29sbGlkZXIubm9kZS5uYW1lICE9PSBcInBsYXllclwiKSByZXR1cm47XHJcbiAgICB0aGlzLmlzVG91Y2hlZCA9IGZhbHNlO1xyXG5cclxuICAgIGlmICh0aGlzLm5vZGUubmFtZSA9PT0gXCJDb252ZXlvclwiKSB7XHJcbiAgICAgICAgY29uc3QgcGxheWVyID0gb3RoZXJDb2xsaWRlci5nZXRDb21wb25lbnQoUGxheWVyKTtcclxuICAgICAgICBpZiAocGxheWVyKSBwbGF5ZXIuc2V0Q29udmV5b3JGYWN0b3IoMSk7XHJcblxyXG4gICAgICAgIGNvbnN0IHJiID0gb3RoZXJDb2xsaWRlci5nZXRDb21wb25lbnQoY2MuUmlnaWRCb2R5KTtcclxuICAgICAgICBpZiAocmIpIHJiLmxpbmVhclZlbG9jaXR5ID0gY2MudjIoMCwgcmIubGluZWFyVmVsb2NpdHkueSk7XHJcbiAgICB9XHJcbn1cclxuXHJcbm9uUHJlU29sdmUoY29udGFjdDogY2MuUGh5c2ljc0NvbnRhY3QsIHNlbGZDb2xsaWRlcjogY2MuUGh5c2ljc0NvbGxpZGVyLCBvdGhlckNvbGxpZGVyOiBjYy5QaHlzaWNzQ29sbGlkZXIpIHtcclxuICAgIGlmIChvdGhlckNvbGxpZGVyLm5vZGUubmFtZSAhPT0gXCJwbGF5ZXJcIikgcmV0dXJuO1xyXG5cclxuICAgIGlmICh0aGlzLm5vZGUubmFtZSA9PT0gXCJDb252ZXlvclwiKSB7XHJcbiAgICAgICAgY29uc3QgcGxheWVyID0gb3RoZXJDb2xsaWRlci5nZXRDb21wb25lbnQoUGxheWVyKTtcclxuICAgICAgICBpZiAocGxheWVyKSBwbGF5ZXIuc2V0Q29udmV5b3JGYWN0b3IodGhpcy5tb3ZlU3BlZWQgPiAwID8gMS4zNSA6IDAuNjUpO1xyXG5cclxuICAgICAgICBjb25zdCByYiA9IG90aGVyQ29sbGlkZXIuZ2V0Q29tcG9uZW50KGNjLlJpZ2lkQm9keSk7XHJcbiAgICAgICAgaWYgKHJiKSByYi5saW5lYXJWZWxvY2l0eSA9IGNjLnYyKDAsIHJiLmxpbmVhclZlbG9jaXR5LnkpO1xyXG4gICAgfVxyXG59XHJcblxyXG59XHJcbiJdfQ==