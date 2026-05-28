
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/Scripts/Star.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'f2d6bINUXVP0YTcj41XzEbG', 'Star');
// Scripts/Star.ts

Object.defineProperty(exports, "__esModule", { value: true });
// @ts-nocheck
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var STAR_FRAMES = ['items_49', 'items_50', 'items_51', 'items_58'];
var Star = /** @class */ (function (_super) {
    __extends(Star, _super);
    function Star() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.moveSpeed = 55;
        _this.pickupSound = null;
        _this.dir = 1;
        _this.rb = null;
        _this.spriteComp = null;
        _this.atlas = null;
        _this.frameIdx = 0;
        return _this;
    }
    Star.prototype.start = function () {
        var _this = this;
        this.rb = this.getComponent(cc.RigidBody);
        this.dir = Math.random() > 0.5 ? 1 : -1;
        this.spriteComp = this.getComponent(cc.Sprite) || this.node.addComponent(cc.Sprite);
        this.spriteComp.sizeMode = cc.Sprite.SizeMode.RAW;
        cc.loader.loadRes('items', cc.SpriteAtlas, function (err, atlas) {
            if (err || !atlas || !cc.isValid(_this.node)) {
                return;
            }
            _this.atlas = atlas;
            _this.applyFrame();
            _this.schedule(_this.advanceFrame, 0.12);
        });
        this.node.runAction(cc.repeatForever(cc.sequence(cc.scaleTo(0.12, 1.15, 0.9), cc.scaleTo(0.12, 0.92, 1.12), cc.scaleTo(0.12, 1, 1))));
        this.scheduleOnce(function () {
            if (cc.isValid(_this.node))
                _this.node.destroy();
        }, 12);
    };
    Star.prototype.update = function () {
        if (!this.rb)
            return;
        this.rb.linearVelocity = cc.v2(this.moveSpeed * this.dir, this.rb.linearVelocity.y);
    };
    Star.prototype.advanceFrame = function () {
        this.frameIdx = (this.frameIdx + 1) % STAR_FRAMES.length;
        this.applyFrame();
    };
    Star.prototype.applyFrame = function () {
        if (!this.atlas || !this.spriteComp)
            return;
        var frame = this.atlas.getSpriteFrame(STAR_FRAMES[this.frameIdx]);
        if (frame) {
            this.spriteComp.spriteFrame = frame;
            this.node.width = 16;
            this.node.height = 16;
        }
    };
    Star.prototype.onBeginContact = function (contact, _self, otherCollider) {
        var playerComp = otherCollider.getComponent('Player')
            || (otherCollider.node.parent && otherCollider.node.parent.getComponent('Player'));
        if (playerComp) {
            if (this.pickupSound) {
                cc.audioEngine.playEffect(this.pickupSound, false);
            }
            if (typeof playerComp.grantStarPower === 'function') {
                playerComp.grantStarPower(3);
            }
            else if (typeof playerComp.grantInvincible === 'function') {
                playerComp.grantInvincible(3);
            }
            var mgrNode = cc.find('Canvas/Main Camera/GameMgr');
            var mgr = mgrNode && mgrNode.getComponent('GameMgr');
            if (mgr && typeof mgr.onStarCollected === 'function') {
                mgr.onStarCollected();
            }
            this.node.destroy();
            return;
        }
        var normal = contact.getWorldManifold().normal;
        if (Math.abs(normal.x) > 0.5) {
            this.dir *= -1;
        }
    };
    __decorate([
        property()
    ], Star.prototype, "moveSpeed", void 0);
    __decorate([
        property({ type: cc.AudioClip })
    ], Star.prototype, "pickupSound", void 0);
    Star = __decorate([
        ccclass
    ], Star);
    return Star;
}(cc.Component));
exports.default = Star;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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QUFVLEVBQUU7Z0JBQ2pELFVBQVUsQ0FBQyxjQUFjLENBQUMsQ0FBQyxDQUFDLENBQUM7YUFDaEM7aUJBQU0sSUFBSSxPQUFPLFVBQVUsQ0FBQyxlQUFlLEtBQUssVUFBVSxFQUFFO2dCQUN6RCxVQUFVLENBQUMsZUFBZSxDQUFDLENBQUMsQ0FBQyxDQUFDO2FBQ2pDO1lBQ0QsSUFBTSxPQUFPLEdBQUcsRUFBRSxDQUFDLElBQUksQ0FBQyw0QkFBNEIsQ0FBQyxDQUFDO1lBQ3RELElBQU0sR0FBRyxHQUFRLE9BQU8sSUFBSSxPQUFPLENBQUMsWUFBWSxDQUFDLFNBQVMsQ0FBQyxDQUFDO1lBQzVELElBQUksR0FBRyxJQUFJLE9BQU8sR0FBRyxDQUFDLGVBQWUsS0FBSyxVQUFVLEVBQUU7Z0JBQ2xELEdBQUcsQ0FBQyxlQUFlLEVBQUUsQ0FBQzthQUN6QjtZQUNELElBQUksQ0FBQyxJQUFJLENBQUMsT0FBTyxFQUFFLENBQUM7WUFDcEIsT0FBTztTQUNWO1FBRUQsSUFBTSxNQUFNLEdBQUcsT0FBTyxDQUFDLGdCQUFnQixFQUFFLENBQUMsTUFBTSxDQUFDO1FBQ2pELElBQUksSUFBSSxDQUFDLEdBQUcsQ0FBQyxNQUFNLENBQUMsQ0FBQyxDQUFDLEdBQUcsR0FBRyxFQUFFO1lBQzFCLElBQUksQ0FBQyxHQUFHLElBQUksQ0FBQyxDQUFDLENBQUM7U0FDbEI7SUFDTCxDQUFDO0lBdEZEO1FBREMsUUFBUSxFQUFFOzJDQUNZO0lBR3ZCO1FBREMsUUFBUSxDQUFDLEVBQUUsSUFBSSxFQUFFLEVBQUUsQ0FBQyxTQUFTLEVBQUUsQ0FBQzs2Q0FDQTtJQUxoQixJQUFJO1FBRHhCLE9BQU87T0FDYSxJQUFJLENBeUZ4QjtJQUFELFdBQUM7Q0F6RkQsQUF5RkMsQ0F6RmlDLEVBQUUsQ0FBQyxTQUFTLEdBeUY3QztrQkF6Rm9CLElBQUkiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyIvLyBAdHMtbm9jaGVja1xuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gY2MuX2RlY29yYXRvcjtcblxuY29uc3QgU1RBUl9GUkFNRVMgPSBbJ2l0ZW1zXzQ5JywgJ2l0ZW1zXzUwJywgJ2l0ZW1zXzUxJywgJ2l0ZW1zXzU4J107XG5cbkBjY2NsYXNzXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBTdGFyIGV4dGVuZHMgY2MuQ29tcG9uZW50IHtcbiAgICBAcHJvcGVydHkoKVxuICAgIG1vdmVTcGVlZDogbnVtYmVyID0gNTU7XG5cbiAgICBAcHJvcGVydHkoeyB0eXBlOiBjYy5BdWRpb0NsaXAgfSlcbiAgICBwaWNrdXBTb3VuZDogY2MuQXVkaW9DbGlwID0gbnVsbDtcblxuICAgIHByaXZhdGUgZGlyOiBudW1iZXIgPSAxO1xuICAgIHByaXZhdGUgcmI6IGNjLlJpZ2lkQm9keSA9IG51bGw7XG4gICAgcHJpdmF0ZSBzcHJpdGVDb21wOiBjYy5TcHJpdGUgPSBudWxsO1xuICAgIHByaXZhdGUgYXRsYXM6IGNjLlNwcml0ZUF0bGFzID0gbnVsbDtcbiAgICBwcml2YXRlIGZyYW1lSWR4OiBudW1iZXIgPSAwO1xuXG4gICAgc3RhcnQoKSB7XG4gICAgICAgIHRoaXMucmIgPSB0aGlzLmdldENvbXBvbmVudChjYy5SaWdpZEJvZHkpO1xuICAgICAgICB0aGlzLmRpciA9IE1hdGgucmFuZG9tKCkgPiAwLjUgPyAxIDogLTE7XG4gICAgICAgIHRoaXMuc3ByaXRlQ29tcCA9IHRoaXMuZ2V0Q29tcG9uZW50KGNjLlNwcml0ZSkgfHwgdGhpcy5ub2RlLmFkZENvbXBvbmVudChjYy5TcHJpdGUpO1xuICAgICAgICB0aGlzLnNwcml0ZUNvbXAuc2l6ZU1vZGUgPSBjYy5TcHJpdGUuU2l6ZU1vZGUuUkFXO1xuXG4gICAgICAgIGNjLmxvYWRlci5sb2FkUmVzKCdpdGVtcycsIGNjLlNwcml0ZUF0bGFzLCAoZXJyOiBFcnJvciwgYXRsYXM6IGNjLlNwcml0ZUF0bGFzKSA9PiB7XG4gICAgICAgICAgICBpZiAoZXJyIHx8ICFhdGxhcyB8fCAhY2MuaXNWYWxpZCh0aGlzLm5vZGUpKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgdGhpcy5hdGxhcyA9IGF0bGFzO1xuICAgICAgICAgICAgdGhpcy5hcHBseUZyYW1lKCk7XG4gICAgICAgICAgICB0aGlzLnNjaGVkdWxlKHRoaXMuYWR2YW5jZUZyYW1lLCAwLjEyKTtcbiAgICAgICAgfSk7XG5cbiAgICAgICAgdGhpcy5ub2RlLnJ1bkFjdGlvbihcbiAgICAgICAgICAgIGNjLnJlcGVhdEZvcmV2ZXIoXG4gICAgICAgICAgICAgICAgY2Muc2VxdWVuY2UoXG4gICAgICAgICAgICAgICAgICAgIGNjLnNjYWxlVG8oMC4xMiwgMS4xNSwgMC45KSxcbiAgICAgICAgICAgICAgICAgICAgY2Muc2NhbGVUbygwLjEyLCAwLjkyLCAxLjEyKSxcbiAgICAgICAgICAgICAgICAgICAgY2Muc2NhbGVUbygwLjEyLCAxLCAxKSxcbiAgICAgICAgICAgICAgICApLFxuICAgICAgICAgICAgKSxcbiAgICAgICAgKTtcblxuICAgICAgICB0aGlzLnNjaGVkdWxlT25jZSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAoY2MuaXNWYWxpZCh0aGlzLm5vZGUpKSB0aGlzLm5vZGUuZGVzdHJveSgpO1xuICAgICAgICB9LCAxMik7XG4gICAgfVxuXG4gICAgdXBkYXRlKCkge1xuICAgICAgICBpZiAoIXRoaXMucmIpIHJldHVybjtcbiAgICAgICAgdGhpcy5yYi5saW5lYXJWZWxvY2l0eSA9IGNjLnYyKHRoaXMubW92ZVNwZWVkICogdGhpcy5kaXIsIHRoaXMucmIubGluZWFyVmVsb2NpdHkueSk7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBhZHZhbmNlRnJhbWUoKSB7XG4gICAgICAgIHRoaXMuZnJhbWVJZHggPSAodGhpcy5mcmFtZUlkeCArIDEpICUgU1RBUl9GUkFNRVMubGVuZ3RoO1xuICAgICAgICB0aGlzLmFwcGx5RnJhbWUoKTtcbiAgICB9XG5cbiAgICBwcml2YXRlIGFwcGx5RnJhbWUoKSB7XG4gICAgICAgIGlmICghdGhpcy5hdGxhcyB8fCAhdGhpcy5zcHJpdGVDb21wKSByZXR1cm47XG4gICAgICAgIGNvbnN0IGZyYW1lID0gdGhpcy5hdGxhcy5nZXRTcHJpdGVGcmFtZShTVEFSX0ZSQU1FU1t0aGlzLmZyYW1lSWR4XSk7XG4gICAgICAgIGlmIChmcmFtZSkge1xuICAgICAgICAgICAgdGhpcy5zcHJpdGVDb21wLnNwcml0ZUZyYW1lID0gZnJhbWU7XG4gICAgICAgICAgICB0aGlzLm5vZGUud2lkdGggPSAxNjtcbiAgICAgICAgICAgIHRoaXMubm9kZS5oZWlnaHQgPSAxNjtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIG9uQmVnaW5Db250YWN0KGNvbnRhY3Q6IGNjLlBoeXNpY3NDb250YWN0LCBfc2VsZjogY2MuUGh5c2ljc0NvbGxpZGVyLCBvdGhlckNvbGxpZGVyOiBjYy5QaHlzaWNzQ29sbGlkZXIpIHtcbiAgICAgICAgY29uc3QgcGxheWVyQ29tcDogYW55ID0gb3RoZXJDb2xsaWRlci5nZXRDb21wb25lbnQoJ1BsYXllcicpXG4gICAgICAgICAgICB8fCAob3RoZXJDb2xsaWRlci5ub2RlLnBhcmVudCAmJiBvdGhlckNvbGxpZGVyLm5vZGUucGFyZW50LmdldENvbXBvbmVudCgnUGxheWVyJykpO1xuICAgICAgICBpZiAocGxheWVyQ29tcCkge1xuICAgICAgICAgICAgaWYgKHRoaXMucGlja3VwU291bmQpIHtcbiAgICAgICAgICAgICAgICBjYy5hdWRpb0VuZ2luZS5wbGF5RWZmZWN0KHRoaXMucGlja3VwU291bmQsIGZhbHNlKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmICh0eXBlb2YgcGxheWVyQ29tcC5ncmFudFN0YXJQb3dlciA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICAgICAgICAgIHBsYXllckNvbXAuZ3JhbnRTdGFyUG93ZXIoMyk7XG4gICAgICAgICAgICB9IGVsc2UgaWYgKHR5cGVvZiBwbGF5ZXJDb21wLmdyYW50SW52aW5jaWJsZSA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICAgICAgICAgIHBsYXllckNvbXAuZ3JhbnRJbnZpbmNpYmxlKDMpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY29uc3QgbWdyTm9kZSA9IGNjLmZpbmQoJ0NhbnZhcy9NYWluIENhbWVyYS9HYW1lTWdyJyk7XG4gICAgICAgICAgICBjb25zdCBtZ3I6IGFueSA9IG1nck5vZGUgJiYgbWdyTm9kZS5nZXRDb21wb25lbnQoJ0dhbWVNZ3InKTtcbiAgICAgICAgICAgIGlmIChtZ3IgJiYgdHlwZW9mIG1nci5vblN0YXJDb2xsZWN0ZWQgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgICAgICAgICBtZ3Iub25TdGFyQ29sbGVjdGVkKCk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICB0aGlzLm5vZGUuZGVzdHJveSgpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3Qgbm9ybWFsID0gY29udGFjdC5nZXRXb3JsZE1hbmlmb2xkKCkubm9ybWFsO1xuICAgICAgICBpZiAoTWF0aC5hYnMobm9ybWFsLngpID4gMC41KSB7XG4gICAgICAgICAgICB0aGlzLmRpciAqPSAtMTtcbiAgICAgICAgfVxuICAgIH1cbn0iXX0=