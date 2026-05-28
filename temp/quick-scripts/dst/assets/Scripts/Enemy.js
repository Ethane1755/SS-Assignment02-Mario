
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/Scripts/Enemy.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '5c9ffcjlZdDFqcEs0et1IS3', 'Enemy');
// Scripts/Enemy.ts

Object.defineProperty(exports, "__esModule", { value: true });
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var Enemy = /** @class */ (function (_super) {
    __extends(Enemy, _super);
    function Enemy() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.speed = 55;
        _this.debugLogs = true;
        _this.dir = 1;
        _this.rb = null;
        _this.dead = false;
        _this.spriteComp = null;
        _this.walkFrames = [];
        _this.deadFrame = null;
        _this.walkIdx = 0;
        return _this;
    }
    Enemy.prototype.start = function () {
        var _this = this;
        this.rb = this.getComponent(cc.RigidBody);
        this.dir = Math.random() > 0.5 ? 1 : -1;
        // Add sprite component for Goomba texture
        this.spriteComp = this.node.addComponent(cc.Sprite);
        this.spriteComp.sizeMode = cc.Sprite.SizeMode.RAW;
        cc.loader.loadRes('Goomba', cc.SpriteAtlas, function (err, atlas) {
            if (err || !atlas) {
                cc.warn('[Enemy] Goomba atlas not loaded:', err);
                return;
            }
            _this.walkFrames = [
                atlas.getSpriteFrame('Goomba_0'),
                atlas.getSpriteFrame('Goomba_1'),
            ];
            _this.deadFrame = atlas.getSpriteFrame('Goomba_2');
            if (_this.walkFrames[0])
                _this.spriteComp.spriteFrame = _this.walkFrames[0];
            _this.schedule(_this.advanceWalkFrame, 0.25);
        });
    };
    Enemy.prototype.update = function () {
        if (this.dead || !this.rb)
            return;
        this.rb.linearVelocity = cc.v2(this.speed * this.dir, this.rb.linearVelocity.y);
    };
    Enemy.prototype.die = function () {
        var _this = this;
        if (this.dead)
            return;
        this.dead = true;
        this.rb.linearVelocity = cc.v2();
        this.unschedule(this.advanceWalkFrame);
        if (this.spriteComp && this.deadFrame) {
            this.spriteComp.spriteFrame = this.deadFrame;
        }
        this.node.runAction(cc.sequence(cc.delayTime(0.3), cc.callFunc(function () { _this.node.active = false; })));
    };
    Enemy.prototype.resetState = function () {
        if (!cc.isValid(this.node))
            return;
        this.node.stopAllActions();
        this.dead = false;
        this.node.active = true;
        if (this.rb) {
            this.rb.linearVelocity = cc.v2();
        }
        var col = this.getComponent(cc.PhysicsBoxCollider);
        if (col) {
            col.enabled = true;
        }
        this.dir = Math.random() > 0.5 ? 1 : -1;
        this.unschedule(this.advanceWalkFrame);
        this.walkIdx = 0;
        if (this.spriteComp && this.walkFrames.length > 0 && this.walkFrames[0]) {
            this.spriteComp.spriteFrame = this.walkFrames[0];
            this.schedule(this.advanceWalkFrame, 0.25);
        }
    };
    Enemy.prototype.advanceWalkFrame = function () {
        this.walkIdx = (this.walkIdx + 1) % 2;
        if (this.spriteComp && this.walkFrames[this.walkIdx]) {
            this.spriteComp.spriteFrame = this.walkFrames[this.walkIdx];
        }
    };
    Enemy.prototype.onBeginContact = function (contact, selfCollider, otherCollider) {
        if (this.dead)
            return;
        if (this.debugLogs) {
            cc.log("[Enemy] contact self=" + selfCollider.node.name + " other=" + otherCollider.node.name);
        }
        var player = this.getPlayerFromCollider(otherCollider);
        if (!player) {
            var normal_1 = contact.getWorldManifold().normal;
            if (this.debugLogs) {
                cc.log("[Enemy] non-player collision normal=(" + normal_1.x.toFixed(2) + ", " + normal_1.y.toFixed(2) + ")");
            }
            if (Math.abs(normal_1.x) > 0.5) {
                this.dir *= -1;
                if (this.debugLogs) {
                    cc.log("[Enemy] turned around, new dir=" + this.dir);
                }
            }
            return;
        }
        var mgr = cc.find("Canvas/Main Camera/GameMgr").getComponent("GameMgr");
        if (!player || !mgr)
            return;
        var playerRb = player.getComponent(cc.RigidBody) || otherCollider.getComponent(cc.RigidBody);
        var normal = contact.getWorldManifold().normal;
        // Compare world-space Y so nodes in different parent spaces are handled correctly
        var getWorldY = function (n) {
            if (n.parent) {
                var wp = n.parent.convertToWorldSpaceAR(cc.v2(n.x, n.y));
                return wp.y;
            }
            return n.y;
        };
        var playerWorldY = getWorldY(player.node);
        var enemyWorldY = getWorldY(this.node);
        // Stomp: player is anywhere above the enemy's centre
        var playerAbove = playerWorldY > enemyWorldY + 4;
        var stomp = playerAbove;
        var pushDir = player.node.x >= this.node.x ? 1 : -1;
        if (this.debugLogs) {
            cc.log("[Enemy] player collision playerWorldY=" + playerWorldY.toFixed(1) + " enemyWorldY=" + enemyWorldY.toFixed(1) + " playerAbove=" + playerAbove + " stomp=" + stomp);
        }
        if (stomp) {
            this.die();
            if (playerRb) {
                playerRb.linearVelocity = cc.v2(playerRb.linearVelocity.x, 260);
            }
            if (this.debugLogs) {
                cc.log("[Enemy] stomp confirmed -> enemy dies and player bounces");
            }
            mgr.onEnemyKilled();
            return;
        }
        var shouldLoseLife = player.takeHit();
        if (playerRb) {
            playerRb.linearVelocity = cc.v2(170 * pushDir, 140);
        }
        if (this.debugLogs) {
            cc.log("[Enemy] side/bad contact -> player.takeHit()=" + shouldLoseLife);
        }
        if (shouldLoseLife) {
            // Defer out of the physics callback so Box2D has finished its step
            // before reborn() moves the player node. Calling reborn() mid-step
            // causes the engine to overwrite the new position at step-end, leaving
            // Mario frozen at the goomba. invincibleTime is already set by takeHit(),
            // so re-contact cannot trigger damage again before this fires.
            this.scheduleOnce(function () { mgr.onPlayerDamaged(); }, 0);
        }
    };
    Enemy.prototype.getPlayerFromCollider = function (collider) {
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
    ], Enemy.prototype, "speed", void 0);
    __decorate([
        property()
    ], Enemy.prototype, "debugLogs", void 0);
    Enemy = __decorate([
        ccclass
    ], Enemy);
    return Enemy;
}(cc.Component));
exports.default = Enemy;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9TY3JpcHRzL0VuZW15LnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7QUFHTSxJQUFBLEtBQXdCLEVBQUUsQ0FBQyxVQUFVLEVBQW5DLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBa0IsQ0FBQztBQUc1QztJQUFtQyx5QkFBWTtJQUEvQztRQUFBLHFFQTJLQztRQXpLRyxXQUFLLEdBQVcsRUFBRSxDQUFDO1FBR25CLGVBQVMsR0FBWSxJQUFJLENBQUM7UUFFbEIsU0FBRyxHQUFXLENBQUMsQ0FBQztRQUVoQixRQUFFLEdBQWlCLElBQUksQ0FBQztRQUV4QixVQUFJLEdBQVksS0FBSyxDQUFDO1FBRXRCLGdCQUFVLEdBQWMsSUFBSSxDQUFDO1FBQzdCLGdCQUFVLEdBQXFCLEVBQUUsQ0FBQztRQUNsQyxlQUFTLEdBQW1CLElBQUksQ0FBQztRQUNqQyxhQUFPLEdBQVcsQ0FBQyxDQUFDOztJQTJKaEMsQ0FBQztJQXpKRyxxQkFBSyxHQUFMO1FBQUEsaUJBa0JDO1FBakJHLElBQUksQ0FBQyxFQUFFLEdBQUcsSUFBSSxDQUFDLFlBQVksQ0FBQyxFQUFFLENBQUMsU0FBUyxDQUFDLENBQUM7UUFDMUMsSUFBSSxDQUFDLEdBQUcsR0FBRyxJQUFJLENBQUMsTUFBTSxFQUFFLEdBQUcsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDO1FBRXhDLDBDQUEwQztRQUMxQyxJQUFJLENBQUMsVUFBVSxHQUFHLElBQUksQ0FBQyxJQUFJLENBQUMsWUFBWSxDQUFDLEVBQUUsQ0FBQyxNQUFNLENBQUMsQ0FBQztRQUNwRCxJQUFJLENBQUMsVUFBVSxDQUFDLFFBQVEsR0FBRyxFQUFFLENBQUMsTUFBTSxDQUFDLFFBQVEsQ0FBQyxHQUFHLENBQUM7UUFFbEQsRUFBRSxDQUFDLE1BQU0sQ0FBQyxPQUFPLENBQUMsUUFBUSxFQUFFLEVBQUUsQ0FBQyxXQUFXLEVBQUUsVUFBQyxHQUFVLEVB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dXJjZXNDb250ZW50IjpbIi8vIEB0cy1ub2NoZWNrXG5pbXBvcnQgUGxheWVyIGZyb20gXCIuL1BsYXllclwiO1xuXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBjYy5fZGVjb3JhdG9yO1xuXG5AY2NjbGFzc1xuZXhwb3J0IGRlZmF1bHQgY2xhc3MgRW5lbXkgZXh0ZW5kcyBjYy5Db21wb25lbnQge1xuICAgIEBwcm9wZXJ0eSgpXG4gICAgc3BlZWQ6IG51bWJlciA9IDU1O1xuXG4gICAgQHByb3BlcnR5KClcbiAgICBkZWJ1Z0xvZ3M6IGJvb2xlYW4gPSB0cnVlO1xuXG4gICAgcHJpdmF0ZSBkaXI6IG51bWJlciA9IDE7XG5cbiAgICBwcml2YXRlIHJiOiBjYy5SaWdpZEJvZHkgPSBudWxsO1xuXG4gICAgcHJpdmF0ZSBkZWFkOiBib29sZWFuID0gZmFsc2U7XG5cbiAgICBwcml2YXRlIHNwcml0ZUNvbXA6IGNjLlNwcml0ZSA9IG51bGw7XG4gICAgcHJpdmF0ZSB3YWxrRnJhbWVzOiBjYy5TcHJpdGVGcmFtZVtdID0gW107XG4gICAgcHJpdmF0ZSBkZWFkRnJhbWU6IGNjLlNwcml0ZUZyYW1lID0gbnVsbDtcbiAgICBwcml2YXRlIHdhbGtJZHg6IG51bWJlciA9IDA7XG5cbiAgICBzdGFydCgpIHtcbiAgICAgICAgdGhpcy5yYiA9IHRoaXMuZ2V0Q29tcG9uZW50KGNjLlJpZ2lkQm9keSk7XG4gICAgICAgIHRoaXMuZGlyID0gTWF0aC5yYW5kb20oKSA+IDAuNSA/IDEgOiAtMTtcblxuICAgICAgICAvLyBBZGQgc3ByaXRlIGNvbXBvbmVudCBmb3IgR29vbWJhIHRleHR1cmVcbiAgICAgICAgdGhpcy5zcHJpdGVDb21wID0gdGhpcy5ub2RlLmFkZENvbXBvbmVudChjYy5TcHJpdGUpO1xuICAgICAgICB0aGlzLnNwcml0ZUNvbXAuc2l6ZU1vZGUgPSBjYy5TcHJpdGUuU2l6ZU1vZGUuUkFXO1xuXG4gICAgICAgIGNjLmxvYWRlci5sb2FkUmVzKCdHb29tYmEnLCBjYy5TcHJpdGVBdGxhcywgKGVycjogRXJyb3IsIGF0bGFzOiBjYy5TcHJpdGVBdGxhcykgPT4ge1xuICAgICAgICAgICAgaWYgKGVyciB8fCAhYXRsYXMpIHsgY2Mud2FybignW0VuZW15XSBHb29tYmEgYXRsYXMgbm90IGxvYWRlZDonLCBlcnIpOyByZXR1cm47IH1cbiAgICAgICAgICAgIHRoaXMud2Fsa0ZyYW1lcyA9IFtcbiAgICAgICAgICAgICAgICBhdGxhcy5nZXRTcHJpdGVGcmFtZSgnR29vbWJhXzAnKSxcbiAgICAgICAgICAgICAgICBhdGxhcy5nZXRTcHJpdGVGcmFtZSgnR29vbWJhXzEnKSxcbiAgICAgICAgICAgIF07XG4gICAgICAgICAgICB0aGlzLmRlYWRGcmFtZSA9IGF0bGFzLmdldFNwcml0ZUZyYW1lKCdHb29tYmFfMicpO1xuICAgICAgICAgICAgaWYgKHRoaXMud2Fsa0ZyYW1lc1swXSkgdGhpcy5zcHJpdGVDb21wLnNwcml0ZUZyYW1lID0gdGhpcy53YWxrRnJhbWVzWzBdO1xuICAgICAgICAgICAgdGhpcy5zY2hlZHVsZSh0aGlzLmFkdmFuY2VXYWxrRnJhbWUsIDAuMjUpO1xuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICB1cGRhdGUoKSB7XG4gICAgICAgIGlmICh0aGlzLmRlYWQgfHwgIXRoaXMucmIpIHJldHVybjtcbiAgICAgICAgdGhpcy5yYi5saW5lYXJWZWxvY2l0eSA9IGNjLnYyKHRoaXMuc3BlZWQgKiB0aGlzLmRpciwgdGhpcy5yYi5saW5lYXJWZWxvY2l0eS55KTtcbiAgICB9XG5cbiAgICBkaWUoKSB7XG4gICAgICAgIGlmICh0aGlzLmRlYWQpIHJldHVybjtcbiAgICAgICAgdGhpcy5kZWFkID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5yYi5saW5lYXJWZWxvY2l0eSA9IGNjLnYyKCk7XG4gICAgICAgIHRoaXMudW5zY2hlZHVsZSh0aGlzLmFkdmFuY2VXYWxrRnJhbWUpO1xuICAgICAgICBpZiAodGhpcy5zcHJpdGVDb21wICYmIHRoaXMuZGVhZEZyYW1lKSB7XG4gICAgICAgICAgICB0aGlzLnNwcml0ZUNvbXAuc3ByaXRlRnJhbWUgPSB0aGlzLmRlYWRGcmFtZTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLm5vZGUucnVuQWN0aW9uKFxuICAgICAgICAgICAgY2Muc2VxdWVuY2UoXG4gICAgICAgICAgICAgICAgY2MuZGVsYXlUaW1lKDAuMyksXG4gICAgICAgICAgICAgICAgY2MuY2FsbEZ1bmMoKCkgPT4geyB0aGlzLm5vZGUuYWN0aXZlID0gZmFsc2U7IH0pLFxuICAgICAgICAgICAgKSxcbiAgICAgICAgKTtcbiAgICB9XG5cbiAgICBwdWJsaWMgcmVzZXRTdGF0ZSgpIHtcbiAgICAgICAgaWYgKCFjYy5pc1ZhbGlkKHRoaXMubm9kZSkpIHJldHVybjtcbiAgICAgICAgdGhpcy5ub2RlLnN0b3BBbGxBY3Rpb25zKCk7XG4gICAgICAgIHRoaXMuZGVhZCA9IGZhbHNlO1xuICAgICAgICB0aGlzLm5vZGUuYWN0aXZlID0gdHJ1ZTtcbiAgICAgICAgaWYgKHRoaXMucmIpIHsgdGhpcy5yYi5saW5lYXJWZWxvY2l0eSA9IGNjLnYyKCk7IH1cbiAgICAgICAgY29uc3QgY29sID0gdGhpcy5nZXRDb21wb25lbnQoY2MuUGh5c2ljc0JveENvbGxpZGVyKTtcbiAgICAgICAgaWYgKGNvbCkgeyBjb2wuZW5hYmxlZCA9IHRydWU7IH1cbiAgICAgICAgdGhpcy5kaXIgPSBNYXRoLnJhbmRvbSgpID4gMC41ID8gMSA6IC0xO1xuICAgICAgICB0aGlzLnVuc2NoZWR1bGUodGhpcy5hZHZhbmNlV2Fsa0ZyYW1lKTtcbiAgICAgICAgdGhpcy53YWxrSWR4ID0gMDtcbiAgICAgICAgaWYgKHRoaXMuc3ByaXRlQ29tcCAmJiB0aGlzLndhbGtGcmFtZXMubGVuZ3RoID4gMCAmJiB0aGlzLndhbGtGcmFtZXNbMF0pIHtcbiAgICAgICAgICAgIHRoaXMuc3ByaXRlQ29tcC5zcHJpdGVGcmFtZSA9IHRoaXMud2Fsa0ZyYW1lc1swXTtcbiAgICAgICAgICAgIHRoaXMuc2NoZWR1bGUodGhpcy5hZHZhbmNlV2Fsa0ZyYW1lLCAwLjI1KTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHByaXZhdGUgYWR2YW5jZVdhbGtGcmFtZSgpIHtcbiAgICAgICAgdGhpcy53YWxrSWR4ID0gKHRoaXMud2Fsa0lkeCArIDEpICUgMjtcbiAgICAgICAgaWYgKHRoaXMuc3ByaXRlQ29tcCAmJiB0aGlzLndhbGtGcmFtZXNbdGhpcy53YWxrSWR4XSkge1xuICAgICAgICAgICAgdGhpcy5zcHJpdGVDb21wLnNwcml0ZUZyYW1lID0gdGhpcy53YWxrRnJhbWVzW3RoaXMud2Fsa0lkeF07XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBvbkJlZ2luQ29udGFjdChjb250YWN0OiBjYy5QaHlzaWNzQ29udGFjdCwgc2VsZkNvbGxpZGVyOiBjYy5QaHlzaWNzQ29sbGlkZXIsIG90aGVyQ29sbGlkZXI6IGNjLlBoeXNpY3NDb2xsaWRlcikge1xuICAgICAgICBpZiAodGhpcy5kZWFkKSByZXR1cm47XG5cbiAgICAgICAgaWYgKHRoaXMuZGVidWdMb2dzKSB7XG4gICAgICAgICAgICBjYy5sb2coYFtFbmVteV0gY29udGFjdCBzZWxmPSR7c2VsZkNvbGxpZGVyLm5vZGUubmFtZX0gb3RoZXI9JHtvdGhlckNvbGxpZGVyLm5vZGUubmFtZX1gKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IHBsYXllciA9IHRoaXMuZ2V0UGxheWVyRnJvbUNvbGxpZGVyKG90aGVyQ29sbGlkZXIpO1xuICAgICAgICBpZiAoIXBsYXllcikge1xuICAgICAgICAgICAgY29uc3Qgbm9ybWFsID0gY29udGFjdC5nZXRXb3JsZE1hbmlmb2xkKCkubm9ybWFsO1xuICAgICAgICAgICAgaWYgKHRoaXMuZGVidWdMb2dzKSB7XG4gICAgICAgICAgICAgICAgY2MubG9nKGBbRW5lbXldIG5vbi1wbGF5ZXIgY29sbGlzaW9uIG5vcm1hbD0oJHtub3JtYWwueC50b0ZpeGVkKDIpfSwgJHtub3JtYWwueS50b0ZpeGVkKDIpfSlgKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChNYXRoLmFicyhub3JtYWwueCkgPiAwLjUpIHtcbiAgICAgICAgICAgICAgICB0aGlzLmRpciAqPSAtMTtcbiAgICAgICAgICAgICAgICBpZiAodGhpcy5kZWJ1Z0xvZ3MpIHtcbiAgICAgICAgICAgICAgICAgICAgY2MubG9nKGBbRW5lbXldIHR1cm5lZCBhcm91bmQsIG5ldyBkaXI9JHt0aGlzLmRpcn1gKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBtZ3I6IGFueSA9IGNjLmZpbmQoXCJDYW52YXMvTWFpbiBDYW1lcmEvR2FtZU1nclwiKS5nZXRDb21wb25lbnQoXCJHYW1lTWdyXCIpO1xuICAgICAgICBpZiAoIXBsYXllciB8fCAhbWdyKSByZXR1cm47XG5cbiAgICAgICAgY29uc3QgcGxheWVyUmIgPSBwbGF5ZXIuZ2V0Q29tcG9uZW50KGNjLlJpZ2lkQm9keSkgfHwgb3RoZXJDb2xsaWRlci5nZXRDb21wb25lbnQoY2MuUmlnaWRCb2R5KTtcbiAgICAgICAgY29uc3Qgbm9ybWFsID0gY29udGFjdC5nZXRXb3JsZE1hbmlmb2xkKCkubm9ybWFsO1xuXG4gICAgICAgIC8vIENvbXBhcmUgd29ybGQtc3BhY2UgWSBzbyBub2RlcyBpbiBkaWZmZXJlbnQgcGFyZW50IHNwYWNlcyBhcmUgaGFuZGxlZCBjb3JyZWN0bHlcbiAgICAgICAgY29uc3QgZ2V0V29ybGRZID0gKG46IGNjLk5vZGUpOiBudW1iZXIgPT4ge1xuICAgICAgICAgICAgaWYgKG4ucGFyZW50KSB7XG4gICAgICAgICAgICAgICAgY29uc3Qgd3AgPSBuLnBhcmVudC5jb252ZXJ0VG9Xb3JsZFNwYWNlQVIoY2MudjIobi54LCBuLnkpKTtcbiAgICAgICAgICAgICAgICByZXR1cm4gd3AueTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJldHVybiBuLnk7XG4gICAgICAgIH07XG4gICAgICAgIGNvbnN0IHBsYXllcldvcmxkWSA9IGdldFdvcmxkWShwbGF5ZXIubm9kZSk7XG4gICAgICAgIGNvbnN0IGVuZW15V29ybGRZID0gZ2V0V29ybGRZKHRoaXMubm9kZSk7XG4gICAgICAgIC8vIFN0b21wOiBwbGF5ZXIgaXMgYW55d2hlcmUgYWJvdmUgdGhlIGVuZW15J3MgY2VudHJlXG4gICAgICAgIGNvbnN0IHBsYXllckFib3ZlID0gcGxheWVyV29ybGRZID4gZW5lbXlXb3JsZFkgKyA0O1xuICAgICAgICBjb25zdCBzdG9tcCA9IHBsYXllckFib3ZlO1xuICAgICAgICBjb25zdCBwdXNoRGlyID0gcGxheWVyLm5vZGUueCA+PSB0aGlzLm5vZGUueCA/IDEgOiAtMTtcblxuICAgICAgICBpZiAodGhpcy5kZWJ1Z0xvZ3MpIHtcbiAgICAgICAgICAgIGNjLmxvZyhgW0VuZW15XSBwbGF5ZXIgY29sbGlzaW9uIHBsYXllcldvcmxkWT0ke3BsYXllcldvcmxkWS50b0ZpeGVkKDEpfSBlbmVteVdvcmxkWT0ke2VuZW15V29ybGRZLnRvRml4ZWQoMSl9IHBsYXllckFib3ZlPSR7cGxheWVyQWJvdmV9IHN0b21wPSR7c3RvbXB9YCk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoc3RvbXApIHtcbiAgICAgICAgICAgIHRoaXMuZGllKCk7XG4gICAgICAgICAgICBpZiAocGxheWVyUmIpIHtcbiAgICAgICAgICAgICAgICBwbGF5ZXJSYi5saW5lYXJWZWxvY2l0eSA9IGNjLnYyKHBsYXllclJiLmxpbmVhclZlbG9jaXR5LngsIDI2MCk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAodGhpcy5kZWJ1Z0xvZ3MpIHtcbiAgICAgICAgICAgICAgICBjYy5sb2coXCJbRW5lbXldIHN0b21wIGNvbmZpcm1lZCAtPiBlbmVteSBkaWVzIGFuZCBwbGF5ZXIgYm91bmNlc1wiKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIG1nci5vbkVuZW15S2lsbGVkKCk7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBzaG91bGRMb3NlTGlmZSA9IHBsYXllci50YWtlSGl0KCk7XG4gICAgICAgIGlmIChwbGF5ZXJSYikge1xuICAgICAgICAgICAgcGxheWVyUmIubGluZWFyVmVsb2NpdHkgPSBjYy52MigxNzAgKiBwdXNoRGlyLCAxNDApO1xuICAgICAgICB9XG4gICAgICAgIGlmICh0aGlzLmRlYnVnTG9ncykge1xuICAgICAgICAgICAgY2MubG9nKGBbRW5lbXldIHNpZGUvYmFkIGNvbnRhY3QgLT4gcGxheWVyLnRha2VIaXQoKT0ke3Nob3VsZExvc2VMaWZlfWApO1xuICAgICAgICB9XG4gICAgICAgIGlmIChzaG91bGRMb3NlTGlmZSkge1xuICAgICAgICAgICAgLy8gRGVmZXIgb3V0IG9mIHRoZSBwaHlzaWNzIGNhbGxiYWNrIHNvIEJveDJEIGhhcyBmaW5pc2hlZCBpdHMgc3RlcFxuICAgICAgICAgICAgLy8gYmVmb3JlIHJlYm9ybigpIG1vdmVzIHRoZSBwbGF5ZXIgbm9kZS4gQ2FsbGluZyByZWJvcm4oKSBtaWQtc3RlcFxuICAgICAgICAgICAgLy8gY2F1c2VzIHRoZSBlbmdpbmUgdG8gb3ZlcndyaXRlIHRoZSBuZXcgcG9zaXRpb24gYXQgc3RlcC1lbmQsIGxlYXZpbmdcbiAgICAgICAgICAgIC8vIE1hcmlvIGZyb3plbiBhdCB0aGUgZ29vbWJhLiBpbnZpbmNpYmxlVGltZSBpcyBhbHJlYWR5IHNldCBieSB0YWtlSGl0KCksXG4gICAgICAgICAgICAvLyBzbyByZS1jb250YWN0IGNhbm5vdCB0cmlnZ2VyIGRhbWFnZSBhZ2FpbiBiZWZvcmUgdGhpcyBmaXJlcy5cbiAgICAgICAgICAgIHRoaXMuc2NoZWR1bGVPbmNlKCgpID0+IHsgbWdyLm9uUGxheWVyRGFtYWdlZCgpOyB9LCAwKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHByaXZhdGUgZ2V0UGxheWVyRnJvbUNvbGxpZGVyKGNvbGxpZGVyOiBjYy5QaHlzaWNzQ29sbGlkZXIpOiBQbGF5ZXIgfCBudWxsIHtcbiAgICAgICAgY29uc3QgZGlyZWN0ID0gY29sbGlkZXIuZ2V0Q29tcG9uZW50KFwiUGxheWVyXCIpIGFzIFBsYXllcjtcbiAgICAgICAgaWYgKGRpcmVjdCkge1xuICAgICAgICAgICAgcmV0dXJuIGRpcmVjdDtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChjb2xsaWRlci5ub2RlLnBhcmVudCkge1xuICAgICAgICAgICAgcmV0dXJuIGNvbGxpZGVyLm5vZGUucGFyZW50LmdldENvbXBvbmVudChcIlBsYXllclwiKSBhcyBQbGF5ZXI7XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG59XG4iXX0=