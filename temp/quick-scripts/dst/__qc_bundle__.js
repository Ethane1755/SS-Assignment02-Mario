
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/__qc_index__.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}
require('./assets/Scripts/BrickBlock');
require('./assets/Scripts/Coin');
require('./assets/Scripts/Enemy');
require('./assets/Scripts/GameMgr');
require('./assets/Scripts/Mushroom');
require('./assets/Scripts/Platform');
require('./assets/Scripts/Player');
require('./assets/Scripts/QuestionBlock');
require('./assets/Scripts/StartupMgr');
require('./assets/migration/use_reversed_rotateTo');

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
//------QC-SOURCE-SPLIT------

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
//------QC-SOURCE-SPLIT------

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9TY3JpcHRzL0VuZW15LnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7QUFHTSxJQUFBLEtBQXdCLEVBQUUsQ0FBQyxVQUFVLEVBQW5DLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBa0IsQ0FBQztBQUc1QztJQUFtQyx5QkFBWTtJQUEvQztRQUFBLHFFQXdJQztRQXRJRyxXQUFLLEdBQVcsRUFBRSxDQUFDO1FBR25CLGVBQVMsR0FBWSxJQUFJLENBQUM7UUFFbEIsU0FBRyxHQUFXLENBQUMsQ0FBQztRQUVoQixRQUFFLEdBQWlCLElBQUksQ0FBQztRQUV4QixVQUFJLEdBQVksS0FBSyxDQUFDO1FBRXRCLGdCQUFVLEdBQWMsSUFBSSxDQUFDO1FBQzdCLGdCQUFVLEdBQXFCLEVBQUUsQ0FBQztRQUNsQyxlQUFTLEdBQW1CLElBQUksQ0FBQztRQUNqQyxhQUFPLEdBQVcsQ0FBQyxDQUFDOztJQXdIaEMsQ0FBQztJQXRIRyxxQkFBSyxHQUFMO1FBQUEsaUJBa0JDO1FBakJHLElBQUksQ0FBQyxFQUFFLEdBQUcsSUFBSSxDQUFDLFlBQVksQ0FBQyxFQUFFLENBQUMsU0FBUyxDQUFDLENBQUM7UUFDMUMsSUFBSSxDQUFDLEdBQUcsR0FBRyxJQUFJLENBQUMsTUFBTSxFQUFFLEdBQUcsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDO1FBRXhDLDBDQUEwQztRQUMxQyxJQUFJLENBQUMsVUFBVSxHQUFHLElBQUksQ0FBQyxJQUFJLENBQUMsWUFBWSxDQUFDLEVBQUUsQ0FBQyxNQUFNLENBQUMsQ0FBQztRQUNwRCxJQUFJLENBQUMsVUFBVSxDQUFDLFFBQVEsR0FBRyxFQUFFLENBQUMsTUFBTSxDQUFDLFFBQVEsQ0FBQyxHQUFHLENBQUM7UUFFbEQsRUFBRSxDQUFDLE1BQU0sQ0FBQyxPQUFPLENBQUMsUUFBUSxFQUFFLEVBQUUsQ0FBQyxXQUFXLEVBQUUsVUFBQyxHQUFVLEVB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QUFJLGNBQWMsRUFBRTtZQUNoQixHQUFHLENBQUMsZUFBZSxFQUFFLENBQUM7U0FDekI7SUFDTCxDQUFDO0lBRU8scUNBQXFCLEdBQTdCLFVBQThCLFFBQTRCO1FBQ3RELElBQU0sTUFBTSxHQUFHLFFBQVEsQ0FBQyxZQUFZLENBQUMsUUFBUSxDQUFXLENBQUM7UUFDekQsSUFBSSxNQUFNLEVBQUU7WUFDUixPQUFPLE1BQU0sQ0FBQztTQUNqQjtRQUVELElBQUksUUFBUSxDQUFDLElBQUksQ0FBQyxNQUFNLEVBQUU7WUFDdEIsT0FBTyxRQUFRLENBQUMsSUFBSSxDQUFDLE1BQU0sQ0FBQyxZQUFZLENBQUMsUUFBUSxDQUFXLENBQUM7U0FDaEU7UUFFRCxPQUFPLElBQUksQ0FBQztJQUNoQixDQUFDO0lBcklEO1FBREMsUUFBUSxFQUFFO3dDQUNRO0lBR25CO1FBREMsUUFBUSxFQUFFOzRDQUNlO0lBTFQsS0FBSztRQUR6QixPQUFPO09BQ2EsS0FBSyxDQXdJekI7SUFBRCxZQUFDO0NBeElELEFBd0lDLENBeElrQyxFQUFFLENBQUMsU0FBUyxHQXdJOUM7a0JBeElvQixLQUFLIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IEdhbWVNZ3IgZnJvbSBcIi4vR2FtZU1nclwiO1xuaW1wb3J0IFBsYXllciBmcm9tIFwiLi9QbGF5ZXJcIjtcblxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEVuZW15IGV4dGVuZHMgY2MuQ29tcG9uZW50IHtcbiAgICBAcHJvcGVydHkoKVxuICAgIHNwZWVkOiBudW1iZXIgPSA1NTtcblxuICAgIEBwcm9wZXJ0eSgpXG4gICAgZGVidWdMb2dzOiBib29sZWFuID0gdHJ1ZTtcblxuICAgIHByaXZhdGUgZGlyOiBudW1iZXIgPSAxO1xuXG4gICAgcHJpdmF0ZSByYjogY2MuUmlnaWRCb2R5ID0gbnVsbDtcblxuICAgIHByaXZhdGUgZGVhZDogYm9vbGVhbiA9IGZhbHNlO1xuXG4gICAgcHJpdmF0ZSBzcHJpdGVDb21wOiBjYy5TcHJpdGUgPSBudWxsO1xuICAgIHByaXZhdGUgd2Fsa0ZyYW1lczogY2MuU3ByaXRlRnJhbWVbXSA9IFtdO1xuICAgIHByaXZhdGUgZGVhZEZyYW1lOiBjYy5TcHJpdGVGcmFtZSA9IG51bGw7XG4gICAgcHJpdmF0ZSB3YWxrSWR4OiBudW1iZXIgPSAwO1xuXG4gICAgc3RhcnQoKSB7XG4gICAgICAgIHRoaXMucmIgPSB0aGlzLmdldENvbXBvbmVudChjYy5SaWdpZEJvZHkpO1xuICAgICAgICB0aGlzLmRpciA9IE1hdGgucmFuZG9tKCkgPiAwLjUgPyAxIDogLTE7XG5cbiAgICAgICAgLy8gQWRkIHNwcml0ZSBjb21wb25lbnQgZm9yIEdvb21iYSB0ZXh0dXJlXG4gICAgICAgIHRoaXMuc3ByaXRlQ29tcCA9IHRoaXMubm9kZS5hZGRDb21wb25lbnQoY2MuU3ByaXRlKTtcbiAgICAgICAgdGhpcy5zcHJpdGVDb21wLnNpemVNb2RlID0gY2MuU3ByaXRlLlNpemVNb2RlLlJBVztcblxuICAgICAgICBjYy5sb2FkZXIubG9hZFJlcygnR29vbWJhJywgY2MuU3ByaXRlQXRsYXMsIChlcnI6IEVycm9yLCBhdGxhczogY2MuU3ByaXRlQXRsYXMpID0+IHtcbiAgICAgICAgICAgIGlmIChlcnIgfHwgIWF0bGFzKSB7IGNjLndhcm4oJ1tFbmVteV0gR29vbWJhIGF0bGFzIG5vdCBsb2FkZWQ6JywgZXJyKTsgcmV0dXJuOyB9XG4gICAgICAgICAgICB0aGlzLndhbGtGcmFtZXMgPSBbXG4gICAgICAgICAgICAgICAgYXRsYXMuZ2V0U3ByaXRlRnJhbWUoJ0dvb21iYV8wJyksXG4gICAgICAgICAgICAgICAgYXRsYXMuZ2V0U3ByaXRlRnJhbWUoJ0dvb21iYV8xJyksXG4gICAgICAgICAgICBdO1xuICAgICAgICAgICAgdGhpcy5kZWFkRnJhbWUgPSBhdGxhcy5nZXRTcHJpdGVGcmFtZSgnR29vbWJhXzInKTtcbiAgICAgICAgICAgIGlmICh0aGlzLndhbGtGcmFtZXNbMF0pIHRoaXMuc3ByaXRlQ29tcC5zcHJpdGVGcmFtZSA9IHRoaXMud2Fsa0ZyYW1lc1swXTtcbiAgICAgICAgICAgIHRoaXMuc2NoZWR1bGUodGhpcy5hZHZhbmNlV2Fsa0ZyYW1lLCAwLjI1KTtcbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgdXBkYXRlKCkge1xuICAgICAgICBpZiAodGhpcy5kZWFkIHx8ICF0aGlzLnJiKSByZXR1cm47XG4gICAgICAgIHRoaXMucmIubGluZWFyVmVsb2NpdHkgPSBjYy52Mih0aGlzLnNwZWVkICogdGhpcy5kaXIsIHRoaXMucmIubGluZWFyVmVsb2NpdHkueSk7XG4gICAgfVxuXG4gICAgZGllKCkge1xuICAgICAgICBpZiAodGhpcy5kZWFkKSByZXR1cm47XG4gICAgICAgIHRoaXMuZGVhZCA9IHRydWU7XG4gICAgICAgIHRoaXMucmIubGluZWFyVmVsb2NpdHkgPSBjYy52MigpO1xuICAgICAgICB0aGlzLnVuc2NoZWR1bGUodGhpcy5hZHZhbmNlV2Fsa0ZyYW1lKTtcbiAgICAgICAgaWYgKHRoaXMuc3ByaXRlQ29tcCAmJiB0aGlzLmRlYWRGcmFtZSkge1xuICAgICAgICAgICAgdGhpcy5zcHJpdGVDb21wLnNwcml0ZUZyYW1lID0gdGhpcy5kZWFkRnJhbWU7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5ub2RlLnJ1bkFjdGlvbihcbiAgICAgICAgICAgIGNjLnNlcXVlbmNlKFxuICAgICAgICAgICAgICAgIGNjLmRlbGF5VGltZSgwLjMpLFxuICAgICAgICAgICAgICAgIGNjLmNhbGxGdW5jKCgpID0+IHRoaXMubm9kZS5kZXN0cm95KCkpLFxuICAgICAgICAgICAgKSxcbiAgICAgICAgKTtcbiAgICB9XG5cbiAgICBwcml2YXRlIGFkdmFuY2VXYWxrRnJhbWUoKSB7XG4gICAgICAgIHRoaXMud2Fsa0lkeCA9ICh0aGlzLndhbGtJZHggKyAxKSAlIDI7XG4gICAgICAgIGlmICh0aGlzLnNwcml0ZUNvbXAgJiYgdGhpcy53YWxrRnJhbWVzW3RoaXMud2Fsa0lkeF0pIHtcbiAgICAgICAgICAgIHRoaXMuc3ByaXRlQ29tcC5zcHJpdGVGcmFtZSA9IHRoaXMud2Fsa0ZyYW1lc1t0aGlzLndhbGtJZHhdO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgb25CZWdpbkNvbnRhY3QoY29udGFjdDogY2MuUGh5c2ljc0NvbnRhY3QsIHNlbGZDb2xsaWRlcjogY2MuUGh5c2ljc0NvbGxpZGVyLCBvdGhlckNvbGxpZGVyOiBjYy5QaHlzaWNzQ29sbGlkZXIpIHtcbiAgICAgICAgaWYgKHRoaXMuZGVhZCkgcmV0dXJuO1xuXG4gICAgICAgIGlmICh0aGlzLmRlYnVnTG9ncykge1xuICAgICAgICAgICAgY2MubG9nKGBbRW5lbXldIGNvbnRhY3Qgc2VsZj0ke3NlbGZDb2xsaWRlci5ub2RlLm5hbWV9IG90aGVyPSR7b3RoZXJDb2xsaWRlci5ub2RlLm5hbWV9YCk7XG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBwbGF5ZXIgPSB0aGlzLmdldFBsYXllckZyb21Db2xsaWRlcihvdGhlckNvbGxpZGVyKTtcbiAgICAgICAgaWYgKCFwbGF5ZXIpIHtcbiAgICAgICAgICAgIGNvbnN0IG5vcm1hbCA9IGNvbnRhY3QuZ2V0V29ybGRNYW5pZm9sZCgpLm5vcm1hbDtcbiAgICAgICAgICAgIGlmICh0aGlzLmRlYnVnTG9ncykge1xuICAgICAgICAgICAgICAgIGNjLmxvZyhgW0VuZW15XSBub24tcGxheWVyIGNvbGxpc2lvbiBub3JtYWw9KCR7bm9ybWFsLngudG9GaXhlZCgyKX0sICR7bm9ybWFsLnkudG9GaXhlZCgyKX0pYCk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoTWF0aC5hYnMobm9ybWFsLngpID4gMC41KSB7XG4gICAgICAgICAgICAgICAgdGhpcy5kaXIgKj0gLTE7XG4gICAgICAgICAgICAgICAgaWYgKHRoaXMuZGVidWdMb2dzKSB7XG4gICAgICAgICAgICAgICAgICAgIGNjLmxvZyhgW0VuZW15XSB0dXJuZWQgYXJvdW5kLCBuZXcgZGlyPSR7dGhpcy5kaXJ9YCk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgbWdyID0gY2MuZmluZChcIkNhbnZhcy9NYWluIENhbWVyYS9HYW1lTWdyXCIpLmdldENvbXBvbmVudChcIkdhbWVNZ3JcIikgYXMgR2FtZU1ncjtcbiAgICAgICAgaWYgKCFwbGF5ZXIgfHwgIW1ncikgcmV0dXJuO1xuXG4gICAgICAgIGNvbnN0IHBsYXllclJiID0gcGxheWVyLmdldENvbXBvbmVudChjYy5SaWdpZEJvZHkpIHx8IG90aGVyQ29sbGlkZXIuZ2V0Q29tcG9uZW50KGNjLlJpZ2lkQm9keSk7XG4gICAgICAgIGNvbnN0IG5vcm1hbCA9IGNvbnRhY3QuZ2V0V29ybGRNYW5pZm9sZCgpLm5vcm1hbDtcbiAgICAgICAgY29uc3QgcGxheWVyQWJvdmUgPSBwbGF5ZXIubm9kZS55ID4gdGhpcy5ub2RlLnkgKyA2O1xuICAgICAgICBjb25zdCBmYWxsaW5nRmFzdCA9ICEhcGxheWVyUmIgJiYgcGxheWVyUmIubGluZWFyVmVsb2NpdHkueSA8PSAtMjA7XG4gICAgICAgIGNvbnN0IHRvcENvbnRhY3QgPSBub3JtYWwueSA+IDAuMzUgfHwgcGxheWVyQWJvdmU7XG4gICAgICAgIGNvbnN0IHN0b21wID0gZmFsbGluZ0Zhc3QgJiYgcGxheWVyQWJvdmUgJiYgdG9wQ29udGFjdDtcblxuICAgICAgICBpZiAodGhpcy5kZWJ1Z0xvZ3MpIHtcbiAgICAgICAgICAgIGNvbnN0IHZ5ID0gcGxheWVyUmIgPyBwbGF5ZXJSYi5saW5lYXJWZWxvY2l0eS55LnRvRml4ZWQoMSkgOiBcIm4vYVwiO1xuICAgICAgICAgICAgY2MubG9nKGBbRW5lbXldIHBsYXllciBjb2xsaXNpb24gbm9ybWFsPSgke25vcm1hbC54LnRvRml4ZWQoMil9LCAke25vcm1hbC55LnRvRml4ZWQoMil9KSBwbGF5ZXJBYm92ZT0ke3BsYXllckFib3ZlfSBmYWxsaW5nRmFzdD0ke2ZhbGxpbmdGYXN0fSBwbGF5ZXJWeT0ke3Z5fSBzdG9tcD0ke3N0b21wfWApO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHN0b21wKSB7XG4gICAgICAgICAgICB0aGlzLmRpZSgpO1xuICAgICAgICAgICAgaWYgKHBsYXllclJiKSB7XG4gICAgICAgICAgICAgICAgcGxheWVyUmIubGluZWFyVmVsb2NpdHkgPSBjYy52MihwbGF5ZXJSYi5saW5lYXJWZWxvY2l0eS54LCAyNjApO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKHRoaXMuZGVidWdMb2dzKSB7XG4gICAgICAgICAgICAgICAgY2MubG9nKFwiW0VuZW15XSBzdG9tcCBjb25maXJtZWQgLT4gZW5lbXkgZGllcyBhbmQgcGxheWVyIGJvdW5jZXNcIik7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBtZ3Iub25FbmVteUtpbGxlZCgpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3Qgc2hvdWxkTG9zZUxpZmUgPSBwbGF5ZXIudGFrZUhpdCgpO1xuICAgICAgICBpZiAodGhpcy5kZWJ1Z0xvZ3MpIHtcbiAgICAgICAgICAgIGNjLmxvZyhgW0VuZW15XSBzaWRlL2JhZCBjb250YWN0IC0+IHBsYXllci50YWtlSGl0KCk9JHtzaG91bGRMb3NlTGlmZX1gKTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoc2hvdWxkTG9zZUxpZmUpIHtcbiAgICAgICAgICAgIG1nci5vblBsYXllckRhbWFnZWQoKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHByaXZhdGUgZ2V0UGxheWVyRnJvbUNvbGxpZGVyKGNvbGxpZGVyOiBjYy5QaHlzaWNzQ29sbGlkZXIpOiBQbGF5ZXIgfCBudWxsIHtcbiAgICAgICAgY29uc3QgZGlyZWN0ID0gY29sbGlkZXIuZ2V0Q29tcG9uZW50KFwiUGxheWVyXCIpIGFzIFBsYXllcjtcbiAgICAgICAgaWYgKGRpcmVjdCkge1xuICAgICAgICAgICAgcmV0dXJuIGRpcmVjdDtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChjb2xsaWRlci5ub2RlLnBhcmVudCkge1xuICAgICAgICAgICAgcmV0dXJuIGNvbGxpZGVyLm5vZGUucGFyZW50LmdldENvbXBvbmVudChcIlBsYXllclwiKSBhcyBQbGF5ZXI7XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG59XG4iXX0=
//------QC-SOURCE-SPLIT------

                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/Scripts/GameMgr.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '9eafa6oJfhL2YaT2IrMk8jP', 'GameMgr');
// Scripts/GameMgr.ts

Object.defineProperty(exports, "__esModule", { value: true });
var Player_1 = require("./Player");
var Enemy_1 = require("./Enemy");
var QuestionBlock_1 = require("./QuestionBlock");
var BrickBlock_1 = require("./BrickBlock");
var Coin_1 = require("./Coin");
var StartupMgr_1 = require("./StartupMgr");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var GameMgr = /** @class */ (function (_super) {
    __extends(GameMgr, _super);
    function GameMgr() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.noDieMode = false;
        _this.background = null;
        _this.wall = null;
        _this.player = null;
        _this.platforms = null;
        _this.platformPrefabs = [];
        _this.startIcon = null;
        _this.pauseIcon = null;
        _this.scoreNode = null;
        _this.highestScoreNode = null;
        _this.camera = null;
        _this.lifeLabel = null;
        _this.timerLabel = null;
        _this.levelHintLabel = null;
        _this.bgm = null;
        _this.debugCollider = null;
        _this.physicManager = null;
        _this.score = 0;
        _this.highestScore = 0;
        _this.pause = false;
        _this.inGame = false;
        _this.scoreInterval = 200;
        _this.nextTarget = 0;
        _this.maxLives = 3;
        _this.lives = 3;
        _this.totalTime = 120;
        _this.remainTime = 120;
        _this.selectedLevel = 1;
        _this.levelEnemyRate = 0.08;
        _this.scoreTimer = 0;
        _this.coins = 0;
        _this.hudScoreLabel = null;
        _this.hudCoinLabel = null;
        _this.hudTimeLabel = null;
        _this.hudHeartsLabel = null;
        _this.startupMgrComp = null;
        _this.playerName = 'PLAYER';
        _this.cameraBaseY = -62;
        _this.cameraLeadX = 52;
        _this.tileSize = 16;
        _this.stageTileLength = 206;
        _this.stageStartX = -152;
        _this.groundTopY = -168;
        _this.flagX = 0;
        _this.cameraMaxX = 0;
        _this.levelCleared = false;
        return _this;
    }
    GameMgr.prototype.onLoad = function () {
        this.physicManager = cc.director.getPhysicsManager();
        this.physicManager.enabled = true;
        this.physicManager.gravity = cc.v2(0, -200);
        cc.systemEvent.on(cc.SystemEvent.EventType.KEY_DOWN, this.onKeyDown, this);
    };
    GameMgr.prototype.start = function () {
        this.debugCollider = this.node.getChildByName("DebugCollider");
        if (this.debugCollider) {
            this.debugCollider.active = this.noDieMode;
        }
        var legacyBar = this.findNodeByName(cc.find("Canvas"), "bar");
        if (legacyBar) {
            legacyBar.active = false;
        }
        if (this.startIcon) {
            this.startIcon.active = false;
        }
        this.updateHighestScore(0);
        this.coins = 0;
        this.ensureHud();
        this.applyLevelConfig(this.selectedLevel);
        this.updateLifeLabel();
        this.updateTimerLabel();
        this.updateLevelHint();
        this.buildWorld11();
        // Hide player until the user clicks Start
        if (this.player) {
            this.player.node.active = false;
        }
        // Create startup page overlay (parented to this.node = GameMgr screen space)
        var startupNode = new cc.Node('StartupMgr');
        startupNode.parent = this.node;
        startupNode.zIndex = 50;
        this.startupMgrComp = startupNode.addComponent(StartupMgr_1.default);
        this.startupMgrComp.init();
        this.startupMgrComp.show();
    };
    GameMgr.prototype.onDestroy = function () {
        cc.systemEvent.off(cc.SystemEvent.EventType.KEY_DOWN, this.onKeyDown, this);
    };
    GameMgr.prototype.update = function (dt) {
        if (!this.inGame) {
            this.camera.position = cc.v2(this.tileToX(8), this.cameraBaseY);
            this.background.x = 0;
            this.updateLevelHint();
            return;
        }
        this.remainTime = Math.max(0, this.remainTime - dt);
        this.updateTimerLabel();
        if (this.remainTime <= 0) {
            this.loseLife();
            return;
        }
        var targetX = Math.min(this.cameraMaxX, this.player.node.x - this.cameraLeadX);
        if (targetX > this.camera.x) {
            this.camera.x = targetX;
        }
        this.camera.y = this.cameraBaseY;
        this.background.x = this.camera.x * 0.35;
        if (this.player.node.y <= -250) {
            this.loseLife();
            return;
        }
        if (!this.levelCleared && this.player.node.x >= this.flagX) {
            this.onReachFlagpole();
            return;
        }
        this.scoreTimer += dt;
        if (this.player.node.x >= this.nextTarget) {
            this.updateScore(this.score + 1);
            this.nextTarget += this.scoreInterval;
        }
        if (this.scoreTimer >= 1) {
            this.scoreTimer = 0;
            this.updateScore(this.score + 1);
        }
        if (this.debugCollider) {
            this.debugCollider.y = 22;
        }
    };
    GameMgr.prototype.gameStart = function () {
        this.startIcon.active = false;
        this.inGame = true;
        this.levelCleared = false;
        this.buildWorld11();
        if (this.score > this.highestScore) {
            this.updateHighestScore(this.score);
        }
        this.updateScore(0);
        this.coins = 0;
        this.lives = this.maxLives;
        this.remainTime = this.totalTime;
        this.scoreTimer = 0;
        this.updateLifeLabel();
        this.updateTimerLabel();
        this.updateCoinLabel();
        this.player.node.active = true;
        this.player.setRebornPosition(cc.v2(this.tileToX(2), this.groundTopY + 1));
        this.player.setHorizontalBounds(this.tileToX(0) - 8, this.tileToX(this.stageTileLength));
        this.player.reborn();
        this.camera.position = cc.v2(this.tileToX(8), this.cameraBaseY);
        this.nextTarget = this.player.node.x + this.scoreInterval;
        cc.audioEngine.playMusic(this.bgm, true);
    };
    GameMgr.prototype.gamePause = function () {
        this.pause = !this.pause;
        if (this.pause) {
            this.pauseIcon.active = true;
            this.scheduleOnce(function () { return cc.game.pause(); }, 0.1);
        }
        else {
            this.pauseIcon.active = false;
            cc.game.resume();
        }
    };
    GameMgr.prototype.gameOver = function () {
        if (this.startIcon) {
            this.startIcon.active = false;
        }
        this.player.node.active = false;
        this.inGame = false;
        cc.audioEngine.stopMusic();
        StartupMgr_1.default.saveScore(this.playerName, this.score);
        if (this.startupMgrComp) {
            this.startupMgrComp.show(this.score);
        }
    };
    GameMgr.prototype.loseLife = function () {
        if (!this.inGame) {
            return;
        }
        this.lives -= 1;
        this.updateLifeLabel();
        this.player.playerDie();
        if (this.lives <= 0) {
            this.gameOver();
            return;
        }
        this.player.reborn();
        this.camera.position = cc.v2(this.tileToX(8), this.cameraBaseY);
    };
    GameMgr.prototype.onEnemyKilled = function () {
        this.updateScore(this.score + 10);
    };
    GameMgr.prototype.onPlayerDamaged = function () {
        if (!this.inGame) {
            return;
        }
        this.loseLife();
    };
    GameMgr.prototype.gameEnd = function () {
        cc.game.end();
    };
    GameMgr.prototype.setPlayerName = function (name) {
        this.playerName = (name || 'PLAYER').trim() || 'PLAYER';
    };
    GameMgr.prototype.applyLevelConfig = function (level) {
        this.selectedLevel = level;
        if (level === 2) {
            this.totalTime = 95;
            this.levelEnemyRate = 0.12;
        }
        else {
            this.totalTime = 120;
            this.levelEnemyRate = 0.08;
        }
        this.remainTime = this.totalTime;
    };
    GameMgr.prototype.onKeyDown = function (event) {
        if (this.inGame) {
            return;
        }
        if (event.keyCode === cc.macro.KEY["1"]) {
            this.applyLevelConfig(1);
        }
        else if (event.keyCode === cc.macro.KEY["2"]) {
            this.applyLevelConfig(2);
        }
    };
    GameMgr.prototype.ensureHud = function () {
        // Hide legacy scene score/timer nodes so only the HUD strip is visible
        if (this.scoreNode) {
            this.scoreNode.active = false;
        }
        if (this.highestScoreNode) {
            this.highestScoreNode.active = false;
        }
        if (this.timerLabel) {
            this.timerLabel.node.active = false;
        }
        if (!this.lifeLabel) {
            this.lifeLabel = this.createHudLabel("LifeLabel", cc.v2(-390, 220), 20);
        }
        if (!this.levelHintLabel) {
            this.levelHintLabel = this.createHudLabel("LevelHint", cc.v2(0, -200), 16);
        }
        // Remove stale HUD strip and hearts row from previous game session
        var stale = this.node.getChildByName("HUDStrip");
        if (stale) {
            stale.destroy();
        }
        var staleHearts = this.node.getChildByName("HeartsRow");
        if (staleHearts) {
            staleHearts.destroy();
        }
        var strip = new cc.Node("HUDStrip");
        strip.parent = this.node;
        this.buildHudStrip(strip);
        // Hearts row – outside the strip so bitmap font is NOT applied to it
        var heartsNode = new cc.Node("HeartsRow");
        heartsNode.parent = this.node;
        heartsNode.position = cc.v2(-385, 252);
        heartsNode.color = new cc.Color(255, 80, 80, 255);
        var heartsLbl = heartsNode.addComponent(cc.Label);
        heartsLbl.string = '\u2665 \u2665 \u2665';
        heartsLbl.fontSize = 18;
        heartsLbl.lineHeight = 20;
        heartsLbl.horizontalAlign = cc.Label.HorizontalAlign.LEFT;
        this.hudHeartsLabel = heartsLbl;
        cc.loader.loadRes('white_font', cc.BitmapFont, function (err, font) {
            if (err || !font) {
                cc.warn('[HUD] white_font not loaded:', err);
                return;
            }
            var labels = strip.getComponentsInChildren(cc.Label);
            for (var i = 0; i < labels.length; i++) {
                labels[i].font = font;
            }
        });
    };
    /** Builds the top Mario-style HUD strip (MARIO/score, coin×count, WORLD, TIME). */
    GameMgr.prototype.buildHudStrip = function (strip) {
        var SCALE = 2;
        var TOP = 300;
        var VAL_Y = TOP - 24;
        // --- MARIO + score (left) ---
        this.hudMakeLabel(strip, 'MARIO', cc.v2(-365, TOP), SCALE);
        var scoreNode = this.hudMakeLabel(strip, '000000', cc.v2(-365, VAL_Y), SCALE);
        this.hudScoreLabel = scoreNode.getComponent(cc.Label);
        // --- Coin icon ---
        var coinIconNode = new cc.Node('CoinIcon');
        coinIconNode.parent = strip;
        coinIconNode.position = cc.v2(-148, TOP - 12);
        coinIconNode.scale = SCALE;
        cc.loader.loadRes('items', cc.SpriteAtlas, function (err, atlas) {
            if (err || !atlas) {
                return;
            }
            var sp = coinIconNode.addComponent(cc.Sprite);
            sp.sizeMode = cc.Sprite.SizeMode.RAW;
            var frame = atlas.getSpriteFrame('items_1');
            if (frame) {
                sp.spriteFrame = frame;
            }
        });
        // --- Coin count (X + 2-digit number) ---
        var coinNode = this.hudMakeLabel(strip, 'X00', cc.v2(-118, TOP - 12), SCALE);
        this.hudCoinLabel = coinNode.getComponent(cc.Label);
        // --- WORLD + world ID (center) ---
        this.hudMakeLabel(strip, 'WORLD', cc.v2(35, TOP), SCALE);
        // "1-1" uses a plain white system label since bitmap font lacks the dash
        var worldValNode = new cc.Node('WorldVal');
        worldValNode.parent = strip;
        worldValNode.position = cc.v2(60, VAL_Y);
        worldValNode.color = cc.Color.WHITE;
        var worldLbl = worldValNode.addComponent(cc.Label);
        worldLbl.string = '1-1';
        worldLbl.fontSize = 16;
        worldLbl.lineHeight = 18;
        // --- TIME + countdown (right, pushed to the far-right section) ---
        this.hudMakeLabel(strip, 'TIME', cc.v2(300, TOP), SCALE);
        var timeNode = this.hudMakeLabel(strip, '400', cc.v2(316, VAL_Y), SCALE);
        this.hudTimeLabel = timeNode.getComponent(cc.Label);
    };
    GameMgr.prototype.hudMakeLabel = function (parent, text, pos, scale) {
        var node = new cc.Node();
        node.parent = parent;
        node.position = pos;
        node.scale = scale;
        node.color = cc.Color.WHITE;
        var lbl = node.addComponent(cc.Label);
        lbl.string = text;
        lbl.horizontalAlign = cc.Label.HorizontalAlign.LEFT;
        return node;
    };
    GameMgr.prototype.createHudLabel = function (name, pos, fontSize) {
        var node = new cc.Node(name);
        node.parent = this.node;
        node.position = pos;
        var label = node.addComponent(cc.Label);
        label.fontSize = fontSize;
        label.lineHeight = fontSize + 6;
        return label;
    };
    GameMgr.prototype.onCoinCollected = function () {
        this.coins += 1;
        this.updateScore(this.score + 200);
        this.updateCoinLabel();
    };
    GameMgr.prototype.updateLifeLabel = function () {
        if (this.lifeLabel) {
            this.lifeLabel.string = "LIFE: " + this.lives;
        }
        if (this.hudHeartsLabel) {
            var s = '';
            for (var i = 0; i < this.maxLives; i++) {
                if (i > 0) {
                    s += ' ';
                }
                s += i < this.lives ? '\u2665' : '\u2661';
            }
            this.hudHeartsLabel.string = s;
        }
    };
    GameMgr.prototype.updateCoinLabel = function () {
        if (this.hudCoinLabel) {
            var n = this.coins < 100 ? this.coins : 99;
            this.hudCoinLabel.string = 'X' + (n < 10 ? '0' + n : '' + n);
        }
    };
    GameMgr.prototype.updateTimerLabel = function () {
        if (this.timerLabel) {
            this.timerLabel.string = "TIME: " + Math.ceil(this.remainTime);
        }
        if (this.hudTimeLabel) {
            this.hudTimeLabel.string = Math.ceil(this.remainTime).toString();
        }
    };
    GameMgr.prototype.updateLevelHint = function () {
        if (!this.levelHintLabel) {
            return;
        }
        if (this.levelCleared) {
            this.levelHintLabel.string = "WORLD 1-1 CLEAR";
            return;
        }
        this.levelHintLabel.string = "World 1-1 (press 1/2), click start to play";
    };
    GameMgr.prototype.updateHighestScore = function (score) {
        this.highestScore = score;
        this.highestScoreNode.getComponent(cc.Label).string = (Array(4).join("0") + this.highestScore.toString()).slice(-4);
    };
    GameMgr.prototype.updateScore = function (score) {
        this.score = score;
        var padded = ('000000' + this.score).slice(-6);
        if (this.scoreNode) {
            this.scoreNode.getComponent(cc.Label).string = padded.slice(-4);
        }
        if (this.hudScoreLabel) {
            this.hudScoreLabel.string = padded;
        }
    };
    GameMgr.prototype.tileToX = function (tileIndex) {
        return this.stageStartX + tileIndex * this.tileSize;
    };
    GameMgr.prototype.buildWorld11 = function () {
        this.platforms.removeAllChildren();
        this.disableLegacyGeometry();
        var groundSegments = [
            [0, 82],
            [85, 132],
            [136, 167],
            [170, 205],
        ];
        for (var i = 0; i < groundSegments.length; i++) {
            this.spawnGroundSegment(groundSegments[i][0], groundSegments[i][1]);
        }
        this.spawnEnemy(this.tileToX(22), this.groundTopY + 11);
        this.spawnBrickBlock(this.tileToX(16), this.groundTopY + 52);
        this.spawnQuestionBlock(this.tileToX(17), this.groundTopY + 52);
        this.spawnBrickBlock(this.tileToX(18), this.groundTopY + 52);
        this.spawnQuestionBlock(this.tileToX(19), this.groundTopY + 52);
        this.spawnBrickBlock(this.tileToX(20), this.groundTopY + 52);
        this.spawnQuestionBlock(this.tileToX(24), this.groundTopY + 84);
        this.spawnPipe(38, 2);
        this.spawnPipe(46, 3);
        this.spawnPipe(56, 4);
        this.spawnPipe(66, 4);
        this.spawnEnemy(this.tileToX(50), this.groundTopY + 11);
        this.spawnEnemy(this.tileToX(53), this.groundTopY + 11);
        this.spawnBlockPlatform(this.tileToX(92), this.groundTopY + 44, 2);
        this.spawnBlockPlatform(this.tileToX(98), this.groundTopY + 76, 2);
        this.spawnBlockPlatform(this.tileToX(103), this.groundTopY + 60, 3);
        this.spawnEnemy(this.tileToX(111), this.groundTopY + 11);
        for (var step = 0; step < 8; step++) {
            var tx = 182 + step;
            for (var h = 0; h <= step; h++) {
                this.spawnBrickBlock(this.tileToX(tx), this.groundTopY + 8 + h * this.tileSize);
            }
        }
        this.spawnFlagpole(200);
        // Coins: row above ground near start
        for (var t = 1; t <= 11; t++) {
            this.spawnCoin(this.tileToX(t), this.groundTopY + 28);
        }
        // Coins: small cluster after first pipe section
        for (var t = 112; t <= 118; t++) {
            this.spawnCoin(this.tileToX(t), this.groundTopY + 28);
        }
        // Coins: above the step pyramid approach
        for (var t = 156; t <= 162; t++) {
            this.spawnCoin(this.tileToX(t), this.groundTopY + 28);
        }
        this.flagX = this.tileToX(200);
        this.cameraMaxX = this.tileToX(this.stageTileLength - 9);
    };
    GameMgr.prototype.disableLegacyGeometry = function () {
        var floor = cc.find("Canvas/Game/floor");
        if (floor) {
            floor.active = false;
            var floorCol = floor.getComponent(cc.PhysicsBoxCollider);
            if (floorCol) {
                floorCol.enabled = false;
            }
        }
        var wallNode = cc.find("Canvas/Game/wall");
        if (wallNode) {
            var wallCols = wallNode.getComponents(cc.PhysicsBoxCollider);
            for (var i = 0; i < wallCols.length; i++) {
                wallCols[i].enabled = false;
            }
        }
    };
    GameMgr.prototype.spawnGroundSegment = function (startTile, endTile) {
        var tileCount = endTile - startTile + 1;
        var width = tileCount * this.tileSize;
        var centerX = this.tileToX(startTile) + width / 2 - this.tileSize / 2;
        var centerY = this.groundTopY - this.tileSize / 2;
        var node = new cc.Node("GroundSegment");
        node.parent = this.platforms;
        node.position = cc.v2(centerX, centerY);
        var rb = node.addComponent(cc.RigidBody);
        rb.type = cc.RigidBodyType.Static;
        var collider = node.addComponent(cc.PhysicsBoxCollider);
        collider.size = cc.size(width, this.tileSize);
        collider.apply();
        for (var i = 0; i < tileCount; i++) {
            this.drawTile(node, (i - (tileCount - 1) / 2) * this.tileSize, 0, new cc.Color(218, 160, 94, 255), new cc.Color(120, 72, 28, 255));
        }
    };
    GameMgr.prototype.spawnPipe = function (tileX, heightTiles) {
        var widthTiles = 2;
        var width = widthTiles * this.tileSize;
        var height = heightTiles * this.tileSize;
        var centerX = this.tileToX(tileX) + width / 2 - this.tileSize / 2;
        var centerY = this.groundTopY + height / 2;
        var pipe = new cc.Node("Pipe");
        pipe.parent = this.platforms;
        pipe.position = cc.v2(centerX, centerY);
        var rb = pipe.addComponent(cc.RigidBody);
        rb.type = cc.RigidBodyType.Static;
        var collider = pipe.addComponent(cc.PhysicsBoxCollider);
        collider.size = cc.size(width, height);
        collider.apply();
        for (var x = 0; x < widthTiles; x++) {
            for (var y = 0; y < heightTiles; y++) {
                this.drawTile(pipe, (x - (widthTiles - 1) / 2) * this.tileSize, (y - (heightTiles - 1) / 2) * this.tileSize, new cc.Color(76, 180, 76, 255), new cc.Color(22, 90, 22, 255));
            }
        }
    };
    GameMgr.prototype.spawnBlockPlatform = function (x, y, blockCount) {
        var node = new cc.Node("BlockPlatform");
        node.parent = this.platforms;
        node.position = cc.v2(x, y);
        var rb = node.addComponent(cc.RigidBody);
        rb.type = cc.RigidBodyType.Static;
        var collider = node.addComponent(cc.PhysicsBoxCollider);
        collider.size = cc.size(this.tileSize * blockCount, this.tileSize);
        collider.apply();
        for (var i = 0; i < blockCount; i++) {
            this.drawTile(node, (i - (blockCount - 1) / 2) * this.tileSize, 0, new cc.Color(238, 180, 96, 255), new cc.Color(120, 72, 28, 255));
        }
        return node.position;
    };
    GameMgr.prototype.spawnBrickBlock = function (x, y) {
        var node = new cc.Node("BrickBlock");
        node.parent = this.platforms;
        node.position = cc.v2(x, y);
        var rb = node.addComponent(cc.RigidBody);
        rb.type = cc.RigidBodyType.Static;
        rb.enabledContactListener = true;
        var collider = node.addComponent(cc.PhysicsBoxCollider);
        collider.size = cc.size(this.tileSize, this.tileSize);
        collider.apply();
        this.drawTile(node, 0, 0, new cc.Color(186, 96, 46, 255), new cc.Color(92, 46, 16, 255));
        node.addComponent(BrickBlock_1.default);
    };
    GameMgr.prototype.spawnQuestionBlock = function (x, y) {
        var blockNode = new cc.Node("QuestionBlock");
        blockNode.parent = this.platforms;
        blockNode.position = cc.v2(x, y);
        var rb = blockNode.addComponent(cc.RigidBody);
        rb.type = cc.RigidBodyType.Static;
        rb.enabledContactListener = true;
        var collider = blockNode.addComponent(cc.PhysicsBoxCollider);
        collider.size = cc.size(this.tileSize, this.tileSize);
        collider.apply();
        this.drawTile(blockNode, 0, 0, new cc.Color(245, 178, 39, 255), new cc.Color(124, 78, 28, 255));
        var labelNode = new cc.Node("Mark");
        labelNode.parent = blockNode;
        var label = labelNode.addComponent(cc.Label);
        label.string = "?";
        label.fontSize = 14;
        label.lineHeight = 16;
        blockNode.addComponent(QuestionBlock_1.default);
    };
    GameMgr.prototype.spawnEnemy = function (x, y) {
        var enemyNode = new cc.Node("Enemy");
        enemyNode.parent = this.platforms;
        enemyNode.position = cc.v2(x, y);
        var rb = enemyNode.addComponent(cc.RigidBody);
        rb.type = cc.RigidBodyType.Dynamic;
        rb.gravityScale = 1;
        rb.fixedRotation = true;
        rb.enabledContactListener = true;
        var collider = enemyNode.addComponent(cc.PhysicsBoxCollider);
        collider.size = cc.size(14, 14);
        collider.apply();
        enemyNode.addComponent(Enemy_1.default);
    };
    GameMgr.prototype.spawnFlagpole = function (tileX) {
        var x = this.tileToX(tileX);
        var poleHeight = 9 * this.tileSize;
        var centerY = this.groundTopY + poleHeight / 2;
        var pole = new cc.Node("FlagPole");
        pole.parent = this.platforms;
        pole.position = cc.v2(x, centerY);
        var rb = pole.addComponent(cc.RigidBody);
        rb.type = cc.RigidBodyType.Static;
        var collider = pole.addComponent(cc.PhysicsBoxCollider);
        collider.sensor = true;
        collider.size = cc.size(12, poleHeight);
        collider.apply();
        var g = pole.addComponent(cc.Graphics);
        g.strokeColor = new cc.Color(240, 240, 240, 255);
        g.lineWidth = 3;
        g.moveTo(0, -poleHeight / 2);
        g.lineTo(0, poleHeight / 2);
        g.stroke();
        var flag = new cc.Node("Flag");
        flag.parent = pole;
        flag.position = cc.v2(10, poleHeight / 2 - 24);
        var fg = flag.addComponent(cc.Graphics);
        fg.fillColor = new cc.Color(96, 220, 96, 255);
        fg.moveTo(0, 10);
        fg.lineTo(24, 4);
        fg.lineTo(0, -2);
        fg.close();
        fg.fill();
    };
    GameMgr.prototype.drawTile = function (parent, x, y, fill, stroke) {
        var tile = new cc.Node("Tile");
        tile.parent = parent;
        tile.position = cc.v2(x, y);
        var g = tile.addComponent(cc.Graphics);
        g.fillColor = fill;
        g.rect(-this.tileSize / 2, -this.tileSize / 2, this.tileSize - 1, this.tileSize - 1);
        g.fill();
        g.strokeColor = stroke;
        g.lineWidth = 1.5;
        g.rect(-this.tileSize / 2, -this.tileSize / 2, this.tileSize - 1, this.tileSize - 1);
        g.stroke();
    };
    GameMgr.prototype.spawnCoin = function (x, y) {
        var node = new cc.Node('Coin');
        node.parent = this.platforms;
        node.position = cc.v2(x, y);
        var rb = node.addComponent(cc.RigidBody);
        rb.type = cc.RigidBodyType.Static;
        rb.enabledContactListener = true;
        var collider = node.addComponent(cc.PhysicsBoxCollider);
        collider.sensor = true;
        collider.size = cc.size(10, 16);
        collider.apply();
        node.addComponent(Coin_1.default);
    };
    GameMgr.prototype.onReachFlagpole = function () {
        this.levelCleared = true;
        this.inGame = false;
        this.updateScore(this.score + 50);
        if (this.startIcon) {
            this.startIcon.active = false;
        }
        cc.audioEngine.stopMusic();
        StartupMgr_1.default.saveScore(this.playerName, this.score);
        if (this.startupMgrComp) {
            this.startupMgrComp.show(this.score);
        }
    };
    GameMgr.prototype.findNodeByName = function (root, name) {
        if (!root) {
            return null;
        }
        if (root.name === name) {
            return root;
        }
        for (var i = 0; i < root.childrenCount; i++) {
            var found = this.findNodeByName(root.children[i], name);
            if (found) {
                return found;
            }
        }
        return null;
    };
    __decorate([
        property()
    ], GameMgr.prototype, "noDieMode", void 0);
    __decorate([
        property(cc.Node)
    ], GameMgr.prototype, "background", void 0);
    __decorate([
        property(cc.Node)
    ], GameMgr.prototype, "wall", void 0);
    __decorate([
        property(Player_1.default)
    ], GameMgr.prototype, "player", void 0);
    __decorate([
        property(cc.Node)
    ], GameMgr.prototype, "platforms", void 0);
    __decorate([
        property([cc.Prefab])
    ], GameMgr.prototype, "platformPrefabs", void 0);
    __decorate([
        property(cc.Node)
    ], GameMgr.prototype, "startIcon", void 0);
    __decorate([
        property(cc.Node)
    ], GameMgr.prototype, "pauseIcon", void 0);
    __decorate([
        property(cc.Node)
    ], GameMgr.prototype, "scoreNode", void 0);
    __decorate([
        property(cc.Node)
    ], GameMgr.prototype, "highestScoreNode", void 0);
    __decorate([
        property(cc.Node)
    ], GameMgr.prototype, "camera", void 0);
    __decorate([
        property(cc.Label)
    ], GameMgr.prototype, "lifeLabel", void 0);
    __decorate([
        property(cc.Label)
    ], GameMgr.prototype, "timerLabel", void 0);
    __decorate([
        property(cc.Label)
    ], GameMgr.prototype, "levelHintLabel", void 0);
    __decorate([
        property({ type: cc.AudioClip })
    ], GameMgr.prototype, "bgm", void 0);
    GameMgr = __decorate([
        ccclass
    ], GameMgr);
    return GameMgr;
}(cc.Component));
exports.default = GameMgr;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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QUFDLEVBQUUsQ0FBQyxFQUFFLElBQUksQ0FBQyxVQUFVLEdBQUcsRUFBRSxDQUFDLENBQUM7UUFDaEUsSUFBSSxDQUFDLGVBQWUsQ0FBQyxJQUFJLENBQUMsT0FBTyxDQUFDLEVBQUUsQ0FBQyxFQUFFLElBQUksQ0FBQyxVQUFVLEdBQUcsRUFBRSxDQUFDLENBQUM7UUFDN0QsSUFBSSxDQUFDLGtCQUFrQixDQUFDLElBQUksQ0FBQyxPQUFPLENBQUMsRUFBRSxDQUFDLEVBQUUsSUFBSSxDQUFDLFVBQVUsR0FBRyxFQUFFLENBQUMsQ0FBQztRQUVoRSxJQUFJLENBQUMsU0FBUyxDQUFDLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQztRQUN0QixJQUFJLENBQUMsU0FBUyxDQUFDLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQztRQUN0QixJQUFJLENBQUMsU0FBUyxDQUFDLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQztRQUN0QixJQUFJLENBQUMsU0FBUyxDQUFDLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQztRQUN0QixJQUFJLENBQUMsVUFBVSxDQUFDLElBQUksQ0FBQyxPQUFPLENBQUMsRUFBRSxDQUFDLEVBQUUsSUFBSSxDQUFDLFVBQVUsR0FBRyxFQUFFLENBQUMsQ0FBQztRQUN4RCxJQUFJLENBQUMsVUFBVSxDQUFDLElBQUksQ0FBQyxPQUFPLENBQUMsRUFBRSxDQUFDLEVBQUUsSUFBSSxDQUFDLFVBQVUsR0FBRyxFQUFFLENBQUMsQ0FBQztRQUV4RCxJQUFJLENBQUMsa0JBQWtCLENBQUMsSUFBSSxDQUFDLE9BQU8sQ0FBQyxFQUFFLENBQUMsRUFBRSxJQUFJLENBQUMsVUFBVSxHQUFHLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQztRQUNuRSxJQUFJLENBQUMsa0JBQWtCLENBQUMsSUFBSSxDQUFDLE9BQU8sQ0FBQyxFQUFFLENBQUMsRUFBRSxJQUFJLENBQUMsVUFBVSxHQUFHLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQztRQUNuRSxJQUFJLENBQUMsa0JBQWtCLENBQUMsSUFBSSxDQUFDLE9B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bGF5ZXIgZnJvbSBcIi4vUGxheWVyXCI7XG5pbXBvcnQgRW5lbXkgZnJvbSBcIi4vRW5lbXlcIjtcbmltcG9ydCBRdWVzdGlvbkJsb2NrIGZyb20gXCIuL1F1ZXN0aW9uQmxvY2tcIjtcbmltcG9ydCBCcmlja0Jsb2NrIGZyb20gXCIuL0JyaWNrQmxvY2tcIjtcbmltcG9ydCBDb2luIGZyb20gXCIuL0NvaW5cIjtcbmltcG9ydCBTdGFydHVwTWdyIGZyb20gXCIuL1N0YXJ0dXBNZ3JcIjtcblxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEdhbWVNZ3IgZXh0ZW5kcyBjYy5Db21wb25lbnQge1xuICAgIEBwcm9wZXJ0eSgpXG4gICAgbm9EaWVNb2RlOiBib29sZWFuID0gZmFsc2U7XG5cbiAgICBAcHJvcGVydHkoY2MuTm9kZSlcbiAgICBiYWNrZ3JvdW5kOiBjYy5Ob2RlID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eShjYy5Ob2RlKVxuICAgIHdhbGw6IGNjLk5vZGUgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KFBsYXllcilcbiAgICBwbGF5ZXI6IFBsYXllciA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoY2MuTm9kZSlcbiAgICBwbGF0Zm9ybXM6IGNjLk5vZGUgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KFtjYy5QcmVmYWJdKVxuICAgIHBsYXRmb3JtUHJlZmFiczogY2MuUHJlZmFiW10gPSBbXTtcblxuICAgIEBwcm9wZXJ0eShjYy5Ob2RlKVxuICAgIHN0YXJ0SWNvbjogY2MuTm9kZSA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoY2MuTm9kZSlcbiAgICBwYXVzZUljb246IGNjLk5vZGUgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KGNjLk5vZGUpXG4gICAgc2NvcmVOb2RlOiBjYy5Ob2RlID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eShjYy5Ob2RlKVxuICAgIGhpZ2hlc3RTY29yZU5vZGU6IGNjLk5vZGUgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KGNjLk5vZGUpXG4gICAgY2FtZXJhOiBjYy5Ob2RlID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eShjYy5MYWJlbClcbiAgICBsaWZlTGFiZWw6IGNjLkxhYmVsID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eShjYy5MYWJlbClcbiAgICB0aW1lckxhYmVsOiBjYy5MYWJlbCA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoY2MuTGFiZWwpXG4gICAgbGV2ZWxIaW50TGFiZWw6IGNjLkxhYmVsID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IGNjLkF1ZGlvQ2xpcCB9KVxuICAgIGJnbTogY2MuQXVkaW9DbGlwID0gbnVsbDtcblxuICAgIGRlYnVnQ29sbGlkZXI6IGNjLk5vZGUgPSBudWxsO1xuXG4gICAgcHJpdmF0ZSBwaHlzaWNNYW5hZ2VyOiBjYy5QaHlzaWNzTWFuYWdlciA9IG51bGw7XG4gICAgcHJpdmF0ZSBzY29yZTogbnVtYmVyID0gMDtcbiAgICBwcml2YXRlIGhpZ2hlc3RTY29yZTogbnVtYmVyID0gMDtcbiAgICBwcml2YXRlIHBhdXNlOiBib29sZWFuID0gZmFsc2U7XG4gICAgcHJpdmF0ZSBpbkdhbWU6IGJvb2xlYW4gPSBmYWxzZTtcbiAgICBwcml2YXRlIHNjb3JlSW50ZXJ2YWw6IG51bWJlciA9IDIwMDtcbiAgICBwcml2YXRlIG5leHRUYXJnZXQ6IG51bWJlciA9IDA7XG4gICAgcHJpdmF0ZSBtYXhMaXZlczogbnVtYmVyID0gMztcbiAgICBwcml2YXRlIGxpdmVzOiBudW1iZXIgPSAzO1xuICAgIHByaXZhdGUgdG90YWxUaW1lOiBudW1iZXIgPSAxMjA7XG4gICAgcHJpdmF0ZSByZW1haW5UaW1lOiBudW1iZXIgPSAxMjA7XG4gICAgcHJpdmF0ZSBzZWxlY3RlZExldmVsOiBudW1iZXIgPSAxO1xuICAgIHByaXZhdGUgbGV2ZWxFbmVteVJhdGU6IG51bWJlciA9IDAuMDg7XG4gICAgcHJpdmF0ZSBzY29yZVRpbWVyID0gMDtcbiAgICBwcml2YXRlIGNvaW5zOiBudW1iZXIgPSAwO1xuICAgIHByaXZhdGUgaHVkU2NvcmVMYWJlbDogY2MuTGFiZWwgPSBudWxsO1xuICAgIHByaXZhdGUgaHVkQ29pbkxhYmVsOiBjYy5MYWJlbCA9IG51bGw7XG4gICAgcHJpdmF0ZSBodWRUaW1lTGFiZWw6IGNjLkxhYmVsID0gbnVsbDtcbiAgICBwcml2YXRlIGh1ZEhlYXJ0c0xhYmVsOiBjYy5MYWJlbCA9IG51bGw7XG4gICAgcHJpdmF0ZSBzdGFydHVwTWdyQ29tcDogU3RhcnR1cE1nciA9IG51bGw7XG4gICAgcHJpdmF0ZSBwbGF5ZXJOYW1lOiBzdHJpbmcgPSAnUExBWUVSJztcbiAgICBwcml2YXRlIGNhbWVyYUJhc2VZOiBudW1iZXIgPSAtNjI7XG4gICAgcHJpdmF0ZSBjYW1lcmFMZWFkWDogbnVtYmVyID0gNTI7XG4gICAgcHJpdmF0ZSB0aWxlU2l6ZTogbnVtYmVyID0gMTY7XG4gICAgcHJpdmF0ZSBzdGFnZVRpbGVMZW5ndGg6IG51bWJlciA9IDIwNjtcbiAgICBwcml2YXRlIHN0YWdlU3RhcnRYOiBudW1iZXIgPSAtMTUyO1xuICAgIHByaXZhdGUgZ3JvdW5kVG9wWTogbnVtYmVyID0gLTE2ODtcbiAgICBwcml2YXRlIGZsYWdYOiBudW1iZXIgPSAwO1xuICAgIHByaXZhdGUgY2FtZXJhTWF4WDogbnVtYmVyID0gMDtcbiAgICBwcml2YXRlIGxldmVsQ2xlYXJlZDogYm9vbGVhbiA9IGZhbHNlO1xuXG4gICAgb25Mb2FkKCkge1xuICAgICAgICB0aGlzLnBoeXNpY01hbmFnZXIgPSBjYy5kaXJlY3Rvci5nZXRQaHlzaWNzTWFuYWdlcigpO1xuICAgICAgICB0aGlzLnBoeXNpY01hbmFnZXIuZW5hYmxlZCA9IHRydWU7XG4gICAgICAgIHRoaXMucGh5c2ljTWFuYWdlci5ncmF2aXR5ID0gY2MudjIoMCwgLTIwMCk7XG4gICAgICAgIGNjLnN5c3RlbUV2ZW50Lm9uKGNjLlN5c3RlbUV2ZW50LkV2ZW50VHlwZS5LRVlfRE9XTiwgdGhpcy5vbktleURvd24sIHRoaXMpO1xuICAgIH1cblxuICAgIHN0YXJ0KCkge1xuICAgICAgICB0aGlzLmRlYnVnQ29sbGlkZXIgPSB0aGlzLm5vZGUuZ2V0Q2hpbGRCeU5hbWUoXCJEZWJ1Z0NvbGxpZGVyXCIpO1xuICAgICAgICBpZiAodGhpcy5kZWJ1Z0NvbGxpZGVyKSB7XG4gICAgICAgICAgICB0aGlzLmRlYnVnQ29sbGlkZXIuYWN0aXZlID0gdGhpcy5ub0RpZU1vZGU7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgbGVnYWN5QmFyID0gdGhpcy5maW5kTm9kZUJ5TmFtZShjYy5maW5kKFwiQ2FudmFzXCIpLCBcImJhclwiKTtcbiAgICAgICAgaWYgKGxlZ2FjeUJhcikge1xuICAgICAgICAgICAgbGVnYWN5QmFyLmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICB9XG4gICAgICAgIGlmICh0aGlzLnN0YXJ0SWNvbikgeyB0aGlzLnN0YXJ0SWNvbi5hY3RpdmUgPSBmYWxzZTsgfVxuXG4gICAgICAgIHRoaXMudXBkYXRlSGlnaGVzdFNjb3JlKDApO1xuICAgICAgICB0aGlzLmNvaW5zID0gMDtcbiAgICAgICAgdGhpcy5lbnN1cmVIdWQoKTtcbiAgICAgICAgdGhpcy5hcHBseUxldmVsQ29uZmlnKHRoaXMuc2VsZWN0ZWRMZXZlbCk7XG4gICAgICAgIHRoaXMudXBkYXRlTGlmZUxhYmVsKCk7XG4gICAgICAgIHRoaXMudXBkYXRlVGltZXJMYWJlbCgpO1xuICAgICAgICB0aGlzLnVwZGF0ZUxldmVsSGludCgpO1xuICAgICAgICB0aGlzLmJ1aWxkV29ybGQxMSgpO1xuXG4gICAgICAgIC8vIEhpZGUgcGxheWVyIHVudGlsIHRoZSB1c2VyIGNsaWNrcyBTdGFydFxuICAgICAgICBpZiAodGhpcy5wbGF5ZXIpIHsgdGhpcy5wbGF5ZXIubm9kZS5hY3RpdmUgPSBmYWxzZTsgfVxuXG4gICAgICAgIC8vIENyZWF0ZSBzdGFydHVwIHBhZ2Ugb3ZlcmxheSAocGFyZW50ZWQgdG8gdGhpcy5ub2RlID0gR2FtZU1nciBzY3JlZW4gc3BhY2UpXG4gICAgICAgIGNvbnN0IHN0YXJ0dXBOb2RlID0gbmV3IGNjLk5vZGUoJ1N0YXJ0dXBNZ3InKTtcbiAgICAgICAgc3RhcnR1cE5vZGUucGFyZW50ID0gdGhpcy5ub2RlO1xuICAgICAgICBzdGFydHVwTm9kZS56SW5kZXggPSA1MDtcbiAgICAgICAgdGhpcy5zdGFydHVwTWdyQ29tcCA9IHN0YXJ0dXBOb2RlLmFkZENvbXBvbmVudChTdGFydHVwTWdyKTtcbiAgICAgICAgdGhpcy5zdGFydHVwTWdyQ29tcC5pbml0KCk7XG4gICAgICAgIHRoaXMuc3RhcnR1cE1nckNvbXAuc2hvdygpO1xuICAgIH1cblxuICAgIG9uRGVzdHJveSgpIHtcbiAgICAgICAgY2Muc3lzdGVtRXZlbnQub2ZmKGNjLlN5c3RlbUV2ZW50LkV2ZW50VHlwZS5LRVlfRE9XTiwgdGhpcy5vbktleURvd24sIHRoaXMpO1xuICAgIH1cblxuICAgIHVwZGF0ZShkdDogbnVtYmVyKSB7XG4gICAgICAgIGlmICghdGhpcy5pbkdhbWUpIHtcbiAgICAgICAgICAgIHRoaXMuY2FtZXJhLnBvc2l0aW9uID0gY2MudjIodGhpcy50aWxlVG9YKDgpLCB0aGlzLmNhbWVyYUJhc2VZKTtcbiAgICAgICAgICAgIHRoaXMuYmFja2dyb3VuZC54ID0gMDtcbiAgICAgICAgICAgIHRoaXMudXBkYXRlTGV2ZWxIaW50KCk7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICB0aGlzLnJlbWFpblRpbWUgPSBNYXRoLm1heCgwLCB0aGlzLnJlbWFpblRpbWUgLSBkdCk7XG4gICAgICAgIHRoaXMudXBkYXRlVGltZXJMYWJlbCgpO1xuXG4gICAgICAgIGlmICh0aGlzLnJlbWFpblRpbWUgPD0gMCkge1xuICAgICAgICAgICAgdGhpcy5sb3NlTGlmZSgpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgdGFyZ2V0WCA9IE1hdGgubWluKHRoaXMuY2FtZXJhTWF4WCwgdGhpcy5wbGF5ZXIubm9kZS54IC0gdGhpcy5jYW1lcmFMZWFkWCk7XG4gICAgICAgIGlmICh0YXJnZXRYID4gdGhpcy5jYW1lcmEueCkge1xuICAgICAgICAgICAgdGhpcy5jYW1lcmEueCA9IHRhcmdldFg7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5jYW1lcmEueSA9IHRoaXMuY2FtZXJhQmFzZVk7XG4gICAgICAgIHRoaXMuYmFja2dyb3VuZC54ID0gdGhpcy5jYW1lcmEueCAqIDAuMzU7XG5cbiAgICAgICAgaWYgKHRoaXMucGxheWVyLm5vZGUueSA8PSAtMjUwKSB7XG4gICAgICAgICAgICB0aGlzLmxvc2VMaWZlKCk7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoIXRoaXMubGV2ZWxDbGVhcmVkICYmIHRoaXMucGxheWVyLm5vZGUueCA+PSB0aGlzLmZsYWdYKSB7XG4gICAgICAgICAgICB0aGlzLm9uUmVhY2hGbGFncG9sZSgpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgdGhpcy5zY29yZVRpbWVyICs9IGR0O1xuICAgICAgICBpZiAodGhpcy5wbGF5ZXIubm9kZS54ID49IHRoaXMubmV4dFRhcmdldCkge1xuICAgICAgICAgICAgdGhpcy51cGRhdGVTY29yZSh0aGlzLnNjb3JlICsgMSk7XG4gICAgICAgICAgICB0aGlzLm5leHRUYXJnZXQgKz0gdGhpcy5zY29yZUludGVydmFsO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHRoaXMuc2NvcmVUaW1lciA+PSAxKSB7XG4gICAgICAgICAgICB0aGlzLnNjb3JlVGltZXIgPSAwO1xuICAgICAgICAgICAgdGhpcy51cGRhdGVTY29yZSh0aGlzLnNjb3JlICsgMSk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAodGhpcy5kZWJ1Z0NvbGxpZGVyKSB7XG4gICAgICAgICAgICB0aGlzLmRlYnVnQ29sbGlkZXIueSA9IDIyO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgZ2FtZVN0YXJ0KCkge1xuICAgICAgICB0aGlzLnN0YXJ0SWNvbi5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5pbkdhbWUgPSB0cnVlO1xuICAgICAgICB0aGlzLmxldmVsQ2xlYXJlZCA9IGZhbHNlO1xuICAgICAgICB0aGlzLmJ1aWxkV29ybGQxMSgpO1xuXG4gICAgICAgIGlmICh0aGlzLnNjb3JlID4gdGhpcy5oaWdoZXN0U2NvcmUpIHtcbiAgICAgICAgICAgIHRoaXMudXBkYXRlSGlnaGVzdFNjb3JlKHRoaXMuc2NvcmUpO1xuICAgICAgICB9XG5cbiAgICAgICAgdGhpcy51cGRhdGVTY29yZSgwKTtcbiAgICAgICAgdGhpcy5jb2lucyA9IDA7XG4gICAgICAgIHRoaXMubGl2ZXMgPSB0aGlzLm1heExpdmVzO1xuICAgICAgICB0aGlzLnJlbWFpblRpbWUgPSB0aGlzLnRvdGFsVGltZTtcbiAgICAgICAgdGhpcy5zY29yZVRpbWVyID0gMDtcbiAgICAgICAgdGhpcy51cGRhdGVMaWZlTGFiZWwoKTtcbiAgICAgICAgdGhpcy51cGRhdGVUaW1lckxhYmVsKCk7XG4gICAgICAgIHRoaXMudXBkYXRlQ29pbkxhYmVsKCk7XG5cbiAgICAgICAgdGhpcy5wbGF5ZXIubm9kZS5hY3RpdmUgPSB0cnVlO1xuICAgICAgICB0aGlzLnBsYXllci5zZXRSZWJvcm5Qb3NpdGlvbihjYy52Mih0aGlzLnRpbGVUb1goMiksIHRoaXMuZ3JvdW5kVG9wWSArIDEpKTtcbiAgICAgICAgdGhpcy5wbGF5ZXIuc2V0SG9yaXpvbnRhbEJvdW5kcyh0aGlzLnRpbGVUb1goMCkgLSA4LCB0aGlzLnRpbGVUb1godGhpcy5zdGFnZVRpbGVMZW5ndGgpKTtcbiAgICAgICAgdGhpcy5wbGF5ZXIucmVib3JuKCk7XG5cbiAgICAgICAgdGhpcy5jYW1lcmEucG9zaXRpb24gPSBjYy52Mih0aGlzLnRpbGVUb1goOCksIHRoaXMuY2FtZXJhQmFzZVkpO1xuICAgICAgICB0aGlzLm5leHRUYXJnZXQgPSB0aGlzLnBsYXllci5ub2RlLnggKyB0aGlzLnNjb3JlSW50ZXJ2YWw7XG5cbiAgICAgICAgY2MuYXVkaW9FbmdpbmUucGxheU11c2ljKHRoaXMuYmdtLCB0cnVlKTtcbiAgICB9XG5cbiAgICBnYW1lUGF1c2UoKSB7XG4gICAgICAgIHRoaXMucGF1c2UgPSAhdGhpcy5wYXVzZTtcbiAgICAgICAgaWYgKHRoaXMucGF1c2UpIHtcbiAgICAgICAgICAgIHRoaXMucGF1c2VJY29uLmFjdGl2ZSA9IHRydWU7XG4gICAgICAgICAgICB0aGlzLnNjaGVkdWxlT25jZSgoKSA9PiBjYy5nYW1lLnBhdXNlKCksIDAuMSk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0aGlzLnBhdXNlSWNvbi5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgICAgIGNjLmdhbWUucmVzdW1lKCk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBnYW1lT3ZlcigpIHtcbiAgICAgICAgaWYgKHRoaXMuc3RhcnRJY29uKSB7IHRoaXMuc3RhcnRJY29uLmFjdGl2ZSA9IGZhbHNlOyB9XG4gICAgICAgIHRoaXMucGxheWVyLm5vZGUuYWN0aXZlID0gZmFsc2U7XG4gICAgICAgIHRoaXMuaW5HYW1lID0gZmFsc2U7XG4gICAgICAgIGNjLmF1ZGlvRW5naW5lLnN0b3BNdXNpYygpO1xuICAgICAgICBTdGFydHVwTWdyLnNhdmVTY29yZSh0aGlzLnBsYXllck5hbWUsIHRoaXMuc2NvcmUpO1xuICAgICAgICBpZiAodGhpcy5zdGFydHVwTWdyQ29tcCkgeyB0aGlzLnN0YXJ0dXBNZ3JDb21wLnNob3codGhpcy5zY29yZSk7IH1cbiAgICB9XG5cbiAgICBsb3NlTGlmZSgpIHtcbiAgICAgICAgaWYgKCF0aGlzLmluR2FtZSkge1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgdGhpcy5saXZlcyAtPSAxO1xuICAgICAgICB0aGlzLnVwZGF0ZUxpZmVMYWJlbCgpO1xuICAgICAgICB0aGlzLnBsYXllci5wbGF5ZXJEaWUoKTtcblxuICAgICAgICBpZiAodGhpcy5saXZlcyA8PSAwKSB7XG4gICAgICAgICAgICB0aGlzLmdhbWVPdmVyKCk7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICB0aGlzLnBsYXllci5yZWJvcm4oKTtcbiAgICAgICAgdGhpcy5jYW1lcmEucG9zaXRpb24gPSBjYy52Mih0aGlzLnRpbGVUb1goOCksIHRoaXMuY2FtZXJhQmFzZVkpO1xuICAgIH1cblxuICAgIG9uRW5lbXlLaWxsZWQoKSB7XG4gICAgICAgIHRoaXMudXBkYXRlU2NvcmUodGhpcy5zY29yZSArIDEwKTtcbiAgICB9XG5cbiAgICBvblBsYXllckRhbWFnZWQoKSB7XG4gICAgICAgIGlmICghdGhpcy5pbkdhbWUpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLmxvc2VMaWZlKCk7XG4gICAgfVxuXG4gICAgZ2FtZUVuZCgpIHtcbiAgICAgICAgY2MuZ2FtZS5lbmQoKTtcbiAgICB9XG5cbiAgICBzZXRQbGF5ZXJOYW1lKG5hbWU6IHN0cmluZykge1xuICAgICAgICB0aGlzLnBsYXllck5hbWUgPSAobmFtZSB8fCAnUExBWUVSJykudHJpbSgpIHx8ICdQTEFZRVInO1xuICAgIH1cblxuICAgIHByaXZhdGUgYXBwbHlMZXZlbENvbmZpZyhsZXZlbDogbnVtYmVyKSB7XG4gICAgICAgIHRoaXMuc2VsZWN0ZWRMZXZlbCA9IGxldmVsO1xuICAgICAgICBpZiAobGV2ZWwgPT09IDIpIHtcbiAgICAgICAgICAgIHRoaXMudG90YWxUaW1lID0gOTU7XG4gICAgICAgICAgICB0aGlzLmxldmVsRW5lbXlSYXRlID0gMC4xMjtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRoaXMudG90YWxUaW1lID0gMTIwO1xuICAgICAgICAgICAgdGhpcy5sZXZlbEVuZW15UmF0ZSA9IDAuMDg7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5yZW1haW5UaW1lID0gdGhpcy50b3RhbFRpbWU7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBvbktleURvd24oZXZlbnQ6IGNjLkV2ZW50LkV2ZW50S2V5Ym9hcmQpIHtcbiAgICAgICAgaWYgKHRoaXMuaW5HYW1lKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoZXZlbnQua2V5Q29kZSA9PT0gY2MubWFjcm8uS0VZW1wiMVwiXSkge1xuICAgICAgICAgICAgdGhpcy5hcHBseUxldmVsQ29uZmlnKDEpO1xuICAgICAgICB9IGVsc2UgaWYgKGV2ZW50LmtleUNvZGUgPT09IGNjLm1hY3JvLktFWVtcIjJcIl0pIHtcbiAgICAgICAgICAgIHRoaXMuYXBwbHlMZXZlbENvbmZpZygyKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHByaXZhdGUgZW5zdXJlSHVkKCkge1xuICAgICAgICAvLyBIaWRlIGxlZ2FjeSBzY2VuZSBzY29yZS90aW1lciBub2RlcyBzbyBvbmx5IHRoZSBIVUQgc3RyaXAgaXMgdmlzaWJsZVxuICAgICAgICBpZiAodGhpcy5zY29yZU5vZGUpIHsgdGhpcy5zY29yZU5vZGUuYWN0aXZlID0gZmFsc2U7IH1cbiAgICAgICAgaWYgKHRoaXMuaGlnaGVzdFNjb3JlTm9kZSkgeyB0aGlzLmhpZ2hlc3RTY29yZU5vZGUuYWN0aXZlID0gZmFsc2U7IH1cbiAgICAgICAgaWYgKHRoaXMudGltZXJMYWJlbCkgeyB0aGlzLnRpbWVyTGFiZWwubm9kZS5hY3RpdmUgPSBmYWxzZTsgfVxuXG4gICAgICAgIGlmICghdGhpcy5saWZlTGFiZWwpIHtcbiAgICAgICAgICAgIHRoaXMubGlmZUxhYmVsID0gdGhpcy5jcmVhdGVIdWRMYWJlbChcIkxpZmVMYWJlbFwiLCBjYy52MigtMzkwLCAyMjApLCAyMCk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKCF0aGlzLmxldmVsSGludExhYmVsKSB7XG4gICAgICAgICAgICB0aGlzLmxldmVsSGludExhYmVsID0gdGhpcy5jcmVhdGVIdWRMYWJlbChcIkxldmVsSGludFwiLCBjYy52MigwLCAtMjAwKSwgMTYpO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gUmVtb3ZlIHN0YWxlIEhVRCBzdHJpcCBhbmQgaGVhcnRzIHJvdyBmcm9tIHByZXZpb3VzIGdhbWUgc2Vzc2lvblxuICAgICAgICBjb25zdCBzdGFsZSA9IHRoaXMubm9kZS5nZXRDaGlsZEJ5TmFtZShcIkhVRFN0cmlwXCIpO1xuICAgICAgICBpZiAoc3RhbGUpIHsgc3RhbGUuZGVzdHJveSgpOyB9XG4gICAgICAgIGNvbnN0IHN0YWxlSGVhcnRzID0gdGhpcy5ub2RlLmdldENoaWxkQnlOYW1lKFwiSGVhcnRzUm93XCIpO1xuICAgICAgICBpZiAoc3RhbGVIZWFydHMpIHsgc3RhbGVIZWFydHMuZGVzdHJveSgpOyB9XG5cbiAgICAgICAgY29uc3Qgc3RyaXAgPSBuZXcgY2MuTm9kZShcIkhVRFN0cmlwXCIpO1xuICAgICAgICBzdHJpcC5wYXJlbnQgPSB0aGlzLm5vZGU7XG4gICAgICAgIHRoaXMuYnVpbGRIdWRTdHJpcChzdHJpcCk7XG5cbiAgICAgICAgLy8gSGVhcnRzIHJvdyDigJMgb3V0c2lkZSB0aGUgc3RyaXAgc28gYml0bWFwIGZvbnQgaXMgTk9UIGFwcGxpZWQgdG8gaXRcbiAgICAgICAgY29uc3QgaGVhcnRzTm9kZSA9IG5ldyBjYy5Ob2RlKFwiSGVhcnRzUm93XCIpO1xuICAgICAgICBoZWFydHNOb2RlLnBhcmVudCA9IHRoaXMubm9kZTtcbiAgICAgICAgaGVhcnRzTm9kZS5wb3NpdGlvbiA9IGNjLnYyKC0zODUsIDI1Mik7XG4gICAgICAgIGhlYXJ0c05vZGUuY29sb3IgPSBuZXcgY2MuQ29sb3IoMjU1LCA4MCwgODAsIDI1NSk7XG4gICAgICAgIGNvbnN0IGhlYXJ0c0xibCA9IGhlYXJ0c05vZGUuYWRkQ29tcG9uZW50KGNjLkxhYmVsKTtcbiAgICAgICAgaGVhcnRzTGJsLnN0cmluZyA9ICdcXHUyNjY1IFxcdTI2NjUgXFx1MjY2NSc7XG4gICAgICAgIGhlYXJ0c0xibC5mb250U2l6ZSA9IDE4O1xuICAgICAgICBoZWFydHNMYmwubGluZUhlaWdodCA9IDIwO1xuICAgICAgICBoZWFydHNMYmwuaG9yaXpvbnRhbEFsaWduID0gY2MuTGFiZWwuSG9yaXpvbnRhbEFsaWduLkxFRlQ7XG4gICAgICAgIHRoaXMuaHVkSGVhcnRzTGFiZWwgPSBoZWFydHNMYmw7XG5cbiAgICAgICAgY2MubG9hZGVyLmxvYWRSZXMoJ3doaXRlX2ZvbnQnLCBjYy5CaXRtYXBGb250LCAoZXJyOiBFcnJvciwgZm9udDogY2MuQml0bWFwRm9udCkgPT4ge1xuICAgICAgICAgICAgaWYgKGVyciB8fCAhZm9udCkgeyBjYy53YXJuKCdbSFVEXSB3aGl0ZV9mb250IG5vdCBsb2FkZWQ6JywgZXJyKTsgcmV0dXJuOyB9XG4gICAgICAgICAgICBjb25zdCBsYWJlbHMgPSBzdHJpcC5nZXRDb21wb25lbnRzSW5DaGlsZHJlbihjYy5MYWJlbCk7XG4gICAgICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGxhYmVscy5sZW5ndGg7IGkrKykge1xuICAgICAgICAgICAgICAgIGxhYmVsc1tpXS5mb250ID0gZm9udDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgLyoqIEJ1aWxkcyB0aGUgdG9wIE1hcmlvLXN0eWxlIEhVRCBzdHJpcCAoTUFSSU8vc2NvcmUsIGNvaW7Dl2NvdW50LCBXT1JMRCwgVElNRSkuICovXG4gICAgcHJpdmF0ZSBidWlsZEh1ZFN0cmlwKHN0cmlwOiBjYy5Ob2RlKSB7XG4gICAgICAgIGNvbnN0IFNDQUxFID0gMjtcbiAgICAgICAgY29uc3QgVE9QID0gMzAwO1xuICAgICAgICBjb25zdCBWQUxfWSA9IFRPUCAtIDI0O1xuXG4gICAgICAgIC8vIC0tLSBNQVJJTyArIHNjb3JlIChsZWZ0KSAtLS1cbiAgICAgICAgdGhpcy5odWRNYWtlTGFiZWwoc3RyaXAsICdNQVJJTycsIGNjLnYyKC0zNjUsIFRPUCksIFNDQUxFKTtcbiAgICAgICAgY29uc3Qgc2NvcmVOb2RlID0gdGhpcy5odWRNYWtlTGFiZWwoc3RyaXAsICcwMDAwMDAnLCBjYy52MigtMzY1LCBWQUxfWSksIFNDQUxFKTtcbiAgICAgICAgdGhpcy5odWRTY29yZUxhYmVsID0gc2NvcmVOb2RlLmdldENvbXBvbmVudChjYy5MYWJlbCk7XG5cbiAgICAgICAgLy8gLS0tIENvaW4gaWNvbiAtLS1cbiAgICAgICAgY29uc3QgY29pbkljb25Ob2RlID0gbmV3IGNjLk5vZGUoJ0NvaW5JY29uJyk7XG4gICAgICAgIGNvaW5JY29uTm9kZS5wYXJlbnQgPSBzdHJpcDtcbiAgICAgICAgY29pbkljb25Ob2RlLnBvc2l0aW9uID0gY2MudjIoLTE0OCwgVE9QIC0gMTIpO1xuICAgICAgICBjb2luSWNvbk5vZGUuc2NhbGUgPSBTQ0FMRTtcbiAgICAgICAgY2MubG9hZGVyLmxvYWRSZXMoJ2l0ZW1zJywgY2MuU3ByaXRlQXRsYXMsIChlcnI6IEVycm9yLCBhdGxhczogY2MuU3ByaXRlQXRsYXMpID0+IHtcbiAgICAgICAgICAgIGlmIChlcnIgfHwgIWF0bGFzKSB7IHJldHVybjsgfVxuICAgICAgICAgICAgY29uc3Qgc3AgPSBjb2luSWNvbk5vZGUuYWRkQ29tcG9uZW50KGNjLlNwcml0ZSk7XG4gICAgICAgICAgICBzcC5zaXplTW9kZSA9IGNjLlNwcml0ZS5TaXplTW9kZS5SQVc7XG4gICAgICAgICAgICBjb25zdCBmcmFtZSA9IGF0bGFzLmdldFNwcml0ZUZyYW1lKCdpdGVtc18xJyk7XG4gICAgICAgICAgICBpZiAoZnJhbWUpIHsgc3Auc3ByaXRlRnJhbWUgPSBmcmFtZTsgfVxuICAgICAgICB9KTtcblxuICAgICAgICAvLyAtLS0gQ29pbiBjb3VudCAoWCArIDItZGlnaXQgbnVtYmVyKSAtLS1cbiAgICAgICAgY29uc3QgY29pbk5vZGUgPSB0aGlzLmh1ZE1ha2VMYWJlbChzdHJpcCwgJ1gwMCcsIGNjLnYyKC0xMTgsIFRPUCAtIDEyKSwgU0NBTEUpO1xuICAgICAgICB0aGlzLmh1ZENvaW5MYWJlbCA9IGNvaW5Ob2RlLmdldENvbXBvbmVudChjYy5MYWJlbCk7XG5cbiAgICAgICAgLy8gLS0tIFdPUkxEICsgd29ybGQgSUQgKGNlbnRlcikgLS0tXG4gICAgICAgIHRoaXMuaHVkTWFrZUxhYmVsKHN0cmlwLCAnV09STEQnLCBjYy52MigzNSwgVE9QKSwgU0NBTEUpO1xuICAgICAgICAvLyBcIjEtMVwiIHVzZXMgYSBwbGFpbiB3aGl0ZSBzeXN0ZW0gbGFiZWwgc2luY2UgYml0bWFwIGZvbnQgbGFja3MgdGhlIGRhc2hcbiAgICAgICAgY29uc3Qgd29ybGRWYWxOb2RlID0gbmV3IGNjLk5vZGUoJ1dvcmxkVmFsJyk7XG4gICAgICAgIHdvcmxkVmFsTm9kZS5wYXJlbnQgPSBzdHJpcDtcbiAgICAgICAgd29ybGRWYWxOb2RlLnBvc2l0aW9uID0gY2MudjIoNjAsIFZBTF9ZKTtcbiAgICAgICAgd29ybGRWYWxOb2RlLmNvbG9yID0gY2MuQ29sb3IuV0hJVEU7XG4gICAgICAgIGNvbnN0IHdvcmxkTGJsID0gd29ybGRWYWxOb2RlLmFkZENvbXBvbmVudChjYy5MYWJlbCk7XG4gICAgICAgIHdvcmxkTGJsLnN0cmluZyA9ICcxLTEnO1xuICAgICAgICB3b3JsZExibC5mb250U2l6ZSA9IDE2O1xuICAgICAgICB3b3JsZExibC5saW5lSGVpZ2h0ID0gMTg7XG5cbiAgICAgICAgLy8gLS0tIFRJTUUgKyBjb3VudGRvd24gKHJpZ2h0LCBwdXNoZWQgdG8gdGhlIGZhci1yaWdodCBzZWN0aW9uKSAtLS1cbiAgICAgICAgdGhpcy5odWRNYWtlTGFiZWwoc3RyaXAsICdUSU1FJywgY2MudjIoMzAwLCBUT1ApLCBTQ0FMRSk7XG4gICAgICAgIGNvbnN0IHRpbWVOb2RlID0gdGhpcy5odWRNYWtlTGFiZWwoc3RyaXAsICc0MDAnLCBjYy52MigzMTYsIFZBTF9ZKSwgU0NBTEUpO1xuICAgICAgICB0aGlzLmh1ZFRpbWVMYWJlbCA9IHRpbWVOb2RlLmdldENvbXBvbmVudChjYy5MYWJlbCk7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBodWRNYWtlTGFiZWwocGFyZW50OiBjYy5Ob2RlLCB0ZXh0OiBzdHJpbmcsIHBvczogY2MuVmVjMiwgc2NhbGU6IG51bWJlcik6IGNjLk5vZGUge1xuICAgICAgICBjb25zdCBub2RlID0gbmV3IGNjLk5vZGUoKTtcbiAgICAgICAgbm9kZS5wYXJlbnQgPSBwYXJlbnQ7XG4gICAgICAgIG5vZGUucG9zaXRpb24gPSBwb3M7XG4gICAgICAgIG5vZGUuc2NhbGUgPSBzY2FsZTtcbiAgICAgICAgbm9kZS5jb2xvciA9IGNjLkNvbG9yLldISVRFO1xuICAgICAgICBjb25zdCBsYmwgPSBub2RlLmFkZENvbXBvbmVudChjYy5MYWJlbCk7XG4gICAgICAgIGxibC5zdHJpbmcgPSB0ZXh0O1xuICAgICAgICBsYmwuaG9yaXpvbnRhbEFsaWduID0gY2MuTGFiZWwuSG9yaXpvbnRhbEFsaWduLkxFRlQ7XG4gICAgICAgIHJldHVybiBub2RlO1xuICAgIH1cblxuICAgIHByaXZhdGUgY3JlYXRlSHVkTGFiZWwobmFtZTogc3RyaW5nLCBwb3M6IGNjLlZlYzIsIGZvbnRTaXplOiBudW1iZXIpOiBjYy5MYWJlbCB7XG4gICAgICAgIGNvbnN0IG5vZGUgPSBuZXcgY2MuTm9kZShuYW1lKTtcbiAgICAgICAgbm9kZS5wYXJlbnQgPSB0aGlzLm5vZGU7XG4gICAgICAgIG5vZGUucG9zaXRpb24gPSBwb3M7XG4gICAgICAgIGNvbnN0IGxhYmVsID0gbm9kZS5hZGRDb21wb25lbnQoY2MuTGFiZWwpO1xuICAgICAgICBsYWJlbC5mb250U2l6ZSA9IGZvbnRTaXplO1xuICAgICAgICBsYWJlbC5saW5lSGVpZ2h0ID0gZm9udFNpemUgKyA2O1xuICAgICAgICByZXR1cm4gbGFiZWw7XG4gICAgfVxuXG4gICAgb25Db2luQ29sbGVjdGVkKCkge1xuICAgICAgICB0aGlzLmNvaW5zICs9IDE7XG4gICAgICAgIHRoaXMudXBkYXRlU2NvcmUodGhpcy5zY29yZSArIDIwMCk7XG4gICAgICAgIHRoaXMudXBkYXRlQ29pbkxhYmVsKCk7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSB1cGRhdGVMaWZlTGFiZWwoKSB7XG4gICAgICAgIGlmICh0aGlzLmxpZmVMYWJlbCkge1xuICAgICAgICAgICAgdGhpcy5saWZlTGFiZWwuc3RyaW5nID0gYExJRkU6ICR7dGhpcy5saXZlc31gO1xuICAgICAgICB9XG4gICAgICAgIGlmICh0aGlzLmh1ZEhlYXJ0c0xhYmVsKSB7XG4gICAgICAgICAgICBsZXQgcyA9ICcnO1xuICAgICAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLm1heExpdmVzOyBpKyspIHtcbiAgICAgICAgICAgICAgICBpZiAoaSA+IDApIHsgcyArPSAnICc7IH1cbiAgICAgICAgICAgICAgICBzICs9IGkgPCB0aGlzLmxpdmVzID8gJ1xcdTI2NjUnIDogJ1xcdTI2NjEnO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgdGhpcy5odWRIZWFydHNMYWJlbC5zdHJpbmcgPSBzO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgcHJpdmF0ZSB1cGRhdGVDb2luTGFiZWwoKSB7XG4gICAgICAgIGlmICh0aGlzLmh1ZENvaW5MYWJlbCkge1xuICAgICAgICAgICAgY29uc3QgbiA9IHRoaXMuY29pbnMgPCAxMDAgPyB0aGlzLmNvaW5zIDogOTk7XG4gICAgICAgICAgICB0aGlzLmh1ZENvaW5MYWJlbC5zdHJpbmcgPSAnWCcgKyAobiA8IDEwID8gJzAnICsgbiA6ICcnICsgbik7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwcml2YXRlIHVwZGF0ZVRpbWVyTGFiZWwoKSB7XG4gICAgICAgIGlmICh0aGlzLnRpbWVyTGFiZWwpIHtcbiAgICAgICAgICAgIHRoaXMudGltZXJMYWJlbC5zdHJpbmcgPSBgVElNRTogJHtNYXRoLmNlaWwodGhpcy5yZW1haW5UaW1lKX1gO1xuICAgICAgICB9XG4gICAgICAgIGlmICh0aGlzLmh1ZFRpbWVMYWJlbCkge1xuICAgICAgICAgICAgdGhpcy5odWRUaW1lTGFiZWwuc3RyaW5nID0gTWF0aC5jZWlsKHRoaXMucmVtYWluVGltZSkudG9TdHJpbmcoKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHByaXZhdGUgdXBkYXRlTGV2ZWxIaW50KCkge1xuICAgICAgICBpZiAoIXRoaXMubGV2ZWxIaW50TGFiZWwpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICh0aGlzLmxldmVsQ2xlYXJlZCkge1xuICAgICAgICAgICAgdGhpcy5sZXZlbEhpbnRMYWJlbC5zdHJpbmcgPSBcIldPUkxEIDEtMSBDTEVBUlwiO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgdGhpcy5sZXZlbEhpbnRMYWJlbC5zdHJpbmcgPSBgV29ybGQgMS0xIChwcmVzcyAxLzIpLCBjbGljayBzdGFydCB0byBwbGF5YDtcbiAgICB9XG5cbiAgICBwcml2YXRlIHVwZGF0ZUhpZ2hlc3RTY29yZShzY29yZTogbnVtYmVyKSB7XG4gICAgICAgIHRoaXMuaGlnaGVzdFNjb3JlID0gc2NvcmU7XG4gICAgICAgIHRoaXMuaGlnaGVzdFNjb3JlTm9kZS5nZXRDb21wb25lbnQoY2MuTGFiZWwpLnN0cmluZyA9IChBcnJheSg0KS5qb2luKFwiMFwiKSArIHRoaXMuaGlnaGVzdFNjb3JlLnRvU3RyaW5nKCkpLnNsaWNlKC00KTtcbiAgICB9XG5cbiAgICBwcml2YXRlIHVwZGF0ZVNjb3JlKHNjb3JlOiBudW1iZXIpIHtcbiAgICAgICAgdGhpcy5zY29yZSA9IHNjb3JlO1xuICAgICAgICBjb25zdCBwYWRkZWQgPSAoJzAwMDAwMCcgKyB0aGlzLnNjb3JlKS5zbGljZSgtNik7XG4gICAgICAgIGlmICh0aGlzLnNjb3JlTm9kZSkge1xuICAgICAgICAgICAgdGhpcy5zY29yZU5vZGUuZ2V0Q29tcG9uZW50KGNjLkxhYmVsKS5zdHJpbmcgPSBwYWRkZWQuc2xpY2UoLTQpO1xuICAgICAgICB9XG4gICAgICAgIGlmICh0aGlzLmh1ZFNjb3JlTGFiZWwpIHtcbiAgICAgICAgICAgIHRoaXMuaHVkU2NvcmVMYWJlbC5zdHJpbmcgPSBwYWRkZWQ7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwcml2YXRlIHRpbGVUb1godGlsZUluZGV4OiBudW1iZXIpOiBudW1iZXIge1xuICAgICAgICByZXR1cm4gdGhpcy5zdGFnZVN0YXJ0WCArIHRpbGVJbmRleCAqIHRoaXMudGlsZVNpemU7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBidWlsZFdvcmxkMTEoKSB7XG4gICAgICAgIHRoaXMucGxhdGZvcm1zLnJlbW92ZUFsbENoaWxkcmVuKCk7XG4gICAgICAgIHRoaXMuZGlzYWJsZUxlZ2FjeUdlb21ldHJ5KCk7XG5cbiAgICAgICAgY29uc3QgZ3JvdW5kU2VnbWVudHMgPSBbXG4gICAgICAgICAgICBbMCwgODJdLFxuICAgICAgICAgICAgWzg1LCAxMzJdLFxuICAgICAgICAgICAgWzEzNiwgMTY3XSxcbiAgICAgICAgICAgIFsxNzAsIDIwNV0sXG4gICAgICAgIF07XG5cbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBncm91bmRTZWdtZW50cy5sZW5ndGg7IGkrKykge1xuICAgICAgICAgICAgdGhpcy5zcGF3bkdyb3VuZFNlZ21lbnQoZ3JvdW5kU2VnbWVudHNbaV1bMF0sIGdyb3VuZFNlZ21lbnRzW2ldWzFdKTtcbiAgICAgICAgfVxuXG4gICAgICAgIHRoaXMuc3Bhd25FbmVteSh0aGlzLnRpbGVUb1goMjIpLCB0aGlzLmdyb3VuZFRvcFkgKyAxMSk7XG5cbiAgICAgICAgdGhpcy5zcGF3bkJyaWNrQmxvY2sodGhpcy50aWxlVG9YKDE2KSwgdGhpcy5ncm91bmRUb3BZICsgNTIpO1xuICAgICAgICB0aGlzLnNwYXduUXVlc3Rpb25CbG9jayh0aGlzLnRpbGVUb1goMTcpLCB0aGlzLmdyb3VuZFRvcFkgKyA1Mik7XG4gICAgICAgIHRoaXMuc3Bhd25Ccmlja0Jsb2NrKHRoaXMudGlsZVRvWCgxOCksIHRoaXMuZ3JvdW5kVG9wWSArIDUyKTtcbiAgICAgICAgdGhpcy5zcGF3blF1ZXN0aW9uQmxvY2sodGhpcy50aWxlVG9YKDE5KSwgdGhpcy5ncm91bmRUb3BZICsgNTIpO1xuICAgICAgICB0aGlzLnNwYXduQnJpY2tCbG9jayh0aGlzLnRpbGVUb1goMjApLCB0aGlzLmdyb3VuZFRvcFkgKyA1Mik7XG4gICAgICAgIHRoaXMuc3Bhd25RdWVzdGlvbkJsb2NrKHRoaXMudGlsZVRvWCgyNCksIHRoaXMuZ3JvdW5kVG9wWSArIDg0KTtcblxuICAgICAgICB0aGlzLnNwYXduUGlwZSgzOCwgMik7XG4gICAgICAgIHRoaXMuc3Bhd25QaXBlKDQ2LCAzKTtcbiAgICAgICAgdGhpcy5zcGF3blBpcGUoNTYsIDQpO1xuICAgICAgICB0aGlzLnNwYXduUGlwZSg2NiwgNCk7XG4gICAgICAgIHRoaXMuc3Bhd25FbmVteSh0aGlzLnRpbGVUb1goNTApLCB0aGlzLmdyb3VuZFRvcFkgKyAxMSk7XG4gICAgICAgIHRoaXMuc3Bhd25FbmVteSh0aGlzLnRpbGVUb1goNTMpLCB0aGlzLmdyb3VuZFRvcFkgKyAxMSk7XG5cbiAgICAgICAgdGhpcy5zcGF3bkJsb2NrUGxhdGZvcm0odGhpcy50aWxlVG9YKDkyKSwgdGhpcy5ncm91bmRUb3BZICsgNDQsIDIpO1xuICAgICAgICB0aGlzLnNwYXduQmxvY2tQbGF0Zm9ybSh0aGlzLnRpbGVUb1goOTgpLCB0aGlzLmdyb3VuZFRvcFkgKyA3NiwgMik7XG4gICAgICAgIHRoaXMuc3Bhd25CbG9ja1BsYXRmb3JtKHRoaXMudGlsZVRvWCgxMDMpLCB0aGlzLmdyb3VuZFRvcFkgKyA2MCwgMyk7XG4gICAgICAgIHRoaXMuc3Bhd25FbmVteSh0aGlzLnRpbGVUb1goMTExKSwgdGhpcy5ncm91bmRUb3BZICsgMTEpO1xuXG4gICAgICAgIGZvciAobGV0IHN0ZXAgPSAwOyBzdGVwIDwgODsgc3RlcCsrKSB7XG4gICAgICAgICAgICBjb25zdCB0eCA9IDE4MiArIHN0ZXA7XG4gICAgICAgICAgICBmb3IgKGxldCBoID0gMDsgaCA8PSBzdGVwOyBoKyspIHtcbiAgICAgICAgICAgICAgICB0aGlzLnNwYXduQnJpY2tCbG9jayh0aGlzLnRpbGVUb1godHgpLCB0aGlzLmdyb3VuZFRvcFkgKyA4ICsgaCAqIHRoaXMudGlsZVNpemUpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgdGhpcy5zcGF3bkZsYWdwb2xlKDIwMCk7XG5cbiAgICAgICAgLy8gQ29pbnM6IHJvdyBhYm92ZSBncm91bmQgbmVhciBzdGFydFxuICAgICAgICBmb3IgKGxldCB0ID0gMTsgdCA8PSAxMTsgdCsrKSB7XG4gICAgICAgICAgICB0aGlzLnNwYXduQ29pbih0aGlzLnRpbGVUb1godCksIHRoaXMuZ3JvdW5kVG9wWSArIDI4KTtcbiAgICAgICAgfVxuICAgICAgICAvLyBDb2luczogc21hbGwgY2x1c3RlciBhZnRlciBmaXJzdCBwaXBlIHNlY3Rpb25cbiAgICAgICAgZm9yIChsZXQgdCA9IDExMjsgdCA8PSAxMTg7IHQrKykge1xuICAgICAgICAgICAgdGhpcy5zcGF3bkNvaW4odGhpcy50aWxlVG9YKHQpLCB0aGlzLmdyb3VuZFRvcFkgKyAyOCk7XG4gICAgICAgIH1cbiAgICAgICAgLy8gQ29pbnM6IGFib3ZlIHRoZSBzdGVwIHB5cmFtaWQgYXBwcm9hY2hcbiAgICAgICAgZm9yIChsZXQgdCA9IDE1NjsgdCA8PSAxNjI7IHQrKykge1xuICAgICAgICAgICAgdGhpcy5zcGF3bkNvaW4odGhpcy50aWxlVG9YKHQpLCB0aGlzLmdyb3VuZFRvcFkgKyAyOCk7XG4gICAgICAgIH1cblxuICAgICAgICB0aGlzLmZsYWdYID0gdGhpcy50aWxlVG9YKDIwMCk7XG4gICAgICAgIHRoaXMuY2FtZXJhTWF4WCA9IHRoaXMudGlsZVRvWCh0aGlzLnN0YWdlVGlsZUxlbmd0aCAtIDkpO1xuICAgIH1cblxuICAgIHByaXZhdGUgZGlzYWJsZUxlZ2FjeUdlb21ldHJ5KCkge1xuICAgICAgICBjb25zdCBmbG9vciA9IGNjLmZpbmQoXCJDYW52YXMvR2FtZS9mbG9vclwiKTtcbiAgICAgICAgaWYgKGZsb29yKSB7XG4gICAgICAgICAgICBmbG9vci5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgICAgIGNvbnN0IGZsb29yQ29sID0gZmxvb3IuZ2V0Q29tcG9uZW50KGNjLlBoeXNpY3NCb3hDb2xsaWRlcik7XG4gICAgICAgICAgICBpZiAoZmxvb3JDb2wpIHtcbiAgICAgICAgICAgICAgICBmbG9vckNvbC5lbmFibGVkID0gZmFsc2U7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCB3YWxsTm9kZSA9IGNjLmZpbmQoXCJDYW52YXMvR2FtZS93YWxsXCIpO1xuICAgICAgICBpZiAod2FsbE5vZGUpIHtcbiAgICAgICAgICAgIGNvbnN0IHdhbGxDb2xzID0gd2FsbE5vZGUuZ2V0Q29tcG9uZW50cyhjYy5QaHlzaWNzQm94Q29sbGlkZXIpO1xuICAgICAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCB3YWxsQ29scy5sZW5ndGg7IGkrKykge1xuICAgICAgICAgICAgICAgIHdhbGxDb2xzW2ldLmVuYWJsZWQgPSBmYWxzZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cblxuICAgIHByaXZhdGUgc3Bhd25Hcm91bmRTZWdtZW50KHN0YXJ0VGlsZTogbnVtYmVyLCBlbmRUaWxlOiBudW1iZXIpIHtcbiAgICAgICAgY29uc3QgdGlsZUNvdW50ID0gZW5kVGlsZSAtIHN0YXJ0VGlsZSArIDE7XG4gICAgICAgIGNvbnN0IHdpZHRoID0gdGlsZUNvdW50ICogdGhpcy50aWxlU2l6ZTtcbiAgICAgICAgY29uc3QgY2VudGVyWCA9IHRoaXMudGlsZVRvWChzdGFydFRpbGUpICsgd2lkdGggLyAyIC0gdGhpcy50aWxlU2l6ZSAvIDI7XG4gICAgICAgIGNvbnN0IGNlbnRlclkgPSB0aGlzLmdyb3VuZFRvcFkgLSB0aGlzLnRpbGVTaXplIC8gMjtcblxuICAgICAgICBjb25zdCBub2RlID0gbmV3IGNjLk5vZGUoXCJHcm91bmRTZWdtZW50XCIpO1xuICAgICAgICBub2RlLnBhcmVudCA9IHRoaXMucGxhdGZvcm1zO1xuICAgICAgICBub2RlLnBvc2l0aW9uID0gY2MudjIoY2VudGVyWCwgY2VudGVyWSk7XG5cbiAgICAgICAgY29uc3QgcmIgPSBub2RlLmFkZENvbXBvbmVudChjYy5SaWdpZEJvZHkpO1xuICAgICAgICByYi50eXBlID0gY2MuUmlnaWRCb2R5VHlwZS5TdGF0aWM7XG5cbiAgICAgICAgY29uc3QgY29sbGlkZXIgPSBub2RlLmFkZENvbXBvbmVudChjYy5QaHlzaWNzQm94Q29sbGlkZXIpO1xuICAgICAgICBjb2xsaWRlci5zaXplID0gY2Muc2l6ZSh3aWR0aCwgdGhpcy50aWxlU2l6ZSk7XG4gICAgICAgIGNvbGxpZGVyLmFwcGx5KCk7XG5cbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aWxlQ291bnQ7IGkrKykge1xuICAgICAgICAgICAgdGhpcy5kcmF3VGlsZShub2RlLCAoaSAtICh0aWxlQ291bnQgLSAxKSAvIDIpICogdGhpcy50aWxlU2l6ZSwgMCwgbmV3IGNjLkNvbG9yKDIxOCwgMTYwLCA5NCwgMjU1KSwgbmV3IGNjLkNvbG9yKDEyMCwgNzIsIDI4LCAyNTUpKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHByaXZhdGUgc3Bhd25QaXBlKHRpbGVYOiBudW1iZXIsIGhlaWdodFRpbGVzOiBudW1iZXIpIHtcbiAgICAgICAgY29uc3Qgd2lkdGhUaWxlcyA9IDI7XG4gICAgICAgIGNvbnN0IHdpZHRoID0gd2lkdGhUaWxlcyAqIHRoaXMudGlsZVNpemU7XG4gICAgICAgIGNvbnN0IGhlaWdodCA9IGhlaWdodFRpbGVzICogdGhpcy50aWxlU2l6ZTtcbiAgICAgICAgY29uc3QgY2VudGVyWCA9IHRoaXMudGlsZVRvWCh0aWxlWCkgKyB3aWR0aCAvIDIgLSB0aGlzLnRpbGVTaXplIC8gMjtcbiAgICAgICAgY29uc3QgY2VudGVyWSA9IHRoaXMuZ3JvdW5kVG9wWSArIGhlaWdodCAvIDI7XG5cbiAgICAgICAgY29uc3QgcGlwZSA9IG5ldyBjYy5Ob2RlKFwiUGlwZVwiKTtcbiAgICAgICAgcGlwZS5wYXJlbnQgPSB0aGlzLnBsYXRmb3JtcztcbiAgICAgICAgcGlwZS5wb3NpdGlvbiA9IGNjLnYyKGNlbnRlclgsIGNlbnRlclkpO1xuXG4gICAgICAgIGNvbnN0IHJiID0gcGlwZS5hZGRDb21wb25lbnQoY2MuUmlnaWRCb2R5KTtcbiAgICAgICAgcmIudHlwZSA9IGNjLlJpZ2lkQm9keVR5cGUuU3RhdGljO1xuXG4gICAgICAgIGNvbnN0IGNvbGxpZGVyID0gcGlwZS5hZGRDb21wb25lbnQoY2MuUGh5c2ljc0JveENvbGxpZGVyKTtcbiAgICAgICAgY29sbGlkZXIuc2l6ZSA9IGNjLnNpemUod2lkdGgsIGhlaWdodCk7XG4gICAgICAgIGNvbGxpZGVyLmFwcGx5KCk7XG5cbiAgICAgICAgZm9yIChsZXQgeCA9IDA7IHggPCB3aWR0aFRpbGVzOyB4KyspIHtcbiAgICAgICAgICAgIGZvciAobGV0IHkgPSAwOyB5IDwgaGVpZ2h0VGlsZXM7IHkrKykge1xuICAgICAgICAgICAgICAgIHRoaXMuZHJhd1RpbGUoXG4gICAgICAgICAgICAgICAgICAgIHBpcGUsXG4gICAgICAgICAgICAgICAgICAgICh4IC0gKHdpZHRoVGlsZXMgLSAxKSAvIDIpICogdGhpcy50aWxlU2l6ZSxcbiAgICAgICAgICAgICAgICAgICAgKHkgLSAoaGVpZ2h0VGlsZXMgLSAxKSAvIDIpICogdGhpcy50aWxlU2l6ZSxcbiAgICAgICAgICAgICAgICAgICAgbmV3IGNjLkNvbG9yKDc2LCAxODAsIDc2LCAyNTUpLFxuICAgICAgICAgICAgICAgICAgICBuZXcgY2MuQ29sb3IoMjIsIDkwLCAyMiwgMjU1KSxcbiAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBzcGF3bkJsb2NrUGxhdGZvcm0oeDogbnVtYmVyLCB5OiBudW1iZXIsIGJsb2NrQ291bnQ6IG51bWJlcik6IGNjLlZlYzIge1xuICAgICAgICBjb25zdCBub2RlID0gbmV3IGNjLk5vZGUoXCJCbG9ja1BsYXRmb3JtXCIpO1xuICAgICAgICBub2RlLnBhcmVudCA9IHRoaXMucGxhdGZvcm1zO1xuICAgICAgICBub2RlLnBvc2l0aW9uID0gY2MudjIoeCwgeSk7XG5cbiAgICAgICAgY29uc3QgcmIgPSBub2RlLmFkZENvbXBvbmVudChjYy5SaWdpZEJvZHkpO1xuICAgICAgICByYi50eXBlID0gY2MuUmlnaWRCb2R5VHlwZS5TdGF0aWM7XG5cbiAgICAgICAgY29uc3QgY29sbGlkZXIgPSBub2RlLmFkZENvbXBvbmVudChjYy5QaHlzaWNzQm94Q29sbGlkZXIpO1xuICAgICAgICBjb2xsaWRlci5zaXplID0gY2Muc2l6ZSh0aGlzLnRpbGVTaXplICogYmxvY2tDb3VudCwgdGhpcy50aWxlU2l6ZSk7XG4gICAgICAgIGNvbGxpZGVyLmFwcGx5KCk7XG5cbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBibG9ja0NvdW50OyBpKyspIHtcbiAgICAgICAgICAgIHRoaXMuZHJhd1RpbGUobm9kZSwgKGkgLSAoYmxvY2tDb3VudCAtIDEpIC8gMikgKiB0aGlzLnRpbGVTaXplLCAwLCBuZXcgY2MuQ29sb3IoMjM4LCAxODAsIDk2LCAyNTUpLCBuZXcgY2MuQ29sb3IoMTIwLCA3MiwgMjgsIDI1NSkpO1xuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIG5vZGUucG9zaXRpb247XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBzcGF3bkJyaWNrQmxvY2soeDogbnVtYmVyLCB5OiBudW1iZXIpIHtcbiAgICAgICAgY29uc3Qgbm9kZSA9IG5ldyBjYy5Ob2RlKFwiQnJpY2tCbG9ja1wiKTtcbiAgICAgICAgbm9kZS5wYXJlbnQgPSB0aGlzLnBsYXRmb3JtcztcbiAgICAgICAgbm9kZS5wb3NpdGlvbiA9IGNjLnYyKHgsIHkpO1xuXG4gICAgICAgIGNvbnN0IHJiID0gbm9kZS5hZGRDb21wb25lbnQoY2MuUmlnaWRCb2R5KTtcbiAgICAgICAgcmIudHlwZSA9IGNjLlJpZ2lkQm9keVR5cGUuU3RhdGljO1xuXG4gICAgICAgIHJiLmVuYWJsZWRDb250YWN0TGlzdGVuZXIgPSB0cnVlO1xuXG4gICAgICAgIGNvbnN0IGNvbGxpZGVyID0gbm9kZS5hZGRDb21wb25lbnQoY2MuUGh5c2ljc0JveENvbGxpZGVyKTtcbiAgICAgICAgY29sbGlkZXIuc2l6ZSA9IGNjLnNpemUodGhpcy50aWxlU2l6ZSwgdGhpcy50aWxlU2l6ZSk7XG4gICAgICAgIGNvbGxpZGVyLmFwcGx5KCk7XG5cbiAgICAgICAgdGhpcy5kcmF3VGlsZShub2RlLCAwLCAwLCBuZXcgY2MuQ29sb3IoMTg2LCA5NiwgNDYsIDI1NSksIG5ldyBjYy5Db2xvcig5MiwgNDYsIDE2LCAyNTUpKTtcbiAgICAgICAgbm9kZS5hZGRDb21wb25lbnQoQnJpY2tCbG9jayk7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBzcGF3blF1ZXN0aW9uQmxvY2soeDogbnVtYmVyLCB5OiBudW1iZXIpIHtcbiAgICAgICAgY29uc3QgYmxvY2tOb2RlID0gbmV3IGNjLk5vZGUoXCJRdWVzdGlvbkJsb2NrXCIpO1xuICAgICAgICBibG9ja05vZGUucGFyZW50ID0gdGhpcy5wbGF0Zm9ybXM7XG4gICAgICAgIGJsb2NrTm9kZS5wb3NpdGlvbiA9IGNjLnYyKHgsIHkpO1xuXG4gICAgICAgIGNvbnN0IHJiID0gYmxvY2tOb2RlLmFkZENvbXBvbmVudChjYy5SaWdpZEJvZHkpO1xuICAgICAgICByYi50eXBlID0gY2MuUmlnaWRCb2R5VHlwZS5TdGF0aWM7XG5cbiAgICAgICAgcmIuZW5hYmxlZENvbnRhY3RMaXN0ZW5lciA9IHRydWU7XG5cbiAgICAgICAgY29uc3QgY29sbGlkZXIgPSBibG9ja05vZGUuYWRkQ29tcG9uZW50KGNjLlBoeXNpY3NCb3hDb2xsaWRlcik7XG4gICAgICAgIGNvbGxpZGVyLnNpemUgPSBjYy5zaXplKHRoaXMudGlsZVNpemUsIHRoaXMudGlsZVNpemUpO1xuICAgICAgICBjb2xsaWRlci5hcHBseSgpO1xuXG4gICAgICAgIHRoaXMuZHJhd1RpbGUoYmxvY2tOb2RlLCAwLCAwLCBuZXcgY2MuQ29sb3IoMjQ1LCAxNzgsIDM5LCAyNTUpLCBuZXcgY2MuQ29sb3IoMTI0LCA3OCwgMjgsIDI1NSkpO1xuXG4gICAgICAgIGNvbnN0IGxhYmVsTm9kZSA9IG5ldyBjYy5Ob2RlKFwiTWFya1wiKTtcbiAgICAgICAgbGFiZWxOb2RlLnBhcmVudCA9IGJsb2NrTm9kZTtcbiAgICAgICAgY29uc3QgbGFiZWwgPSBsYWJlbE5vZGUuYWRkQ29tcG9uZW50KGNjLkxhYmVsKTtcbiAgICAgICAgbGFiZWwuc3RyaW5nID0gXCI/XCI7XG4gICAgICAgIGxhYmVsLmZvbnRTaXplID0gMTQ7XG4gICAgICAgIGxhYmVsLmxpbmVIZWlnaHQgPSAxNjtcblxuICAgICAgICBibG9ja05vZGUuYWRkQ29tcG9uZW50KFF1ZXN0aW9uQmxvY2spO1xuICAgIH1cblxuICAgIHByaXZhdGUgc3Bhd25FbmVteSh4OiBudW1iZXIsIHk6IG51bWJlcikge1xuICAgICAgICBjb25zdCBlbmVteU5vZGUgPSBuZXcgY2MuTm9kZShcIkVuZW15XCIpO1xuICAgICAgICBlbmVteU5vZGUucGFyZW50ID0gdGhpcy5wbGF0Zm9ybXM7XG4gICAgICAgIGVuZW15Tm9kZS5wb3NpdGlvbiA9IGNjLnYyKHgsIHkpO1xuXG4gICAgICAgIGNvbnN0IHJiID0gZW5lbXlOb2RlLmFkZENvbXBvbmVudChjYy5SaWdpZEJvZHkpO1xuICAgICAgICByYi50eXBlID0gY2MuUmlnaWRCb2R5VHlwZS5EeW5hbWljO1xuICAgICAgICByYi5ncmF2aXR5U2NhbGUgPSAxO1xuICAgICAgICByYi5maXhlZFJvdGF0aW9uID0gdHJ1ZTtcblxuICAgICAgICByYi5lbmFibGVkQ29udGFjdExpc3RlbmVyID0gdHJ1ZTtcblxuICAgICAgICBjb25zdCBjb2xsaWRlciA9IGVuZW15Tm9kZS5hZGRDb21wb25lbnQoY2MuUGh5c2ljc0JveENvbGxpZGVyKTtcbiAgICAgICAgY29sbGlkZXIuc2l6ZSA9IGNjLnNpemUoMTQsIDE0KTtcbiAgICAgICAgY29sbGlkZXIuYXBwbHkoKTtcblxuICAgICAgICBlbmVteU5vZGUuYWRkQ29tcG9uZW50KEVuZW15KTtcbiAgICB9XG5cbiAgICBwcml2YXRlIHNwYXduRmxhZ3BvbGUodGlsZVg6IG51bWJlcikge1xuICAgICAgICBjb25zdCB4ID0gdGhpcy50aWxlVG9YKHRpbGVYKTtcbiAgICAgICAgY29uc3QgcG9sZUhlaWdodCA9IDkgKiB0aGlzLnRpbGVTaXplO1xuICAgICAgICBjb25zdCBjZW50ZXJZID0gdGhpcy5ncm91bmRUb3BZICsgcG9sZUhlaWdodCAvIDI7XG5cbiAgICAgICAgY29uc3QgcG9sZSA9IG5ldyBjYy5Ob2RlKFwiRmxhZ1BvbGVcIik7XG4gICAgICAgIHBvbGUucGFyZW50ID0gdGhpcy5wbGF0Zm9ybXM7XG4gICAgICAgIHBvbGUucG9zaXRpb24gPSBjYy52Mih4LCBjZW50ZXJZKTtcblxuICAgICAgICBjb25zdCByYiA9IHBvbGUuYWRkQ29tcG9uZW50KGNjLlJpZ2lkQm9keSk7XG4gICAgICAgIHJiLnR5cGUgPSBjYy5SaWdpZEJvZHlUeXBlLlN0YXRpYztcblxuICAgICAgICBjb25zdCBjb2xsaWRlciA9IHBvbGUuYWRkQ29tcG9uZW50KGNjLlBoeXNpY3NCb3hDb2xsaWRlcik7XG4gICAgICAgIGNvbGxpZGVyLnNlbnNvciA9IHRydWU7XG4gICAgICAgIGNvbGxpZGVyLnNpemUgPSBjYy5zaXplKDEyLCBwb2xlSGVpZ2h0KTtcbiAgICAgICAgY29sbGlkZXIuYXBwbHkoKTtcblxuICAgICAgICBjb25zdCBnID0gcG9sZS5hZGRDb21wb25lbnQoY2MuR3JhcGhpY3MpO1xuICAgICAgICBnLnN0cm9rZUNvbG9yID0gbmV3IGNjLkNvbG9yKDI0MCwgMjQwLCAyNDAsIDI1NSk7XG4gICAgICAgIGcubGluZVdpZHRoID0gMztcbiAgICAgICAgZy5tb3ZlVG8oMCwgLXBvbGVIZWlnaHQgLyAyKTtcbiAgICAgICAgZy5saW5lVG8oMCwgcG9sZUhlaWdodCAvIDIpO1xuICAgICAgICBnLnN0cm9rZSgpO1xuXG4gICAgICAgIGNvbnN0IGZsYWcgPSBuZXcgY2MuTm9kZShcIkZsYWdcIik7XG4gICAgICAgIGZsYWcucGFyZW50ID0gcG9sZTtcbiAgICAgICAgZmxhZy5wb3NpdGlvbiA9IGNjLnYyKDEwLCBwb2xlSGVpZ2h0IC8gMiAtIDI0KTtcbiAgICAgICAgY29uc3QgZmcgPSBmbGFnLmFkZENvbXBvbmVudChjYy5HcmFwaGljcyk7XG4gICAgICAgIGZnLmZpbGxDb2xvciA9IG5ldyBjYy5Db2xvcig5NiwgMjIwLCA5NiwgMjU1KTtcbiAgICAgICAgZmcubW92ZVRvKDAsIDEwKTtcbiAgICAgICAgZmcubGluZVRvKDI0LCA0KTtcbiAgICAgICAgZmcubGluZVRvKDAsIC0yKTtcbiAgICAgICAgZmcuY2xvc2UoKTtcbiAgICAgICAgZmcuZmlsbCgpO1xuICAgIH1cblxuICAgIHByaXZhdGUgZHJhd1RpbGUocGFyZW50OiBjYy5Ob2RlLCB4OiBudW1iZXIsIHk6IG51bWJlciwgZmlsbDogY2MuQ29sb3IsIHN0cm9rZTogY2MuQ29sb3IpIHtcbiAgICAgICAgY29uc3QgdGlsZSA9IG5ldyBjYy5Ob2RlKFwiVGlsZVwiKTtcbiAgICAgICAgdGlsZS5wYXJlbnQgPSBwYXJlbnQ7XG4gICAgICAgIHRpbGUucG9zaXRpb24gPSBjYy52Mih4LCB5KTtcblxuICAgICAgICBjb25zdCBnID0gdGlsZS5hZGRDb21wb25lbnQoY2MuR3JhcGhpY3MpO1xuICAgICAgICBnLmZpbGxDb2xvciA9IGZpbGw7XG4gICAgICAgIGcucmVjdCgtdGhpcy50aWxlU2l6ZSAvIDIsIC10aGlzLnRpbGVTaXplIC8gMiwgdGhpcy50aWxlU2l6ZSAtIDEsIHRoaXMudGlsZVNpemUgLSAxKTtcbiAgICAgICAgZy5maWxsKCk7XG4gICAgICAgIGcuc3Ryb2tlQ29sb3IgPSBzdHJva2U7XG4gICAgICAgIGcubGluZVdpZHRoID0gMS41O1xuICAgICAgICBnLnJlY3QoLXRoaXMudGlsZVNpemUgLyAyLCAtdGhpcy50aWxlU2l6ZSAvIDIsIHRoaXMudGlsZVNpemUgLSAxLCB0aGlzLnRpbGVTaXplIC0gMSk7XG4gICAgICAgIGcuc3Ryb2tlKCk7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBzcGF3bkNvaW4oeDogbnVtYmVyLCB5OiBudW1iZXIpIHtcbiAgICAgICAgY29uc3Qgbm9kZSA9IG5ldyBjYy5Ob2RlKCdDb2luJyk7XG4gICAgICAgIG5vZGUucGFyZW50ID0gdGhpcy5wbGF0Zm9ybXM7XG4gICAgICAgIG5vZGUucG9zaXRpb24gPSBjYy52Mih4LCB5KTtcblxuICAgICAgICBjb25zdCByYiA9IG5vZGUuYWRkQ29tcG9uZW50KGNjLlJpZ2lkQm9keSk7XG4gICAgICAgIHJiLnR5cGUgPSBjYy5SaWdpZEJvZHlUeXBlLlN0YXRpYztcbiAgICAgICAgcmIuZW5hYmxlZENvbnRhY3RMaXN0ZW5lciA9IHRydWU7XG5cbiAgICAgICAgY29uc3QgY29sbGlkZXIgPSBub2RlLmFkZENvbXBvbmVudChjYy5QaHlzaWNzQm94Q29sbGlkZXIpO1xuICAgICAgICBjb2xsaWRlci5zZW5zb3IgPSB0cnVlO1xuICAgICAgICBjb2xsaWRlci5zaXplID0gY2Muc2l6ZSgxMCwgMTYpO1xuICAgICAgICBjb2xsaWRlci5hcHBseSgpO1xuXG4gICAgICAgIG5vZGUuYWRkQ29tcG9uZW50KENvaW4pO1xuICAgIH1cblxuICAgIHByaXZhdGUgb25SZWFjaEZsYWdwb2xlKCkge1xuICAgICAgICB0aGlzLmxldmVsQ2xlYXJlZCA9IHRydWU7XG4gICAgICAgIHRoaXMuaW5HYW1lID0gZmFsc2U7XG4gICAgICAgIHRoaXMudXBkYXRlU2NvcmUodGhpcy5zY29yZSArIDUwKTtcbiAgICAgICAgaWYgKHRoaXMuc3RhcnRJY29uKSB7IHRoaXMuc3RhcnRJY29uLmFjdGl2ZSA9IGZhbHNlOyB9XG4gICAgICAgIGNjLmF1ZGlvRW5naW5lLnN0b3BNdXNpYygpO1xuICAgICAgICBTdGFydHVwTWdyLnNhdmVTY29yZSh0aGlzLnBsYXllck5hbWUsIHRoaXMuc2NvcmUpO1xuICAgICAgICBpZiAodGhpcy5zdGFydHVwTWdyQ29tcCkgeyB0aGlzLnN0YXJ0dXBNZ3JDb21wLnNob3codGhpcy5zY29yZSk7IH1cbiAgICB9XG5cbiAgICBwcml2YXRlIGZpbmROb2RlQnlOYW1lKHJvb3Q6IGNjLk5vZGUsIG5hbWU6IHN0cmluZyk6IGNjLk5vZGUge1xuICAgICAgICBpZiAoIXJvb3QpIHtcbiAgICAgICAgICAgIHJldHVybiBudWxsO1xuICAgICAgICB9XG4gICAgICAgIGlmIChyb290Lm5hbWUgPT09IG5hbWUpIHtcbiAgICAgICAgICAgIHJldHVybiByb290O1xuICAgICAgICB9XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgcm9vdC5jaGlsZHJlbkNvdW50OyBpKyspIHtcbiAgICAgICAgICAgIGNvbnN0IGZvdW5kID0gdGhpcy5maW5kTm9kZUJ5TmFtZShyb290LmNoaWxkcmVuW2ldLCBuYW1lKTtcbiAgICAgICAgICAgIGlmIChmb3VuZCkge1xuICAgICAgICAgICAgICAgIHJldHVybiBmb3VuZDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG59XG4iXX0=
//------QC-SOURCE-SPLIT------

                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/Scripts/Player.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '3cd2fFlgBpPIYNN/GI2S42+', 'Player');
// Scripts/Player.ts

Object.defineProperty(exports, "__esModule", { value: true });
var GameMgr_1 = require("./GameMgr");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var Player = /** @class */ (function (_super) {
    __extends(Player, _super);
    function Player() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.debugCollisionLogs = true;
        _this.playerSpeed = 150;
        _this.runSpeed = 240;
        _this.jumpVelocity = 360;
        _this.groundAcceleration = 1200;
        _this.airAcceleration = 650;
        _this.groundDeceleration = 1500;
        _this.jumpHoldForce = 720;
        _this.maxJumpHoldTime = 0.18;
        _this.dieSound = null;
        _this.jumpSound = null;
        _this.gameMgr = null;
        _this.jumpFrame = null;
        _this.fallDown = false;
        _this.anim = null;
        _this.rb = null;
        _this.conveyorFactor = 1;
        _this.movingLeft = false;
        _this.movingRight = false;
        _this.runHeld = false;
        _this.wantJump = false;
        _this.jumpHeld = false;
        _this.jumpHoldTimer = 0;
        _this.invincibleTime = 0;
        _this.poweredUp = false;
        _this.rebornPos = cc.v2(-120, -120);
        _this.minX = -99999;
        _this.maxX = 99999;
        _this.spriteComp = null;
        _this.marioSmallAtlas = null;
        _this.marioBigAtlas = null;
        _this.walkAnimTimer = 0;
        _this.walkAnimIdx = 0;
        _this.SMALL_WALK_FRAMES = ['mario_small_1', 'mario_small_8', 'mario_small_15'];
        _this.SMALL_IDLE_FRAME = 'mario_small_0';
        _this.SMALL_JUMP_FRAME = 'mario_small_4';
        _this.BIG_WALK_FRAMES = ['mario_big_10', 'mario_big_11', 'mario_big_12'];
        _this.BIG_IDLE_FRAME = 'mario_big_0';
        _this.BIG_JUMP_FRAME = 'mario_big_1';
        return _this;
    }
    Player.prototype.start = function () {
        var _this = this;
        this.anim = this.getComponent(cc.Animation);
        this.rb = this.getComponent(cc.RigidBody);
        this.spriteComp = this.getComponent(cc.Sprite);
        cc.systemEvent.on(cc.SystemEvent.EventType.KEY_DOWN, this.onKeyDown, this);
        cc.systemEvent.on(cc.SystemEvent.EventType.KEY_UP, this.onKeyUp, this);
        cc.loader.loadRes('mario_small', cc.SpriteAtlas, function (err, atlas) {
            if (err || !atlas) {
                cc.warn('[Player] mario_small atlas load failed:', err);
                return;
            }
            _this.marioSmallAtlas = atlas;
            if (_this.spriteComp && !_this.poweredUp) {
                _this.spriteComp.spriteFrame = atlas.getSpriteFrame(_this.SMALL_IDLE_FRAME);
            }
        });
        cc.loader.loadRes('mario_big', cc.SpriteAtlas, function (err, atlas) {
            if (err || !atlas) {
                cc.warn('[Player] mario_big atlas load failed:', err);
                return;
            }
            _this.marioBigAtlas = atlas;
        });
    };
    Player.prototype.onDestroy = function () {
        cc.systemEvent.off(cc.SystemEvent.EventType.KEY_DOWN, this.onKeyDown, this);
        cc.systemEvent.off(cc.SystemEvent.EventType.KEY_UP, this.onKeyUp, this);
    };
    Player.prototype.update = function (dt) {
        this.invincibleTime = Math.max(0, this.invincibleTime - dt);
        var isHit = this.raycastTestAtOffset(12) || this.raycastTestAtOffset(-12);
        this.fallDown = !isHit;
        var moveDir = (this.movingRight ? 1 : 0) - (this.movingLeft ? 1 : 0);
        if (moveDir !== 0) {
            this.node.scaleX = moveDir >= 0 ? 1 : -1;
        }
        var vx = this.rb.linearVelocity.x;
        var targetSpeed = (this.runHeld ? this.runSpeed : this.playerSpeed) * moveDir;
        var accel = this.fallDown ? this.airAcceleration : this.groundAcceleration;
        if (moveDir !== 0) {
            vx = this.moveToward(vx, targetSpeed, accel * dt);
        }
        else if (!this.fallDown) {
            vx = this.moveToward(vx, 0, this.groundDeceleration * dt);
        }
        if (!this.fallDown) {
            vx *= this.conveyorFactor;
        }
        this.rb.linearVelocity = cc.v2(vx, this.rb.linearVelocity.y);
        if (this.wantJump && !this.fallDown) {
            this.rb.linearVelocity = cc.v2(this.rb.linearVelocity.x, this.jumpVelocity);
            this.jumpHoldTimer = 0;
            if (this.jumpSound) {
                cc.audioEngine.playEffect(this.jumpSound, false);
            }
        }
        if (this.jumpHeld && this.rb.linearVelocity.y > 0 && this.jumpHoldTimer < this.maxJumpHoldTime) {
            this.jumpHoldTimer += dt;
            this.rb.linearVelocity = cc.v2(this.rb.linearVelocity.x, this.rb.linearVelocity.y + this.jumpHoldForce * dt);
        }
        this.wantJump = false;
        if (this.node.x < this.minX) {
            this.node.x = this.minX;
            this.rb.linearVelocity = cc.v2(Math.max(0, this.rb.linearVelocity.x), this.rb.linearVelocity.y);
        }
        if (this.node.x > this.maxX) {
            this.node.x = this.maxX;
            this.rb.linearVelocity = cc.v2(0, this.rb.linearVelocity.y);
        }
        this.playerAnimation(dt);
    };
    Player.prototype.setConveyorFactor = function (factor) {
        this.conveyorFactor = factor;
    };
    Player.prototype.setRebornPosition = function (pos) {
        this.rebornPos = pos;
    };
    Player.prototype.setHorizontalBounds = function (minX, maxX) {
        this.minX = minX;
        this.maxX = maxX;
    };
    Player.prototype.reborn = function () {
        this.node.position = this.rebornPos;
        this.rb.linearVelocity = cc.v2();
        this.poweredUp = false;
        this.node.scale = 1;
        this.invincibleTime = 1.2;
        this.jumpHeld = false;
        this.wantJump = false;
    };
    Player.prototype.playerJump = function (velocity) {
        if (!this.fallDown) {
            this.rb.linearVelocity = cc.v2(this.rb.linearVelocity.x, velocity);
            if (this.jumpSound) {
                cc.audioEngine.playEffect(this.jumpSound, false);
            }
        }
    };
    Player.prototype.playerDie = function () {
        cc.audioEngine.playEffect(this.dieSound, false);
    };
    Player.prototype.applyMushroomBuff = function () {
        if (this.debugCollisionLogs) {
            cc.log('[Player] applyMushroomBuff -> poweredUp=true, switching to mario_big');
        }
        this.poweredUp = true;
        this.node.scale = 1;
        if (this.spriteComp && this.marioBigAtlas) {
            this.spriteComp.spriteFrame = this.marioBigAtlas.getSpriteFrame(this.BIG_IDLE_FRAME);
        }
    };
    Player.prototype.canBreakBrick = function () {
        return this.poweredUp;
    };
    Player.prototype.takeHit = function () {
        if (this.debugCollisionLogs) {
            cc.log("[Player] takeHit called invincibleTime=" + this.invincibleTime.toFixed(2) + " poweredUp=" + this.poweredUp);
        }
        if (this.invincibleTime > 0) {
            if (this.debugCollisionLogs) {
                cc.log("[Player] takeHit ignored: invincible");
            }
            return false;
        }
        if (this.poweredUp) {
            this.poweredUp = false;
            this.node.scale = 1;
            this.invincibleTime = 1;
            if (this.spriteComp && this.marioSmallAtlas) {
                this.spriteComp.spriteFrame = this.marioSmallAtlas.getSpriteFrame(this.SMALL_IDLE_FRAME);
            }
            if (this.debugCollisionLogs) {
                cc.log("[Player] takeHit consumed power-up -> player shrinks, no life loss");
            }
            return false;
        }
        this.invincibleTime = 1.2;
        if (this.debugCollisionLogs) {
            cc.log("[Player] takeHit -> life should be reduced");
        }
        return true;
    };
    Player.prototype.canTakeDamage = function () {
        return this.invincibleTime <= 0;
    };
    Player.prototype.grantInvincible = function (seconds) {
        this.invincibleTime = Math.max(this.invincibleTime, seconds);
    };
    Player.prototype.onBeginContact = function (contact, selfCollider, otherCollider) {
        if (!this.debugCollisionLogs) {
            return;
        }
        var manifold = contact.getWorldManifold();
        var normal = manifold ? manifold.normal : cc.v2();
        cc.log("[Player] onBeginContact self=" + selfCollider.node.name + " other=" + otherCollider.node.name + " normal=(" + normal.x.toFixed(2) + ", " + normal.y.toFixed(2) + ") pos=(" + this.node.x.toFixed(1) + ", " + this.node.y.toFixed(1) + ") vel=(" + this.rb.linearVelocity.x.toFixed(1) + ", " + this.rb.linearVelocity.y.toFixed(1) + ")");
    };
    Player.prototype.raycastTestAtOffset = function (offsetX) {
        var point = this.node.position;
        point.addSelf(cc.v2(offsetX, 2));
        point = this.node.parent.convertToWorldSpaceAR(point);
        return this.raycastTest(point, cc.v2(0, -6));
    };
    Player.prototype.raycastTest = function (start, direction) {
        var mgr = this.gameMgr.getComponent(GameMgr_1.default);
        var result = mgr.physicManager.rayCast(start, start.add(direction), cc.RayCastType.AllClosest);
        for (var i = 0; i < result.length; i++) {
            if (result[i].collider.node !== this.node) {
                return true;
            }
        }
        return false;
    };
    Player.prototype.moveToward = function (current, target, maxDelta) {
        if (Math.abs(target - current) <= maxDelta) {
            return target;
        }
        return current + Math.sign(target - current) * maxDelta;
    };
    Player.prototype.onKeyDown = function (event) {
        if (event.keyCode === cc.macro.KEY.a || event.keyCode === cc.macro.KEY.left) {
            this.movingLeft = true;
        }
        else if (event.keyCode === cc.macro.KEY.d || event.keyCode === cc.macro.KEY.right) {
            this.movingRight = true;
        }
        else if (event.keyCode === cc.macro.KEY.shift) {
            this.runHeld = true;
        }
        else if (event.keyCode === cc.macro.KEY.w || event.keyCode === cc.macro.KEY.up || event.keyCode === cc.macro.KEY.space) {
            this.wantJump = true;
            this.jumpHeld = true;
        }
    };
    Player.prototype.onKeyUp = function (event) {
        if (event.keyCode === cc.macro.KEY.a || event.keyCode === cc.macro.KEY.left) {
            this.movingLeft = false;
        }
        else if (event.keyCode === cc.macro.KEY.d || event.keyCode === cc.macro.KEY.right) {
            this.movingRight = false;
        }
        else if (event.keyCode === cc.macro.KEY.shift) {
            this.runHeld = false;
        }
        else if (event.keyCode === cc.macro.KEY.w || event.keyCode === cc.macro.KEY.up || event.keyCode === cc.macro.KEY.space) {
            this.jumpHeld = false;
        }
    };
    Player.prototype.playerAnimation = function (dt) {
        var atlas = this.poweredUp ? this.marioBigAtlas : this.marioSmallAtlas;
        if (!atlas || !this.spriteComp)
            return;
        var idleFrame = this.poweredUp ? this.BIG_IDLE_FRAME : this.SMALL_IDLE_FRAME;
        var jumpFrame = this.poweredUp ? this.BIG_JUMP_FRAME : this.SMALL_JUMP_FRAME;
        var walkFrames = this.poweredUp ? this.BIG_WALK_FRAMES : this.SMALL_WALK_FRAMES;
        var effectNode = this.node.getChildByName('effect');
        if (effectNode)
            effectNode.active = false;
        if (this.fallDown) {
            var f = atlas.getSpriteFrame(jumpFrame);
            if (f)
                this.spriteComp.spriteFrame = f;
            return;
        }
        if (Math.abs(this.rb.linearVelocity.x) < 8) {
            this.walkAnimIdx = 0;
            this.walkAnimTimer = 0;
            var f = atlas.getSpriteFrame(idleFrame);
            if (f)
                this.spriteComp.spriteFrame = f;
            return;
        }
        // walking animation
        this.walkAnimTimer += dt;
        if (this.walkAnimTimer >= 0.1) {
            this.walkAnimTimer = 0;
            this.walkAnimIdx = (this.walkAnimIdx + 1) % walkFrames.length;
            var f = atlas.getSpriteFrame(walkFrames[this.walkAnimIdx]);
            if (f)
                this.spriteComp.spriteFrame = f;
        }
    };
    __decorate([
        property()
    ], Player.prototype, "debugCollisionLogs", void 0);
    __decorate([
        property()
    ], Player.prototype, "playerSpeed", void 0);
    __decorate([
        property()
    ], Player.prototype, "runSpeed", void 0);
    __decorate([
        property()
    ], Player.prototype, "jumpVelocity", void 0);
    __decorate([
        property()
    ], Player.prototype, "groundAcceleration", void 0);
    __decorate([
        property()
    ], Player.prototype, "airAcceleration", void 0);
    __decorate([
        property()
    ], Player.prototype, "groundDeceleration", void 0);
    __decorate([
        property()
    ], Player.prototype, "jumpHoldForce", void 0);
    __decorate([
        property()
    ], Player.prototype, "maxJumpHoldTime", void 0);
    __decorate([
        property({ type: cc.AudioClip })
    ], Player.prototype, "dieSound", void 0);
    __decorate([
        property({ type: cc.AudioClip })
    ], Player.prototype, "jumpSound", void 0);
    __decorate([
        property(cc.Node)
    ], Player.prototype, "gameMgr", void 0);
    __decorate([
        property(cc.SpriteFrame)
    ], Player.prototype, "jumpFrame", void 0);
    Player = __decorate([
        ccclass
    ], Player);
    return Player;
}(cc.Component));
exports.default = Player;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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O2lEQUNpQjtJQUc1QjtRQURDLFFBQVEsRUFBRTttREFDb0I7SUFHL0I7UUFEQyxRQUFRLENBQUMsRUFBRSxJQUFJLEVBQUUsRUFBRSxDQUFDLFNBQVMsRUFBRSxDQUFDOzRDQUNIO0lBRzlCO1FBREMsUUFBUSxDQUFDLEVBQUUsSUFBSSxFQUFFLEVBQUUsQ0FBQyxTQUFTLEVBQUUsQ0FBQzs2Q0FDRjtJQUcvQjtRQURDLFFBQVEsQ0FBQyxFQUFFLENBQUMsSUFBSSxDQUFDOzJDQUNNO0lBR3hCO1FBREMsUUFBUSxDQUFDLEVBQUUsQ0FBQyxXQUFXLENBQUM7NkNBQ1E7SUF0Q2hCLE1BQU07UUFEMUIsT0FBTztPQUNhLE1BQU0sQ0FpVjFCO0lBQUQsYUFBQztDQWpWRCxBQWlWQyxDQWpWbUMsRUFBRSxDQUFDLFNBQVMsR0FpVi9DO2tCQWpWb0IsTUFBTSIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBHYW1lTWdyIGZyb20gXCIuL0dhbWVNZ3JcIjtcblxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFBsYXllciBleHRlbmRzIGNjLkNvbXBvbmVudCB7XG4gICAgQHByb3BlcnR5KClcbiAgICBkZWJ1Z0NvbGxpc2lvbkxvZ3M6IGJvb2xlYW4gPSB0cnVlO1xuXG4gICAgQHByb3BlcnR5KClcbiAgICBwbGF5ZXJTcGVlZDogbnVtYmVyID0gMTUwO1xuXG4gICAgQHByb3BlcnR5KClcbiAgICBydW5TcGVlZDogbnVtYmVyID0gMjQwO1xuXG4gICAgQHByb3BlcnR5KClcbiAgICBqdW1wVmVsb2NpdHk6IG51bWJlciA9IDM2MDtcblxuICAgIEBwcm9wZXJ0eSgpXG4gICAgZ3JvdW5kQWNjZWxlcmF0aW9uOiBudW1iZXIgPSAxMjAwO1xuXG4gICAgQHByb3BlcnR5KClcbiAgICBhaXJBY2NlbGVyYXRpb246IG51bWJlciA9IDY1MDtcblxuICAgIEBwcm9wZXJ0eSgpXG4gICAgZ3JvdW5kRGVjZWxlcmF0aW9uOiBudW1iZXIgPSAxNTAwO1xuXG4gICAgQHByb3BlcnR5KClcbiAgICBqdW1wSG9sZEZvcmNlOiBudW1iZXIgPSA3MjA7XG5cbiAgICBAcHJvcGVydHkoKVxuICAgIG1heEp1bXBIb2xkVGltZTogbnVtYmVyID0gMC4xODtcblxuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IGNjLkF1ZGlvQ2xpcCB9KVxuICAgIGRpZVNvdW5kOiBjYy5BdWRpb0NsaXAgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHsgdHlwZTogY2MuQXVkaW9DbGlwIH0pXG4gICAganVtcFNvdW5kOiBjYy5BdWRpb0NsaXAgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KGNjLk5vZGUpXG4gICAgZ2FtZU1ncjogY2MuTm9kZSA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoY2MuU3ByaXRlRnJhbWUpXG4gICAganVtcEZyYW1lOiBjYy5TcHJpdGVGcmFtZSA9IG51bGw7XG5cbiAgICBmYWxsRG93bjogYm9vbGVhbiA9IGZhbHNlO1xuXG4gICAgcHJpdmF0ZSBhbmltOiBjYy5BbmltYXRpb24gPSBudWxsO1xuICAgIHByaXZhdGUgcmI6IGNjLlJpZ2lkQm9keSA9IG51bGw7XG4gICAgcHJpdmF0ZSBjb252ZXlvckZhY3RvcjogbnVtYmVyID0gMTtcbiAgICBwcml2YXRlIG1vdmluZ0xlZnQ6IGJvb2xlYW4gPSBmYWxzZTtcbiAgICBwcml2YXRlIG1vdmluZ1JpZ2h0OiBib29sZWFuID0gZmFsc2U7XG4gICAgcHJpdmF0ZSBydW5IZWxkOiBib29sZWFuID0gZmFsc2U7XG4gICAgcHJpdmF0ZSB3YW50SnVtcDogYm9vbGVhbiA9IGZhbHNlO1xuICAgIHByaXZhdGUganVtcEhlbGQ6IGJvb2xlYW4gPSBmYWxzZTtcbiAgICBwcml2YXRlIGp1bXBIb2xkVGltZXI6IG51bWJlciA9IDA7XG4gICAgcHJpdmF0ZSBpbnZpbmNpYmxlVGltZTogbnVtYmVyID0gMDtcbiAgICBwcml2YXRlIHBvd2VyZWRVcDogYm9vbGVhbiA9IGZhbHNlO1xuICAgIHByaXZhdGUgcmVib3JuUG9zOiBjYy5WZWMyID0gY2MudjIoLTEyMCwgLTEyMCk7XG4gICAgcHJpdmF0ZSBtaW5YOiBudW1iZXIgPSAtOTk5OTk7XG4gICAgcHJpdmF0ZSBtYXhYOiBudW1iZXIgPSA5OTk5OTtcblxuICAgIHByaXZhdGUgc3ByaXRlQ29tcDogY2MuU3ByaXRlID0gbnVsbDtcbiAgICBwcml2YXRlIG1hcmlvU21hbGxBdGxhczogY2MuU3ByaXRlQXRsYXMgPSBudWxsO1xuICAgIHByaXZhdGUgbWFyaW9CaWdBdGxhczogY2MuU3ByaXRlQXRsYXMgPSBudWxsO1xuICAgIHByaXZhdGUgd2Fsa0FuaW1UaW1lcjogbnVtYmVyID0gMDtcbiAgICBwcml2YXRlIHdhbGtBbmltSWR4OiBudW1iZXIgPSAwO1xuICAgIHByaXZhdGUgcmVhZG9ubHkgU01BTExfV0FMS19GUkFNRVMgPSBbJ21hcmlvX3NtYWxsXzEnLCAnbWFyaW9fc21hbGxfOCcsICdtYXJpb19zbWFsbF8xNSddO1xuICAgIHByaXZhdGUgcmVhZG9ubHkgU01BTExfSURMRV9GUkFNRSA9ICdtYXJpb19zbWFsbF8wJztcbiAgICBwcml2YXRlIHJlYWRvbmx5IFNNQUxMX0pVTVBfRlJBTUUgPSAnbWFyaW9fc21hbGxfNCc7XG4gICAgcHJpdmF0ZSByZWFkb25seSBCSUdfV0FMS19GUkFNRVMgPSBbJ21hcmlvX2JpZ18xMCcsICdtYXJpb19iaWdfMTEnLCAnbWFyaW9fYmlnXzEyJ107XG4gICAgcHJpdmF0ZSByZWFkb25seSBCSUdfSURMRV9GUkFNRSA9ICdtYXJpb19iaWdfMCc7XG4gICAgcHJpdmF0ZSByZWFkb25seSBCSUdfSlVNUF9GUkFNRSA9ICdtYXJpb19iaWdfMSc7XG5cbiAgICBzdGFydCgpIHtcbiAgICAgICAgdGhpcy5hbmltID0gdGhpcy5nZXRDb21wb25lbnQoY2MuQW5pbWF0aW9uKTtcbiAgICAgICAgdGhpcy5yYiA9IHRoaXMuZ2V0Q29tcG9uZW50KGNjLlJpZ2lkQm9keSk7XG4gICAgICAgIHRoaXMuc3ByaXRlQ29tcCA9IHRoaXMuZ2V0Q29tcG9uZW50KGNjLlNwcml0ZSk7XG4gICAgICAgIGNjLnN5c3RlbUV2ZW50Lm9uKGNjLlN5c3RlbUV2ZW50LkV2ZW50VHlwZS5LRVlfRE9XTiwgdGhpcy5vbktleURvd24sIHRoaXMpO1xuICAgICAgICBjYy5zeXN0ZW1FdmVudC5vbihjYy5TeXN0ZW1FdmVudC5FdmVudFR5cGUuS0VZX1VQLCB0aGlzLm9uS2V5VXAsIHRoaXMpO1xuXG4gICAgICAgIGNjLmxvYWRlci5sb2FkUmVzKCdtYXJpb19zbWFsbCcsIGNjLlNwcml0ZUF0bGFzLCAoZXJyOiBFcnJvciwgYXRsYXM6IGNjLlNwcml0ZUF0bGFzKSA9PiB7XG4gICAgICAgICAgICBpZiAoZXJyIHx8ICFhdGxhcykgeyBjYy53YXJuKCdbUGxheWVyXSBtYXJpb19zbWFsbCBhdGxhcyBsb2FkIGZhaWxlZDonLCBlcnIpOyByZXR1cm47IH1cbiAgICAgICAgICAgIHRoaXMubWFyaW9TbWFsbEF0bGFzID0gYXRsYXM7XG4gICAgICAgICAgICBpZiAodGhpcy5zcHJpdGVDb21wICYmICF0aGlzLnBvd2VyZWRVcCkge1xuICAgICAgICAgICAgICAgIHRoaXMuc3ByaXRlQ29tcC5zcHJpdGVGcmFtZSA9IGF0bGFzLmdldFNwcml0ZUZyYW1lKHRoaXMuU01BTExfSURMRV9GUkFNRSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuXG4gICAgICAgIGNjLmxvYWRlci5sb2FkUmVzKCdtYXJpb19iaWcnLCBjYy5TcHJpdGVBdGxhcywgKGVycjogRXJyb3IsIGF0bGFzOiBjYy5TcHJpdGVBdGxhcykgPT4ge1xuICAgICAgICAgICAgaWYgKGVyciB8fCAhYXRsYXMpIHsgY2Mud2FybignW1BsYXllcl0gbWFyaW9fYmlnIGF0bGFzIGxvYWQgZmFpbGVkOicsIGVycik7IHJldHVybjsgfVxuICAgICAgICAgICAgdGhpcy5tYXJpb0JpZ0F0bGFzID0gYXRsYXM7XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIG9uRGVzdHJveSgpIHtcbiAgICAgICAgY2Muc3lzdGVtRXZlbnQub2ZmKGNjLlN5c3RlbUV2ZW50LkV2ZW50VHlwZS5LRVlfRE9XTiwgdGhpcy5vbktleURvd24sIHRoaXMpO1xuICAgICAgICBjYy5zeXN0ZW1FdmVudC5vZmYoY2MuU3lzdGVtRXZlbnQuRXZlbnRUeXBlLktFWV9VUCwgdGhpcy5vbktleVVwLCB0aGlzKTtcbiAgICB9XG5cbiAgICB1cGRhdGUoZHQ6IG51bWJlcikge1xuICAgICAgICB0aGlzLmludmluY2libGVUaW1lID0gTWF0aC5tYXgoMCwgdGhpcy5pbnZpbmNpYmxlVGltZSAtIGR0KTtcblxuICAgICAgICBjb25zdCBpc0hpdCA9IHRoaXMucmF5Y2FzdFRlc3RBdE9mZnNldCgxMikgfHwgdGhpcy5yYXljYXN0VGVzdEF0T2Zmc2V0KC0xMik7XG4gICAgICAgIHRoaXMuZmFsbERvd24gPSAhaXNIaXQ7XG5cbiAgICAgICAgY29uc3QgbW92ZURpciA9ICh0aGlzLm1vdmluZ1JpZ2h0ID8gMSA6IDApIC0gKHRoaXMubW92aW5nTGVmdCA/IDEgOiAwKTtcbiAgICAgICAgaWYgKG1vdmVEaXIgIT09IDApIHtcbiAgICAgICAgICAgIHRoaXMubm9kZS5zY2FsZVggPSBtb3ZlRGlyID49IDAgPyAxIDogLTE7XG4gICAgICAgIH1cblxuICAgICAgICBsZXQgdnggPSB0aGlzLnJiLmxpbmVhclZlbG9jaXR5Lng7XG4gICAgICAgIGNvbnN0IHRhcmdldFNwZWVkID0gKHRoaXMucnVuSGVsZCA/IHRoaXMucnVuU3BlZWQgOiB0aGlzLnBsYXllclNwZWVkKSAqIG1vdmVEaXI7XG4gICAgICAgIGNvbnN0IGFjY2VsID0gdGhpcy5mYWxsRG93biA/IHRoaXMuYWlyQWNjZWxlcmF0aW9uIDogdGhpcy5ncm91bmRBY2NlbGVyYXRpb247XG5cbiAgICAgICAgaWYgKG1vdmVEaXIgIT09IDApIHtcbiAgICAgICAgICAgIHZ4ID0gdGhpcy5tb3ZlVG93YXJkKHZ4LCB0YXJnZXRTcGVlZCwgYWNjZWwgKiBkdCk7XG4gICAgICAgIH0gZWxzZSBpZiAoIXRoaXMuZmFsbERvd24pIHtcbiAgICAgICAgICAgIHZ4ID0gdGhpcy5tb3ZlVG93YXJkKHZ4LCAwLCB0aGlzLmdyb3VuZERlY2VsZXJhdGlvbiAqIGR0KTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICghdGhpcy5mYWxsRG93bikge1xuICAgICAgICAgICAgdnggKj0gdGhpcy5jb252ZXlvckZhY3RvcjtcbiAgICAgICAgfVxuXG4gICAgICAgIHRoaXMucmIubGluZWFyVmVsb2NpdHkgPSBjYy52Mih2eCwgdGhpcy5yYi5saW5lYXJWZWxvY2l0eS55KTtcblxuICAgICAgICBpZiAodGhpcy53YW50SnVtcCAmJiAhdGhpcy5mYWxsRG93bikge1xuICAgICAgICAgICAgdGhpcy5yYi5saW5lYXJWZWxvY2l0eSA9IGNjLnYyKHRoaXMucmIubGluZWFyVmVsb2NpdHkueCwgdGhpcy5qdW1wVmVsb2NpdHkpO1xuICAgICAgICAgICAgdGhpcy5qdW1wSG9sZFRpbWVyID0gMDtcbiAgICAgICAgICAgIGlmICh0aGlzLmp1bXBTb3VuZCkge1xuICAgICAgICAgICAgICAgIGNjLmF1ZGlvRW5naW5lLnBsYXlFZmZlY3QodGhpcy5qdW1wU291bmQsIGZhbHNlKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGlmICh0aGlzLmp1bXBIZWxkICYmIHRoaXMucmIubGluZWFyVmVsb2NpdHkueSA+IDAgJiYgdGhpcy5qdW1wSG9sZFRpbWVyIDwgdGhpcy5tYXhKdW1wSG9sZFRpbWUpIHtcbiAgICAgICAgICAgIHRoaXMuanVtcEhvbGRUaW1lciArPSBkdDtcbiAgICAgICAgICAgIHRoaXMucmIubGluZWFyVmVsb2NpdHkgPSBjYy52Mih0aGlzLnJiLmxpbmVhclZlbG9jaXR5LngsIHRoaXMucmIubGluZWFyVmVsb2NpdHkueSArIHRoaXMuanVtcEhvbGRGb3JjZSAqIGR0KTtcbiAgICAgICAgfVxuXG4gICAgICAgIHRoaXMud2FudEp1bXAgPSBmYWxzZTtcblxuICAgICAgICBpZiAodGhpcy5ub2RlLnggPCB0aGlzLm1pblgpIHtcbiAgICAgICAgICAgIHRoaXMubm9kZS54ID0gdGhpcy5taW5YO1xuICAgICAgICAgICAgdGhpcy5yYi5saW5lYXJWZWxvY2l0eSA9IGNjLnYyKE1hdGgubWF4KDAsIHRoaXMucmIubGluZWFyVmVsb2NpdHkueCksIHRoaXMucmIubGluZWFyVmVsb2NpdHkueSk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAodGhpcy5ub2RlLnggPiB0aGlzLm1heFgpIHtcbiAgICAgICAgICAgIHRoaXMubm9kZS54ID0gdGhpcy5tYXhYO1xuICAgICAgICAgICAgdGhpcy5yYi5saW5lYXJWZWxvY2l0eSA9IGNjLnYyKDAsIHRoaXMucmIubGluZWFyVmVsb2NpdHkueSk7XG4gICAgICAgIH1cblxuICAgICAgICB0aGlzLnBsYXllckFuaW1hdGlvbihkdCk7XG4gICAgfVxuXG4gICAgc2V0Q29udmV5b3JGYWN0b3IoZmFjdG9yOiBudW1iZXIpIHtcbiAgICAgICAgdGhpcy5jb252ZXlvckZhY3RvciA9IGZhY3RvcjtcbiAgICB9XG5cbiAgICBzZXRSZWJvcm5Qb3NpdGlvbihwb3M6IGNjLlZlYzIpIHtcbiAgICAgICAgdGhpcy5yZWJvcm5Qb3MgPSBwb3M7XG4gICAgfVxuXG4gICAgc2V0SG9yaXpvbnRhbEJvdW5kcyhtaW5YOiBudW1iZXIsIG1heFg6IG51bWJlcikge1xuICAgICAgICB0aGlzLm1pblggPSBtaW5YO1xuICAgICAgICB0aGlzLm1heFggPSBtYXhYO1xuICAgIH1cblxuICAgIHJlYm9ybigpIHtcbiAgICAgICAgdGhpcy5ub2RlLnBvc2l0aW9uID0gdGhpcy5yZWJvcm5Qb3M7XG4gICAgICAgIHRoaXMucmIubGluZWFyVmVsb2NpdHkgPSBjYy52MigpO1xuICAgICAgICB0aGlzLnBvd2VyZWRVcCA9IGZhbHNlO1xuICAgICAgICB0aGlzLm5vZGUuc2NhbGUgPSAxO1xuICAgICAgICB0aGlzLmludmluY2libGVUaW1lID0gMS4yO1xuICAgICAgICB0aGlzLmp1bXBIZWxkID0gZmFsc2U7XG4gICAgICAgIHRoaXMud2FudEp1bXAgPSBmYWxzZTtcbiAgICB9XG5cbiAgICBwbGF5ZXJKdW1wKHZlbG9jaXR5OiBudW1iZXIpIHtcbiAgICAgICAgaWYgKCF0aGlzLmZhbGxEb3duKSB7XG4gICAgICAgICAgICB0aGlzLnJiLmxpbmVhclZlbG9jaXR5ID0gY2MudjIodGhpcy5yYi5saW5lYXJWZWxvY2l0eS54LCB2ZWxvY2l0eSk7XG4gICAgICAgICAgICBpZiAodGhpcy5qdW1wU291bmQpIHtcbiAgICAgICAgICAgICAgICBjYy5hdWRpb0VuZ2luZS5wbGF5RWZmZWN0KHRoaXMuanVtcFNvdW5kLCBmYWxzZSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwbGF5ZXJEaWUoKSB7XG4gICAgICAgIGNjLmF1ZGlvRW5naW5lLnBsYXlFZmZlY3QodGhpcy5kaWVTb3VuZCwgZmFsc2UpO1xuICAgIH1cblxuICAgIGFwcGx5TXVzaHJvb21CdWZmKCkge1xuICAgICAgICBpZiAodGhpcy5kZWJ1Z0NvbGxpc2lvbkxvZ3MpIHtcbiAgICAgICAgICAgIGNjLmxvZygnW1BsYXllcl0gYXBwbHlNdXNocm9vbUJ1ZmYgLT4gcG93ZXJlZFVwPXRydWUsIHN3aXRjaGluZyB0byBtYXJpb19iaWcnKTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLnBvd2VyZWRVcCA9IHRydWU7XG4gICAgICAgIHRoaXMubm9kZS5zY2FsZSA9IDE7XG4gICAgICAgIGlmICh0aGlzLnNwcml0ZUNvbXAgJiYgdGhpcy5tYXJpb0JpZ0F0bGFzKSB7XG4gICAgICAgICAgICB0aGlzLnNwcml0ZUNvbXAuc3ByaXRlRnJhbWUgPSB0aGlzLm1hcmlvQmlnQXRsYXMuZ2V0U3ByaXRlRnJhbWUodGhpcy5CSUdfSURMRV9GUkFNRSk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBjYW5CcmVha0JyaWNrKCk6IGJvb2xlYW4ge1xuICAgICAgICByZXR1cm4gdGhpcy5wb3dlcmVkVXA7XG4gICAgfVxuXG4gICAgdGFrZUhpdCgpOiBib29sZWFuIHtcbiAgICAgICAgaWYgKHRoaXMuZGVidWdDb2xsaXNpb25Mb2dzKSB7XG4gICAgICAgICAgICBjYy5sb2coYFtQbGF5ZXJdIHRha2VIaXQgY2FsbGVkIGludmluY2libGVUaW1lPSR7dGhpcy5pbnZpbmNpYmxlVGltZS50b0ZpeGVkKDIpfSBwb3dlcmVkVXA9JHt0aGlzLnBvd2VyZWRVcH1gKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICh0aGlzLmludmluY2libGVUaW1lID4gMCkge1xuICAgICAgICAgICAgaWYgKHRoaXMuZGVidWdDb2xsaXNpb25Mb2dzKSB7XG4gICAgICAgICAgICAgICAgY2MubG9nKFwiW1BsYXllcl0gdGFrZUhpdCBpZ25vcmVkOiBpbnZpbmNpYmxlXCIpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHRoaXMucG93ZXJlZFVwKSB7XG4gICAgICAgICAgICB0aGlzLnBvd2VyZWRVcCA9IGZhbHNlO1xuICAgICAgICAgICAgdGhpcy5ub2RlLnNjYWxlID0gMTtcbiAgICAgICAgICAgIHRoaXMuaW52aW5jaWJsZVRpbWUgPSAxO1xuICAgICAgICAgICAgaWYgKHRoaXMuc3ByaXRlQ29tcCAmJiB0aGlzLm1hcmlvU21hbGxBdGxhcykge1xuICAgICAgICAgICAgICAgIHRoaXMuc3ByaXRlQ29tcC5zcHJpdGVGcmFtZSA9IHRoaXMubWFyaW9TbWFsbEF0bGFzLmdldFNwcml0ZUZyYW1lKHRoaXMuU01BTExfSURMRV9GUkFNRSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAodGhpcy5kZWJ1Z0NvbGxpc2lvbkxvZ3MpIHtcbiAgICAgICAgICAgICAgICBjYy5sb2coXCJbUGxheWVyXSB0YWtlSGl0IGNvbnN1bWVkIHBvd2VyLXVwIC0+IHBsYXllciBzaHJpbmtzLCBubyBsaWZlIGxvc3NcIik7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgIH1cblxuICAgICAgICB0aGlzLmludmluY2libGVUaW1lID0gMS4yO1xuICAgICAgICBpZiAodGhpcy5kZWJ1Z0NvbGxpc2lvbkxvZ3MpIHtcbiAgICAgICAgICAgIGNjLmxvZyhcIltQbGF5ZXJdIHRha2VIaXQgLT4gbGlmZSBzaG91bGQgYmUgcmVkdWNlZFwiKTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG5cbiAgICBjYW5UYWtlRGFtYWdlKCk6IGJvb2xlYW4ge1xuICAgICAgICByZXR1cm4gdGhpcy5pbnZpbmNpYmxlVGltZSA8PSAwO1xuICAgIH1cblxuICAgIGdyYW50SW52aW5jaWJsZShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgICAgdGhpcy5pbnZpbmNpYmxlVGltZSA9IE1hdGgubWF4KHRoaXMuaW52aW5jaWJsZVRpbWUsIHNlY29uZHMpO1xuICAgIH1cblxuICAgIG9uQmVnaW5Db250YWN0KGNvbnRhY3Q6IGNjLlBoeXNpY3NDb250YWN0LCBzZWxmQ29sbGlkZXI6IGNjLlBoeXNpY3NDb2xsaWRlciwgb3RoZXJDb2xsaWRlcjogY2MuUGh5c2ljc0NvbGxpZGVyKSB7XG4gICAgICAgIGlmICghdGhpcy5kZWJ1Z0NvbGxpc2lvbkxvZ3MpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IG1hbmlmb2xkID0gY29udGFjdC5nZXRXb3JsZE1hbmlmb2xkKCk7XG4gICAgICAgIGNvbnN0IG5vcm1hbCA9IG1hbmlmb2xkID8gbWFuaWZvbGQubm9ybWFsIDogY2MudjIoKTtcbiAgICAgICAgY2MubG9nKFxuICAgICAgICAgICAgYFtQbGF5ZXJdIG9uQmVnaW5Db250YWN0IHNlbGY9JHtzZWxmQ29sbGlkZXIubm9kZS5uYW1lfSBvdGhlcj0ke290aGVyQ29sbGlkZXIubm9kZS5uYW1lfSBub3JtYWw9KCR7bm9ybWFsLngudG9GaXhlZCgyKX0sICR7bm9ybWFsLnkudG9GaXhlZCgyKX0pIHBvcz0oJHt0aGlzLm5vZGUueC50b0ZpeGVkKDEpfSwgJHt0aGlzLm5vZGUueS50b0ZpeGVkKDEpfSkgdmVsPSgke3RoaXMucmIubGluZWFyVmVsb2NpdHkueC50b0ZpeGVkKDEpfSwgJHt0aGlzLnJiLmxpbmVhclZlbG9jaXR5LnkudG9GaXhlZCgxKX0pYCxcbiAgICAgICAgKTtcbiAgICB9XG5cbiAgICBwcml2YXRlIHJheWNhc3RUZXN0QXRPZmZzZXQob2Zmc2V0WDogbnVtYmVyKTogYm9vbGVhbiB7XG4gICAgICAgIGxldCBwb2ludCA9IHRoaXMubm9kZS5wb3NpdGlvbjtcbiAgICAgICAgcG9pbnQuYWRkU2VsZihjYy52MihvZmZzZXRYLCAyKSk7XG4gICAgICAgIHBvaW50ID0gdGhpcy5ub2RlLnBhcmVudC5jb252ZXJ0VG9Xb3JsZFNwYWNlQVIocG9pbnQpO1xuICAgICAgICByZXR1cm4gdGhpcy5yYXljYXN0VGVzdChwb2ludCwgY2MudjIoMCwgLTYpKTtcbiAgICB9XG5cbiAgICBwcml2YXRlIHJheWNhc3RUZXN0KHN0YXJ0OiBjYy5WZWMyLCBkaXJlY3Rpb246IGNjLlZlYzIpOiBib29sZWFuIHtcbiAgICAgICAgY29uc3QgbWdyID0gdGhpcy5nYW1lTWdyLmdldENvbXBvbmVudChHYW1lTWdyKTtcbiAgICAgICAgY29uc3QgcmVzdWx0ID0gbWdyLnBoeXNpY01hbmFnZXIucmF5Q2FzdChzdGFydCwgc3RhcnQuYWRkKGRpcmVjdGlvbiksIGNjLlJheUNhc3RUeXBlLkFsbENsb3Nlc3QpO1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHJlc3VsdC5sZW5ndGg7IGkrKykge1xuICAgICAgICAgICAgaWYgKHJlc3VsdFtpXS5jb2xsaWRlci5ub2RlICE9PSB0aGlzLm5vZGUpIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBtb3ZlVG93YXJkKGN1cnJlbnQ6IG51bWJlciwgdGFyZ2V0OiBudW1iZXIsIG1heERlbHRhOiBudW1iZXIpOiBudW1iZXIge1xuICAgICAgICBpZiAoTWF0aC5hYnModGFyZ2V0IC0gY3VycmVudCkgPD0gbWF4RGVsdGEpIHtcbiAgICAgICAgICAgIHJldHVybiB0YXJnZXQ7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIGN1cnJlbnQgKyBNYXRoLnNpZ24odGFyZ2V0IC0gY3VycmVudCkgKiBtYXhEZWx0YTtcbiAgICB9XG5cbiAgICBwcml2YXRlIG9uS2V5RG93bihldmVudDogY2MuRXZlbnQuRXZlbnRLZXlib2FyZCkge1xuICAgICAgICBpZiAoZXZlbnQua2V5Q29kZSA9PT0gY2MubWFjcm8uS0VZLmEgfHwgZXZlbnQua2V5Q29kZSA9PT0gY2MubWFjcm8uS0VZLmxlZnQpIHtcbiAgICAgICAgICAgIHRoaXMubW92aW5nTGVmdCA9IHRydWU7XG4gICAgICAgIH0gZWxzZSBpZiAoZXZlbnQua2V5Q29kZSA9PT0gY2MubWFjcm8uS0VZLmQgfHwgZXZlbnQua2V5Q29kZSA9PT0gY2MubWFjcm8uS0VZLnJpZ2h0KSB7XG4gICAgICAgICAgICB0aGlzLm1vdmluZ1JpZ2h0ID0gdHJ1ZTtcbiAgICAgICAgfSBlbHNlIGlmIChldmVudC5rZXlDb2RlID09PSBjYy5tYWNyby5LRVkuc2hpZnQpIHtcbiAgICAgICAgICAgIHRoaXMucnVuSGVsZCA9IHRydWU7XG4gICAgICAgIH0gZWxzZSBpZiAoZXZlbnQua2V5Q29kZSA9PT0gY2MubWFjcm8uS0VZLncgfHwgZXZlbnQua2V5Q29kZSA9PT0gY2MubWFjcm8uS0VZLnVwIHx8IGV2ZW50LmtleUNvZGUgPT09IGNjLm1hY3JvLktFWS5zcGFjZSkge1xuICAgICAgICAgICAgdGhpcy53YW50SnVtcCA9IHRydWU7XG4gICAgICAgICAgICB0aGlzLmp1bXBIZWxkID0gdHJ1ZTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHByaXZhdGUgb25LZXlVcChldmVudDogY2MuRXZlbnQuRXZlbnRLZXlib2FyZCkge1xuICAgICAgICBpZiAoZXZlbnQua2V5Q29kZSA9PT0gY2MubWFjcm8uS0VZLmEgfHwgZXZlbnQua2V5Q29kZSA9PT0gY2MubWFjcm8uS0VZLmxlZnQpIHtcbiAgICAgICAgICAgIHRoaXMubW92aW5nTGVmdCA9IGZhbHNlO1xuICAgICAgICB9IGVsc2UgaWYgKGV2ZW50LmtleUNvZGUgPT09IGNjLm1hY3JvLktFWS5kIHx8IGV2ZW50LmtleUNvZGUgPT09IGNjLm1hY3JvLktFWS5yaWdodCkge1xuICAgICAgICAgICAgdGhpcy5tb3ZpbmdSaWdodCA9IGZhbHNlO1xuICAgICAgICB9IGVsc2UgaWYgKGV2ZW50LmtleUNvZGUgPT09IGNjLm1hY3JvLktFWS5zaGlmdCkge1xuICAgICAgICAgICAgdGhpcy5ydW5IZWxkID0gZmFsc2U7XG4gICAgICAgIH0gZWxzZSBpZiAoZXZlbnQua2V5Q29kZSA9PT0gY2MubWFjcm8uS0VZLncgfHwgZXZlbnQua2V5Q29kZSA9PT0gY2MubWFjcm8uS0VZLnVwIHx8IGV2ZW50LmtleUNvZGUgPT09IGNjLm1hY3JvLktFWS5zcGFjZSkge1xuICAgICAgICAgICAgdGhpcy5qdW1wSGVsZCA9IGZhbHNlO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBwbGF5ZXJBbmltYXRpb24oZHQ6IG51bWJlcikge1xuICAgICAgICBjb25zdCBhdGxhcyA9IHRoaXMucG93ZXJlZFVwID8gdGhpcy5tYXJpb0JpZ0F0bGFzIDogdGhpcy5tYXJpb1NtYWxsQXRsYXM7XG4gICAgICAgIGlmICghYXRsYXMgfHwgIXRoaXMuc3ByaXRlQ29tcCkgcmV0dXJuO1xuXG4gICAgICAgIGNvbnN0IGlkbGVGcmFtZSA9IHRoaXMucG93ZXJlZFVwID8gdGhpcy5CSUdfSURMRV9GUkFNRSA6IHRoaXMuU01BTExfSURMRV9GUkFNRTtcbiAgICAgICAgY29uc3QganVtcEZyYW1lID0gdGhpcy5wb3dlcmVkVXAgPyB0aGlzLkJJR19KVU1QX0ZSQU1FIDogdGhpcy5TTUFMTF9KVU1QX0ZSQU1FO1xuICAgICAgICBjb25zdCB3YWxrRnJhbWVzID0gdGhpcy5wb3dlcmVkVXAgPyB0aGlzLkJJR19XQUxLX0ZSQU1FUyA6IHRoaXMuU01BTExfV0FMS19GUkFNRVM7XG5cbiAgICAgICAgY29uc3QgZWZmZWN0Tm9kZSA9IHRoaXMubm9kZS5nZXRDaGlsZEJ5TmFtZSgnZWZmZWN0Jyk7XG4gICAgICAgIGlmIChlZmZlY3ROb2RlKSBlZmZlY3ROb2RlLmFjdGl2ZSA9IGZhbHNlO1xuXG4gICAgICAgIGlmICh0aGlzLmZhbGxEb3duKSB7XG4gICAgICAgICAgICBjb25zdCBmID0gYXRsYXMuZ2V0U3ByaXRlRnJhbWUoanVtcEZyYW1lKTtcbiAgICAgICAgICAgIGlmIChmKSB0aGlzLnNwcml0ZUNvbXAuc3ByaXRlRnJhbWUgPSBmO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKE1hdGguYWJzKHRoaXMucmIubGluZWFyVmVsb2NpdHkueCkgPCA4KSB7XG4gICAgICAgICAgICB0aGlzLndhbGtBbmltSWR4ID0gMDtcbiAgICAgICAgICAgIHRoaXMud2Fsa0FuaW1UaW1lciA9IDA7XG4gICAgICAgICAgICBjb25zdCBmID0gYXRsYXMuZ2V0U3ByaXRlRnJhbWUoaWRsZUZyYW1lKTtcbiAgICAgICAgICAgIGlmIChmKSB0aGlzLnNwcml0ZUNvbXAuc3ByaXRlRnJhbWUgPSBmO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gd2Fsa2luZyBhbmltYXRpb25cbiAgICAgICAgdGhpcy53YWxrQW5pbVRpbWVyICs9IGR0O1xuICAgICAgICBpZiAodGhpcy53YWxrQW5pbVRpbWVyID49IDAuMSkge1xuICAgICAgICAgICAgdGhpcy53YWxrQW5pbVRpbWVyID0gMDtcbiAgICAgICAgICAgIHRoaXMud2Fsa0FuaW1JZHggPSAodGhpcy53YWxrQW5pbUlkeCArIDEpICUgd2Fsa0ZyYW1lcy5sZW5ndGg7XG4gICAgICAgICAgICBjb25zdCBmID0gYXRsYXMuZ2V0U3ByaXRlRnJhbWUod2Fsa0ZyYW1lc1t0aGlzLndhbGtBbmltSWR4XSk7XG4gICAgICAgICAgICBpZiAoZikgdGhpcy5zcHJpdGVDb21wLnNwcml0ZUZyYW1lID0gZjtcbiAgICAgICAgfVxuICAgIH1cbn1cbiJdfQ==
//------QC-SOURCE-SPLIT------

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
//------QC-SOURCE-SPLIT------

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9TY3JpcHRzL1BsYXRmb3JtLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSxtQ0FBOEI7QUFFeEIsSUFBQSxLQUF3QixFQUFFLENBQUMsVUFBVSxFQUFuQyxPQUFPLGFBQUEsRUFBRSxRQUFRLGNBQWtCLENBQUM7QUFHNUM7SUFBc0MsNEJBQVk7SUFBbEQ7UUFBQSxxRUErRkM7UUE3RmEsZUFBUyxHQUFZLEtBQUssQ0FBQztRQUU3QixVQUFJLEdBQWlCLElBQUksQ0FBQztRQUUxQixlQUFTLEdBQVcsRUFBRSxDQUFDO1FBRXZCLFlBQU0sR0FBWSxJQUFJLENBQUM7O0lBdUZuQyxDQUFDO0lBckZHLHdCQUFLLEdBQUw7UUFDSSxJQUFJLENBQUMsSUFBSSxHQUFHLElBQUksQ0FBQyxZQUFZLENBQUMsRUFBRSxDQUFDLFNBQVMsQ0FBQyxDQUFDO1FBRTVDLElBQUksQ0FBQyxNQUFNLEdBQUcsRUFBRSxDQUFDLElBQUksQ0FBQyxvQkFBb0IsQ0FBQyxDQUFDO1FBRTVDLElBQUksSUFBSSxDQUFDLElBQUksQ0FBQyxJQUFJLElBQUksVUFBVSxFQUFFO1lBQzlCLElBQU0sRUFBRSxHQUFHLElBQUksQ0FBQyxHQUFHLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxNQUFNLElBQUksQ0FBQyxDQUFDLENBQUM7WUFDM0MsSUFBSSxDQUFDLElBQUksQ0FBQyxNQUFNLEdBQUcsQ0FBQyxJQUFJLENBQUMsTUFBTSxFQUFFLElBQUksR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUM7WUFDckQsSUFBSSxDQUFDLFNBQVMsSUFBSSxJQUFJLENBQUMsSUFBSSxDQUFDLE1BQU0sQ0FBQztTQUN0QzthQUNJLElBQUcsSUFBSSxDQUFDLElBQUksQ0FBQyxJQUFJLElBQUksUUFBUSxFQUNsQztZQUNJLElBQUksT0FBTyxHQUFHLENBQUMsSUFBSSxDQUFDLE1BQU0sRUFBRSxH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b3J0IFBsYXllciBmcm9tIFwiLi9QbGF5ZXJcIjtcclxuXHJcbmNvbnN0IHsgY2NjbGFzcywgcHJvcGVydHkgfSA9IGNjLl9kZWNvcmF0b3I7XHJcblxyXG5AY2NjbGFzc1xyXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBQbGF0Zm9ybSBleHRlbmRzIGNjLkNvbXBvbmVudCB7XHJcblxyXG4gICAgcHJvdGVjdGVkIGlzVG91Y2hlZDogYm9vbGVhbiA9IGZhbHNlO1xyXG5cclxuICAgIHByaXZhdGUgYW5pbTogY2MuQW5pbWF0aW9uID0gbnVsbDtcclxuXHJcbiAgICBwcml2YXRlIG1vdmVTcGVlZDogbnVtYmVyID0gNTA7XHJcblxyXG4gICAgcHJpdmF0ZSBjYW1lcmE6IGNjLk5vZGUgPSBudWxsO1xyXG5cclxuICAgIHN0YXJ0KCkge1xyXG4gICAgICAgIHRoaXMuYW5pbSA9IHRoaXMuZ2V0Q29tcG9uZW50KGNjLkFuaW1hdGlvbik7XHJcblxyXG4gICAgICAgIHRoaXMuY2FtZXJhID0gY2MuZmluZCgnQ2FudmFzL01haW4gQ2FtZXJhJyk7XHJcblxyXG4gICAgICAgIGlmICh0aGlzLm5vZGUubmFtZSA9PSBcIkNvbnZleW9yXCIpIHtcclxuICAgICAgICAgICAgY29uc3Qgc3ggPSBNYXRoLmFicyh0aGlzLm5vZGUuc2NhbGVYIHx8IDEpO1xyXG4gICAgICAgICAgICB0aGlzLm5vZGUuc2NhbGVYID0gKE1hdGgucmFuZG9tKCkgPj0gMC41KSA/IHN4IDogLXN4O1xyXG4gICAgICAgICAgICB0aGlzLm1vdmVTcGVlZCAqPSB0aGlzLm5vZGUuc2NhbGVYO1xyXG4gICAgICAgIH1cclxuICAgICAgICBlbHNlIGlmKHRoaXMubm9kZS5uYW1lID09IFwiTm9ybWFsXCIpXHJcbiAgICAgICAge1xyXG4gICAgICAgICAgICBsZXQgY2FuTW92ZSA9IChNYXRoLnJhbmRvbSgpID4gMC44KSA/IHRydWUgOiBmYWxzZTtcclxuICAgICAgICAgICAgaWYoY2FuTW92ZSlcclxuICAgICAgICAgICAge1xyXG4gICAgICAgICAgICAgICAgbGV0IG1vdmVEaXIgPSAoTWF0aC5yYW5kb20oKSA+IDAuNSkgPyBcInZcIiA6IFwiaFwiO1xyXG4gICAgICAgICAgICAgICAgbGV0IGRlbGF5VGltZSA9IE1hdGgucmFuZG9tKCkgKiAyO1xyXG4gICAgICAgICAgICAgICAgdGhpcy5wbGF0Zm9ybU1vdmUobW92ZURpciwgZGVsYXlUaW1lKTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICB1cGRhdGUoZHQpXHJcbiAgICB7ICAgXHJcbiAgICAgICAgaWYodGhpcy5jYW1lcmEueCAtIHRoaXMubm9kZS54ID49IDMwMClcclxuICAgICAgICAgICAgdGhpcy5wbGF0Zm9ybURlc3Ryb3koKTtcclxuICAgIH1cclxuXHJcbiAgICBwbGF5QW5pbSgpIHtcclxuICAgICAgICBpZih0aGlzLmFuaW0pXHJcbiAgICAgICAgICAgIHRoaXMuYW5pbS5wbGF5KCk7XHJcbiAgICB9XHJcblxyXG4gICAgcGxhdGZvcm1EZXN0cm95KClcclxuICAgIHtcclxuICAgICAgICB0aGlzLm5vZGUuZGVzdHJveSgpO1xyXG4gICAgfVxyXG5cclxuICAgIHBsYXRmb3JtTW92ZShtb3ZlRGlyOiBzdHJpbmcsIGRlbGF5VGltZTogbnVtYmVyKVxyXG4gICAge1xyXG4gICAgICAgIGxldCBlYXNlUmF0ZTogbnVtYmVyID0gMjtcclxuICAgICAgICBjb25zdCBkZWx0YSA9IChtb3ZlRGlyID09PSBcInZcIikgPyBjYy52MigwLCA1MCkgOiBjYy52Mig1MCwgMCk7XHJcblxyXG4gICAgICAgIGNvbnN0IG1vdmUxID0gY2MubW92ZUJ5KDIsIGRlbHRhKS5lYXNpbmcoY2MuZWFzZUluT3V0KGVhc2VSYXRlKSk7XHJcbiAgICAgICAgY29uc3QgbW92ZTIgPSBjYy5tb3ZlQnkoMiwgZGVsdGEubmVnKCkpLmVhc2luZyhjYy5lYXNlSW5PdXQoZWFzZVJhdGUpKTtcclxuXHJcbiAgICAgICAgY29uc3QgYWN0aW9uID0gY2MucmVwZWF0Rm9yZXZlcihjYy5zZXF1ZW5jZShtb3ZlMSwgbW92ZTIpKTtcclxuXHJcbiAgICAgICAgdGhpcy5zY2hlZHVsZU9uY2UoKCkgPT4ge1xyXG4gICAgICAgICAgICBpZiAoY2MuaXNWYWxpZCh0aGlzLm5vZGUpKSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLm5vZGUucnVuQWN0aW9uKGFjdGlvbik7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9LCBkZWxheVRpbWUpO1xyXG4gICAgfVxyXG5cclxuICBvbkJlZ2luQ29udGFjdChjb250YWN0OiBjYy5QaHlzaWNzQ29udGFjdCwgc2VsZkNvbGxpZGVyOiBjYy5QaHlzaWNzQ29sbGlkZXIsIG90aGVyQ29sbGlkZXI6IGNjLlBoeXNpY3NDb2xsaWRlcikge1xyXG4gICAgaWYgKG90aGVyQ29sbGlkZXIubm9kZS5uYW1lICE9PSBcInBsYXllclwiKSByZXR1cm47XHJcbiAgICB0aGlzLmlzVG91Y2hlZCA9IHRydWU7XHJcbn1cclxuXHJcbm9uRW5kQ29udGFjdChjb250YWN0OiBjYy5QaHlzaWNzQ29udGFjdCwgc2VsZkNvbGxpZGVyOiBjYy5QaHlzaWNzQ29sbGlkZXIsIG90aGVyQ29sbGlkZXI6IGNjLlBoeXNpY3NDb2xsaWRlcikge1xyXG4gICAgaWYgKG90aGVyQ29sbGlkZXIubm9kZS5uYW1lICE9PSBcInBsYXllclwiKSByZXR1cm47XHJcbiAgICB0aGlzLmlzVG91Y2hlZCA9IGZhbHNlO1xyXG5cclxuICAgIGlmICh0aGlzLm5vZGUubmFtZSA9PT0gXCJDb252ZXlvclwiKSB7XHJcbiAgICAgICAgY29uc3QgcGxheWVyID0gb3RoZXJDb2xsaWRlci5nZXRDb21wb25lbnQoUGxheWVyKTtcclxuICAgICAgICBpZiAocGxheWVyKSBwbGF5ZXIuc2V0Q29udmV5b3JGYWN0b3IoMSk7XHJcblxyXG4gICAgICAgIGNvbnN0IHJiID0gb3RoZXJDb2xsaWRlci5nZXRDb21wb25lbnQoY2MuUmlnaWRCb2R5KTtcclxuICAgICAgICBpZiAocmIpIHJiLmxpbmVhclZlbG9jaXR5ID0gY2MudjIoMCwgcmIubGluZWFyVmVsb2NpdHkueSk7XHJcbiAgICB9XHJcbn1cclxuXHJcbm9uUHJlU29sdmUoY29udGFjdDogY2MuUGh5c2ljc0NvbnRhY3QsIHNlbGZDb2xsaWRlcjogY2MuUGh5c2ljc0NvbGxpZGVyLCBvdGhlckNvbGxpZGVyOiBjYy5QaHlzaWNzQ29sbGlkZXIpIHtcclxuICAgIGlmIChvdGhlckNvbGxpZGVyLm5vZGUubmFtZSAhPT0gXCJwbGF5ZXJcIikgcmV0dXJuO1xyXG5cclxuICAgIGlmICh0aGlzLm5vZGUubmFtZSA9PT0gXCJDb252ZXlvclwiKSB7XHJcbiAgICAgICAgY29uc3QgcGxheWVyID0gb3RoZXJDb2xsaWRlci5nZXRDb21wb25lbnQoUGxheWVyKTtcclxuICAgICAgICBpZiAocGxheWVyKSBwbGF5ZXIuc2V0Q29udmV5b3JGYWN0b3IodGhpcy5tb3ZlU3BlZWQgPiAwID8gMS4zNSA6IDAuNjUpO1xyXG5cclxuICAgICAgICBjb25zdCByYiA9IG90aGVyQ29sbGlkZXIuZ2V0Q29tcG9uZW50KGNjLlJpZ2lkQm9keSk7XHJcbiAgICAgICAgaWYgKHJiKSByYi5saW5lYXJWZWxvY2l0eSA9IGNjLnYyKDAsIHJiLmxpbmVhclZlbG9jaXR5LnkpO1xyXG4gICAgfVxyXG59XHJcblxyXG59XHJcbiJdfQ==
//------QC-SOURCE-SPLIT------

                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/migration/use_reversed_rotateTo.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '9a19aqP7g1Cx45fKgZDGSeR', 'use_reversed_rotateTo');
// migration/use_reversed_rotateTo.js

"use strict";

cc.RotateTo._reverse = true;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9taWdyYXRpb24vdXNlX3JldmVyc2VkX3JvdGF0ZVRvLmpzIl0sIm5hbWVzIjpbImNjIiwiUm90YXRlVG8iLCJfcmV2ZXJzZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQUEsRUFBRSxDQUFDQyxRQUFILENBQVlDLFFBQVosR0FBdUIsSUFBdkIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImNjLlJvdGF0ZVRvLl9yZXZlcnNlID0gdHJ1ZTtcbiJdfQ==
//------QC-SOURCE-SPLIT------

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
var Player_1 = require("./Player");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var Mushroom = /** @class */ (function (_super) {
    __extends(Mushroom, _super);
    function Mushroom() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.moveSpeed = 45;
        _this.dir = 1;
        _this.rb = null;
        return _this;
    }
    Mushroom.prototype.start = function () {
        var _this = this;
        this.rb = this.getComponent(cc.RigidBody);
        this.dir = Math.random() > 0.5 ? 1 : -1;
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
        if (otherCollider.node.name === "wall") {
            this.dir *= -1;
            return;
        }
        if (otherCollider.node.name !== "player")
            return;
        var player = otherCollider.getComponent(Player_1.default);
        if (player) {
            player.applyMushroomBuff();
        }
        this.node.destroy();
    };
    __decorate([
        property()
    ], Mushroom.prototype, "moveSpeed", void 0);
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9TY3JpcHRzL011c2hyb29tLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSxtQ0FBOEI7QUFFeEIsSUFBQSxLQUF3QixFQUFFLENBQUMsVUFBVSxFQUFuQyxPQUFPLGFBQUEsRUFBRSxRQUFRLGNBQWtCLENBQUM7QUFHNUM7SUFBc0MsNEJBQVk7SUFBbEQ7UUFBQSxxRUFvQ0M7UUFsQ0csZUFBUyxHQUFXLEVBQUUsQ0FBQztRQUVmLFNBQUcsR0FBVyxDQUFDLENBQUM7UUFFaEIsUUFBRSxHQUFpQixJQUFJLENBQUM7O0lBOEJwQyxDQUFDO0lBNUJHLHdCQUFLLEdBQUw7UUFBQSxpQkFPQztRQU5HLElBQUksQ0FBQyxFQUFFLEdBQUcsSUFBSSxDQUFDLFlBQVksQ0FBQyxFQUFFLENBQUMsU0FBUyxDQUFDLENBQUM7UUFDMUMsSUFBSSxDQUFDLEdBQUcsR0FBRyxJQUFJLENBQUMsTUFBTSxFQUFFLEdBQUcsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDO1FBRXhDLElBQUksQ0FBQyxZQUFZLENBQUM7WUFDZCxJQUFJLEVBQUUsQ0FBQyxPQUFPLENBQUMsS0FBSSxDQUFDLElBQUksQ0FBQztnQkFBRSxLQUFJLENBQUMsSUFBSSxDQUFDLE9BQU8sRUFBRSxDQUFDO1FBQ25ELENBQUMsRUFBRSxFQUFFLENBQUMsQ0FBQztJQUNYLENBQUM7SUFFRCx5QkFBTSxHQUFOO1FBQ0ksSUFBSSxDQUFDLElBQUksQ0FBQyxFQUFFO1lBQUUsT0FBTztRQUNyQixJQUFJLENBQUMsRUFBRSxDQUFDLGNBQWMsR0FBRyxFQUFFLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQyxTQUFTLEdBQUcsSUFBSSxDQUFDLEdBQUcsRUFBRSxJQUFJLENBQUMsRUFBRSxDQUFDLGNBQWMsQ0FBQyxDQUFDLENBQUMsQ0FBQztJQUN4RixDQUFDO0lBRUQsaUNBQWMsR0FBZCxVQUFlLE9BQTBCLEVBQUUsWUFBZ0MsRUFBRSxhQUFpQztRQUMxRyxJQUFJLGFBQWEsQ0FBQyxJQUFJLENBQUMsSUFBSSxLQUFLLE1BQU0sRUFBRTtZQUNwQyxJQUFJLENBQUMsR0FBRyxJQUFJLENBQUMsQ0FBQyxDQUFDO1lBQ2YsT0FBTztTQUNWO1FBRUQsSUFBSSxhQUFhLENBQUMsSUFBSSxDQUFDLElBQUksS0FBSyxRQUFRO1lBQUUsT0FBTztRQUVqRCxJQUFNLE1BQU0sR0FBRyxhQUFhLENBQUMsWUFBWSxDQUFDLGdCQUFNLENBQUMsQ0FBQztRQUNsRCxJQUFJLE1BQU0sRUFBRTtZQUNSLE1BQU0sQ0FBQyxpQkFBaUIsRUFBRSxDQUFDO1NBQzlCO1FBQ0QsSUFBSSxDQUFDLElBQUksQ0FBQyxPQUFPLEVBQUUsQ0FBQztJQUN4QixDQUFDO0lBakNEO1FBREMsUUFBUSxFQUFFOytDQUNZO0lBRk4sUUFBUTtRQUQ1QixPQUFPO09BQ2EsUUFBUSxDQW9DNUI7SUFBRCxlQUFDO0NBcENELEFBb0NDLENBcENxQyxFQUFFLENBQUMsU0FBUyxHQW9DakQ7a0JBcENvQixRQUFRIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IFBsYXllciBmcm9tIFwiLi9QbGF5ZXJcIjtcblxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIE11c2hyb29tIGV4dGVuZHMgY2MuQ29tcG9uZW50IHtcbiAgICBAcHJvcGVydHkoKVxuICAgIG1vdmVTcGVlZDogbnVtYmVyID0gNDU7XG5cbiAgICBwcml2YXRlIGRpcjogbnVtYmVyID0gMTtcblxuICAgIHByaXZhdGUgcmI6IGNjLlJpZ2lkQm9keSA9IG51bGw7XG5cbiAgICBzdGFydCgpIHtcbiAgICAgICAgdGhpcy5yYiA9IHRoaXMuZ2V0Q29tcG9uZW50KGNjLlJpZ2lkQm9keSk7XG4gICAgICAgIHRoaXMuZGlyID0gTWF0aC5yYW5kb20oKSA+IDAuNSA/IDEgOiAtMTtcblxuICAgICAgICB0aGlzLnNjaGVkdWxlT25jZSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAoY2MuaXNWYWxpZCh0aGlzLm5vZGUpKSB0aGlzLm5vZGUuZGVzdHJveSgpO1xuICAgICAgICB9LCAxMik7XG4gICAgfVxuXG4gICAgdXBkYXRlKCkge1xuICAgICAgICBpZiAoIXRoaXMucmIpIHJldHVybjtcbiAgICAgICAgdGhpcy5yYi5saW5lYXJWZWxvY2l0eSA9IGNjLnYyKHRoaXMubW92ZVNwZWVkICogdGhpcy5kaXIsIHRoaXMucmIubGluZWFyVmVsb2NpdHkueSk7XG4gICAgfVxuXG4gICAgb25CZWdpbkNvbnRhY3QoY29udGFjdDogY2MuUGh5c2ljc0NvbnRhY3QsIHNlbGZDb2xsaWRlcjogY2MuUGh5c2ljc0NvbGxpZGVyLCBvdGhlckNvbGxpZGVyOiBjYy5QaHlzaWNzQ29sbGlkZXIpIHtcbiAgICAgICAgaWYgKG90aGVyQ29sbGlkZXIubm9kZS5uYW1lID09PSBcIndhbGxcIikge1xuICAgICAgICAgICAgdGhpcy5kaXIgKj0gLTE7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBpZiAob3RoZXJDb2xsaWRlci5ub2RlLm5hbWUgIT09IFwicGxheWVyXCIpIHJldHVybjtcblxuICAgICAgICBjb25zdCBwbGF5ZXIgPSBvdGhlckNvbGxpZGVyLmdldENvbXBvbmVudChQbGF5ZXIpO1xuICAgICAgICBpZiAocGxheWVyKSB7XG4gICAgICAgICAgICBwbGF5ZXIuYXBwbHlNdXNocm9vbUJ1ZmYoKTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLm5vZGUuZGVzdHJveSgpO1xuICAgIH1cbn1cbiJdfQ==
//------QC-SOURCE-SPLIT------

                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/Scripts/StartupMgr.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '48343JkbaJIKYnLkCfGKSS6', 'StartupMgr');
// Scripts/StartupMgr.ts

Object.defineProperty(exports, "__esModule", { value: true });
var ccclass = cc._decorator.ccclass;
var StartupMgr = /** @class */ (function (_super) {
    __extends(StartupMgr, _super);
    function StartupMgr() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.nameInput = 'PLAYER';
        _this.scoreboardPanel = null;
        _this.msgNode = null;
        _this.nameDisplayNode = null;
        return _this;
    }
    StartupMgr_1 = StartupMgr;
    /**
     * Called by GameMgr right after addComponent.
     * The node is already parented to GameMgr (same screen-space coords as HUD).
     * Builds UI but starts hidden; call show() to display.
     */
    StartupMgr.prototype.init = function () {
        this.node.active = false;
        this.buildUI();
    };
    StartupMgr.prototype.show = function (lastScore) {
        this.node.active = true;
        if (this.scoreboardPanel) {
            this.scoreboardPanel.active = false;
        }
        if (this.msgNode) {
            var lbl = this.msgNode.getComponent(cc.Label);
            if (lbl) {
                lbl.string = lastScore !== undefined
                    ? 'Last Score: ' + ('000000' + lastScore).slice(-6)
                    : '';
            }
        }
        this.updateNameDisplay();
    };
    StartupMgr.prototype.hide = function () {
        this.node.active = false;
    };
    StartupMgr.prototype.getPlayerName = function () {
        var name = this.nameInput.trim();
        return name.length > 0 ? name : 'PLAYER';
    };
    StartupMgr.saveScore = function (name, score) {
        var entries = StartupMgr_1.loadScoresStatic();
        entries.push({ name: (name || 'PLAYER').trim(), score: score });
        entries.sort(function (a, b) { return b.score - a.score; });
        if (entries.length > 10) {
            entries.length = 10;
        }
        cc.sys.localStorage.setItem(StartupMgr_1.SCORE_KEY, JSON.stringify(entries));
    };
    StartupMgr.loadScoresStatic = function () {
        try {
            var raw = cc.sys.localStorage.getItem(StartupMgr_1.SCORE_KEY);
            return raw ? JSON.parse(raw) : [];
        }
        catch (e) {
            return [];
        }
    };
    StartupMgr.prototype.buildUI = function () {
        var _this = this;
        var bgNode = new cc.Node('StartBG');
        bgNode.parent = this.node;
        bgNode.zIndex = -1;
        var bgG = bgNode.addComponent(cc.Graphics);
        bgG.fillColor = new cc.Color(10, 10, 40, 210);
        bgG.rect(-480, -320, 960, 640);
        bgG.fill();
        this.makeLbl(this.node, 'SUPER MARIO BROS', cc.v2(0, 235), 38, new cc.Color(255, 210, 0, 255));
        this.makeLbl(this.node, 'PLAYER NAME', cc.v2(0, 163), 18, new cc.Color(200, 200, 200, 255));
        var nameBgNode = new cc.Node('NameBg');
        nameBgNode.parent = this.node;
        nameBgNode.position = cc.v2(0, 118);
        var nbg = nameBgNode.addComponent(cc.Graphics);
        nbg.fillColor = new cc.Color(30, 30, 75, 255);
        nbg.rect(-140, -24, 280, 48);
        nbg.fill();
        nbg.strokeColor = new cc.Color(140, 140, 220, 200);
        nbg.lineWidth = 2;
        nbg.rect(-140, -24, 280, 48);
        nbg.stroke();
        var nameNode = new cc.Node('NameDisplay');
        nameNode.parent = this.node;
        nameNode.position = cc.v2(0, 118);
        nameNode.color = cc.Color.WHITE;
        var nameLbl = nameNode.addComponent(cc.Label);
        nameLbl.string = this.nameInput;
        nameLbl.fontSize = 20;
        nameLbl.horizontalAlign = cc.Label.HorizontalAlign.CENTER;
        this.nameDisplayNode = nameNode;
        var editNode = new cc.Node('NameEdit');
        editNode.parent = this.node;
        editNode.position = cc.v2(0, 118);
        editNode.setContentSize(272, 44);
        var eb = editNode.addComponent(cc.EditBox);
        eb.string = this.nameInput;
        eb.placeholder = 'PLAYER';
        eb.fontSize = 20;
        eb.maxLength = 12;
        eb.returnType = cc.EditBox.KeyboardReturnType.DONE;
        eb.inputMode = cc.EditBox.InputMode.SINGLE_LINE;
        eb.node.on('text-changed', function () {
            _this.nameInput = eb.string || _this.nameInput;
            _this.updateNameDisplay();
        }, this);
        eb.node.on('editing-ended', function () {
            _this.nameInput = eb.string || _this.nameInput;
            _this.updateNameDisplay();
        }, this);
        this.msgNode = new cc.Node('MsgLabel');
        this.msgNode.parent = this.node;
        this.msgNode.position = cc.v2(0, 57);
        this.msgNode.color = new cc.Color(255, 220, 80, 255);
        var msgLbl = this.msgNode.addComponent(cc.Label);
        msgLbl.string = '';
        msgLbl.fontSize = 18;
        msgLbl.horizontalAlign = cc.Label.HorizontalAlign.CENTER;
        this.makeBtn(this.node, 'START  GAME', cc.v2(0, -10), function () { _this.onStartClicked(); });
        this.makeBtn(this.node, 'SCOREBOARD', cc.v2(0, -80), function () { _this.onScoreboardClicked(); });
        this.scoreboardPanel = this.buildScoreboardPanel(this.node);
        this.scoreboardPanel.active = false;
    };
    StartupMgr.prototype.updateNameDisplay = function () {
        if (!this.nameDisplayNode) {
            return;
        }
        var lbl = this.nameDisplayNode.getComponent(cc.Label);
        if (lbl) {
            lbl.string = this.nameInput || 'PLAYER';
        }
    };
    StartupMgr.prototype.onStartClicked = function () {
        var mgrNode = cc.find('Canvas/Main Camera/GameMgr');
        if (!mgrNode) {
            cc.warn('[StartupMgr] GameMgr node not found');
            return;
        }
        var mgr = mgrNode.getComponent('GameMgr');
        if (!mgr) {
            cc.warn('[StartupMgr] GameMgr component not found');
            return;
        }
        mgr.setPlayerName(this.getPlayerName());
        this.hide();
        mgr.gameStart();
    };
    StartupMgr.prototype.onScoreboardClicked = function () {
        if (!this.scoreboardPanel) {
            return;
        }
        var opening = !this.scoreboardPanel.active;
        this.scoreboardPanel.active = opening;
        if (opening) {
            this.refreshScoreboard();
        }
    };
    StartupMgr.prototype.buildScoreboardPanel = function (parent) {
        var panel = new cc.Node('ScoreboardPanel');
        panel.parent = parent;
        panel.position = cc.v2(0, -205);
        var bg = panel.addComponent(cc.Graphics);
        bg.fillColor = new cc.Color(8, 8, 45, 240);
        bg.rect(-190, -110, 380, 220);
        bg.fill();
        bg.strokeColor = new cc.Color(140, 140, 220, 180);
        bg.lineWidth = 1.5;
        bg.rect(-190, -110, 380, 220);
        bg.stroke();
        var titleNode = new cc.Node('SBTitle');
        titleNode.parent = panel;
        titleNode.position = cc.v2(0, 88);
        titleNode.color = new cc.Color(255, 220, 0, 255);
        var tl = titleNode.addComponent(cc.Label);
        tl.string = '--- TOP SCORES ---';
        tl.fontSize = 18;
        tl.horizontalAlign = cc.Label.HorizontalAlign.CENTER;
        return panel;
    };
    StartupMgr.prototype.refreshScoreboard = function () {
        if (!this.scoreboardPanel) {
            return;
        }
        var children = this.scoreboardPanel.children.slice();
        for (var i = 0; i < children.length; i++) {
            if (children[i].name !== 'SBTitle') {
                children[i].destroy();
            }
        }
        var scores = StartupMgr_1.loadScoresStatic();
        if (scores.length === 0) {
            var empty = new cc.Node('Empty');
            empty.parent = this.scoreboardPanel;
            empty.position = cc.v2(0, 45);
            empty.color = new cc.Color(160, 160, 160, 255);
            var el = empty.addComponent(cc.Label);
            el.string = 'No scores yet!';
            el.fontSize = 16;
            el.horizontalAlign = cc.Label.HorizontalAlign.CENTER;
            return;
        }
        var maxRows = Math.min(scores.length, 7);
        for (var i = 0; i < maxRows; i++) {
            var e = scores[i];
            var row = new cc.Node('Row' + i);
            row.parent = this.scoreboardPanel;
            row.position = cc.v2(0, 60 - i * 22);
            row.color = i === 0 ? new cc.Color(255, 220, 0, 255) : cc.Color.WHITE;
            var lbl = row.addComponent(cc.Label);
            var nameStr = (e.name + '          ').slice(0, 10);
            lbl.string = (i + 1) + '.  ' + nameStr + '  ' + ('000000' + e.score).slice(-6);
            lbl.fontSize = 15;
            lbl.horizontalAlign = cc.Label.HorizontalAlign.CENTER;
        }
    };
    StartupMgr.prototype.makeLbl = function (parent, text, pos, size, color) {
        var node = new cc.Node();
        node.parent = parent;
        node.position = pos;
        node.color = color;
        var lbl = node.addComponent(cc.Label);
        lbl.string = text;
        lbl.fontSize = size;
        lbl.lineHeight = size + 4;
        lbl.horizontalAlign = cc.Label.HorizontalAlign.CENTER;
        return node;
    };
    StartupMgr.prototype.makeBtn = function (parent, text, pos, cb) {
        var btn = new cc.Node(text + 'Btn');
        btn.parent = parent;
        btn.position = pos;
        btn.setContentSize(240, 52);
        var g = btn.addComponent(cc.Graphics);
        g.fillColor = new cc.Color(180, 50, 10, 255);
        g.rect(-120, -26, 240, 52);
        g.fill();
        g.strokeColor = new cc.Color(230, 110, 60, 255);
        g.lineWidth = 2;
        g.rect(-120, -26, 240, 52);
        g.stroke();
        var lblNode = new cc.Node('Lbl');
        lblNode.parent = btn;
        lblNode.position = cc.v2(0, 2);
        lblNode.color = cc.Color.WHITE;
        var lbl = lblNode.addComponent(cc.Label);
        lbl.string = text;
        lbl.fontSize = 22;
        lbl.horizontalAlign = cc.Label.HorizontalAlign.CENTER;
        btn.on(cc.Node.EventType.TOUCH_END, cb, this);
        return btn;
    };
    var StartupMgr_1;
    StartupMgr.SCORE_KEY = 'sm_scores';
    StartupMgr = StartupMgr_1 = __decorate([
        ccclass
    ], StartupMgr);
    return StartupMgr;
}(cc.Component));
exports.default = StartupMgr;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9TY3JpcHRzL1N0YXJ0dXBNZ3IudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7OztBQUFRLElBQUEsT0FBTyxHQUFLLEVBQUUsQ0FBQyxVQUFVLFFBQWxCLENBQW1CO0FBUWxDO0lBQXdDLDhCQUFZO0lBQXBEO1FBQUEscUVBNFBDO1FBelBXLGVBQVMsR0FBVyxRQUFRLENBQUM7UUFDN0IscUJBQWUsR0FBWSxJQUFJLENBQUM7UUFDaEMsYUFBTyxHQUFZLElBQUksQ0FBQztRQUN4QixxQkFBZSxHQUFZLElBQUksQ0FBQzs7SUFzUDVDLENBQUM7bUJBNVBvQixVQUFVO0lBUTNCOzs7O09BSUc7SUFDSCx5QkFBSSxHQUFKO1FBQ0ksSUFBSSxDQUFDLElBQUksQ0FBQyxNQUFNLEdBQUcsS0FBSyxDQUFDO1FBQ3pCLElBQUksQ0FBQyxPQUFPLEVBQUUsQ0FBQztJQUNuQixDQUFDO0lBRUQseUJBQUksR0FBSixVQUFLLFNBQWtCO1FBQ25CLElBQUksQ0FBQyxJQUFJLENBQUMsTUFBTSxHQUFHLElBQUksQ0FBQztRQUN4QixJQUFJLElBQUksQ0FBQyxlQUFlLEVBQUU7WUFBRSxJQUFJLENBQUMsZUFBZSxDQUFDLE1BQU0sR0FBRyxLQUFLLENBQUM7U0FBRTtRQUNsRSxJQUFJLElBQUksQ0FBQyxPQUFPLEVBQUU7WUFDZCxJQUFNLEdBQUcsR0FBRyxJQUFJLENBQUMsT0FBTyxDQUFDLFlBQVksQ0FBQyxFQUFFLENBQUMsS0FBSyxDQUFDLENBQUM7WUFDaEQsSUFBSSxHQUFHLEVBQUU7Z0JBQ0wsR0FBRyxDQUFDLE1BQU0sR0FBRyxTQUFTLEtBQUssU0FBUztvQkFDaEMsQ0FBQyxDQUFDLGNBQWMsR0FBRyxDQUFDLFFBQVEsR0FBRyxTQUFTLENBQUMsQ0FBQyxLQUFLLENBQUMsQ0FBQyxDQUFDLENBQUM7b0JBQ25ELENBQUMsQ0FBQyxFQUFFLENBQUM7YUFDWjtTQUNKO1FBQ0QsSUFBSSxDQUFDLGlCQUFpQixFQUFFLENBQUM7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QUcsRUFBRSxHQUFHLEVBQUUsR0FBRyxDQUFDLENBQUMsQ0FBQztRQUU1RixJQUFNLFVBQVUsR0FBRyxJQUFJLEVBQUUsQ0FBQyxJQUFJLENBQUMsUUFBUSxDQUFDLENBQUM7UUFDekMsVUFBVSxDQUFDLE1BQU0sR0FBRyxJQUFJLENBQUMsSUFBSSxDQUFDO1FBQzlCLFVBQVUsQ0FBQyxRQUFRLEdBQUcsRUFBRSxDQUFDLEVBQUUsQ0FBQyxDQUFDLEVBQUUsR0FBRyxDQUFDLENBQUM7UUFDcEMsSUFBTSxHQUFHLEdBQUcsVUFBVSxDQUFDLFlBQVksQ0FBQyxFQUFFLENBQUMsUUFBUSxDQUFDLENBQUM7UUFDakQsR0FBRyxDQUFDLFNBQVMsR0FBRyxJQUFJLEVBQUUsQ0FBQyxLQUFLLENBQUMsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsR0FBRyxDQUFDLENBQUM7UUFDOUMsR0FBRyxDQUFDLElBQUksQ0FBQyxDQUFDLEdBQUcsRUFBRSxDQUFDLEVBQUUsRUFBRSxHQUFHLEVBQUUsRUFBRSxDQUFDLENBQUM7UUFDN0IsR0FBRyxDQUFDLElBQUksRUFBRSxDQUFDO1FBQ1gsR0FBRyxDQUFDLFdBQVcsR0FBRyxJQUFJLEVBQUUsQ0FBQyxLQUFLLENBQUMsR0FBRyxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUUsR0FBRyxDQUFDLENBQUM7UUFDbkQsR0FBRyxDQUFDLFNBQVMsR0FBRyxDQUFDLENBQUM7UUFDbEIsR0FBRyxDQUFDLElBQUksQ0FBQyxDQUFDLEdBQUcsRUFBRSxDQUFDLEVBQUUsRUFBRSxHQUFHLEVBQUUsRUFBRSxDQUFDLENBQUM7UUFDN0IsR0FBRyxDQUFDLE1BQU0sRUFBRSxDQUFDO1FBRWIsSUFBTSxRQUFRLEdBQUcsSUFBSSxFQUFFLENBQUMsSUFBSSxDQUFDLGFBQWEsQ0FBQyxDQUFDO1FBQzVDLFFBQVEsQ0FBQyxNQUFNLEdBQUcsSUFBSSxDQUFDLElBQUksQ0FBQztRQUM1QixRQUFRLENBQUMsUUFBUSxHQUFHLEVBQUUsQ0FBQyxFQUFFLENBQUMsQ0FBQyxFQUFFLEdBQUcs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Q0FBQztJQUQvQixVQUFVO1FBRDlCLE9BQU87T0FDYSxVQUFVLENBNFA5QjtJQUFELGlCQUFDO0NBNVBELEFBNFBDLENBNVB1QyxFQUFFLENBQUMsU0FBUyxHQTRQbkQ7a0JBNVBvQixVQUFVIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiY29uc3QgeyBjY2NsYXNzIH0gPSBjYy5fZGVjb3JhdG9yO1xuXG5pbnRlcmZhY2UgU2NvcmVFbnRyeSB7XG4gICAgbmFtZTogc3RyaW5nO1xuICAgIHNjb3JlOiBudW1iZXI7XG59XG5cbkBjY2NsYXNzXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBTdGFydHVwTWdyIGV4dGVuZHMgY2MuQ29tcG9uZW50IHtcbiAgICBwcml2YXRlIHN0YXRpYyByZWFkb25seSBTQ09SRV9LRVkgPSAnc21fc2NvcmVzJztcblxuICAgIHByaXZhdGUgbmFtZUlucHV0OiBzdHJpbmcgPSAnUExBWUVSJztcbiAgICBwcml2YXRlIHNjb3JlYm9hcmRQYW5lbDogY2MuTm9kZSA9IG51bGw7XG4gICAgcHJpdmF0ZSBtc2dOb2RlOiBjYy5Ob2RlID0gbnVsbDtcbiAgICBwcml2YXRlIG5hbWVEaXNwbGF5Tm9kZTogY2MuTm9kZSA9IG51bGw7XG5cbiAgICAvKipcbiAgICAgKiBDYWxsZWQgYnkgR2FtZU1nciByaWdodCBhZnRlciBhZGRDb21wb25lbnQuXG4gICAgICogVGhlIG5vZGUgaXMgYWxyZWFkeSBwYXJlbnRlZCB0byBHYW1lTWdyIChzYW1lIHNjcmVlbi1zcGFjZSBjb29yZHMgYXMgSFVEKS5cbiAgICAgKiBCdWlsZHMgVUkgYnV0IHN0YXJ0cyBoaWRkZW47IGNhbGwgc2hvdygpIHRvIGRpc3BsYXkuXG4gICAgICovXG4gICAgaW5pdCgpIHtcbiAgICAgICAgdGhpcy5ub2RlLmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICB0aGlzLmJ1aWxkVUkoKTtcbiAgICB9XG5cbiAgICBzaG93KGxhc3RTY29yZT86IG51bWJlcikge1xuICAgICAgICB0aGlzLm5vZGUuYWN0aXZlID0gdHJ1ZTtcbiAgICAgICAgaWYgKHRoaXMuc2NvcmVib2FyZFBhbmVsKSB7IHRoaXMuc2NvcmVib2FyZFBhbmVsLmFjdGl2ZSA9IGZhbHNlOyB9XG4gICAgICAgIGlmICh0aGlzLm1zZ05vZGUpIHtcbiAgICAgICAgICAgIGNvbnN0IGxibCA9IHRoaXMubXNnTm9kZS5nZXRDb21wb25lbnQoY2MuTGFiZWwpO1xuICAgICAgICAgICAgaWYgKGxibCkge1xuICAgICAgICAgICAgICAgIGxibC5zdHJpbmcgPSBsYXN0U2NvcmUgIT09IHVuZGVmaW5lZFxuICAgICAgICAgICAgICAgICAgICA/ICdMYXN0IFNjb3JlOiAnICsgKCcwMDAwMDAnICsgbGFzdFNjb3JlKS5zbGljZSgtNilcbiAgICAgICAgICAgICAgICAgICAgOiAnJztcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICB0aGlzLnVwZGF0ZU5hbWVEaXNwbGF5KCk7XG4gICAgfVxuXG4gICAgaGlkZSgpIHtcbiAgICAgICAgdGhpcy5ub2RlLmFjdGl2ZSA9IGZhbHNlO1xuICAgIH1cblxuICAgIGdldFBsYXllck5hbWUoKTogc3RyaW5nIHtcbiAgICAgICAgY29uc3QgbmFtZSA9IHRoaXMubmFtZUlucHV0LnRyaW0oKTtcbiAgICAgICAgcmV0dXJuIG5hbWUubGVuZ3RoID4gMCA/IG5hbWUgOiAnUExBWUVSJztcbiAgICB9XG5cbiAgICBzdGF0aWMgc2F2ZVNjb3JlKG5hbWU6IHN0cmluZywgc2NvcmU6IG51bWJlcikge1xuICAgICAgICBjb25zdCBlbnRyaWVzID0gU3RhcnR1cE1nci5sb2FkU2NvcmVzU3RhdGljKCk7XG4gICAgICAgIGVudHJpZXMucHVzaCh7IG5hbWU6IChuYW1lIHx8ICdQTEFZRVInKS50cmltKCksIHNjb3JlIH0pO1xuICAgICAgICBlbnRyaWVzLnNvcnQoKGEsIGIpID0+IGIuc2NvcmUgLSBhLnNjb3JlKTtcbiAgICAgICAgaWYgKGVudHJpZXMubGVuZ3RoID4gMTApIHsgZW50cmllcy5sZW5ndGggPSAxMDsgfVxuICAgICAgICBjYy5zeXMubG9jYWxTdG9yYWdlLnNldEl0ZW0oU3RhcnR1cE1nci5TQ09SRV9LRVksIEpTT04uc3RyaW5naWZ5KGVudHJpZXMpKTtcbiAgICB9XG5cbiAgICBwcml2YXRlIHN0YXRpYyBsb2FkU2NvcmVzU3RhdGljKCk6IFNjb3JlRW50cnlbXSB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgICBjb25zdCByYXcgPSBjYy5zeXMubG9jYWxTdG9yYWdlLmdldEl0ZW0oU3RhcnR1cE1nci5TQ09SRV9LRVkpO1xuICAgICAgICAgICAgcmV0dXJuIHJhdyA/IChKU09OLnBhcnNlKHJhdykgYXMgU2NvcmVFbnRyeVtdKSA6IFtdO1xuICAgICAgICB9IGNhdGNoIChlKSB7XG4gICAgICAgICAgICByZXR1cm4gW107XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwcml2YXRlIGJ1aWxkVUkoKSB7XG4gICAgICAgIGNvbnN0IGJnTm9kZSA9IG5ldyBjYy5Ob2RlKCdTdGFydEJHJyk7XG4gICAgICAgIGJnTm9kZS5wYXJlbnQgPSB0aGlzLm5vZGU7XG4gICAgICAgIGJnTm9kZS56SW5kZXggPSAtMTtcbiAgICAgICAgY29uc3QgYmdHID0gYmdOb2RlLmFkZENvbXBvbmVudChjYy5HcmFwaGljcyk7XG4gICAgICAgIGJnRy5maWxsQ29sb3IgPSBuZXcgY2MuQ29sb3IoMTAsIDEwLCA0MCwgMjEwKTtcbiAgICAgICAgYmdHLnJlY3QoLTQ4MCwgLTMyMCwgOTYwLCA2NDApO1xuICAgICAgICBiZ0cuZmlsbCgpO1xuXG4gICAgICAgIHRoaXMubWFrZUxibCh0aGlzLm5vZGUsICdTVVBFUiBNQVJJTyBCUk9TJywgY2MudjIoMCwgMjM1KSwgMzgsIG5ldyBjYy5Db2xvcigyNTUsIDIxMCwgMCwgMjU1KSk7XG4gICAgICAgIHRoaXMubWFrZUxibCh0aGlzLm5vZGUsICdQTEFZRVIgTkFNRScsIGNjLnYyKDAsIDE2MyksIDE4LCBuZXcgY2MuQ29sb3IoMjAwLCAyMDAsIDIwMCwgMjU1KSk7XG5cbiAgICAgICAgY29uc3QgbmFtZUJnTm9kZSA9IG5ldyBjYy5Ob2RlKCdOYW1lQmcnKTtcbiAgICAgICAgbmFtZUJnTm9kZS5wYXJlbnQgPSB0aGlzLm5vZGU7XG4gICAgICAgIG5hbWVCZ05vZGUucG9zaXRpb24gPSBjYy52MigwLCAxMTgpO1xuICAgICAgICBjb25zdCBuYmcgPSBuYW1lQmdOb2RlLmFkZENvbXBvbmVudChjYy5HcmFwaGljcyk7XG4gICAgICAgIG5iZy5maWxsQ29sb3IgPSBuZXcgY2MuQ29sb3IoMzAsIDMwLCA3NSwgMjU1KTtcbiAgICAgICAgbmJnLnJlY3QoLTE0MCwgLTI0LCAyODAsIDQ4KTtcbiAgICAgICAgbmJnLmZpbGwoKTtcbiAgICAgICAgbmJnLnN0cm9rZUNvbG9yID0gbmV3IGNjLkNvbG9yKDE0MCwgMTQwLCAyMjAsIDIwMCk7XG4gICAgICAgIG5iZy5saW5lV2lkdGggPSAyO1xuICAgICAgICBuYmcucmVjdCgtMTQwLCAtMjQsIDI4MCwgNDgpO1xuICAgICAgICBuYmcuc3Ryb2tlKCk7XG5cbiAgICAgICAgY29uc3QgbmFtZU5vZGUgPSBuZXcgY2MuTm9kZSgnTmFtZURpc3BsYXknKTtcbiAgICAgICAgbmFtZU5vZGUucGFyZW50ID0gdGhpcy5ub2RlO1xuICAgICAgICBuYW1lTm9kZS5wb3NpdGlvbiA9IGNjLnYyKDAsIDExOCk7XG4gICAgICAgIG5hbWVOb2RlLmNvbG9yID0gY2MuQ29sb3IuV0hJVEU7XG4gICAgICAgIGNvbnN0IG5hbWVMYmwgPSBuYW1lTm9kZS5hZGRDb21wb25lbnQoY2MuTGFiZWwpO1xuICAgICAgICBuYW1lTGJsLnN0cmluZyA9IHRoaXMubmFtZUlucHV0O1xuICAgICAgICBuYW1lTGJsLmZvbnRTaXplID0gMjA7XG4gICAgICAgIG5hbWVMYmwuaG9yaXpvbnRhbEFsaWduID0gY2MuTGFiZWwuSG9yaXpvbnRhbEFsaWduLkNFTlRFUjtcbiAgICAgICAgdGhpcy5uYW1lRGlzcGxheU5vZGUgPSBuYW1lTm9kZTtcblxuICAgICAgICBjb25zdCBlZGl0Tm9kZSA9IG5ldyBjYy5Ob2RlKCdOYW1lRWRpdCcpO1xuICAgICAgICBlZGl0Tm9kZS5wYXJlbnQgPSB0aGlzLm5vZGU7XG4gICAgICAgIGVkaXROb2RlLnBvc2l0aW9uID0gY2MudjIoMCwgMTE4KTtcbiAgICAgICAgZWRpdE5vZGUuc2V0Q29udGVudFNpemUoMjcyLCA0NCk7XG4gICAgICAgIGNvbnN0IGViID0gZWRpdE5vZGUuYWRkQ29tcG9uZW50KGNjLkVkaXRCb3gpO1xuICAgICAgICBlYi5zdHJpbmcgPSB0aGlzLm5hbWVJbnB1dDtcbiAgICAgICAgZWIucGxhY2Vob2xkZXIgPSAnUExBWUVSJztcbiAgICAgICAgZWIuZm9udFNpemUgPSAyMDtcbiAgICAgICAgZWIubWF4TGVuZ3RoID0gMTI7XG4gICAgICAgIGViLnJldHVyblR5cGUgPSBjYy5FZGl0Qm94LktleWJvYXJkUmV0dXJuVHlwZS5ET05FO1xuICAgICAgICBlYi5pbnB1dE1vZGUgPSBjYy5FZGl0Qm94LklucHV0TW9kZS5TSU5HTEVfTElORTtcbiAgICAgICAgZWIubm9kZS5vbigndGV4dC1jaGFuZ2VkJywgKCkgPT4ge1xuICAgICAgICAgICAgdGhpcy5uYW1lSW5wdXQgPSBlYi5zdHJpbmcgfHwgdGhpcy5uYW1lSW5wdXQ7XG4gICAgICAgICAgICB0aGlzLnVwZGF0ZU5hbWVEaXNwbGF5KCk7XG4gICAgICAgIH0sIHRoaXMpO1xuICAgICAgICBlYi5ub2RlLm9uKCdlZGl0aW5nLWVuZGVkJywgKCkgPT4ge1xuICAgICAgICAgICAgdGhpcy5uYW1lSW5wdXQgPSBlYi5zdHJpbmcgfHwgdGhpcy5uYW1lSW5wdXQ7XG4gICAgICAgICAgICB0aGlzLnVwZGF0ZU5hbWVEaXNwbGF5KCk7XG4gICAgICAgIH0sIHRoaXMpO1xuXG4gICAgICAgIHRoaXMubXNnTm9kZSA9IG5ldyBjYy5Ob2RlKCdNc2dMYWJlbCcpO1xuICAgICAgICB0aGlzLm1zZ05vZGUucGFyZW50ID0gdGhpcy5ub2RlO1xuICAgICAgICB0aGlzLm1zZ05vZGUucG9zaXRpb24gPSBjYy52MigwLCA1Nyk7XG4gICAgICAgIHRoaXMubXNnTm9kZS5jb2xvciA9IG5ldyBjYy5Db2xvcigyNTUsIDIyMCwgODAsIDI1NSk7XG4gICAgICAgIGNvbnN0IG1zZ0xibCA9IHRoaXMubXNnTm9kZS5hZGRDb21wb25lbnQoY2MuTGFiZWwpO1xuICAgICAgICBtc2dMYmwuc3RyaW5nID0gJyc7XG4gICAgICAgIG1zZ0xibC5mb250U2l6ZSA9IDE4O1xuICAgICAgICBtc2dMYmwuaG9yaXpvbnRhbEFsaWduID0gY2MuTGFiZWwuSG9yaXpvbnRhbEFsaWduLkNFTlRFUjtcblxuICAgICAgICB0aGlzLm1ha2VCdG4odGhpcy5ub2RlLCAnU1RBUlQgIEdBTUUnLCBjYy52MigwLCAtMTApLCAoKSA9PiB7IHRoaXMub25TdGFydENsaWNrZWQoKTsgfSk7XG4gICAgICAgIHRoaXMubWFrZUJ0bih0aGlzLm5vZGUsICdTQ09SRUJPQVJEJywgY2MudjIoMCwgLTgwKSwgKCkgPT4geyB0aGlzLm9uU2NvcmVib2FyZENsaWNrZWQoKTsgfSk7XG5cbiAgICAgICAgdGhpcy5zY29yZWJvYXJkUGFuZWwgPSB0aGlzLmJ1aWxkU2NvcmVib2FyZFBhbmVsKHRoaXMubm9kZSk7XG4gICAgICAgIHRoaXMuc2NvcmVib2FyZFBhbmVsLmFjdGl2ZSA9IGZhbHNlO1xuICAgIH1cblxuICAgIHByaXZhdGUgdXBkYXRlTmFtZURpc3BsYXkoKSB7XG4gICAgICAgIGlmICghdGhpcy5uYW1lRGlzcGxheU5vZGUpIHsgcmV0dXJuOyB9XG4gICAgICAgIGNvbnN0IGxibCA9IHRoaXMubmFtZURpc3BsYXlOb2RlLmdldENvbXBvbmVudChjYy5MYWJlbCk7XG4gICAgICAgIGlmIChsYmwpIHsgbGJsLnN0cmluZyA9IHRoaXMubmFtZUlucHV0IHx8ICdQTEFZRVInOyB9XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBvblN0YXJ0Q2xpY2tlZCgpIHtcbiAgICAgICAgY29uc3QgbWdyTm9kZSA9IGNjLmZpbmQoJ0NhbnZhcy9NYWluIENhbWVyYS9HYW1lTWdyJyk7XG4gICAgICAgIGlmICghbWdyTm9kZSkgeyBjYy53YXJuKCdbU3RhcnR1cE1ncl0gR2FtZU1nciBub2RlIG5vdCBmb3VuZCcpOyByZXR1cm47IH1cbiAgICAgICAgY29uc3QgbWdyID0gbWdyTm9kZS5nZXRDb21wb25lbnQoJ0dhbWVNZ3InKSBhcyBhbnk7XG4gICAgICAgIGlmICghbWdyKSB7IGNjLndhcm4oJ1tTdGFydHVwTWdyXSBHYW1lTWdyIGNvbXBvbmVudCBub3QgZm91bmQnKTsgcmV0dXJuOyB9XG4gICAgICAgIG1nci5zZXRQbGF5ZXJOYW1lKHRoaXMuZ2V0UGxheWVyTmFtZSgpKTtcbiAgICAgICAgdGhpcy5oaWRlKCk7XG4gICAgICAgIG1nci5nYW1lU3RhcnQoKTtcbiAgICB9XG5cbiAgICBwcml2YXRlIG9uU2NvcmVib2FyZENsaWNrZWQoKSB7XG4gICAgICAgIGlmICghdGhpcy5zY29yZWJvYXJkUGFuZWwpIHsgcmV0dXJuOyB9XG4gICAgICAgIGNvbnN0IG9wZW5pbmcgPSAhdGhpcy5zY29yZWJvYXJkUGFuZWwuYWN0aXZlO1xuICAgICAgICB0aGlzLnNjb3JlYm9hcmRQYW5lbC5hY3RpdmUgPSBvcGVuaW5nO1xuICAgICAgICBpZiAob3BlbmluZykgeyB0aGlzLnJlZnJlc2hTY29yZWJvYXJkKCk7IH1cbiAgICB9XG5cbiAgICBwcml2YXRlIGJ1aWxkU2NvcmVib2FyZFBhbmVsKHBhcmVudDogY2MuTm9kZSk6IGNjLk5vZGUge1xuICAgICAgICBjb25zdCBwYW5lbCA9IG5ldyBjYy5Ob2RlKCdTY29yZWJvYXJkUGFuZWwnKTtcbiAgICAgICAgcGFuZWwucGFyZW50ID0gcGFyZW50O1xuICAgICAgICBwYW5lbC5wb3NpdGlvbiA9IGNjLnYyKDAsIC0yMDUpO1xuXG4gICAgICAgIGNvbnN0IGJnID0gcGFuZWwuYWRkQ29tcG9uZW50KGNjLkdyYXBoaWNzKTtcbiAgICAgICAgYmcuZmlsbENvbG9yID0gbmV3IGNjLkNvbG9yKDgsIDgsIDQ1LCAyNDApO1xuICAgICAgICBiZy5yZWN0KC0xOTAsIC0xMTAsIDM4MCwgMjIwKTtcbiAgICAgICAgYmcuZmlsbCgpO1xuICAgICAgICBiZy5zdHJva2VDb2xvciA9IG5ldyBjYy5Db2xvcigxNDAsIDE0MCwgMjIwLCAxODApO1xuICAgICAgICBiZy5saW5lV2lkdGggPSAxLjU7XG4gICAgICAgIGJnLnJlY3QoLTE5MCwgLTExMCwgMzgwLCAyMjApO1xuICAgICAgICBiZy5zdHJva2UoKTtcblxuICAgICAgICBjb25zdCB0aXRsZU5vZGUgPSBuZXcgY2MuTm9kZSgnU0JUaXRsZScpO1xuICAgICAgICB0aXRsZU5vZGUucGFyZW50ID0gcGFuZWw7XG4gICAgICAgIHRpdGxlTm9kZS5wb3NpdGlvbiA9IGNjLnYyKDAsIDg4KTtcbiAgICAgICAgdGl0bGVOb2RlLmNvbG9yID0gbmV3IGNjLkNvbG9yKDI1NSwgMjIwLCAwLCAyNTUpO1xuICAgICAgICBjb25zdCB0bCA9IHRpdGxlTm9kZS5hZGRDb21wb25lbnQoY2MuTGFiZWwpO1xuICAgICAgICB0bC5zdHJpbmcgPSAnLS0tIFRPUCBTQ09SRVMgLS0tJztcbiAgICAgICAgdGwuZm9udFNpemUgPSAxODtcbiAgICAgICAgdGwuaG9yaXpvbnRhbEFsaWduID0gY2MuTGFiZWwuSG9yaXpvbnRhbEFsaWduLkNFTlRFUjtcblxuICAgICAgICByZXR1cm4gcGFuZWw7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSByZWZyZXNoU2NvcmVib2FyZCgpIHtcbiAgICAgICAgaWYgKCF0aGlzLnNjb3JlYm9hcmRQYW5lbCkgeyByZXR1cm47IH1cbiAgICAgICAgY29uc3QgY2hpbGRyZW4gPSB0aGlzLnNjb3JlYm9hcmRQYW5lbC5jaGlsZHJlbi5zbGljZSgpO1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGNoaWxkcmVuLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgICBpZiAoY2hpbGRyZW5baV0ubmFtZSAhPT0gJ1NCVGl0bGUnKSB7IGNoaWxkcmVuW2ldLmRlc3Ryb3koKTsgfVxuICAgICAgICB9XG5cbiAgICAgICAgY29uc3Qgc2NvcmVzID0gU3RhcnR1cE1nci5sb2FkU2NvcmVzU3RhdGljKCk7XG4gICAgICAgIGlmIChzY29yZXMubGVuZ3RoID09PSAwKSB7XG4gICAgICAgICAgICBjb25zdCBlbXB0eSA9IG5ldyBjYy5Ob2RlKCdFbXB0eScpO1xuICAgICAgICAgICAgZW1wdHkucGFyZW50ID0gdGhpcy5zY29yZWJvYXJkUGFuZWw7XG4gICAgICAgICAgICBlbXB0eS5wb3NpdGlvbiA9IGNjLnYyKDAsIDQ1KTtcbiAgICAgICAgICAgIGVtcHR5LmNvbG9yID0gbmV3IGNjLkNvbG9yKDE2MCwgMTYwLCAxNjAsIDI1NSk7XG4gICAgICAgICAgICBjb25zdCBlbCA9IGVtcHR5LmFkZENvbXBvbmVudChjYy5MYWJlbCk7XG4gICAgICAgICAgICBlbC5zdHJpbmcgPSAnTm8gc2NvcmVzIHlldCEnO1xuICAgICAgICAgICAgZWwuZm9udFNpemUgPSAxNjtcbiAgICAgICAgICAgIGVsLmhvcml6b250YWxBbGlnbiA9IGNjLkxhYmVsLkhvcml6b250YWxBbGlnbi5DRU5URVI7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBtYXhSb3dzID0gTWF0aC5taW4oc2NvcmVzLmxlbmd0aCwgNyk7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgbWF4Um93czsgaSsrKSB7XG4gICAgICAgICAgICBjb25zdCBlID0gc2NvcmVzW2ldO1xuICAgICAgICAgICAgY29uc3Qgcm93ID0gbmV3IGNjLk5vZGUoJ1JvdycgKyBpKTtcbiAgICAgICAgICAgIHJvdy5wYXJlbnQgPSB0aGlzLnNjb3JlYm9hcmRQYW5lbDtcbiAgICAgICAgICAgIHJvdy5wb3NpdGlvbiA9IGNjLnYyKDAsIDYwIC0gaSAqIDIyKTtcbiAgICAgICAgICAgIHJvdy5jb2xvciA9IGkgPT09IDAgPyBuZXcgY2MuQ29sb3IoMjU1LCAyMjAsIDAsIDI1NSkgOiBjYy5Db2xvci5XSElURTtcbiAgICAgICAgICAgIGNvbnN0IGxibCA9IHJvdy5hZGRDb21wb25lbnQoY2MuTGFiZWwpO1xuICAgICAgICAgICAgY29uc3QgbmFtZVN0ciA9IChlLm5hbWUgKyAnICAgICAgICAgICcpLnNsaWNlKDAsIDEwKTtcbiAgICAgICAgICAgIGxibC5zdHJpbmcgPSAoaSArIDEpICsgJy4gICcgKyBuYW1lU3RyICsgJyAgJyArICgnMDAwMDAwJyArIGUuc2NvcmUpLnNsaWNlKC02KTtcbiAgICAgICAgICAgIGxibC5mb250U2l6ZSA9IDE1O1xuICAgICAgICAgICAgbGJsLmhvcml6b250YWxBbGlnbiA9IGNjLkxhYmVsLkhvcml6b250YWxBbGlnbi5DRU5URVI7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwcml2YXRlIG1ha2VMYmwocGFyZW50OiBjYy5Ob2RlLCB0ZXh0OiBzdHJpbmcsIHBvczogY2MuVmVjMiwgc2l6ZTogbnVtYmVyLCBjb2xvcjogY2MuQ29sb3IpOiBjYy5Ob2RlIHtcbiAgICAgICAgY29uc3Qgbm9kZSA9IG5ldyBjYy5Ob2RlKCk7XG4gICAgICAgIG5vZGUucGFyZW50ID0gcGFyZW50O1xuICAgICAgICBub2RlLnBvc2l0aW9uID0gcG9zO1xuICAgICAgICBub2RlLmNvbG9yID0gY29sb3I7XG4gICAgICAgIGNvbnN0IGxibCA9IG5vZGUuYWRkQ29tcG9uZW50KGNjLkxhYmVsKTtcbiAgICAgICAgbGJsLnN0cmluZyA9IHRleHQ7XG4gICAgICAgIGxibC5mb250U2l6ZSA9IHNpemU7XG4gICAgICAgIGxibC5saW5lSGVpZ2h0ID0gc2l6ZSArIDQ7XG4gICAgICAgIGxibC5ob3Jpem9udGFsQWxpZ24gPSBjYy5MYWJlbC5Ib3Jpem9udGFsQWxpZ24uQ0VOVEVSO1xuICAgICAgICByZXR1cm4gbm9kZTtcbiAgICB9XG5cbiAgICBwcml2YXRlIG1ha2VCdG4ocGFyZW50OiBjYy5Ob2RlLCB0ZXh0OiBzdHJpbmcsIHBvczogY2MuVmVjMiwgY2I6ICgpID0+IHZvaWQpOiBjYy5Ob2RlIHtcbiAgICAgICAgY29uc3QgYnRuID0gbmV3IGNjLk5vZGUodGV4dCArICdCdG4nKTtcbiAgICAgICAgYnRuLnBhcmVudCA9IHBhcmVudDtcbiAgICAgICAgYnRuLnBvc2l0aW9uID0gcG9zO1xuICAgICAgICBidG4uc2V0Q29udGVudFNpemUoMjQwLCA1Mik7XG5cbiAgICAgICAgY29uc3QgZyA9IGJ0bi5hZGRDb21wb25lbnQoY2MuR3JhcGhpY3MpO1xuICAgICAgICBnLmZpbGxDb2xvciA9IG5ldyBjYy5Db2xvcigxODAsIDUwLCAxMCwgMjU1KTtcbiAgICAgICAgZy5yZWN0KC0xMjAsIC0yNiwgMjQwLCA1Mik7XG4gICAgICAgIGcuZmlsbCgpO1xuICAgICAgICBnLnN0cm9rZUNvbG9yID0gbmV3IGNjLkNvbG9yKDIzMCwgMTEwLCA2MCwgMjU1KTtcbiAgICAgICAgZy5saW5lV2lkdGggPSAyO1xuICAgICAgICBnLnJlY3QoLTEyMCwgLTI2LCAyNDAsIDUyKTtcbiAgICAgICAgZy5zdHJva2UoKTtcblxuICAgICAgICBjb25zdCBsYmxOb2RlID0gbmV3IGNjLk5vZGUoJ0xibCcpO1xuICAgICAgICBsYmxOb2RlLnBhcmVudCA9IGJ0bjtcbiAgICAgICAgbGJsTm9kZS5wb3NpdGlvbiA9IGNjLnYyKDAsIDIpO1xuICAgICAgICBsYmxOb2RlLmNvbG9yID0gY2MuQ29sb3IuV0hJVEU7XG4gICAgICAgIGNvbnN0IGxibCA9IGxibE5vZGUuYWRkQ29tcG9uZW50KGNjLkxhYmVsKTtcbiAgICAgICAgbGJsLnN0cmluZyA9IHRleHQ7XG4gICAgICAgIGxibC5mb250U2l6ZSA9IDIyO1xuICAgICAgICBsYmwuaG9yaXpvbnRhbEFsaWduID0gY2MuTGFiZWwuSG9yaXpvbnRhbEFsaWduLkNFTlRFUjtcblxuICAgICAgICBidG4ub24oY2MuTm9kZS5FdmVudFR5cGUuVE9VQ0hfRU5ELCBjYiwgdGhpcyk7XG4gICAgICAgIHJldHVybiBidG47XG4gICAgfVxufVxuIl19
//------QC-SOURCE-SPLIT------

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
//------QC-SOURCE-SPLIT------
