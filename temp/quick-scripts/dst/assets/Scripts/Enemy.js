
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
        this.node.runAction(cc.sequence(cc.delayTime(0.3), cc.callFunc(function () { return _this.node.destroy(); })));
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
        var playerAbove = player.node.y > this.node.y + 6;
        var fallingFast = !!playerRb && playerRb.linearVelocity.y <= -20;
        var topContact = normal.y > 0.35 || playerAbove;
        var stomp = fallingFast && playerAbove && topContact;
        if (this.debugLogs) {
            var vy = playerRb ? playerRb.linearVelocity.y.toFixed(1) : "n/a";
            cc.log("[Enemy] player collision normal=(" + normal.x.toFixed(2) + ", " + normal.y.toFixed(2) + ") playerAbove=" + playerAbove + " fallingFast=" + fallingFast + " playerVy=" + vy + " stomp=" + stomp);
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
        if (this.debugLogs) {
            cc.log("[Enemy] side/bad contact -> player.takeHit()=" + shouldLoseLife);
        }
        if (shouldLoseLife) {
            mgr.onPlayerDamaged();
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9TY3JpcHRzL0VuZW15LnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7QUFHTSxJQUFBLEtBQXdCLEVBQUUsQ0FBQyxVQUFVLEVBQW5DLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBa0IsQ0FBQztBQUc1QztJQUFtQyx5QkFBWTtJQUEvQztRQUFBLHFFQXdJQztRQXRJRyxXQUFLLEdBQVcsRUFBRSxDQUFDO1FBR25CLGVBQVMsR0FBWSxJQUFJLENBQUM7UUFFbEIsU0FBRyxHQUFXLENBQUMsQ0FBQztRQUVoQixRQUFFLEdBQWlCLElBQUksQ0FBQztRQUV4QixVQUFJLEdBQVksS0FBSyxDQUFDO1FBRXRCLGdCQUFVLEdBQWMsSUFBSSxDQUFDO1FBQzdCLGdCQUFVLEdBQXFCLEVBQUUsQ0FBQztRQUNsQyxlQUFTLEdBQW1CLElBQUksQ0FBQztRQUNqQyxhQUFPLEdBQVcsQ0FBQyxDQUFDOztJQXdIaEMsQ0FBQztJQXRIRyxxQkFBSyxHQUFMO1FBQUEsaUJBa0JDO1FBakJHLElBQUksQ0FBQyxFQUFFLEdBQUcsSUFBSSxDQUFDLFlBQVksQ0FBQyxFQUFFLENBQUMsU0FBUyxDQUFDLENBQUM7UUFDMUMsSUFBSSxDQUFDLEdBQUcsR0FBRyxJQUFJLENBQUMsTUFBTSxFQUFFLEdBQUcsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDO1FBRXhDLDBDQUEwQztRQUMxQyxJQUFJLENBQUMsVUFBVSxHQUFHLElBQUksQ0FBQyxJQUFJLENBQUMsWUFBWSxDQUFDLEVBQUUsQ0FBQyxNQUFNLENBQUMsQ0FBQztRQUNwRCxJQUFJLENBQUMsVUFBVSxDQUFDLFFBQVEsR0FBRyxFQUFFLENBQUMsTUFBTSxDQUFDLFFBQVEsQ0FBQyxHQUFHLENBQUM7UUFFbEQsRUFBRSxDQUFDLE1BQU0sQ0FBQyxPQUFPLENBQUMsUUFBUSxFQUFFLEVBQUUsQ0FBQyxXQUFXLEVBQUUsVUFBQyxHQUFVLEVBQUUsS0FBcUI7WUFDMUUsSUFBSSxHQUFHLElBQUksQ0FBQyxLQUFLLEVBQUU7Z0JBQUUsRUFBRSxDQUFDLElBQUksQ0FBQyxrQ0FBa0MsRUFBRSxHQUFHLENBQUMsQ0FBQztnQkFBQyxPQUFPO2FBQUU7WUFDaEYsS0FBSSxDQUFDLFVBQVUsR0FBRztnQkFDZCxLQUFLLENBQUMsY0FBYyxDQUFDLFVBQVUsQ0FBQztnQkFDaEMsS0FBSyxDQUFDLGNBQWMsQ0FBQyxVQUFVLENBQUM7YUFDbkMsQ0FBQztZQUNGLEtBQUksQ0FBQyxTQUFTLEdBQUcsS0FBSyxDQUFDLGNBQWMsQ0FBQyxVQUFVLENBQUMsQ0FBQztZQUNsRCxJQUFJLEtBQUksQ0FBQyxVQUFVLENBQUMsQ0FBQyxDQUFDO2dCQUFFLEtBQUksQ0FBQyxVQUFVLENBQUMsV0FBVyxHQUFHLEtBQUksQ0FBQyxVQUFVLENBQUMsQ0FBQyxDQUFDLENBQUM7WUFDekUsS0FBSSxDQUFDLFFBQVEsQ0FBQyxLQUFJLENBQUMsZ0JBQWdCLEVBQUUsSUFBSSxDQUFDLENBQUM7UUFDL0MsQ0FBQyxDQUFDLENBQUM7SUFDUCxDQUFDO0lBRUQsc0JBQU0sR0FBTjtRQUNJLElBQUksSUFBSSxDQUFDLElBQUksSUFBSSxDQUFDLElBQUksQ0FBQyxFQUFFO1lBQUUsT0FBTztRQUNsQyxJQUFJLENBQUMsRUFBRSxDQUFDLGNBQWMsR0FBRyxFQUFFLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQyxLQUFLLEdBQUcsSUFBSSxDQUFDLEdBQUcsRUFBRSxJQUFJLENBQUMsRUFBRSxDQUFDLGNBQWMsQ0FBQyxDQUFDLENBQUMsQ0FBQztJQUNwRixDQUFDO0lBRUQsbUJBQUcsR0FBSDtRQUFBLGlCQWNDO1FBYkcsSUFBSSxJQUFJLENBQUMsSUFBSTtZQUFFLE9BQU87UUFDdEIsSUFBSSxDQUFDLElBQUksR0FBRyxJQUFJLENBQUM7UUFDakIsSUFBSSxDQUFDLEVBQUUsQ0FBQyxjQUFjLEdBQUcsRUFBRSxDQUFDLEVBQUUsRUFBRSxDQUFDO1FBQ2pDLElBQUksQ0FBQyxVQUFVLENBQUMsSUFBSSxDQUFDLGdCQUFnQixDQUFDLENBQUM7UUFDdkMsSUFBSSxJQUFJLENBQUMsVUFBVSxJQUFJLElBQUksQ0FBQyxTQUFTLEVBQUU7WUFDbkMsSUFBSSxDQUFDLFVBQVUsQ0FBQyxXQUFXLEdBQUcsSUFBSSxDQUFDLFNBQVMsQ0FBQztTQUNoRDtRQUNELElBQUksQ0FBQyxJQUFJLENBQUMsU0FBUyxDQUNmLEVBQUUsQ0FBQyxRQUFRLENBQ1AsRUFBRSxDQUFDLFNBQVMsQ0FBQyxHQUFHLENBQUMsRUFDakIsRUFBRSxDQUFDLFFBQVEsQ0FBQyxjQUFNLE9BQUEsS0FBSSxDQUFDLElBQUksQ0FBQyxPQUFPLEVBQUUsRUFBbkIsQ0FBbUIsQ0FBQyxDQUN6QyxDQUNKLENBQUM7SUFDTixDQUFDO0lBRU8sZ0NBQWdCLEdBQXhCO1FBQ0ksSUFBSSxDQUFDLE9BQU8sR0FBRyxDQUFDLElBQUksQ0FBQyxPQUFPLEdBQUcsQ0FBQyxDQUFDLEdBQUcsQ0FBQyxDQUFDO1FBQ3RDLElBQUksSUFBSSxDQUFDLFVBQVUsSUFBSSxJQUFJLENBQUMsVUFBVSxDQUFDLElBQUksQ0FBQyxPQUFPLENBQUMsRUFBRTtZQUNsRCxJQUFJLENBQUMsVUFBVSxDQUFDLFdBQVcsR0FBRyxJQUFJLENBQUMsVUFBVSxDQUFDLElBQUksQ0FBQyxPQUFPLENBQUMsQ0FBQztTQUMvRDtJQUNMLENBQUM7SUFFRCw4QkFBYyxHQUFkLFVBQWUsT0FBMEIsRUFBRSxZQUFnQyxFQUFFLGFBQWlDO1FBQzFHLElBQUksSUFBSSxDQUFDLElBQUk7WUFBRSxPQUFPO1FBRXRCLElBQUksSUFBSSxDQUFDLFNBQVMsRUFBRTtZQUNoQixFQUFFLENBQUMsR0FBRyxDQUFDLDBCQUF3QixZQUFZLENBQUMsSUFBSSxDQUFDLElBQUksZUFBVSxhQUFhLENBQUMsSUFBSSxDQUFDLElBQU0sQ0FBQyxDQUFDO1NBQzdGO1FBRUQsSUFBTSxNQUFNLEdBQUcsSUFBSSxDQUFDLHFCQUFxQixDQUFDLGFBQWEsQ0FBQyxDQUFDO1FBQ3pELElBQUksQ0FBQyxNQUFNLEVBQUU7WUFDVCxJQUFNLFFBQU0sR0FBRyxPQUFPLENBQUMsZ0JBQWdCLEVBQUUsQ0FBQyxNQUFNLENBQUM7WUFDakQsSUFBSSxJQUFJLENBQUMsU0FBUyxFQUFFO2dCQUNoQixFQUFFLENBQUMsR0FBRyxDQUFDLDBDQUF3QyxRQUFNLENBQUMsQ0FBQyxDQUFDLE9BQU8sQ0FBQyxDQUFDLENBQUMsVUFBSyxRQUFNLENBQUMsQ0FBQyxDQUFDLE9BQU8sQ0FBQyxDQUFDLENBQUMsTUFBRyxDQUFDLENBQUM7YUFDbEc7WUFDRCxJQUFJLElBQUksQ0FBQyxHQUFHLENBQUMsUUFBTSxDQUFDLENBQUMsQ0FBQyxHQUFHLEdBQUcsRUFBRTtnQkFDMUIsSUFBSSxDQUFDLEdBQUcsSUFBSSxDQUFDLENBQUMsQ0FBQztnQkFDZixJQUFJLElBQUksQ0FBQyxTQUFTLEVBQUU7b0JBQ2hCLEVBQUUsQ0FBQyxHQUFHLENBQUMsb0NBQWtDLElBQUksQ0FBQyxHQUFLLENBQUMsQ0FBQztpQkFDeEQ7YUFDSjtZQUNELE9BQU87U0FDVjtRQUVELElBQU0sR0FBRyxHQUFHLEVBQUUsQ0FBQyxJQUFJLENBQUMsNEJBQTRCLENBQUMsQ0FBQyxZQUFZLENBQUMsU0FBUyxDQUFZLENBQUM7UUFDckYsSUFBSSxDQUFDLE1BQU0sSUFBSSxDQUFDLEdBQUc7WUFBRSxPQUFPO1FBRTVCLElBQU0sUUFBUSxHQUFHLE1BQU0sQ0FBQyxZQUFZLENBQUMsRUFBRSxDQUFDLFNBQVMsQ0FBQyxJQUFJLGFBQWEsQ0FBQyxZQUFZLENBQUMsRUFBRSxDQUFDLFNBQVMsQ0FBQyxDQUFDO1FBQy9GLElBQU0sTUFBTSxHQUFHLE9BQU8sQ0FBQyxnQkFBZ0IsRUFBRSxDQUFDLE1BQU0sQ0FBQztRQUNqRCxJQUFNLFdBQVcsR0FBRyxNQUFNLENBQUMsSUFBSSxDQUFDLENBQUMsR0FBRyxJQUFJLENBQUMsSUFBSSxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUM7UUFDcEQsSUFBTSxXQUFXLEdBQUcsQ0FBQyxDQUFDLFFBQVEsSUFBSSxRQUFRLENBQUMsY0FBYyxDQUFDLENBQUMsSUFBSSxDQUFDLEVBQUUsQ0FBQztRQUNuRSxJQUFNLFVBQVUsR0FBRyxNQUFNLENBQUMsQ0FBQyxHQUFHLElBQUksSUFBSSxXQUFXLENBQUM7UUFDbEQsSUFBTSxLQUFLLEdBQUcsV0FBVyxJQUFJLFdBQVcsSUFBSSxVQUFVLENBQUM7UUFFdkQsSUFBSSxJQUFJLENBQUMsU0FBUyxFQUFFO1lBQ2hCLElBQU0sRUFBRSxHQUFHLFFBQVEsQ0FBQyxDQUFDLENBQUMsUUFBUSxDQUFDLGNBQWMsQ0FBQyxDQUFDLENBQUMsT0FBTyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxLQUFLLENBQUM7WUFDbkUsRUFBRSxDQUFDLEdBQUcsQ0FBQyxzQ0FBb0MsTUFBTSxDQUFDLENBQUMsQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDLFVBQUssTUFBTSxDQUFDLENBQUMsQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDLHNCQUFpQixXQUFXLHFCQUFnQixXQUFXLGtCQUFhLEVBQUUsZUFBVSxLQUFPLENBQUMsQ0FBQztTQUNsTDtRQUVELElBQUksS0FBSyxFQUFFO1lBQ1AsSUFBSSxDQUFDLEdBQUcsRUFBRSxDQUFDO1lBQ1gsSUFBSSxRQUFRLEVBQUU7Z0JBQ1YsUUFBUSxDQUFDLGNBQWMsR0FBRyxFQUFFLENBQUMsRUFBRSxDQUFDLFFBQVEsQ0FBQyxjQUFjLENBQUMsQ0FBQyxFQUFFLEdBQUcsQ0FBQyxDQUFDO2FBQ25FO1lBQ0QsSUFBSSxJQUFJLENBQUMsU0FBUyxFQUFFO2dCQUNoQixFQUFFLENBQUMsR0FBRyxDQUFDLDBEQUEwRCxDQUFDLENBQUM7YUFDdEU7WUFDRCxHQUFHLENBQUMsYUFBYSxFQUFFLENBQUM7WUFDcEIsT0FBTztTQUNWO1FBRUQsSUFBTSxjQUFjLEdBQUcsTUFBTSxDQUFDLE9BQU8sRUFBRSxDQUFDO1FBQ3hDLElBQUksSUFBSSxDQUFDLFNBQVMsRUFBRTtZQUNoQixFQUFFLENBQUMsR0FBRyxDQUFDLGtEQUFnRCxjQUFnQixDQUFDLENBQUM7U0FDNUU7UUFDRCxJQUFJLGNBQWMsRUFBRTtZQUNoQixHQUFHLENBQUMsZUFBZSxFQUFFLENBQUM7U0FDekI7SUFDTCxDQUFDO0lBRU8scUNBQXFCLEdBQTdCLFVBQThCLFFBQTRCO1FBQ3RELElBQU0sTUFBTSxHQUFHLFFBQVEsQ0FBQyxZQUFZLENBQUMsUUFBUSxDQUFXLENBQUM7UUFDekQsSUFBSSxNQUFNLEVBQUU7WUFDUixPQUFPLE1BQU0sQ0FBQztTQUNqQjtRQUVELElBQUksUUFBUSxDQUFDLElBQUksQ0FBQyxNQUFNLEVBQUU7WUFDdEIsT0FBTyxRQUFRLENBQUMsSUFBSSxDQUFDLE1BQU0sQ0FBQyxZQUFZLENBQUMsUUFBUSxDQUFXLENBQUM7U0FDaEU7UUFFRCxPQUFPLElBQUksQ0FBQztJQUNoQixDQUFDO0lBcklEO1FBREMsUUFBUSxFQUFFO3dDQUNRO0lBR25CO1FBREMsUUFBUSxFQUFFOzRDQUNlO0lBTFQsS0FBSztRQUR6QixPQUFPO09BQ2EsS0FBSyxDQXdJekI7SUFBRCxZQUFDO0NBeElELEFBd0lDLENBeElrQyxFQUFFLENBQUMsU0FBUyxHQXdJOUM7a0JBeElvQixLQUFLIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IEdhbWVNZ3IgZnJvbSBcIi4vR2FtZU1nclwiO1xuaW1wb3J0IFBsYXllciBmcm9tIFwiLi9QbGF5ZXJcIjtcblxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEVuZW15IGV4dGVuZHMgY2MuQ29tcG9uZW50IHtcbiAgICBAcHJvcGVydHkoKVxuICAgIHNwZWVkOiBudW1iZXIgPSA1NTtcblxuICAgIEBwcm9wZXJ0eSgpXG4gICAgZGVidWdMb2dzOiBib29sZWFuID0gdHJ1ZTtcblxuICAgIHByaXZhdGUgZGlyOiBudW1iZXIgPSAxO1xuXG4gICAgcHJpdmF0ZSByYjogY2MuUmlnaWRCb2R5ID0gbnVsbDtcblxuICAgIHByaXZhdGUgZGVhZDogYm9vbGVhbiA9IGZhbHNlO1xuXG4gICAgcHJpdmF0ZSBzcHJpdGVDb21wOiBjYy5TcHJpdGUgPSBudWxsO1xuICAgIHByaXZhdGUgd2Fsa0ZyYW1lczogY2MuU3ByaXRlRnJhbWVbXSA9IFtdO1xuICAgIHByaXZhdGUgZGVhZEZyYW1lOiBjYy5TcHJpdGVGcmFtZSA9IG51bGw7XG4gICAgcHJpdmF0ZSB3YWxrSWR4OiBudW1iZXIgPSAwO1xuXG4gICAgc3RhcnQoKSB7XG4gICAgICAgIHRoaXMucmIgPSB0aGlzLmdldENvbXBvbmVudChjYy5SaWdpZEJvZHkpO1xuICAgICAgICB0aGlzLmRpciA9IE1hdGgucmFuZG9tKCkgPiAwLjUgPyAxIDogLTE7XG5cbiAgICAgICAgLy8gQWRkIHNwcml0ZSBjb21wb25lbnQgZm9yIEdvb21iYSB0ZXh0dXJlXG4gICAgICAgIHRoaXMuc3ByaXRlQ29tcCA9IHRoaXMubm9kZS5hZGRDb21wb25lbnQoY2MuU3ByaXRlKTtcbiAgICAgICAgdGhpcy5zcHJpdGVDb21wLnNpemVNb2RlID0gY2MuU3ByaXRlLlNpemVNb2RlLlJBVztcblxuICAgICAgICBjYy5sb2FkZXIubG9hZFJlcygnR29vbWJhJywgY2MuU3ByaXRlQXRsYXMsIChlcnI6IEVycm9yLCBhdGxhczogY2MuU3ByaXRlQXRsYXMpID0+IHtcbiAgICAgICAgICAgIGlmIChlcnIgfHwgIWF0bGFzKSB7IGNjLndhcm4oJ1tFbmVteV0gR29vbWJhIGF0bGFzIG5vdCBsb2FkZWQ6JywgZXJyKTsgcmV0dXJuOyB9XG4gICAgICAgICAgICB0aGlzLndhbGtGcmFtZXMgPSBbXG4gICAgICAgICAgICAgICAgYXRsYXMuZ2V0U3ByaXRlRnJhbWUoJ0dvb21iYV8wJyksXG4gICAgICAgICAgICAgICAgYXRsYXMuZ2V0U3ByaXRlRnJhbWUoJ0dvb21iYV8xJyksXG4gICAgICAgICAgICBdO1xuICAgICAgICAgICAgdGhpcy5kZWFkRnJhbWUgPSBhdGxhcy5nZXRTcHJpdGVGcmFtZSgnR29vbWJhXzInKTtcbiAgICAgICAgICAgIGlmICh0aGlzLndhbGtGcmFtZXNbMF0pIHRoaXMuc3ByaXRlQ29tcC5zcHJpdGVGcmFtZSA9IHRoaXMud2Fsa0ZyYW1lc1swXTtcbiAgICAgICAgICAgIHRoaXMuc2NoZWR1bGUodGhpcy5hZHZhbmNlV2Fsa0ZyYW1lLCAwLjI1KTtcbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgdXBkYXRlKCkge1xuICAgICAgICBpZiAodGhpcy5kZWFkIHx8ICF0aGlzLnJiKSByZXR1cm47XG4gICAgICAgIHRoaXMucmIubGluZWFyVmVsb2NpdHkgPSBjYy52Mih0aGlzLnNwZWVkICogdGhpcy5kaXIsIHRoaXMucmIubGluZWFyVmVsb2NpdHkueSk7XG4gICAgfVxuXG4gICAgZGllKCkge1xuICAgICAgICBpZiAodGhpcy5kZWFkKSByZXR1cm47XG4gICAgICAgIHRoaXMuZGVhZCA9IHRydWU7XG4gICAgICAgIHRoaXMucmIubGluZWFyVmVsb2NpdHkgPSBjYy52MigpO1xuICAgICAgICB0aGlzLnVuc2NoZWR1bGUodGhpcy5hZHZhbmNlV2Fsa0ZyYW1lKTtcbiAgICAgICAgaWYgKHRoaXMuc3ByaXRlQ29tcCAmJiB0aGlzLmRlYWRGcmFtZSkge1xuICAgICAgICAgICAgdGhpcy5zcHJpdGVDb21wLnNwcml0ZUZyYW1lID0gdGhpcy5kZWFkRnJhbWU7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5ub2RlLnJ1bkFjdGlvbihcbiAgICAgICAgICAgIGNjLnNlcXVlbmNlKFxuICAgICAgICAgICAgICAgIGNjLmRlbGF5VGltZSgwLjMpLFxuICAgICAgICAgICAgICAgIGNjLmNhbGxGdW5jKCgpID0+IHRoaXMubm9kZS5kZXN0cm95KCkpLFxuICAgICAgICAgICAgKSxcbiAgICAgICAgKTtcbiAgICB9XG5cbiAgICBwcml2YXRlIGFkdmFuY2VXYWxrRnJhbWUoKSB7XG4gICAgICAgIHRoaXMud2Fsa0lkeCA9ICh0aGlzLndhbGtJZHggKyAxKSAlIDI7XG4gICAgICAgIGlmICh0aGlzLnNwcml0ZUNvbXAgJiYgdGhpcy53YWxrRnJhbWVzW3RoaXMud2Fsa0lkeF0pIHtcbiAgICAgICAgICAgIHRoaXMuc3ByaXRlQ29tcC5zcHJpdGVGcmFtZSA9IHRoaXMud2Fsa0ZyYW1lc1t0aGlzLndhbGtJZHhdO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgb25CZWdpbkNvbnRhY3QoY29udGFjdDogY2MuUGh5c2ljc0NvbnRhY3QsIHNlbGZDb2xsaWRlcjogY2MuUGh5c2ljc0NvbGxpZGVyLCBvdGhlckNvbGxpZGVyOiBjYy5QaHlzaWNzQ29sbGlkZXIpIHtcbiAgICAgICAgaWYgKHRoaXMuZGVhZCkgcmV0dXJuO1xuXG4gICAgICAgIGlmICh0aGlzLmRlYnVnTG9ncykge1xuICAgICAgICAgICAgY2MubG9nKGBbRW5lbXldIGNvbnRhY3Qgc2VsZj0ke3NlbGZDb2xsaWRlci5ub2RlLm5hbWV9IG90aGVyPSR7b3RoZXJDb2xsaWRlci5ub2RlLm5hbWV9YCk7XG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBwbGF5ZXIgPSB0aGlzLmdldFBsYXllckZyb21Db2xsaWRlcihvdGhlckNvbGxpZGVyKTtcbiAgICAgICAgaWYgKCFwbGF5ZXIpIHtcbiAgICAgICAgICAgIGNvbnN0IG5vcm1hbCA9IGNvbnRhY3QuZ2V0V29ybGRNYW5pZm9sZCgpLm5vcm1hbDtcbiAgICAgICAgICAgIGlmICh0aGlzLmRlYnVnTG9ncykge1xuICAgICAgICAgICAgICAgIGNjLmxvZyhgW0VuZW15XSBub24tcGxheWVyIGNvbGxpc2lvbiBub3JtYWw9KCR7bm9ybWFsLngudG9GaXhlZCgyKX0sICR7bm9ybWFsLnkudG9GaXhlZCgyKX0pYCk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoTWF0aC5hYnMobm9ybWFsLngpID4gMC41KSB7XG4gICAgICAgICAgICAgICAgdGhpcy5kaXIgKj0gLTE7XG4gICAgICAgICAgICAgICAgaWYgKHRoaXMuZGVidWdMb2dzKSB7XG4gICAgICAgICAgICAgICAgICAgIGNjLmxvZyhgW0VuZW15XSB0dXJuZWQgYXJvdW5kLCBuZXcgZGlyPSR7dGhpcy5kaXJ9YCk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgbWdyID0gY2MuZmluZChcIkNhbnZhcy9NYWluIENhbWVyYS9HYW1lTWdyXCIpLmdldENvbXBvbmVudChcIkdhbWVNZ3JcIikgYXMgR2FtZU1ncjtcbiAgICAgICAgaWYgKCFwbGF5ZXIgfHwgIW1ncikgcmV0dXJuO1xuXG4gICAgICAgIGNvbnN0IHBsYXllclJiID0gcGxheWVyLmdldENvbXBvbmVudChjYy5SaWdpZEJvZHkpIHx8IG90aGVyQ29sbGlkZXIuZ2V0Q29tcG9uZW50KGNjLlJpZ2lkQm9keSk7XG4gICAgICAgIGNvbnN0IG5vcm1hbCA9IGNvbnRhY3QuZ2V0V29ybGRNYW5pZm9sZCgpLm5vcm1hbDtcbiAgICAgICAgY29uc3QgcGxheWVyQWJvdmUgPSBwbGF5ZXIubm9kZS55ID4gdGhpcy5ub2RlLnkgKyA2O1xuICAgICAgICBjb25zdCBmYWxsaW5nRmFzdCA9ICEhcGxheWVyUmIgJiYgcGxheWVyUmIubGluZWFyVmVsb2NpdHkueSA8PSAtMjA7XG4gICAgICAgIGNvbnN0IHRvcENvbnRhY3QgPSBub3JtYWwueSA+IDAuMzUgfHwgcGxheWVyQWJvdmU7XG4gICAgICAgIGNvbnN0IHN0b21wID0gZmFsbGluZ0Zhc3QgJiYgcGxheWVyQWJvdmUgJiYgdG9wQ29udGFjdDtcblxuICAgICAgICBpZiAodGhpcy5kZWJ1Z0xvZ3MpIHtcbiAgICAgICAgICAgIGNvbnN0IHZ5ID0gcGxheWVyUmIgPyBwbGF5ZXJSYi5saW5lYXJWZWxvY2l0eS55LnRvRml4ZWQoMSkgOiBcIm4vYVwiO1xuICAgICAgICAgICAgY2MubG9nKGBbRW5lbXldIHBsYXllciBjb2xsaXNpb24gbm9ybWFsPSgke25vcm1hbC54LnRvRml4ZWQoMil9LCAke25vcm1hbC55LnRvRml4ZWQoMil9KSBwbGF5ZXJBYm92ZT0ke3BsYXllckFib3ZlfSBmYWxsaW5nRmFzdD0ke2ZhbGxpbmdGYXN0fSBwbGF5ZXJWeT0ke3Z5fSBzdG9tcD0ke3N0b21wfWApO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHN0b21wKSB7XG4gICAgICAgICAgICB0aGlzLmRpZSgpO1xuICAgICAgICAgICAgaWYgKHBsYXllclJiKSB7XG4gICAgICAgICAgICAgICAgcGxheWVyUmIubGluZWFyVmVsb2NpdHkgPSBjYy52MihwbGF5ZXJSYi5saW5lYXJWZWxvY2l0eS54LCAyNjApO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKHRoaXMuZGVidWdMb2dzKSB7XG4gICAgICAgICAgICAgICAgY2MubG9nKFwiW0VuZW15XSBzdG9tcCBjb25maXJtZWQgLT4gZW5lbXkgZGllcyBhbmQgcGxheWVyIGJvdW5jZXNcIik7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBtZ3Iub25FbmVteUtpbGxlZCgpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3Qgc2hvdWxkTG9zZUxpZmUgPSBwbGF5ZXIudGFrZUhpdCgpO1xuICAgICAgICBpZiAodGhpcy5kZWJ1Z0xvZ3MpIHtcbiAgICAgICAgICAgIGNjLmxvZyhgW0VuZW15XSBzaWRlL2JhZCBjb250YWN0IC0+IHBsYXllci50YWtlSGl0KCk9JHtzaG91bGRMb3NlTGlmZX1gKTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoc2hvdWxkTG9zZUxpZmUpIHtcbiAgICAgICAgICAgIG1nci5vblBsYXllckRhbWFnZWQoKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHByaXZhdGUgZ2V0UGxheWVyRnJvbUNvbGxpZGVyKGNvbGxpZGVyOiBjYy5QaHlzaWNzQ29sbGlkZXIpOiBQbGF5ZXIgfCBudWxsIHtcbiAgICAgICAgY29uc3QgZGlyZWN0ID0gY29sbGlkZXIuZ2V0Q29tcG9uZW50KFwiUGxheWVyXCIpIGFzIFBsYXllcjtcbiAgICAgICAgaWYgKGRpcmVjdCkge1xuICAgICAgICAgICAgcmV0dXJuIGRpcmVjdDtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChjb2xsaWRlci5ub2RlLnBhcmVudCkge1xuICAgICAgICAgICAgcmV0dXJuIGNvbGxpZGVyLm5vZGUucGFyZW50LmdldENvbXBvbmVudChcIlBsYXllclwiKSBhcyBQbGF5ZXI7XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG59XG4iXX0=