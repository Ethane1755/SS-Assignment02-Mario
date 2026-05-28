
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
require('./assets/Scripts/EndScene');
require('./assets/Scripts/Enemy');
require('./assets/Scripts/FlowerEnemy');
require('./assets/Scripts/GameMgr');
require('./assets/Scripts/Mushroom');
require('./assets/Scripts/Platform');
require('./assets/Scripts/Player');
require('./assets/Scripts/QuestionBlock');
require('./assets/Scripts/Star');
require('./assets/Scripts/StartScene');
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
// @ts-nocheck
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var Coin = /** @class */ (function (_super) {
    __extends(Coin, _super);
    function Coin() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.collectSound = null;
        return _this;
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
        if (this.collectSound) {
            cc.audioEngine.playEffect(this.collectSound, false);
        }
        var mgrNode = cc.find('Canvas/Main Camera/GameMgr');
        if (mgrNode) {
            mgrNode.getComponent('GameMgr').onCoinCollected();
        }
        this.node.destroy();
    };
    __decorate([
        property({ type: cc.AudioClip })
    ], Coin.prototype, "collectSound", void 0);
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9TY3JpcHRzL0NvaW4udHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLGNBQWM7QUFDUixJQUFBLEtBQXdCLEVBQUUsQ0FBQyxVQUFVLEVBQW5DLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBa0IsQ0FBQztBQUc1QztJQUFrQyx3QkFBWTtJQUE5QztRQUFBLHFFQXlDQztRQXZDRyxrQkFBWSxHQUFpQixJQUFJLENBQUM7O0lBdUN0QyxDQUFDO0lBckNHLG9CQUFLLEdBQUw7UUFBQSxpQkFrQkM7UUFqQkcsSUFBTSxFQUFFLEdBQUcsSUFBSSxDQUFDLFlBQVksQ0FBQyxFQUFFLENBQUMsU0FBUyxDQUFDLENBQUM7UUFDM0MsSUFBSSxFQUFFLEVBQUU7WUFDSixFQUFFLENBQUMsc0JBQXNCLEdBQUcsSUFBSSxDQUFDO1NBQ3BDO1FBRUQsRUFBRSxDQUFDLE1BQU0sQ0FBQyxPQUFPLENBQUMsT0FBTyxFQUFFLEVBQUUsQ0FBQyxXQUFXLEVBQUUsVUFBQyxHQUFVLEVBQUUsS0FBcUI7WUFDekUsSUFBSSxHQUFHLElBQUksQ0FBQyxLQUFLLEVBQUU7Z0JBQ2YsRUFBRSxDQUFDLElBQUksQ0FBQyxnQ0FBZ0MsRUFBRSxHQUFHLENBQUMsQ0FBQztnQkFDL0MsT0FBTzthQUNWO1lBQ0QsSUFBTSxFQUFFLEdBQUcsS0FBSSxDQUFDLElBQUksQ0FBQyxZQUFZLENBQUMsRUFBRSxDQUFDLE1BQU0sQ0FBQyxJQUFJLEtBQUksQ0FBQyxJQUFJLENBQUMsWUFBWSxDQUFDLEVBQUUsQ0FBQyxNQUFNLENBQUMsQ0FBQztZQUNsRixFQUFFLENBQUMsUUFBUSxHQUFHLEVBQUUsQ0FBQyxNQUFNLENBQUMsUUFBUSxDQUFDLEdBQUcsQ0FBQztZQUNyQyxJQUFNLEtBQUssR0FBRyxLQUFLLENBQUMsY0FBYyxDQUFDLFNBQVMsQ0FBQyxDQUFDO1lBQzlDLElBQUksS0FBSyxFQUFFO2dCQUNQLEVBQUUsQ0FBQyxXQUFXLEdBQUcsS0FBSyxDQUFDO2FBQzFCO1FBQ0wsQ0FBQyxDQUFDLENBQUM7SUFDUCxDQUFDO0lBRUQsNkJBQWMsR0FBZCxVQUNJLFFBQTJCLEVBQzNCLEtBQXlCLEVBQ3pCLEtBQXlCO1FBRXpCLElBQUksQ0FBQyxLQUFLLENBQUMsSUFBSSxDQUFDLFlBQVksQ0FBQyxRQUFRLENBQUMsRUFBRTtZQUNwQyxPQUFPO1NBQ1Y7UUFDRCxJQUFJLElBQUksQ0FBQyxZQUFZLEVBQUU7WUFDbkIsRUFBRSxDQUFDLFdBQVcsQ0FBQyxVQUFVLENBQUMsSUFBSSxDQUFDLFlBQVksRUFBRSxLQUFLLENBQUMsQ0FBQztTQUN2RDtRQUNELElBQU0sT0FBTyxHQUFHLEVBQUUsQ0FBQyxJQUFJLENBQUMsNEJBQTRCLENBQUMsQ0FBQztRQUN0RCxJQUFJLE9BQU8sRUFBRTtZQUNSLE9BQU8sQ0FBQyxZQUFZLENBQUMsU0FBUyxDQUFTLENBQUMsZUFBZSxFQUFFLENBQUM7U0FDOUQ7UUFDRCxJQUFJLENBQUMsSUFBSSxDQUFDLE9BQU8sRUFBRSxDQUFDO0lBQ3hCLENBQUM7SUF0Q0Q7UUFEQyxRQUFRLENBQUMsRUFBRSxJQUFJLEVBQUUsRUFBRSxDQUFDLFNBQVMsRUFBRSxDQUFDOzhDQUNDO0lBRmpCLElBQUk7UUFEeEIsT0FBTztPQUNhLElBQUksQ0F5Q3hCO0lBQUQsV0FBQztDQXpDRCxBQXlDQyxDQXpDaUMsRUFBRSxDQUFDLFNBQVMsR0F5QzdDO2tCQXpDb0IsSUFBSSIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbIi8vIEB0cy1ub2NoZWNrXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBjYy5fZGVjb3JhdG9yO1xuXG5AY2NjbGFzc1xuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQ29pbiBleHRlbmRzIGNjLkNvbXBvbmVudCB7XG4gICAgQHByb3BlcnR5KHsgdHlwZTogY2MuQXVkaW9DbGlwIH0pXG4gICAgY29sbGVjdFNvdW5kOiBjYy5BdWRpb0NsaXAgPSBudWxsO1xuXG4gICAgc3RhcnQoKSB7XG4gICAgICAgIGNvbnN0IHJiID0gdGhpcy5nZXRDb21wb25lbnQoY2MuUmlnaWRCb2R5KTtcbiAgICAgICAgaWYgKHJiKSB7XG4gICAgICAgICAgICByYi5lbmFibGVkQ29udGFjdExpc3RlbmVyID0gdHJ1ZTtcbiAgICAgICAgfVxuXG4gICAgICAgIGNjLmxvYWRlci5sb2FkUmVzKCdpdGVtcycsIGNjLlNwcml0ZUF0bGFzLCAoZXJyOiBFcnJvciwgYXRsYXM6IGNjLlNwcml0ZUF0bGFzKSA9PiB7XG4gICAgICAgICAgICBpZiAoZXJyIHx8ICFhdGxhcykge1xuICAgICAgICAgICAgICAgIGNjLndhcm4oJ1tDb2luXSBpdGVtcyBhdGxhcyBub3QgbG9hZGVkOicsIGVycik7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY29uc3Qgc3AgPSB0aGlzLm5vZGUuZ2V0Q29tcG9uZW50KGNjLlNwcml0ZSkgfHwgdGhpcy5ub2RlLmFkZENvbXBvbmVudChjYy5TcHJpdGUpO1xuICAgICAgICAgICAgc3Auc2l6ZU1vZGUgPSBjYy5TcHJpdGUuU2l6ZU1vZGUuUkFXO1xuICAgICAgICAgICAgY29uc3QgZnJhbWUgPSBhdGxhcy5nZXRTcHJpdGVGcmFtZSgnaXRlbXNfMScpO1xuICAgICAgICAgICAgaWYgKGZyYW1lKSB7XG4gICAgICAgICAgICAgICAgc3Auc3ByaXRlRnJhbWUgPSBmcmFtZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgb25CZWdpbkNvbnRhY3QoXG4gICAgICAgIF9jb250YWN0OiBjYy5QaHlzaWNzQ29udGFjdCxcbiAgICAgICAgX3NlbGY6IGNjLlBoeXNpY3NDb2xsaWRlcixcbiAgICAgICAgb3RoZXI6IGNjLlBoeXNpY3NDb2xsaWRlcixcbiAgICApIHtcbiAgICAgICAgaWYgKCFvdGhlci5ub2RlLmdldENvbXBvbmVudCgnUGxheWVyJykpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBpZiAodGhpcy5jb2xsZWN0U291bmQpIHtcbiAgICAgICAgICAgIGNjLmF1ZGlvRW5naW5lLnBsYXlFZmZlY3QodGhpcy5jb2xsZWN0U291bmQsIGZhbHNlKTtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBtZ3JOb2RlID0gY2MuZmluZCgnQ2FudmFzL01haW4gQ2FtZXJhL0dhbWVNZ3InKTtcbiAgICAgICAgaWYgKG1nck5vZGUpIHtcbiAgICAgICAgICAgIChtZ3JOb2RlLmdldENvbXBvbmVudCgnR2FtZU1ncicpIGFzIGFueSkub25Db2luQ29sbGVjdGVkKCk7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5ub2RlLmRlc3Ryb3koKTtcbiAgICB9XG59XG4iXX0=
//------QC-SOURCE-SPLIT------

                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/Scripts/EndScene.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '3865dyL8qROU5ji0IW7M9PQ', 'EndScene');
// Scripts/EndScene.ts

Object.defineProperty(exports, "__esModule", { value: true });
// @ts-nocheck
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var EndScene = /** @class */ (function (_super) {
    __extends(EndScene, _super);
    function EndScene() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.backToStartButton = null;
        _this.titleLabel = null;
        _this.scoreLabel = null;
        _this.playerLabel = null;
        _this.defaultTitleText = 'RESULT';
        _this.startSceneName = 'start';
        _this.onBackTouchEnd = function () { return _this.onBackClicked(); };
        return _this;
    }
    EndScene.prototype.onLoad = function () {
        if (this.backToStartButton) {
            this.backToStartButton.node.on('click', this.onBackClicked, this);
            this.backToStartButton.node.on(cc.Node.EventType.TOUCH_END, this.onBackTouchEnd, this);
        }
        var result = cc.sys.localStorage.getItem('sm_last_result') || this.defaultTitleText;
        var playerName = cc.sys.localStorage.getItem('sm_last_player') || 'PLAYER';
        var scoreRaw = cc.sys.localStorage.getItem('sm_last_score');
        var score = scoreRaw !== null ? ('000000' + scoreRaw).slice(-6) : '000000';
        if (this.titleLabel) {
            this.titleLabel.string = result;
        }
        if (this.scoreLabel) {
            this.scoreLabel.string = 'SCORE: ' + score;
        }
        if (this.playerLabel) {
            this.playerLabel.string = 'PLAYER: ' + playerName;
        }
    };
    EndScene.prototype.onDestroy = function () {
        if (this.backToStartButton) {
            this.backToStartButton.node.off('click', this.onBackClicked, this);
            this.backToStartButton.node.off(cc.Node.EventType.TOUCH_END, this.onBackTouchEnd, this);
        }
    };
    EndScene.prototype.onBackClicked = function () {
        var target = (this.startSceneName || 'start').trim() || 'start';
        cc.director.loadScene(target);
    };
    __decorate([
        property(cc.Button)
    ], EndScene.prototype, "backToStartButton", void 0);
    __decorate([
        property(cc.Label)
    ], EndScene.prototype, "titleLabel", void 0);
    __decorate([
        property(cc.Label)
    ], EndScene.prototype, "scoreLabel", void 0);
    __decorate([
        property(cc.Label)
    ], EndScene.prototype, "playerLabel", void 0);
    __decorate([
        property()
    ], EndScene.prototype, "defaultTitleText", void 0);
    __decorate([
        property()
    ], EndScene.prototype, "startSceneName", void 0);
    EndScene = __decorate([
        ccclass
    ], EndScene);
    return EndScene;
}(cc.Component));
exports.default = EndScene;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9TY3JpcHRzL0VuZFNjZW5lLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSxjQUFjO0FBQ1IsSUFBQSxLQUF3QixFQUFFLENBQUMsVUFBVSxFQUFuQyxPQUFPLGFBQUEsRUFBRSxRQUFRLGNBQWtCLENBQUM7QUFHNUM7SUFBc0MsNEJBQVk7SUFBbEQ7UUFBQSxxRUFzREM7UUFwREcsdUJBQWlCLEdBQWMsSUFBSSxDQUFDO1FBR3BDLGdCQUFVLEdBQWEsSUFBSSxDQUFDO1FBRzVCLGdCQUFVLEdBQWEsSUFBSSxDQUFDO1FBRzVCLGlCQUFXLEdBQWEsSUFBSSxDQUFDO1FBRzdCLHNCQUFnQixHQUFXLFFBQVEsQ0FBQztRQUdwQyxvQkFBYyxHQUFXLE9BQU8sQ0FBQztRQUVoQixvQkFBYyxHQUFHLGNBQU0sT0FBQSxLQUFJLENBQUMsYUFBYSxFQUFFLEVBQXBCLENBQW9CLENBQUM7O0lBbUNqRSxDQUFDO0lBakNHLHlCQUFNLEdBQU47UUFDSSxJQUFJLElBQUksQ0FBQyxpQkFBaUIsRUFBRTtZQUN4QixJQUFJLENBQUMsaUJBQWlCLENBQUMsSUFBSSxDQUFDLEVBQUUsQ0FBQyxPQUFPLEVBQUUsSUFBSSxDQUFDLGFBQWEsRUFBRSxJQUFJLENBQUMsQ0FBQztZQUNsRSxJQUFJLENBQUMsaUJBQWlCLENBQUMsSUFBSSxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsSUFBSSxDQUFDLFNBQVMsQ0FBQyxTQUFTLEVBQUUsSUFBSSxDQUFDLGNBQWMsRUFBRSxJQUFJLENBQUMsQ0FBQztTQUMxRjtRQUVELElBQU0sTUFBTSxHQUFHLEVBQUUsQ0FBQyxHQUFHLENBQUMsWUFBWSxDQUFDLE9BQU8sQ0FBQyxnQkFBZ0IsQ0FBQyxJQUFJLElBQUksQ0FBQyxnQkFBZ0IsQ0FBQztRQUN0RixJQUFNLFVBQVUsR0FBRyxFQUFFLENBQUMsR0FBRyxDQUFDLFlBQVksQ0FBQyxPQUFPLENBQUMsZ0JBQWdCLENBQUMsSUFBSSxRQUFRLENBQUM7UUFDN0UsSUFBTSxRQUFRLEdBQUcsRUFBRSxDQUFDLEdBQUcsQ0FBQyxZQUFZLENBQUMsT0FBTyxDQUFDLGVBQWUsQ0FBQyxDQUFDO1FBQzlELElBQU0sS0FBSyxHQUFHLFFBQVEsS0FBSyxJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUMsUUFBUSxHQUFHLFFBQVEsQ0FBQyxDQUFDLEtBQUssQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxRQUFRLENBQUM7UUFFN0UsSUFBSSxJQUFJLENBQUMsVUFBVSxFQUFFO1lBQ2pCLElBQUksQ0FBQyxVQUFVLENBQUMsTUFBTSxHQUFHLE1BQU0sQ0FBQztTQUNuQztRQUNELElBQUksSUFBSSxDQUFDLFVBQVUsRUFBRTtZQUNqQixJQUFJLENBQUMsVUFBVSxDQUFDLE1BQU0sR0FBRyxTQUFTLEdBQUcsS0FBSyxDQUFDO1NBQzlDO1FBQ0QsSUFBSSxJQUFJLENBQUMsV0FBVyxFQUFFO1lBQ2xCLElBQUksQ0FBQyxXQUFXLENBQUMsTUFBTSxHQUFHLFVBQVUsR0FBRyxVQUFVLENBQUM7U0FDckQ7SUFDTCxDQUFDO0lBRUQsNEJBQVMsR0FBVDtRQUNJLElBQUksSUFBSSxDQUFDLGlCQUFpQixFQUFFO1lBQ3hCLElBQUksQ0FBQyxpQkFBaUIsQ0FBQyxJQUFJLENBQUMsR0FBRyxDQUFDLE9BQU8sRUFBRSxJQUFJLENBQUMsYUFBYSxFQUFFLElBQUksQ0FBQyxDQUFDO1lBQ25FLElBQUksQ0FBQyxpQkFBaUIsQ0FBQyxJQUFJLENBQUMsR0FBRyxDQUFDLEVBQUUsQ0FBQyxJQUFJLENBQUMsU0FBUyxDQUFDLFNBQVMsRUFBRSxJQUFJLENBQUMsY0FBYyxFQUFFLElBQUksQ0FBQyxDQUFDO1NBQzNGO0lBQ0wsQ0FBQztJQUVPLGdDQUFhLEdBQXJCO1FBQ0ksSUFBTSxNQUFNLEdBQUcsQ0FBQyxJQUFJLENBQUMsY0FBYyxJQUFJLE9BQU8sQ0FBQyxDQUFDLElBQUksRUFBRSxJQUFJLE9BQU8sQ0FBQztRQUNsRSxFQUFFLENBQUMsUUFBUSxDQUFDLFNBQVMsQ0FBQyxNQUFNLENBQUMsQ0FBQztJQUNsQyxDQUFDO0lBbkREO1FBREMsUUFBUSxDQUFDLEVBQUUsQ0FBQyxNQUFNLENBQUM7dURBQ2dCO0lBR3BDO1FBREMsUUFBUSxDQUFDLEVBQUUsQ0FBQyxLQUFLLENBQUM7Z0RBQ1M7SUFHNUI7UUFEQyxRQUFRLENBQUMsRUFBRSxDQUFDLEtBQUssQ0FBQztnREFDUztJQUc1QjtRQURDLFFBQVEsQ0FBQyxFQUFFLENBQUMsS0FBSyxDQUFDO2lEQUNVO0lBRzdCO1FBREMsUUFBUSxFQUFFO3NEQUN5QjtJQUdwQztRQURDLFFBQVEsRUFBRTtvREFDc0I7SUFqQmhCLFFBQVE7UUFENUIsT0FBTztPQUNhLFFBQVEsQ0FzRDVCO0lBQUQsZUFBQztDQXRERCxBQXNEQyxDQXREcUMsRUFBRSxDQUFDLFNBQVMsR0FzRGpEO2tCQXREb0IsUUFBUSIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbIi8vIEB0cy1ub2NoZWNrXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBjYy5fZGVjb3JhdG9yO1xuXG5AY2NjbGFzc1xuZXhwb3J0IGRlZmF1bHQgY2xhc3MgRW5kU2NlbmUgZXh0ZW5kcyBjYy5Db21wb25lbnQge1xuICAgIEBwcm9wZXJ0eShjYy5CdXR0b24pXG4gICAgYmFja1RvU3RhcnRCdXR0b246IGNjLkJ1dHRvbiA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoY2MuTGFiZWwpXG4gICAgdGl0bGVMYWJlbDogY2MuTGFiZWwgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KGNjLkxhYmVsKVxuICAgIHNjb3JlTGFiZWw6IGNjLkxhYmVsID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eShjYy5MYWJlbClcbiAgICBwbGF5ZXJMYWJlbDogY2MuTGFiZWwgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KClcbiAgICBkZWZhdWx0VGl0bGVUZXh0OiBzdHJpbmcgPSAnUkVTVUxUJztcblxuICAgIEBwcm9wZXJ0eSgpXG4gICAgc3RhcnRTY2VuZU5hbWU6IHN0cmluZyA9ICdzdGFydCc7XG5cbiAgICBwcml2YXRlIHJlYWRvbmx5IG9uQmFja1RvdWNoRW5kID0gKCkgPT4gdGhpcy5vbkJhY2tDbGlja2VkKCk7XG5cbiAgICBvbkxvYWQoKSB7XG4gICAgICAgIGlmICh0aGlzLmJhY2tUb1N0YXJ0QnV0dG9uKSB7XG4gICAgICAgICAgICB0aGlzLmJhY2tUb1N0YXJ0QnV0dG9uLm5vZGUub24oJ2NsaWNrJywgdGhpcy5vbkJhY2tDbGlja2VkLCB0aGlzKTtcbiAgICAgICAgICAgIHRoaXMuYmFja1RvU3RhcnRCdXR0b24ubm9kZS5vbihjYy5Ob2RlLkV2ZW50VHlwZS5UT1VDSF9FTkQsIHRoaXMub25CYWNrVG91Y2hFbmQsIHRoaXMpO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgcmVzdWx0ID0gY2Muc3lzLmxvY2FsU3RvcmFnZS5nZXRJdGVtKCdzbV9sYXN0X3Jlc3VsdCcpIHx8IHRoaXMuZGVmYXVsdFRpdGxlVGV4dDtcbiAgICAgICAgY29uc3QgcGxheWVyTmFtZSA9IGNjLnN5cy5sb2NhbFN0b3JhZ2UuZ2V0SXRlbSgnc21fbGFzdF9wbGF5ZXInKSB8fCAnUExBWUVSJztcbiAgICAgICAgY29uc3Qgc2NvcmVSYXcgPSBjYy5zeXMubG9jYWxTdG9yYWdlLmdldEl0ZW0oJ3NtX2xhc3Rfc2NvcmUnKTtcbiAgICAgICAgY29uc3Qgc2NvcmUgPSBzY29yZVJhdyAhPT0gbnVsbCA/ICgnMDAwMDAwJyArIHNjb3JlUmF3KS5zbGljZSgtNikgOiAnMDAwMDAwJztcblxuICAgICAgICBpZiAodGhpcy50aXRsZUxhYmVsKSB7XG4gICAgICAgICAgICB0aGlzLnRpdGxlTGFiZWwuc3RyaW5nID0gcmVzdWx0O1xuICAgICAgICB9XG4gICAgICAgIGlmICh0aGlzLnNjb3JlTGFiZWwpIHtcbiAgICAgICAgICAgIHRoaXMuc2NvcmVMYWJlbC5zdHJpbmcgPSAnU0NPUkU6ICcgKyBzY29yZTtcbiAgICAgICAgfVxuICAgICAgICBpZiAodGhpcy5wbGF5ZXJMYWJlbCkge1xuICAgICAgICAgICAgdGhpcy5wbGF5ZXJMYWJlbC5zdHJpbmcgPSAnUExBWUVSOiAnICsgcGxheWVyTmFtZTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIG9uRGVzdHJveSgpIHtcbiAgICAgICAgaWYgKHRoaXMuYmFja1RvU3RhcnRCdXR0b24pIHtcbiAgICAgICAgICAgIHRoaXMuYmFja1RvU3RhcnRCdXR0b24ubm9kZS5vZmYoJ2NsaWNrJywgdGhpcy5vbkJhY2tDbGlja2VkLCB0aGlzKTtcbiAgICAgICAgICAgIHRoaXMuYmFja1RvU3RhcnRCdXR0b24ubm9kZS5vZmYoY2MuTm9kZS5FdmVudFR5cGUuVE9VQ0hfRU5ELCB0aGlzLm9uQmFja1RvdWNoRW5kLCB0aGlzKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHByaXZhdGUgb25CYWNrQ2xpY2tlZCgpIHtcbiAgICAgICAgY29uc3QgdGFyZ2V0ID0gKHRoaXMuc3RhcnRTY2VuZU5hbWUgfHwgJ3N0YXJ0JykudHJpbSgpIHx8ICdzdGFydCc7XG4gICAgICAgIGNjLmRpcmVjdG9yLmxvYWRTY2VuZSh0YXJnZXQpO1xuICAgIH1cbn1cbiJdfQ==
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9TY3JpcHRzL011c2hyb29tLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSxjQUFjO0FBQ1IsSUFBQSxLQUF3QixFQUFFLENBQUMsVUFBVSxFQUFuQyxPQUFPLGFBQUEsRUFBRSxRQUFRLGNBQWtCLENBQUM7QUFHNUM7SUFBc0MsNEJBQVk7SUFBbEQ7UUFBQSxxRUFpRUM7UUEvREcsZUFBUyxHQUFXLEVBQUUsQ0FBQztRQUd2QixpQkFBVyxHQUFpQixJQUFJLENBQUM7UUFFekIsU0FBRyxHQUFXLENBQUMsQ0FBQztRQUNoQixRQUFFLEdBQWlCLElBQUksQ0FBQzs7SUF5RHBDLENBQUM7SUF2REcsd0JBQUssR0FBTDtRQUFBLGlCQW9CQztRQW5CRyxJQUFJLENBQUMsRUFBRSxHQUFHLElBQUksQ0FBQyxZQUFZLENBQUMsRUFBRSxDQUFDLFNBQVMsQ0FBQyxDQUFDO1FBQzFDLElBQUksQ0FBQyxHQUFHLEdBQUcsSUFBSSxDQUFDLE1BQU0sRUFBRSxHQUFHLEdBQUcsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQztRQUV4QyxpREFBaUQ7UUFDakQsRUFBRSxDQUFDLE1BQU0sQ0FBQyxPQUFPLENBQUMsT0FBTyxFQUFFLEVBQUUsQ0FBQyxXQUFXLEVBQUUsVUFBQyxHQUFVLEVBQUUsS0FBcUI7WUFDekUsSUFBSSxHQUFHLElBQUksQ0FBQyxFQUFFLENBQUMsT0FBTyxDQUFDLEtBQUksQ0FBQyxJQUFJLENBQUM7Z0JBQUUsT0FBTztZQUMxQyxJQUFNLFVBQVUsR0FBRyxLQUFJLENBQUMsWUFBWSxDQUFDLEVBQUUsQ0FBQyxNQUFNLENBQUMsSUFBSSxLQUFJLENBQUMsSUFBSSxDQUFDLFlBQVksQ0FBQyxFQUFFLENBQUMsTUFBTSxDQUFDLENBQUM7WUFDckYsVUFBVSxDQUFDLFFBQVEsR0FBRyxFQUFFLENBQUMsTUFBTSxDQUFDLFFBQVEsQ0FBQyxHQUFHLENBQUM7WUFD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LCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyIvLyBAdHMtbm9jaGVja1xuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIE11c2hyb29tIGV4dGVuZHMgY2MuQ29tcG9uZW50IHtcbiAgICBAcHJvcGVydHkoKVxuICAgIG1vdmVTcGVlZDogbnVtYmVyID0gNDU7XG5cbiAgICBAcHJvcGVydHkoeyB0eXBlOiBjYy5BdWRpb0NsaXAgfSlcbiAgICBwaWNrdXBTb3VuZDogY2MuQXVkaW9DbGlwID0gbnVsbDtcblxuICAgIHByaXZhdGUgZGlyOiBudW1iZXIgPSAxO1xuICAgIHByaXZhdGUgcmI6IGNjLlJpZ2lkQm9keSA9IG51bGw7XG5cbiAgICBzdGFydCgpIHtcbiAgICAgICAgdGhpcy5yYiA9IHRoaXMuZ2V0Q29tcG9uZW50KGNjLlJpZ2lkQm9keSk7XG4gICAgICAgIHRoaXMuZGlyID0gTWF0aC5yYW5kb20oKSA+IDAuNSA/IDEgOiAtMTtcblxuICAgICAgICAvLyBMb2FkIGl0ZW1zIGF0bGFzIGFuZCBzZXQgbXVzaHJvb20gc3ByaXRlIGZyYW1lXG4gICAgICAgIGNjLmxvYWRlci5sb2FkUmVzKCdpdGVtcycsIGNjLlNwcml0ZUF0bGFzLCAoZXJyOiBFcnJvciwgYXRsYXM6IGNjLlNwcml0ZUF0bGFzKSA9PiB7XG4gICAgICAgICAgICBpZiAoZXJyIHx8ICFjYy5pc1ZhbGlkKHRoaXMubm9kZSkpIHJldHVybjtcbiAgICAgICAgICAgIGNvbnN0IHNwcml0ZUNvbXAgPSB0aGlzLmdldENvbXBvbmVudChjYy5TcHJpdGUpIHx8IHRoaXMubm9kZS5hZGRDb21wb25lbnQoY2MuU3ByaXRlKTtcbiAgICAgICAgICAgIHNwcml0ZUNvbXAuc2l6ZU1vZGUgPSBjYy5TcHJpdGUuU2l6ZU1vZGUuUkFXO1xuICAgICAgICAgICAgY29uc3QgZnJhbWUgPSBhdGxhcy5nZXRTcHJpdGVGcmFtZSgnaXRlbXNfNDYnKTtcbiAgICAgICAgICAgIGlmIChmcmFtZSkge1xuICAgICAgICAgICAgICAgIHNwcml0ZUNvbXAuc3ByaXRlRnJhbWUgPSBmcmFtZTtcbiAgICAgICAgICAgICAgICB0aGlzLm5vZGUud2lkdGggPSAxNjtcbiAgICAgICAgICAgICAgICB0aGlzLm5vZGUuaGVpZ2h0ID0gMTY7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuXG4gICAgICAgIHRoaXMuc2NoZWR1bGVPbmNlKCgpID0+IHtcbiAgICAgICAgICAgIGlmIChjYy5pc1ZhbGlkKHRoaXMubm9kZSkpIHRoaXMubm9kZS5kZXN0cm95KCk7XG4gICAgICAgIH0sIDEyKTtcbiAgICB9XG5cbiAgICB1cGRhdGUoKSB7XG4gICAgICAgIGlmICghdGhpcy5yYikgcmV0dXJuO1xuICAgICAgICB0aGlzLnJiLmxpbmVhclZlbG9jaXR5ID0gY2MudjIodGhpcy5tb3ZlU3BlZWQgKiB0aGlzLmRpciwgdGhpcy5yYi5saW5lYXJWZWxvY2l0eS55KTtcbiAgICB9XG5cbiAgICBvbkJlZ2luQ29udGFjdChjb250YWN0OiBjYy5QaHlzaWNzQ29udGFjdCwgc2VsZkNvbGxpZGVyOiBjYy5QaHlzaWNzQ29sbGlkZXIsIG90aGVyQ29sbGlkZXI6IGNjLlBoeXNpY3NDb2xsaWRlcikge1xuICAgICAgICAvLyBVc2Ugc3RyaW5nLWJhc2VkIGxvb2t1cCB0byBhdm9pZCBhIGNpcmN1bGFyIGltcG9ydCBjaGFpblxuICAgICAgICBjb25zdCBwbGF5ZXJDb21wOiBhbnkgPSBvdGhlckNvbGxpZGVyLmdldENvbXBvbmVudCgnUGxheWVyJylcbiAgICAgICAgICAgIHx8IChvdGhlckNvbGxpZGVyLm5vZGUucGFyZW50ICYmIG90aGVyQ29sbGlkZXIubm9kZS5wYXJlbnQuZ2V0Q29tcG9uZW50KCdQbGF5ZXInKSk7XG4gICAgICAgIGlmIChwbGF5ZXJDb21wKSB7XG4gICAgICAgICAgICBpZiAodGhpcy5waWNrdXBTb3VuZCkge1xuICAgICAgICAgICAgICAgIGNjLmF1ZGlvRW5naW5lLnBsYXlFZmZlY3QodGhpcy5waWNrdXBTb3VuZCwgZmFsc2UpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY29uc3QgbWdyTm9kZSA9IGNjLmZpbmQoJ0NhbnZhcy9NYWluIENhbWVyYS9HYW1lTWdyJyk7XG4gICAgICAgICAgICBjb25zdCBtZ3I6IGFueSA9IG1nck5vZGUgJiYgbWdyTm9kZS5nZXRDb21wb25lbnQoJ0dhbWVNZ3InKTtcbiAgICAgICAgICAgIGlmIChtZ3IgJiYgdHlwZW9mIG1nci5vbk11c2hyb29tQ29sbGVjdGVkID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgICAgICAgICAgbWdyLm9uTXVzaHJvb21Db2xsZWN0ZWQoKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmICh0eXBlb2YgcGxheWVyQ29tcC5hcHBseU11c2hyb29tQnVmZiA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICAgICAgICAgIHBsYXllckNvbXAuYXBwbHlNdXNocm9vbUJ1ZmYoKTtcbiAgICAgICAgICAgIH0gZWxzZSBpZiAodHlwZW9mIHBsYXllckNvbXAuYXBwbHlUZW1wU2l6ZUJ1ZmYgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgICAgICAgICBwbGF5ZXJDb21wLmFwcGx5VGVtcFNpemVCdWZmKDEuNSwgNSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICB0aGlzLm5vZGUuZGVzdHJveSgpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gQm91bmNlIG9mZiBhbnkgaG9yaXpvbnRhbCB3YWxsL3NvbGlkXG4gICAgICAgIGNvbnN0IG5vcm1hbCA9IGNvbnRhY3QuZ2V0V29ybGRNYW5pZm9sZCgpLm5vcm1hbDtcbiAgICAgICAgaWYgKE1hdGguYWJzKG5vcm1hbC54KSA+IDAuNSkge1xuICAgICAgICAgICAgdGhpcy5kaXIgKj0gLTE7XG4gICAgICAgIH1cbiAgICB9XG59XG4iXX0=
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
// @ts-nocheck
var Player_1 = require("./Player");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var Platform = /** @class */ (function (_super) {
    __extends(Platform, _super);
    function Platform() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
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
    };
    Platform.prototype.onEndContact = function (contact, selfCollider, otherCollider) {
        if (otherCollider.node.name !== "player")
            return;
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9TY3JpcHRzL1BsYXRmb3JtLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSxjQUFjO0FBQ2QsbUNBQThCO0FBRXhCLElBQUEsS0FBd0IsRUFBRSxDQUFDLFVBQVUsRUFBbkMsT0FBTyxhQUFBLEVBQUUsUUFBUSxjQUFrQixDQUFDO0FBRzVDO0lBQXNDLDRCQUFZO0lBQWxEO1FBQUEscUVBZ0ZDO1FBL0VXLFVBQUksR0FBaUIsSUFBSSxDQUFDO1FBRTFCLGVBQVMsR0FBVyxFQUFFLENBQUM7UUFFdkIsWUFBTSxHQUFZLElBQUksQ0FBQzs7SUEyRW5DLENBQUM7SUF6RUcsd0JBQUssR0FBTDtRQUNJLElBQUksQ0FBQyxJQUFJLEdBQUcsSUFBSSxDQUFDLFlBQVksQ0FBQyxFQUFFLENBQUMsU0FBUyxDQUFDLENBQUM7UUFFNUMsSUFBSSxDQUFDLE1BQU0sR0FBRyxFQUFFLENBQUMsSUFBSSxDQUFDLG9CQUFvQixDQUFDLENBQUM7UUFFNUMsSUFBSSxJQUFJLENBQUMsSUFBSSxDQUFDLElBQUksSUFBSSxVQUFVLEVBQUU7WUFDOUIsSUFBTSxFQUFFLEdBQUcsSUFBSSxDQUFDLEdBQUcsQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLE1BQU0sSUFBSSxDQUFDLENBQUMsQ0FBQztZQUMzQyxJQUFJLENBQUMsSUFBSSxDQUFDLE1BQU0sR0FBRyxDQUFDLElBQUksQ0FBQyxNQUFNLEVBQUUsSUFBSSxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQztZQUNyRCxJQUFJLENBQUMsU0FBUyxJQUFJLElBQUksQ0FBQyxJQUFJLENBQUMsTUFBTSxDQUFDO1NBQ3RDO2FBQ0ksSUFBRyxJQUFJLENBQUMsSUFBSSxDQUFDLElBQUksSUFBSSxRQUFRLEVBQ2xDO1lBQ0ksSUFBSSxPQUFPLEdBQUcsQ0FBQyxJQUFJLENBQUMsTUFBTSxFQUFFLEdBQUcsR0FBRyxDQUFDLENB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QUFWLFVBQVcsT0FBMEIsRUFBRSxZQUFnQyxFQUFFLGFBQWlDO1FBQ3RHLElBQUksYUFBYSxDQUFDLElBQUksQ0FBQyxJQUFJLEtBQUssUUFBUTtZQUFFLE9BQU87UUFFakQsSUFBSSxJQUFJLENBQUMsSUFBSSxDQUFDLElBQUksS0FBSyxVQUFVLEVBQUU7WUFDL0IsSUFBTSxNQUFNLEdBQUcsYUFBYSxDQUFDLFlBQVksQ0FBQyxnQkFBTSxDQUFDLENBQUM7WUFDbEQsSUFBSSxNQUFNO2dCQUFFLE1BQU0sQ0FBQyxpQkFBaUIsQ0FBQyxJQUFJLENBQUMsU0FBUyxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQyxJQUFJLENBQUMsQ0FBQztZQUV2RSxJQUFNLEVBQUUsR0FBRyxhQUFhLENBQUMsWUFBWSxDQUFDLEVBQUUsQ0FBQyxTQUFTLENBQUMsQ0FBQztZQUNwRCxJQUFJLEVBQUU7Z0JBQUUsRUFBRSxDQUFDLGNBQWMsR0FBRyxFQUFFLENBQUMsRUFBRSxDQUFDLENBQUMsRUFBRSxFQUFFLENBQUMsY0FBYyxDQUFDLENBQUMsQ0FBQyxDQUFDO1NBQzdEO0lBQ0wsQ0FBQztJQTlFb0IsUUFBUTtRQUQ1QixPQUFPO09BQ2EsUUFBUSxDQWdGNUI7SUFBRCxlQUFDO0NBaEZELEFBZ0ZDLENBaEZxQyxFQUFFLENBQUMsU0FBUyxHQWdGakQ7a0JBaEZvQixRQUFRIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiLy8gQHRzLW5vY2hlY2tcclxuaW1wb3J0IFBsYXllciBmcm9tIFwiLi9QbGF5ZXJcIjtcclxuXHJcbmNvbnN0IHsgY2NjbGFzcywgcHJvcGVydHkgfSA9IGNjLl9kZWNvcmF0b3I7XHJcblxyXG5AY2NjbGFzc1xyXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBQbGF0Zm9ybSBleHRlbmRzIGNjLkNvbXBvbmVudCB7XHJcbiAgICBwcml2YXRlIGFuaW06IGNjLkFuaW1hdGlvbiA9IG51bGw7XHJcblxyXG4gICAgcHJpdmF0ZSBtb3ZlU3BlZWQ6IG51bWJlciA9IDUwO1xyXG5cclxuICAgIHByaXZhdGUgY2FtZXJhOiBjYy5Ob2RlID0gbnVsbDtcclxuXHJcbiAgICBzdGFydCgpIHtcclxuICAgICAgICB0aGlzLmFuaW0gPSB0aGlzLmdldENvbXBvbmVudChjYy5BbmltYXRpb24pO1xyXG5cclxuICAgICAgICB0aGlzLmNhbWVyYSA9IGNjLmZpbmQoJ0NhbnZhcy9NYWluIENhbWVyYScpO1xyXG5cclxuICAgICAgICBpZiAodGhpcy5ub2RlLm5hbWUgPT0gXCJDb252ZXlvclwiKSB7XHJcbiAgICAgICAgICAgIGNvbnN0IHN4ID0gTWF0aC5hYnModGhpcy5ub2RlLnNjYWxlWCB8fCAxKTtcclxuICAgICAgICAgICAgdGhpcy5ub2RlLnNjYWxlWCA9IChNYXRoLnJhbmRvbSgpID49IDAuNSkgPyBzeCA6IC1zeDtcclxuICAgICAgICAgICAgdGhpcy5tb3ZlU3BlZWQgKj0gdGhpcy5ub2RlLnNjYWxlWDtcclxuICAgICAgICB9XHJcbiAgICAgICAgZWxzZSBpZih0aGlzLm5vZGUubmFtZSA9PSBcIk5vcm1hbFwiKVxyXG4gICAgICAgIHtcclxuICAgICAgICAgICAgbGV0IGNhbk1vdmUgPSAoTWF0aC5yYW5kb20oKSA+IDAuOCkgPyB0cnVlIDogZmFsc2U7XHJcbiAgICAgICAgICAgIGlmKGNhbk1vdmUpXHJcbiAgICAgICAgICAgIHtcclxuICAgICAgICAgICAgICAgIGxldCBtb3ZlRGlyID0gKE1hdGgucmFuZG9tKCkgPiAwLjUpID8gXCJ2XCIgOiBcImhcIjtcclxuICAgICAgICAgICAgICAgIGxldCBkZWxheVRpbWUgPSBNYXRoLnJhbmRvbSgpICogMjtcclxuICAgICAgICAgICAgICAgIHRoaXMucGxhdGZvcm1Nb3ZlKG1vdmVEaXIsIGRlbGF5VGltZSk7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgdXBkYXRlKGR0KVxyXG4gICAgeyAgIFxyXG4gICAgICAgIGlmKHRoaXMuY2FtZXJhLnggLSB0aGlzLm5vZGUueCA+PSAzMDApXHJcbiAgICAgICAgdGhpcy5ub2RlLmRlc3Ryb3koKTtcclxuICAgIH1cclxuXHJcbiAgICBwbGF0Zm9ybU1vdmUobW92ZURpcjogc3RyaW5nLCBkZWxheVRpbWU6IG51bWJlcilcclxuICAgIHtcclxuICAgICAgICBsZXQgZWFzZVJhdGU6IG51bWJlciA9IDI7XHJcbiAgICAgICAgY29uc3QgZGVsdGEgPSAobW92ZURpciA9PT0gXCJ2XCIpID8gY2MudjIoMCwgNTApIDogY2MudjIoNTAsIDApO1xyXG5cclxuICAgICAgICBjb25zdCBtb3ZlMSA9IGNjLm1vdmVCeSgyLCBkZWx0YSkuZWFzaW5nKGNjLmVhc2VJbk91dChlYXNlUmF0ZSkpO1xyXG4gICAgICAgIGNvbnN0IG1vdmUyID0gY2MubW92ZUJ5KDIsIGRlbHRhLm5lZygpKS5lYXNpbmcoY2MuZWFzZUluT3V0KGVhc2VSYXRlKSk7XHJcblxyXG4gICAgICAgIGNvbnN0IGFjdGlvbiA9IGNjLnJlcGVhdEZvcmV2ZXIoY2Muc2VxdWVuY2UobW92ZTEsIG1vdmUyKSk7XHJcblxyXG4gICAgICAgIHRoaXMuc2NoZWR1bGVPbmNlKCgpID0+IHtcclxuICAgICAgICAgICAgaWYgKGNjLmlzVmFsaWQodGhpcy5ub2RlKSkge1xyXG4gICAgICAgICAgICAgICAgdGhpcy5ub2RlLnJ1bkFjdGlvbihhY3Rpb24pO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfSwgZGVsYXlUaW1lKTtcclxuICAgIH1cclxuXHJcbiAgb25CZWdpbkNvbnRhY3QoY29udGFjdDogY2MuUGh5c2ljc0NvbnRhY3QsIHNlbGZDb2xsaWRlcjogY2MuUGh5c2ljc0NvbGxpZGVyLCBvdGhlckNvbGxpZGVyOiBjYy5QaHlzaWNzQ29sbGlkZXIpIHtcclxuICAgIGlmIChvdGhlckNvbGxpZGVyLm5vZGUubmFtZSAhPT0gXCJwbGF5ZXJcIikgcmV0dXJuO1xyXG59XHJcblxyXG5vbkVuZENvbnRhY3QoY29udGFjdDogY2MuUGh5c2ljc0NvbnRhY3QsIHNlbGZDb2xsaWRlcjogY2MuUGh5c2ljc0NvbGxpZGVyLCBvdGhlckNvbGxpZGVyOiBjYy5QaHlzaWNzQ29sbGlkZXIpIHtcclxuICAgIGlmIChvdGhlckNvbGxpZGVyLm5vZGUubmFtZSAhPT0gXCJwbGF5ZXJcIikgcmV0dXJuO1xyXG5cclxuICAgIGlmICh0aGlzLm5vZGUubmFtZSA9PT0gXCJDb252ZXlvclwiKSB7XHJcbiAgICAgICAgY29uc3QgcGxheWVyID0gb3RoZXJDb2xsaWRlci5nZXRDb21wb25lbnQoUGxheWVyKTtcclxuICAgICAgICBpZiAocGxheWVyKSBwbGF5ZXIuc2V0Q29udmV5b3JGYWN0b3IoMSk7XHJcblxyXG4gICAgICAgIGNvbnN0IHJiID0gb3RoZXJDb2xsaWRlci5nZXRDb21wb25lbnQoY2MuUmlnaWRCb2R5KTtcclxuICAgICAgICBpZiAocmIpIHJiLmxpbmVhclZlbG9jaXR5ID0gY2MudjIoMCwgcmIubGluZWFyVmVsb2NpdHkueSk7XHJcbiAgICB9XHJcbn1cclxuXHJcbm9uUHJlU29sdmUoY29udGFjdDogY2MuUGh5c2ljc0NvbnRhY3QsIHNlbGZDb2xsaWRlcjogY2MuUGh5c2ljc0NvbGxpZGVyLCBvdGhlckNvbGxpZGVyOiBjYy5QaHlzaWNzQ29sbGlkZXIpIHtcclxuICAgIGlmIChvdGhlckNvbGxpZGVyLm5vZGUubmFtZSAhPT0gXCJwbGF5ZXJcIikgcmV0dXJuO1xyXG5cclxuICAgIGlmICh0aGlzLm5vZGUubmFtZSA9PT0gXCJDb252ZXlvclwiKSB7XHJcbiAgICAgICAgY29uc3QgcGxheWVyID0gb3RoZXJDb2xsaWRlci5nZXRDb21wb25lbnQoUGxheWVyKTtcclxuICAgICAgICBpZiAocGxheWVyKSBwbGF5ZXIuc2V0Q29udmV5b3JGYWN0b3IodGhpcy5tb3ZlU3BlZWQgPiAwID8gMS4zNSA6IDAuNjUpO1xyXG5cclxuICAgICAgICBjb25zdCByYiA9IG90aGVyQ29sbGlkZXIuZ2V0Q29tcG9uZW50KGNjLlJpZ2lkQm9keSk7XHJcbiAgICAgICAgaWYgKHJiKSByYi5saW5lYXJWZWxvY2l0eSA9IGNjLnYyKDAsIHJiLmxpbmVhclZlbG9jaXR5LnkpO1xyXG4gICAgfVxyXG59XHJcblxyXG59XHJcbiJdfQ==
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
// @ts-nocheck
var Mushroom_1 = require("./Mushroom");
var Star_1 = require("./Star");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var QBLOCK_ANIM_FRAMES = ['items_10', 'items_11', 'items_12', 'items_13'];
var QBLOCK_USED_FRAME = 'items_14';
var QuestionBlock = /** @class */ (function (_super) {
    __extends(QuestionBlock, _super);
    function QuestionBlock() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.bumpHeight = 8;
        _this.hitSound = null;
        _this.mushroomSound = null;
        _this.starSound = null;
        _this.debugLogs = true;
        _this.used = false;
        _this.animFrameIdx = 0;
        _this.atlas = null;
        _this.spriteComp = null;
        return _this;
    }
    QuestionBlock.prototype.start = function () {
        var _this = this;
        this.spriteComp = this.getComponent(cc.Sprite) || this.node.addComponent(cc.Sprite);
        this.spriteComp.sizeMode = cc.Sprite.SizeMode.RAW;
        this.node.width = 16;
        this.node.height = 16;
        cc.loader.loadRes('items', cc.SpriteAtlas, function (err, atlas) {
            if (err || !cc.isValid(_this.node))
                return;
            _this.atlas = atlas;
            _this.setFrame(QBLOCK_ANIM_FRAMES[0]);
            if (!_this.used) {
                _this.schedule(_this.advanceFrame, 0.25);
            }
        });
    };
    QuestionBlock.prototype.setFrame = function (frameName) {
        if (!this.atlas || !this.spriteComp)
            return;
        var frame = this.atlas.getSpriteFrame(frameName);
        if (frame) {
            this.spriteComp.spriteFrame = frame;
        }
    };
    QuestionBlock.prototype.advanceFrame = function () {
        this.animFrameIdx = (this.animFrameIdx + 1) % QBLOCK_ANIM_FRAMES.length;
        this.setFrame(QBLOCK_ANIM_FRAMES[this.animFrameIdx]);
    };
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
        this.unschedule(this.advanceFrame);
        if (this.atlas) {
            this.setFrame(QBLOCK_USED_FRAME);
        }
        if (this.hitSound) {
            cc.audioEngine.playEffect(this.hitSound, false);
        }
        var mgrNode = cc.find('Canvas/Main Camera/GameMgr');
        var mgr = mgrNode && mgrNode.getComponent('GameMgr');
        if (mgr && typeof mgr.onQuestionBlockTriggered === 'function') {
            mgr.onQuestionBlockTriggered();
        }
        selfCollider.enabled = false;
        if (this.debugLogs) {
            cc.log("[QuestionBlock] triggered: spawning reward and breaking block");
        }
        this.spawnReward();
        this.node.runAction(cc.sequence(cc.moveBy(0.06, cc.v2(0, this.bumpHeight)), cc.moveBy(0.08, cc.v2(0, -this.bumpHeight)), cc.callFunc(function () { _this.node.active = false; })));
    };
    QuestionBlock.prototype.resetState = function () {
        if (!cc.isValid(this.node))
            return;
        this.node.stopAllActions();
        this.used = false;
        this.node.active = true;
        var col = this.getComponent(cc.PhysicsBoxCollider);
        if (col) {
            col.enabled = true;
        }
        this.animFrameIdx = 0;
        this.unschedule(this.advanceFrame);
        if (this.atlas && this.spriteComp) {
            this.setFrame(QBLOCK_ANIM_FRAMES[0]);
            this.schedule(this.advanceFrame, 0.25);
        }
    };
    QuestionBlock.prototype.spawnReward = function () {
        var rollStar = Math.random() < 0.35;
        var node = new cc.Node(rollStar ? 'Star' : 'Mushroom');
        node.parent = this.node.parent;
        node.setPosition(this.node.x, this.node.y + 20);
        node.width = 16;
        node.height = 16;
        var rb = node.addComponent(cc.RigidBody);
        rb.type = cc.RigidBodyType.Dynamic;
        rb.gravityScale = 1;
        rb.fixedRotation = true;
        rb.enabledContactListener = true;
        var col = node.addComponent(cc.PhysicsBoxCollider);
        col.size = cc.size(14, 14);
        col.apply();
        node.addComponent(cc.Sprite);
        if (rollStar) {
            var star = node.addComponent(Star_1.default);
            if (star) {
                star.pickupSound = this.starSound;
            }
        }
        else {
            var mushroom = node.addComponent(Mushroom_1.default);
            if (mushroom) {
                mushroom.pickupSound = this.mushroomSound;
            }
        }
        // Pop the reward upward on spawn
        this.scheduleOnce(function () {
            if (cc.isValid(node)) {
                var rewardRb = node.getComponent(cc.RigidBody);
                if (rewardRb) {
                    rewardRb.linearVelocity = cc.v2(0, 90);
                }
            }
        }, 0.05);
    };
    QuestionBlock.prototype.getPlayerFromCollider = function (collider) {
        var direct = collider.getComponent('Player');
        if (direct) {
            return direct;
        }
        if (collider.node.parent) {
            return collider.node.parent.getComponent('Player');
        }
        return null;
    };
    __decorate([
        property()
    ], QuestionBlock.prototype, "bumpHeight", void 0);
    __decorate([
        property({ type: cc.AudioClip })
    ], QuestionBlock.prototype, "hitSound", void 0);
    __decorate([
        property({ type: cc.AudioClip })
    ], QuestionBlock.prototype, "mushroomSound", void 0);
    __decorate([
        property({ type: cc.AudioClip })
    ], QuestionBlock.prototype, "starSound", void 0);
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9TY3JpcHRzL1F1ZXN0aW9uQmxvY2sudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLGNBQWM7QUFDZCx1Q0FBa0M7QUFDbEMsK0JBQTBCO0FBRXBCLElBQUEsS0FBd0IsRUFBRSxDQUFDLFVBQVUsRUFBbkMsT0FBTyxhQUFBLEVBQUUsUUFBUSxjQUFrQixDQUFDO0FBRTVDLElBQU0sa0JBQWtCLEdBQUcsQ0FBQyxVQUFVLEVBQUUsVUFBVSxFQUFFLFVBQVUsRUFBRSxVQUFVLENBQUMsQ0FBQztBQUM1RSxJQUFNLGlCQUFpQixHQUFHLFVBQVUsQ0FBQztBQUdyQztJQUEyQyxpQ0FBWTtJQUF2RDtRQUFBLHFFQWtLQztRQWhLRyxnQkFBVSxHQUFXLENBQUMsQ0FBQztRQUd2QixjQUFRLEdBQWlCLElBQVcsQ0FBQztRQUdyQyxtQkFBYSxHQUFpQixJQUFXLENBQUM7UUFHMUMsZUFBUyxHQUFpQixJQUFXLENBQUM7UUFHdEMsZUFBUyxHQUFZLElBQUksQ0FBQztRQUVsQixVQUFJLEdBQVksS0FBSyxDQUFDO1FBQ3RCLGtCQUFZLEdBQVcsQ0FBQyxDQUFDO1FBQ3pCLFdBQUssR0FBbUIsSUFBVyxDQUFDO1FBQ3BDLGdCQUFVLEdBQWMsSUFBVyxDQUFDOztJQStJaEQsQ0FBQztJQTdJRyw2QkFBSyxHQUFMO1FBQUEsaUJBY0M7UUFiRyxJQUFJLENBQUMsVUFBVSxHQUFHLElBQUksQ0FBQyxZQUFZLENBQUMsRUFBRSxDQUFDLE1BQU0sQ0FBQyxJQUFJLElBQUksQ0FBQyxJQUFJLENBQUMsWUFBWSxDQUFDLEVBQUUsQ0FBQyxNQUFNLENBQUMsQ0FBQztRQUNwRixJQUFJLENBQUMsVUFBVSxDQUFDLFFBQVEsR0FBRyxFQUFFLENBQUMsTUFBTSxDQUFDLFFBQVEsQ0FBQyxHQUFHLENBQUM7UUFDbEQsSUFBSSxDQUFDLElBQUksQ0FBQyxLQUFLLEdBQUcsRUFBRSxDQUFDO1FBQ3JCLElBQUksQ0FBQyxJQUFJLENBQUMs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QyxZQUFZLENBQUMsRUFBRSxDQUFDLFNBQVMsQ0FBQyxDQUFDO2dCQUNqRCxJQUFJLFFBQVEsRUFBRTtvQkFBRSxRQUFRLENBQUMsY0FBYyxHQUFHLEVBQUUsQ0FBQyxFQUFFLENBQUMsQ0FBQyxFQUFFLEVBQUUsQ0FBQyxDQUFDO2lCQUFFO2FBQzVEO1FBQ0wsQ0FBQyxFQUFFLElBQUksQ0FBQyxDQUFDO0lBQ2IsQ0FBQztJQUVPLDZDQUFxQixHQUE3QixVQUE4QixRQUE0QjtRQUN0RCxJQUFNLE1BQU0sR0FBRyxRQUFRLENBQUMsWUFBWSxDQUFDLFFBQVEsQ0FBQyxDQUFDO1FBQy9DLElBQUksTUFBTSxFQUFFO1lBQUUsT0FBTyxNQUFNLENBQUM7U0FBRTtRQUM5QixJQUFJLFFBQVEsQ0FBQyxJQUFJLENBQUMsTUFBTSxFQUFFO1lBQUUsT0FBTyxRQUFRLENBQUMsSUFBSSxDQUFDLE1BQU0sQ0FBQyxZQUFZLENBQUMsUUFBUSxDQUFDLENBQUM7U0FBRTtRQUNqRixPQUFPLElBQUksQ0FBQztJQUNoQixDQUFDO0lBL0pEO1FBREMsUUFBUSxFQUFFO3FEQUNZO0lBR3ZCO1FBREMsUUFBUSxDQUFDLEVBQUUsSUFBSSxFQUFFLEVBQUUsQ0FBQyxTQUFTLEVBQUUsQ0FBQzttREFDSTtJQUdyQztRQURDLFFBQVEsQ0FBQyxFQUFFLElBQUksRUFBRSxFQUFFLENBQUMsU0FBUyxFQUFFLENBQUM7d0RBQ1M7SUFHMUM7UUFEQyxRQUFRLENBQUMsRUFBRSxJQUFJLEVBQUUsRUFBRSxDQUFDLFNBQVMsRUFBRSxDQUFDO29EQUNLO0lBR3RDO1FBREMsUUFBUSxFQUFFO29EQUNlO0lBZFQsYUFBYTtRQURqQyxPQUFPO09BQ2EsYUFBYSxDQWtLakM7SUFBRCxvQkFBQztDQWxLRCxBQWtLQyxDQWxLMEMsRUFBRSxDQUFDLFNBQVMsR0FrS3REO2tCQWxLb0IsYUFBYSIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbIi8vIEB0cy1ub2NoZWNrXG5pbXBvcnQgTXVzaHJvb20gZnJvbSBcIi4vTXVzaHJvb21cIjtcbmltcG9ydCBTdGFyIGZyb20gXCIuL1N0YXJcIjtcblxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gY2MuX2RlY29yYXRvcjtcblxuY29uc3QgUUJMT0NLX0FOSU1fRlJBTUVTID0gWydpdGVtc18xMCcsICdpdGVtc18xMScsICdpdGVtc18xMicsICdpdGVtc18xMyddO1xuY29uc3QgUUJMT0NLX1VTRURfRlJBTUUgPSAnaXRlbXNfMTQnO1xuXG5AY2NjbGFzc1xuZXhwb3J0IGRlZmF1bHQgY2xhc3MgUXVlc3Rpb25CbG9jayBleHRlbmRzIGNjLkNvbXBvbmVudCB7XG4gICAgQHByb3BlcnR5KClcbiAgICBidW1wSGVpZ2h0OiBudW1iZXIgPSA4O1xuXG4gICAgQHByb3BlcnR5KHsgdHlwZTogY2MuQXVkaW9DbGlwIH0pXG4gICAgaGl0U291bmQ6IGNjLkF1ZGlvQ2xpcCA9IG51bGwgYXMgYW55O1xuXG4gICAgQHByb3BlcnR5KHsgdHlwZTogY2MuQXVkaW9DbGlwIH0pXG4gICAgbXVzaHJvb21Tb3VuZDogY2MuQXVkaW9DbGlwID0gbnVsbCBhcyBhbnk7XG5cbiAgICBAcHJvcGVydHkoeyB0eXBlOiBjYy5BdWRpb0NsaXAgfSlcbiAgICBzdGFyU291bmQ6IGNjLkF1ZGlvQ2xpcCA9IG51bGwgYXMgYW55O1xuXG4gICAgQHByb3BlcnR5KClcbiAgICBkZWJ1Z0xvZ3M6IGJvb2xlYW4gPSB0cnVlO1xuXG4gICAgcHJpdmF0ZSB1c2VkOiBib29sZWFuID0gZmFsc2U7XG4gICAgcHJpdmF0ZSBhbmltRnJhbWVJZHg6IG51bWJlciA9IDA7XG4gICAgcHJpdmF0ZSBhdGxhczogY2MuU3ByaXRlQXRsYXMgPSBudWxsIGFzIGFueTtcbiAgICBwcml2YXRlIHNwcml0ZUNvbXA6IGNjLlNwcml0ZSA9IG51bGwgYXMgYW55O1xuXG4gICAgc3RhcnQoKSB7XG4gICAgICAgIHRoaXMuc3ByaXRlQ29tcCA9IHRoaXMuZ2V0Q29tcG9uZW50KGNjLlNwcml0ZSkgfHwgdGhpcy5ub2RlLmFkZENvbXBvbmVudChjYy5TcHJpdGUpO1xuICAgICAgICB0aGlzLnNwcml0ZUNvbXAuc2l6ZU1vZGUgPSBjYy5TcHJpdGUuU2l6ZU1vZGUuUkFXO1xuICAgICAgICB0aGlzLm5vZGUud2lkdGggPSAxNjtcbiAgICAgICAgdGhpcy5ub2RlLmhlaWdodCA9IDE2O1xuXG4gICAgICAgIGNjLmxvYWRlci5sb2FkUmVzKCdpdGVtcycsIGNjLlNwcml0ZUF0bGFzLCAoZXJyOiBFcnJvciwgYXRsYXM6IGNjLlNwcml0ZUF0bGFzKSA9PiB7XG4gICAgICAgICAgICBpZiAoZXJyIHx8ICFjYy5pc1ZhbGlkKHRoaXMubm9kZSkpIHJldHVybjtcbiAgICAgICAgICAgIHRoaXMuYXRsYXMgPSBhdGxhcztcbiAgICAgICAgICAgIHRoaXMuc2V0RnJhbWUoUUJMT0NLX0FOSU1fRlJBTUVTWzBdKTtcbiAgICAgICAgICAgIGlmICghdGhpcy51c2VkKSB7XG4gICAgICAgICAgICAgICAgdGhpcy5zY2hlZHVsZSh0aGlzLmFkdmFuY2VGcmFtZSwgMC4yNSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIHByaXZhdGUgc2V0RnJhbWUoZnJhbWVOYW1lOiBzdHJpbmcpIHtcbiAgICAgICAgaWYgKCF0aGlzLmF0bGFzIHx8ICF0aGlzLnNwcml0ZUNvbXApIHJldHVybjtcbiAgICAgICAgY29uc3QgZnJhbWUgPSB0aGlzLmF0bGFzLmdldFNwcml0ZUZyYW1lKGZyYW1lTmFtZSk7XG4gICAgICAgIGlmIChmcmFtZSkgeyB0aGlzLnNwcml0ZUNvbXAuc3ByaXRlRnJhbWUgPSBmcmFtZTsgfVxuICAgIH1cblxuICAgIHByaXZhdGUgYWR2YW5jZUZyYW1lKCkge1xuICAgICAgICB0aGlzLmFuaW1GcmFtZUlkeCA9ICh0aGlzLmFuaW1GcmFtZUlkeCArIDEpICUgUUJMT0NLX0FOSU1fRlJBTUVTLmxlbmd0aDtcbiAgICAgICAgdGhpcy5zZXRGcmFtZShRQkxPQ0tfQU5JTV9GUkFNRVNbdGhpcy5hbmltRnJhbWVJZHhdKTtcbiAgICB9XG5cbiAgICBvbkJlZ2luQ29udGFjdChjb250YWN0OiBjYy5QaHlzaWNzQ29udGFjdCwgc2VsZkNvbGxpZGVyOiBjYy5QaHlzaWNzQ29sbGlkZXIsIG90aGVyQ29sbGlkZXI6IGNjLlBoeXNpY3NDb2xsaWRlcikge1xuICAgICAgICBpZiAodGhpcy5kZWJ1Z0xvZ3MpIHtcbiAgICAgICAgICAgIGNjLmxvZyhgW1F1ZXN0aW9uQmxvY2tdIGNvbnRhY3Qgd2l0aD0ke290aGVyQ29sbGlkZXIubm9kZS5uYW1lfSB1c2VkPSR7dGhpcy51c2VkfWApO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHRoaXMudXNlZCkgcmV0dXJuO1xuXG4gICAgICAgIGNvbnN0IHBsYXllciA9IHRoaXMuZ2V0UGxheWVyRnJvbUNvbGxpZGVyKG90aGVyQ29sbGlkZXIpO1xuICAgICAgICBpZiAoIXBsYXllcikge1xuICAgICAgICAgICAgaWYgKHRoaXMuZGVidWdMb2dzKSB7XG4gICAgICAgICAgICAgICAgY2MubG9nKFwiW1F1ZXN0aW9uQmxvY2tdIGlnbm9yZWQ6IGNvbGxpZGVyIGlzIG5vdCBwbGF5ZXIgKG9yIHBhcmVudCBoYXMgbm8gUGxheWVyIGNvbXBvbmVudClcIik7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBub3JtYWwgPSBjb250YWN0LmdldFdvcmxkTWFuaWZvbGQoKS5ub3JtYWw7XG4gICAgICAgIGNvbnN0IGhpdEZyb21CZWxvdyA9IG5vcm1hbC55IDwgLTAuNDU7XG4gICAgICAgIGlmICh0aGlzLmRlYnVnTG9ncykge1xuICAgICAgICAgICAgY2MubG9nKGBbUXVlc3Rpb25CbG9ja10gbm9ybWFsPSgke25vcm1hbC54LnRvRml4ZWQoMil9LCAke25vcm1hbC55LnRvRml4ZWQoMil9KSBoaXRGcm9tQmVsb3c9JHtoaXRGcm9tQmVsb3d9YCk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKCFoaXRGcm9tQmVsb3cpIHtcbiAgICAgICAgICAgIGlmICh0aGlzLmRlYnVnTG9ncykge1xuICAgICAgICAgICAgICAgIGNjLmxvZyhcIltRdWVzdGlvbkJsb2NrXSBpZ25vcmVkOiBub3QgaGl0IGZyb20gYmVsb3dcIik7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICB0aGlzLnVzZWQgPSB0cnVlO1xuICAgICAgICB0aGlzLnVuc2NoZWR1bGUodGhpcy5hZHZhbmNlRnJhbWUpO1xuICAgICAgICBpZiAodGhpcy5hdGxhcykgeyB0aGlzLnNldEZyYW1lKFFCTE9DS19VU0VEX0ZSQU1FKTsgfVxuICAgICAgICBpZiAodGhpcy5oaXRTb3VuZCkge1xuICAgICAgICAgICAgY2MuYXVkaW9FbmdpbmUucGxheUVmZmVjdCh0aGlzLmhpdFNvdW5kLCBmYWxzZSk7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgbWdyTm9kZSA9IGNjLmZpbmQoJ0NhbnZhcy9NYWluIENhbWVyYS9HYW1lTWdyJyk7XG4gICAgICAgIGNvbnN0IG1ncjogYW55ID0gbWdyTm9kZSAmJiBtZ3JOb2RlLmdldENvbXBvbmVudCgnR2FtZU1ncicpO1xuICAgICAgICBpZiAobWdyICYmIHR5cGVvZiBtZ3Iub25RdWVzdGlvbkJsb2NrVHJpZ2dlcmVkID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgICAgICBtZ3Iub25RdWVzdGlvbkJsb2NrVHJpZ2dlcmVkKCk7XG4gICAgICAgIH1cbiAgICAgICAgc2VsZkNvbGxpZGVyLmVuYWJsZWQgPSBmYWxzZTtcbiAgICAgICAgaWYgKHRoaXMuZGVidWdMb2dzKSB7XG4gICAgICAgICAgICBjYy5sb2coXCJbUXVlc3Rpb25CbG9ja10gdHJpZ2dlcmVkOiBzcGF3bmluZyByZXdhcmQgYW5kIGJyZWFraW5nIGJsb2NrXCIpO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuc3Bhd25SZXdhcmQoKTtcblxuICAgICAgICB0aGlzLm5vZGUucnVuQWN0aW9uKFxuICAgICAgICAgICAgY2Muc2VxdWVuY2UoXG4gICAgICAgICAgICAgICAgY2MubW92ZUJ5KDAuMDYsIGNjLnYyKDAsIHRoaXMuYnVtcEhlaWdodCkpLFxuICAgICAgICAgICAgICAgIGNjLm1vdmVCeSgwLjA4LCBjYy52MigwLCAtdGhpcy5idW1wSGVpZ2h0KSksXG4gICAgICAgICAgICAgICAgY2MuY2FsbEZ1bmMoKCkgPT4geyB0aGlzLm5vZGUuYWN0aXZlID0gZmFsc2U7IH0pLFxuICAgICAgICAgICAgKSxcbiAgICAgICAgKTtcbiAgICB9XG5cbiAgICBwdWJsaWMgcmVzZXRTdGF0ZSgpIHtcbiAgICAgICAgaWYgKCFjYy5pc1ZhbGlkKHRoaXMubm9kZSkpIHJldHVybjtcbiAgICAgICAgdGhpcy5ub2RlLnN0b3BBbGxBY3Rpb25zKCk7XG4gICAgICAgIHRoaXMudXNlZCA9IGZhbHNlO1xuICAgICAgICB0aGlzLm5vZGUuYWN0aXZlID0gdHJ1ZTtcbiAgICAgICAgY29uc3QgY29sID0gdGhpcy5nZXRDb21wb25lbnQoY2MuUGh5c2ljc0JveENvbGxpZGVyKTtcbiAgICAgICAgaWYgKGNvbCkgeyBjb2wuZW5hYmxlZCA9IHRydWU7IH1cbiAgICAgICAgdGhpcy5hbmltRnJhbWVJZHggPSAwO1xuICAgICAgICB0aGlzLnVuc2NoZWR1bGUodGhpcy5hZHZhbmNlRnJhbWUpO1xuICAgICAgICBpZiAodGhpcy5hdGxhcyAmJiB0aGlzLnNwcml0ZUNvbXApIHtcbiAgICAgICAgICAgIHRoaXMuc2V0RnJhbWUoUUJMT0NLX0FOSU1fRlJBTUVTWzBdKTtcbiAgICAgICAgICAgIHRoaXMuc2NoZWR1bGUodGhpcy5hZHZhbmNlRnJhbWUsIDAuMjUpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBzcGF3blJld2FyZCgpIHtcbiAgICAgICAgY29uc3Qgcm9sbFN0YXIgPSBNYXRoLnJhbmRvbSgpIDwgMC4zNTtcbiAgICAgICAgY29uc3Qgbm9kZSA9IG5ldyBjYy5Ob2RlKHJvbGxTdGFyID8gJ1N0YXInIDogJ011c2hyb29tJyk7XG4gICAgICAgIG5vZGUucGFyZW50ID0gdGhpcy5ub2RlLnBhcmVudDtcbiAgICAgICAgbm9kZS5zZXRQb3NpdGlvbih0aGlzLm5vZGUueCwgdGhpcy5ub2RlLnkgKyAyMCk7XG4gICAgICAgIG5vZGUud2lkdGggPSAxNjtcbiAgICAgICAgbm9kZS5oZWlnaHQgPSAxNjtcblxuICAgICAgICBjb25zdCByYiA9IG5vZGUuYWRkQ29tcG9uZW50KGNjLlJpZ2lkQm9keSk7XG4gICAgICAgIHJiLnR5cGUgPSBjYy5SaWdpZEJvZHlUeXBlLkR5bmFtaWM7XG4gICAgICAgIHJiLmdyYXZpdHlTY2FsZSA9IDE7XG4gICAgICAgIHJiLmZpeGVkUm90YXRpb24gPSB0cnVlO1xuICAgICAgICByYi5lbmFibGVkQ29udGFjdExpc3RlbmVyID0gdHJ1ZTtcblxuICAgICAgICBjb25zdCBjb2wgPSBub2RlLmFkZENvbXBvbmVudChjYy5QaHlzaWNzQm94Q29sbGlkZXIpO1xuICAgICAgICBjb2wuc2l6ZSA9IGNjLnNpemUoMTQsIDE0KTtcbiAgICAgICAgY29sLmFwcGx5KCk7XG5cbiAgICAgICAgbm9kZS5hZGRDb21wb25lbnQoY2MuU3ByaXRlKTtcbiAgICAgICAgaWYgKHJvbGxTdGFyKSB7XG4gICAgICAgICAgICBjb25zdCBzdGFyOiBhbnkgPSBub2RlLmFkZENvbXBvbmVudChTdGFyKTtcbiAgICAgICAgICAgIGlmIChzdGFyKSB7XG4gICAgICAgICAgICAgICAgc3Rhci5waWNrdXBTb3VuZCA9IHRoaXMuc3RhclNvdW5kO1xuICAgICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgY29uc3QgbXVzaHJvb206IGFueSA9IG5vZGUuYWRkQ29tcG9uZW50KE11c2hyb29tKTtcbiAgICAgICAgICAgIGlmIChtdXNocm9vbSkge1xuICAgICAgICAgICAgICAgIG11c2hyb29tLnBpY2t1cFNvdW5kID0gdGhpcy5tdXNocm9vbVNvdW5kO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgLy8gUG9wIHRoZSByZXdhcmQgdXB3YXJkIG9uIHNwYXduXG4gICAgICAgIHRoaXMuc2NoZWR1bGVPbmNlKCgpID0+IHtcbiAgICAgICAgICAgIGlmIChjYy5pc1ZhbGlkKG5vZGUpKSB7XG4gICAgICAgICAgICAgICAgY29uc3QgcmV3YXJkUmIgPSBub2RlLmdldENvbXBvbmVudChjYy5SaWdpZEJvZHkpO1xuICAgICAgICAgICAgICAgIGlmIChyZXdhcmRSYikgeyByZXdhcmRSYi5saW5lYXJWZWxvY2l0eSA9IGNjLnYyKDAsIDkwKTsgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9LCAwLjA1KTtcbiAgICB9XG5cbiAgICBwcml2YXRlIGdldFBsYXllckZyb21Db2xsaWRlcihjb2xsaWRlcjogY2MuUGh5c2ljc0NvbGxpZGVyKTogYW55IHtcbiAgICAgICAgY29uc3QgZGlyZWN0ID0gY29sbGlkZXIuZ2V0Q29tcG9uZW50KCdQbGF5ZXInKTtcbiAgICAgICAgaWYgKGRpcmVjdCkgeyByZXR1cm4gZGlyZWN0OyB9XG4gICAgICAgIGlmIChjb2xsaWRlci5ub2RlLnBhcmVudCkgeyByZXR1cm4gY29sbGlkZXIubm9kZS5wYXJlbnQuZ2V0Q29tcG9uZW50KCdQbGF5ZXInKTsgfVxuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG59XG4iXX0=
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
// @ts-nocheck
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
        _this.starTime = 0;
        _this.starFlashTimer = 0;
        _this.facingDir = 1;
        _this.visualScale = 1;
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
        _this.STAR_FLASH_COLORS = [
            new cc.Color(255, 255, 255, 255),
            new cc.Color(255, 244, 92, 255),
            new cc.Color(120, 255, 255, 255),
            new cc.Color(255, 140, 220, 255),
        ];
        return _this;
    }
    Player.prototype.start = function () {
        var _this = this;
        this.rb = this.getComponent(cc.RigidBody);
        this.spriteComp = this.getComponent(cc.Sprite);
        if (this.spriteComp) {
            this.spriteComp.sizeMode = cc.Sprite.SizeMode.RAW;
        }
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
        this.starTime = Math.max(0, this.starTime - dt);
        var isHit = this.raycastTestAtOffset(12) || this.raycastTestAtOffset(-12);
        this.fallDown = !isHit;
        var moveDir = (this.movingRight ? 1 : 0) - (this.movingLeft ? 1 : 0);
        if (moveDir !== 0) {
            this.facingDir = moveDir >= 0 ? 1 : -1;
        }
        this.node.scaleX = this.facingDir * this.visualScale;
        this.node.scaleY = this.visualScale;
        this.updateStarVisual(dt);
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
        // Do NOT clear movingLeft/movingRight/runHeld — they mirror physical
        // keyboard state. Clearing them while a key is held would leave Mario
        // frozen because no new keyDown event fires for an already-held key.
        this.poweredUp = false;
        this.starTime = 0;
        this.conveyorFactor = 1;
        this.refreshForm();
        this.invincibleTime = 1.2;
        this.jumpHeld = false;
        this.wantJump = false;
    };
    Player.prototype.playerDie = function () {
        cc.audioEngine.playEffect(this.dieSound, false);
    };
    Player.prototype.applyMushroomBuff = function () {
        if (this.debugCollisionLogs) {
            cc.log('[Player] applyMushroomBuff -> poweredUp=true, switching to mario_big');
        }
        this.poweredUp = true;
        this.refreshForm();
    };
    Player.prototype.grantStarPower = function (seconds) {
        this.starTime = Math.max(this.starTime, seconds);
        this.invincibleTime = Math.max(this.invincibleTime, seconds);
        this.refreshForm();
    };
    Player.prototype.applyTempSizeBuff = function (scale, duration) {
        if (this.debugCollisionLogs) {
            cc.log("[Player] applyTempSizeBuff scale=" + scale + " duration=" + duration);
        }
        this.node.scale = scale;
        this.unschedule(this.revertTempSize);
        this.scheduleOnce(this.revertTempSize, duration);
    };
    Player.prototype.revertTempSize = function () {
        this.node.scale = this.poweredUp ? 1 : 1;
        if (this.debugCollisionLogs) {
            cc.log('[Player] revertTempSize -> scale restored');
        }
    };
    Player.prototype.canBreakBrick = function () {
        return this.poweredUp || this.starTime > 0;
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
            this.refreshForm();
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
        var point = cc.v2(this.node.x, this.node.y);
        point.addSelf(cc.v2(offsetX, 2));
        point = this.node.parent.convertToWorldSpaceAR(point);
        return this.raycastTest(point, cc.v2(0, -6));
    };
    Player.prototype.raycastTest = function (start, direction) {
        var mgr = this.gameMgr.getComponent('GameMgr');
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
        var isBigForm = this.poweredUp || this.starTime > 0;
        var atlas = isBigForm ? this.marioBigAtlas : this.marioSmallAtlas;
        if (!atlas || !this.spriteComp)
            return;
        var idleFrame = isBigForm ? this.BIG_IDLE_FRAME : this.SMALL_IDLE_FRAME;
        var jumpFrame = isBigForm ? this.BIG_JUMP_FRAME : this.SMALL_JUMP_FRAME;
        var walkFrames = isBigForm ? this.BIG_WALK_FRAMES : this.SMALL_WALK_FRAMES;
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
    Player.prototype.refreshForm = function () {
        var isBigForm = this.poweredUp || this.starTime > 0;
        this.visualScale = isBigForm ? 1.45 : 1;
        this.node.scaleX = this.facingDir * this.visualScale;
        this.node.scaleY = this.visualScale;
        if (!this.spriteComp) {
            return;
        }
        if (isBigForm && this.marioBigAtlas) {
            this.spriteComp.spriteFrame = this.marioBigAtlas.getSpriteFrame(this.BIG_IDLE_FRAME);
        }
        else if (!isBigForm && this.marioSmallAtlas) {
            this.spriteComp.spriteFrame = this.marioSmallAtlas.getSpriteFrame(this.SMALL_IDLE_FRAME);
        }
    };
    Player.prototype.updateStarVisual = function (dt) {
        if (!this.spriteComp) {
            return;
        }
        if (this.starTime > 0) {
            this.starFlashTimer += dt;
            var idx = Math.floor(this.starFlashTimer / 0.08) % this.STAR_FLASH_COLORS.length;
            this.node.color = this.STAR_FLASH_COLORS[idx];
        }
        else {
            this.starFlashTimer = 0;
            this.node.color = cc.Color.WHITE;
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9TY3JpcHRzL1BsYXllci50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsY0FBYztBQUNSLElBQUEsS0FBd0IsRUFBRSxDQUFDLFVBQVUsRUFBbkMsT0FBTyxhQUFBLEVBQUUsUUFBUSxjQUFrQixDQUFDO0FBRzVDO0lBQW9DLDBCQUFZO0lBQWhEO1FBQUEscUVBeVlDO1FBdllHLHdCQUFrQixHQUFZLElBQUksQ0FBQztRQUduQyxpQkFBVyxHQUFXLEdBQUcsQ0FBQztRQUcxQixjQUFRLEdBQVcsR0FBRyxDQUFDO1FBR3ZCLGtCQUFZLEdBQVcsR0FBRyxDQUFDO1FBRzNCLHdCQUFrQixHQUFXLElBQUksQ0FBQztRQUdsQyxxQkFBZSxHQUFXLEdBQUcsQ0FBQztRQUc5Qix3QkFBa0IsR0FBVyxJQUFJLENBQUM7UUFHbEMsbUJBQWEsR0FBVyxHQUFHLENBQUM7UUFHNUIscUJBQWUsR0FBVyxJQUFJLENBQUM7UUFHL0IsY0FBUSxHQUFpQixJQUFJLENBQUM7UUFHOUIsZUFBUyxHQUFpQixJQUFJLENBQUM7UUFHL0IsYUFBTyxHQUFZLElBQUksQ0FBQztRQUd4QixlQUFTLEdBQW1CLElBQUksQ0FBQztRQUVqQyxjQUFRLEdBQVksS0FBSyxDQUFDO1FBRWxCLFFBQUUsR0FBaUIsSUFBSSxDQUFDO1FBQ3hCLG9CQUFjLEdBQVcsQ0FBQyxDQUFDO1FBQzNCLGdCQUFVLEdBQVksS0FBSyxDQUFDO1FBQzVCLGlCQUFXLEdBQVksS0FBSyxDQUFDO1FBQzdCLGFBQU8sR0FBWSxLQUFLLENBQUM7UUFDekIsY0FBUSxHQUFZLEtBQUssQ0FBQztRQUMxQixjQUFRLEdBQVksS0FBSyxDQUFDO1FBQzFCLG1CQUFhLEdBQVcsQ0FBQyxDQUFDO1FBQzFCLG9CQUFjLEdBQVcsQ0FBQyxDQUFDO1FBQzNCLGVBQVMsR0FBWSxLQUFLLENBQUM7UUFDM0IsY0FBUSxHQUFXLENBQUMsQ0FBQztRQUNyQixvQkFBYyxHQUFXLENBQUMsQ0FBQztRQUMzQixlQUFTLEdBQVcsQ0FBQyxDQUFDO1FBQ3RCLGlCQUFXLEdBQVcsQ0FBQyxDQUFDO1FBQ3hCLGVBQVMsR0FBWSxFQUFFLENBQUMsRUFBRSxDQUFDLENBQUMsR0FBRyxFQUFFLENBQUMsR0FBRyxDQUFDLENBQUM7UUFDdkMsVUFBSSxHQUFXLENBQUMsS0FBSyxDQUFDO1FBQ3RCLFVBQUksR0FBVyxLQUFLLENBQUM7UUFFckIsZ0JBQVUsR0FBYyxJQUFJLENBQUM7UUFDN0IscUJBQWUsR0FBbUIsSUFBSSxDQUFDO1FBQ3ZDLG1CQUFhLEdBQW1CLElBQUksQ0FBQztRQUNyQyxtQkFBYSxHQUFXLENBQUMsQ0FBQztRQUMxQixpQkFBVyxHQUFXLENBQUMsQ0FBQztRQUNmLHVCQUFpQixHQUFHLENBQUMsZUFBZSxFQUFFLGVBQWUsRUFBRSxnQkFBZ0IsQ0FBQyxDQUFDO1FBQ3pFLHNCQUFnQixHQUFHLGVBQWUsQ0FBQztRQUNuQyxzQkFBZ0IsR0FBRyxlQUFlLENBQUM7UUFDbkMscUJBQWUsR0FBRyxDQUFDLGNBQWMsRUFBRSxjQUFjLEVBQUUsY0FBYyxDQUFDLENBQUM7UUFDbkUsb0JBQWMsR0FBRyxhQUFhLENBQUM7UUFDL0Isb0JBQWMsR0FBRyxhQUFhLENBQUM7UUFDL0IsdUJBQWlCLEdBQUc7WUFDakMsSUFBSSxFQUFFLENBQUMsS0FBSyxDQUFDLEdBQUcsRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFLEdBQUcsQ0FBQztZQUNoQyxJQUFJLEVBQUUsQ0FBQyxLQUFLLENBQUMsR0FBRyxFQUFFLEdBQUcsRUFBRSxFQUFFLEVBQUUsR0FBRyxDQUFDO1lBQy9CLElBQUksRUFBRSxDQUFDLEtBQUssQ0FBQyxHQUFHLEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRSxHQUFHLENBQUM7WUFDaEMsSUFBSSxFQUFFLENBQUMsS0FBSyxDQUFDLEdBQUcsRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFLEdBQUcsQ0FBQztTQUNuQyxDQUFDOztJQTZUTixDQUFDO0lBM1RHLHNCQUFLLEdBQUw7UUFBQSxpQkFxQkM7UUFwQkcsSUFBSSxDQUFDLEVBQUUsR0FBRyxJQUFJLENBQUMsWUFBWSxDQUFDLEVBQUUsQ0FBQyxTQUFTLENBQUMsQ0FBQztRQUMxQyxJQUFJLENBQUMsVUFBVSxHQUFHLElBQUksQ0FBQyxZQUFZLENBQUMsRUFBRSxDQUFDLE1BQU0sQ0FBQyxDQUFDO1FBQy9DLElBQUksSUFBSSxDQUFDLFVBQVUsRUFBRTtZQUNqQixJQUFJLENBQUMsVUFBVSxDQUFDLFFBQVEsR0FBRyxFQUFFLENBQUMsTUFBTSxDQUFDLFFBQVEsQ0FBQyxHQUFHLENBQUM7U0FDckQ7UUFDRCxFQUFFLENBQUMsV0FBVyxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsV0FBVyxDQUFDLFNBQVMsQ0FBQyxRQUFRLEVBQUUsSUFBSSxDQUFDLFNBQVMsRUFBRSxJQUFJLENBQUMsQ0FBQztRQUMzRSxFQUFFLENBQUMsV0FBVyxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsV0FBVyxDQUFDLFNBQVMsQ0FBQyxNQUFNLEVBQUUsSUFBSSxDQUFDLE9BQU8sRUFBRSxJQUFJLENBQUMsQ0FBQztRQUV2RSxFQUFFLENBQUMsTUFBTSxDQUFDLE9BQU8sQ0FBQyxhQUFhLEVBQUUsRUFBRSxDQUFDLFdBQVcsRUFBRSxVQUFDLEdBQVUsRUFBRSxLQUFxQjtZQUMvRSxJQUFJLEdBQUcsSUFBSSxDQUFDLEtBQUssRUFBRTtnQkFBRSxFQUFFLENBQUMsSUFBSSxDQUFDLHlDQUF5QyxFQUFFLEdBQUcsQ0FBQyxDQUFDO2dCQUFDLE9BQU87YUFBRTtZQUN2RixLQUFJLENBQUMsZUFBZSxHQUFHLEtBQUssQ0FBQztZQUM3QixJQUFJLEtBQUksQ0FBQyxVQUFVLElBQUksQ0FBQyxLQUFJLENBQUMsU0FBUyxFQUFFO2dCQUNwQyxLQUFJLENBQUMsVUFBVSxDQUFDLFdBQVcsR0FBRyxLQUFLLENBQUMsY0FBYyxDQUFDLEtBQUksQ0FBQyxnQkFBZ0IsQ0FBQyxDQUFDO2FBQzdFO1FBQ0wsQ0FBQyxDQUFDLENBQUM7UUFFSCxFQUFFLENBQUMsTUFBTSxDQUFDLE9BQU8sQ0FBQyxXQUFXLEVBQUUsRUFBRSxDQUFDLFdBQVcsRUFBRSxVQUFDLEdBQVUsRUFBRSxLQUFxQjtZQUM3RSxJQUFJLEdBQUcsSUFBSSxDQUFDLEtBQUssRUFBRTtnQkFBRSxFQUFFLENBQUMsSUFBSSxDQUFDLHVDQUF1QyxFQUFFLEdBQUcsQ0FBQyxDQUFDO2dCQUFDLE9BQU87YUFBRTtZQUNyRixLQUFJLENBQUMsYUFBYSxHQUFHLEtBQUssQ0FBQztRQUMvQixDQUFDLENBQUMsQ0FBQztJQUNQLENBQUM7SUFFRCwwQkFBUyxHQUFUO1FBQ0ksRUFBRSxDQUFDLFdBQVcsQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLFdBQVcsQ0FBQyxTQUFTLENBQUMsUUFBUSxFQUFFLElBQUksQ0FBQyxTQUFTLEVBQUUsSUFBSSxDQUFDLENBQUM7UUFDNUUsRUFBRSxDQUFDLFdBQVcsQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLFdBQVcsQ0FBQyxTQUFTLENBQUMsTUFBTSxFQUFFLElBQUksQ0FBQyxPQUFPLEVBQUUsSUFBSSxDQUFDLENBQUM7SUFDNUUsQ0FBQztJQUVELHVCQUFNLEdBQU4sVUFBTyxFQUFVO1FBQ2IsSUFBSSxDQUFDLGNBQWMsR0FBRyxJQUFJLENBQUMsR0FBRyxDQUFDLENBQUMsRUFBRSxJQUFJLENBQUMsY0FBYyxHQUFHLEVBQUUsQ0FBQyxDQUFDO1FBQzVELElBQUksQ0FBQyxRQUFRLEdBQUcsSUFBSSxDQUFDLEdBQUcsQ0FBQyxDQUFDLEVBQUUsSUFBSSxDQUFDLFFBQVEsR0FBRyxFQUFFLENBQUMsQ0FBQztRQUVoRCxJQUFNLEtBQUssR0FBRyxJQUFJLENBQUMsbUJBQW1CLENBQUMsRUFBRSxDQUFDLElBQUksSUFBSSxDQUFDLG1CQUFtQixDQUFDLENBQUMsRUFBRSxDQUFDLENBQUM7UUFDNUUsSUFBSSxDQUFDLFFBQVEsR0FBRyxDQUFDLEtBQUssQ0FBQztRQUV2QixJQUFNLE9BQU8sR0FBRyxDQUFDLElBQUksQ0FBQyxXQUFXLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLEdBQUcsQ0FBQyxJQUFJLENBQUMsVUFBVSxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDO1FBQ3ZFLElBQUksT0FBTyxLQUFLLENBQUMsRUFBRTtZQUNmLElBQUksQ0FBQyxTQUFTLEdBQUcsT0FBTyxJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQztTQUMxQztRQUNELElBQUksQ0FBQyxJQUFJLENBQUMsTUFBTSxHQUFHLElBQUksQ0FBQyxTQUFTLEdBQUcsSUFBSSxDQUFDLFdBQVcsQ0FBQztRQUNyRCxJQUFJLENBQUMsSUFBSSxDQUFDLE1BQU0sR0FBRyxJQUFJLENBQUMsV0FBVyxDQUFDO1FBQ3BDLElBQUksQ0FBQyxnQkFBZ0IsQ0FBQyxFQUFFLENBQUMsQ0FBQztRQUUxQixJQUFJLEVBQUUsR0FBRyxJQUFJLENBQUMsRUFBRSxDQUFDLGNBQWMsQ0FBQyxDQUFDLENBQUM7UUFDbEMsSUFBTSxXQUFXLEdBQUcsQ0FBQyxJQUFJLENBQUMsT0FBTyxDQUFDLENBQUMsQ0FBQyxJQUFJLENBQUMsUUFBUSxDQUFDLENBQUMsQ0FBQyxJQUFJLENBQUMsV0FBVyxDQUFDLEdBQUcsT0FBTyxDQUFDO1FBQ2hGLElBQU0sS0FBSyxHQUFHLElBQUksQ0FBQyxRQUFRLENBQUMsQ0FBQyxDQUFDLElBQUksQ0FBQyxlQUFlLENBQUMsQ0FBQyxDQUFDLElBQUksQ0FBQyxrQkFBa0IsQ0FBQztRQUU3RSxJQUFJLE9BQU8sS0FBSyxDQUFDLEVBQUU7WUFDZixFQUFFLEdBQUcsSUFBSSxDQUFDLFVBQVUsQ0FBQyxFQUFFLEVBQUUsV0FBVyxFQUFFLEtBQUssR0FBRyxFQUFFLENBQUMsQ0FBQztTQUNyRDthQUFNLElBQUksQ0FBQyxJQUFJLENBQUMsUUFBUSxFQUFFO1lBQ3ZCLEVBQUUsR0FBRyxJQUFJLENBQUMsVUFBVSxDQUFDLEVBQUUsRUFBRSxDQUFDLEVBQUUsSUFBSSxDQUFDLGtCQUFrQixHQUFHLEVBQUUsQ0FBQyxDQUFDO1NBQzdEO1FBRUQsSUFBSSxDQUFDLElBQUksQ0FBQyxRQUFRLEVBQUU7WUFDaEIsRUFBRSxJQUFJLElBQUksQ0FBQyxjQUFjLENBQUM7U0FDN0I7UUFFRCxJQUFJLENBQUMsRUFBRSxDQUFDLGNBQWMsR0FBRyxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsRUFBRSxJQUFJLENBQUMsRUFBRSxDQUFDLGNBQWMsQ0FBQyxDQUFDLENBQUMsQ0FBQztRQUU3RCxJQUFJLElBQUksQ0FBQyxRQUFRLElBQUksQ0FBQyxJQUFJLENBQUMsUUFBUSxFQUFFO1lBQ2pDLElBQUksQ0FBQyxFQUFFLENBQUMsY0FBYyxHQUFHLEVBQUUsQ0FBQyxFQUFFLENBQUMsSUFBSSxDQUFDLEVBQUUsQ0FBQyxjQUFjLENBQUMsQ0FBQyxFQUFFLElBQUksQ0FBQyxZQUFZLENBQUMsQ0FBQztZQUM1RSxJQUFJLENBQUMsYUFBYSxHQUFHLENBQUMsQ0FBQztZQUN2QixJQUFJLElBQUksQ0FBQyxTQUFTLEVBQUU7Z0JBQ2hCLEVBQUUsQ0FBQyxXQUFXLENBQUMsVUFBVSxDQUFDLElBQUksQ0FBQyxTQUFTLEVBQUUsS0FBSyxDQUFDLENBQUM7YUFDcEQ7U0FDSjtRQUVELElBQUksSUFBSSxDQUFDLFFBQVEsSUFBSSxJQUFJLENBQUMsRUFBRSxDQUFDLGNBQWMsQ0FBQyxDQUFDLEdBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQyxhQUFhLEdBQUcsSUFBSSxDQUFDLGVBQWUsRUFBRTtZQUM1RixJQUFJLENBQUMsYUFBYSxJQUFJLEVBQUUsQ0FBQztZQUN6QixJQUFJLENBQUMsRUFBRSxDQUFDLGNBQWMsR0FBRyxFQUFFLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQyxFQUFFLENBQUMsY0FBYyxDQUFDLENBQUMsRUFBRSxJQUFJLENBQUMsRUFBRSxDQUFDLGNBQWMsQ0FBQyxDQUFDLEdBQUcsSUFBSSxDQUFDLGFBQWEsR0FBRyxFQUFFLENBQUMsQ0FBQztTQUNoSDtRQUVELElBQUksQ0FBQyxRQUFRLEdBQUcsS0FBSyxDQUFDO1FBRXRCLElBQUksSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFDLEdBQUcsSUFBSSxDQUFDLElBQUksRUFBRTtZQUN6QixJQUFJLENBQUMsSUFBSSxDQUFDLENBQUMsR0FBRyxJQUFJLENBQUMsSUFBSSxDQUFDO1lBQ3hCLElBQUksQ0FBQyxFQUFFLENBQUMsY0FBYyxHQUFHLEVBQUUsQ0FBQyxFQUFFLENBQUMsSUFBSSxDQUFDLEdBQUcsQ0FBQyxDQUFDLEVBQUUsSUFBSSxDQUFDLEVBQUUsQ0FBQyxjQUFjLENBQUMsQ0FBQyxDQUFDLEVBQUUsSUFBSSxDQUFDLEVBQUUsQ0FBQyxjQUFjLENBQUMsQ0FBQyxDQUFDLENBQUM7U0FDbkc7UUFFRCxJQUFJLElBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQyxHQUFHLElBQUksQ0FBQyxJQUFJLEVBQUU7WUFDekIsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFDLEdBQUcsSUFBSSxDQUFDLElBQUksQ0FBQztZQUN4QixJQUFJLENBQUMsRUFBRSxDQUFDLGNBQWMsR0FBRyxFQUFFLENBQUMsRUFBRSxDQUFDLENBQUMsRUFBRSxJQUFJLENBQUMsRUFBRSxDQUFDLGNBQWMsQ0FBQyxDQUFDLENBQUMsQ0FBQztTQUMvRDtRQUVELElBQUksQ0FBQyxlQUFlLENBQUMsRUFBRSxDQUFDLENBQUM7SUFDN0IsQ0FBQztJQUVELGtDQUFpQixHQUFqQixVQUFrQixNQUFjO1FBQzVCLElBQUksQ0FBQyxjQUFjLEdBQUcsTUFBTSxDQUFDO0lBQ2pDLENBQUM7SUFFRCxrQ0FBaUIsR0FBakIsVUFBa0IsR0FBWTtRQUMxQixJQUFJLENBQUMsU0FBUyxHQUFHLEdBQUcsQ0FBQztJQUN6QixDQUFDO0lBRUQsb0NBQW1CLEdBQW5CLFVBQW9CLElBQVksRUFBRSxJQUFZO1FBQzFDLElBQUksQ0FBQyxJQUFJLEdBQUcsSUFBSSxDQUFDO1FBQ2pCLElBQUksQ0FBQyxJQUFJLEdBQUcsSUFBSSxDQUFDO0lBQ3JCLENBQUM7SUFFRCx1QkFBTSxHQUFOO1FBQ0ksSUFBSSxDQUFDLElBQUksQ0FBQyxRQUFRLEdBQUcsSUFBSSxDQUFDLFNBQVMsQ0FBQztRQUNwQyxJQUFJLENBQUMsRUFBRSxDQUFDLGNBQWMsR0FBRyxFQUFFLENBQUMsRUFBRSxFQUFFLENBQUM7UUFDakMscUVBQXFFO1FBQ3JFLHNFQUFzRTtRQUN0RSxxRUFBcUU7UUFDckUsSUFBSSxDQUFDLFNBQVMsR0FBRyxLQUFLLENBQUM7UUFDdkIsSUFBSSxDQUFDLFFBQVEsR0FBRyxDQUFDLENBQUM7UUFDbEIsSUFBSSxDQUFDLGNBQWMsR0FBRyxDQUFDLENBQUM7UUFDeEIsSUFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDO1FBQ25CLElBQUksQ0FBQyxjQUFjLEdBQUcsR0FBRyxDQUFDO1FBQzFCLElBQUksQ0FBQyxRQUFRLEdBQUcsS0FBSyxDQUFDO1FBQ3RCLElBQUksQ0FBQyxRQUFRLEdBQUcsS0FBSyxDQUFDO0lBQzFCLENBQUM7SUFFRCwwQkFBUyxHQUFUO1FBQ0ksRUFBRSxDQUFDLFdBQVcsQ0FBQyxVQUFVLENBQUMsSUFBSSxDQUFDLFFBQVEsRUFBRSxLQUFLLENBQUMsQ0FBQztJQUNwRCxDQUFDO0lBRUQsa0NBQWlCLEdBQWpCO1FBQ0ksSUFBSSxJQUFJLENBQUMsa0JBQWtCLEVBQUU7WUFDekIsRUFBRSxDQUFDLEdBQUcsQ0FBQyxzRUFBc0UsQ0FBQyxDQUFDO1NBQ2xGO1FBQ0QsSUFBSSxDQUFDLFNBQVMsR0FBRyxJQUFJLENBQUM7UUFDdEIsSUFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDO0lBQ3ZCLENBQUM7SUFFRCwrQkFBYyxHQUFkLFVBQWUsT0FBZTtRQUMxQixJQUFJLENBQUMsUUFBUSxHQUFHLElBQUksQ0FBQyxHQUFHLENBQUMsSUFBSSxDQUFDLFFBQVEsRUFBRSxPQUFPLENBQUMsQ0FBQztRQUNqRCxJQUFJLENBQUMsY0FBYyxHQUFHLElBQUksQ0FBQyxHQUFHLENBQUMsSUFBSSxDQUFDLGNBQWMsRUFBRSxPQUFPLENBQUMsQ0FBQztRQUM3RCxJQUFJLENBQUMsV0FBVyxFQUFFLENBQUM7SUFDdkIsQ0FBQztJQUVELGtDQUFpQixHQUFqQixVQUFrQixLQUFhLEVBQUUsUUFBZ0I7UUFDN0MsSUFBSSxJQUFJLENBQUMsa0JBQWtCLEVBQUU7WUFDekIsRUFBRSxDQUFDLEdBQUcsQ0FBQyxzQ0FBb0MsS0FBSyxrQkFBYSxRQUFVLENBQUMsQ0FBQztTQUM1RTtRQUNELElBQUksQ0FBQyxJQUFJLENBQUMsS0FBSyxHQUFHLEtBQUssQ0FBQztRQUN4QixJQUFJLENBQUMsVUFBVSxDQUFDLElBQUksQ0FBQyxjQUFjLENBQUMsQ0FBQztRQUNyQyxJQUFJLENBQUMsWUFBWSxDQUFDLElBQUksQ0FBQyxjQUFjLEVBQUUsUUFBUSxDQUFDLENBQUM7SUFDckQsQ0FBQztJQUVPLCtCQUFjLEdBQXRCO1FBQ0ksSUFBSSxDQUFDLElBQUksQ0FBQyxLQUFLLEdBQUcsSUFBSSxDQUFDLFNBQVMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUM7UUFDekMsSUFBSSxJQUFJLENBQUMsa0JBQWtCLEVBQUU7WUFDekIsRUFBRSxDQUFDLEdBQUcsQ0FBQywyQ0FBMkMsQ0FBQyxDQUFDO1NBQ3ZEO0lBQ0wsQ0FBQztJQUVELDhCQUFhLEdBQWI7UUFDSSxPQUFPLElBQUksQ0FBQyxTQUFTLElBQUksSUFBSSxDQUFDLFFBQVEsR0FBRyxDQUFDLENBQUM7SUFDL0MsQ0FBQztJQUVELHdCQUFPLEdBQVA7UUFDSSxJQUFJLElBQUksQ0FBQyxrQkFBa0IsRUFBRTtZQUN6QixFQUFFLENBQUMsR0FBRyxDQUFDLDRDQUEwQyxJQUFJLENBQUMsY0FBYyxDQUFDLE9BQU8sQ0FBQyxDQUFDLENBQUMsbUJBQWMsSUFBSSxDQUFDLFNBQVcsQ0FBQyxDQUFDO1NBQ2xIO1FBRUQsSUFBSSxJQUFJLENBQUMsY0FBYyxHQUFHLENBQUMsRUFBRTtZQUN6QixJQUFJLElBQUksQ0FBQyxrQkFBa0IsRUFBRTtnQkFDekIsRUFBRSxDQUFDLEdBQUcsQ0FBQyxzQ0FBc0MsQ0FBQyxDQUFDO2FBQ2xEO1lBQ0QsT0FBTyxLQUFLLENBQUM7U0FDaEI7UUFFRCxJQUFJLElBQUksQ0FBQyxTQUFTLEVBQUU7WUFDaEIsSUFBSSxDQUFDLFNBQVMsR0FBRyxLQUFLLENBQUM7WUFDdkIsSUFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDO1lBQ25CLElBQUksQ0FBQyxjQUFjLEdBQUcsQ0FBQyxDQUFDO1lBQ3hCLElBQUksSUFBSSxDQUFDLFVBQVUsSUFBSSxJQUFJLENBQUMsZUFBZSxFQUFFO2dCQUN6QyxJQUFJLENBQUMsVUFBVSxDQUFDLFdBQVcsR0FBRyxJQUFJLENBQUMsZUFBZSxDQUFDLGNBQWMsQ0FBQyxJQUFJLENBQUMsZ0JBQWdCLENBQUMsQ0FBQzthQUM1RjtZQUNELElBQUksSUFBSSxDQUFDLGtCQUFrQixFQUFFO2dCQUN6QixFQUFFLENBQUMsR0FBRyxDQUFDLG9FQUFvRSxDQUFDLENBQUM7YUFDaEY7WUFDRCxPQUFPLEtBQUssQ0FBQztTQUNoQjtRQUVELElBQUksQ0FBQyxjQUFjLEdBQUcsR0FBRyxDQUFDO1FBQzFCLElBQUksSUFBSSxDQUFDLGtCQUFrQixFQUFFO1lBQ3pCLEVBQUUsQ0FBQyxHQUFHLENBQUMsNENBQTRDLENBQUMsQ0FBQztTQUN4RDtRQUNELE9BQU8sSUFBSSxDQUFDO0lBQ2hCLENBQUM7SUFFRCxnQ0FBZSxHQUFmLFVBQWdCLE9BQWU7UUFDM0IsSUFBSSxDQUFDLGNBQWMsR0FBRyxJQUFJLENBQUMsR0FBRyxDQUFDLElBQUksQ0FBQyxjQUFjLEVBQUUsT0FBTyxDQUFDLENBQUM7SUFDakUsQ0FBQztJQUVELCtCQUFjLEdBQWQsVUFBZSxPQUEwQixFQUFFLFlBQWdDLEVBQUUsYUFBaUM7UUFDMUcsSUFBSSxDQUFDLElBQUksQ0FBQyxrQkFBa0IsRUFBRTtZQUMxQixPQUFPO1NBQ1Y7UUFFRCxJQUFNLFFBQVEsR0FBRyxPQUFPLENBQUMsZ0JBQWdCLEVBQUUsQ0FBQztRQUM1QyxJQUFNLE1BQU0sR0FBRyxRQUFRLENBQUMsQ0FBQyxDQUFDLFFBQVEsQ0FBQyxNQUFNLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxFQUFFLEVBQUUsQ0FBQztRQUNwRCxFQUFFLENBQUMsR0FBRyxDQUNGLGtDQUFnQyxZQUFZLENBQUMsSUFBSSxDQUFDLElBQUksZUFBVSxhQUFhLENBQUMsSUFBSSxDQUFDLElBQUksaUJBQVksTUFBTSxDQUFDLENBQUMsQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDLFVBQUssTUFBTSxDQUFDLENBQUMsQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDLGVBQVUsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUMsT0FBTyxDQUFDLENBQUMsQ0FBQyxVQUFLLElBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLE9BQU8sQ0FBQyxDQUFDLENBQUMsZUFBVSxJQUFJLENBQUMsRUFBRSxDQUFDLGNBQWMsQ0FBQyxDQUFDLENBQUMsT0FBTyxDQUFDLENBQUMsQ0FBQyxVQUFLLElBQUksQ0FBQyxFQUFFLENBQUMsY0FBYyxDQUFDLENBQUMsQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDLE1BQUcsQ0FDcFMsQ0FBQztJQUNOLENBQUM7SUFFTyxvQ0FBbUIsR0FBM0IsVUFBNEIsT0FBZTtRQUN2QyxJQUFJLEtBQUssR0FBRyxFQUFFLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQyxFQUFFLElBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUM7UUFDNUMsS0FBSyxDQUFDLE9BQU8sQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLE9BQU8sRUFBRSxDQUFDLENBQUMsQ0FBQyxDQUFDO1FBQ2pDLEtBQUssR0FBRyxJQUFJLENBQUMsSUFBSSxDQUFDLE1BQU0sQ0FBQyxxQkFBcUIsQ0FBQyxLQUFLLENBQUMsQ0FBQztRQUN0RCxPQUFPLElBQUksQ0FBQyxXQUFXLENBQUMsS0FBSyxFQUFFLEVBQUUsQ0FBQyxFQUFFLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQztJQUNqRCxDQUFDO0lBRU8sNEJBQVcsR0FBbkIsVUFBb0IsS0FBYyxFQUFFLFNBQWtCO1FBQ2xELElBQU0sR0FBRyxHQUFRLElBQUksQ0FBQyxPQUFPLENBQUMsWUFBWSxDQUFDLFNBQVMsQ0FBQyxDQUFDO1FBQ3RELElBQU0sTUFBTSxHQUFHLEdBQUcsQ0FBQyxhQUFhLENBQUMsT0FBTyxDQUFDLEtBQUssRUFBRSxLQUFLLENBQUMsR0FBRyxDQUFDLFNBQVMsQ0FBQyxFQUFFLEVBQUUsQ0FBQyxXQUFXLENBQUMsVUFBVSxDQUFDLENBQUM7UUFDakcsS0FBSyxJQUFJLENBQUMsR0FBRyxDQUFDLEVBQUUsQ0FBQyxHQUFHLE1BQU0sQ0FBQyxNQUFNLEVBQUUsQ0FBQyxFQUFFLEVBQUU7WUFDcEMsSUFBSSxNQUFNLENBQUMsQ0FBQyxDQUFDLENBQUMsUUFBUSxDQUFDLElBQUksS0FBSyxJQUFJLENBQUMsSUFBSSxFQUFFO2dCQUN2QyxPQUFPLElBQUksQ0FBQzthQUNmO1NBQ0o7UUFDRCxPQUFPLEtBQUssQ0FBQztJQUNqQixDQUFDO0lBRU8sMkJBQVUsR0FBbEIsVUFBbUIsT0FBZSxFQUFFLE1BQWMsRUFBRSxRQUFnQjtRQUNoRSxJQUFJLElBQUksQ0FBQyxHQUFHLENBQUMsTUFBTSxHQUFHLE9BQU8sQ0FBQyxJQUFJLFFBQVEsRUFBRTtZQUN4QyxPQUFPLE1BQU0sQ0FBQztTQUNqQjtRQUNELE9BQU8sT0FBTyxHQUFHLElBQUksQ0FBQyxJQUFJLENBQUMsTUFBTSxHQUFHLE9BQU8sQ0FBQyxHQUFHLFFBQVEsQ0FBQztJQUM1RCxDQUFDO0lBRU8sMEJBQVMsR0FBakIsVUFBa0IsS0FBNkI7UUFDM0MsSUFBSSxLQUFLLENBQUMsT0FBTyxLQUFLLEVBQUUsQ0FBQyxLQUFLLENBQUMsR0FBRyxDQUFDLENBQUMsSUFBSSxLQUFLLENBQUMsT0FBTyxLQUFLLEVBQUUsQ0FBQyxLQUFLLENBQUMsR0FBRyxDQUFDLElBQUksRUFBRTtZQUN6RSxJQUFJLENBQUMsVUFBVSxHQUFHLElBQUksQ0FBQztTQUMxQjthQUFNLElBQUksS0FBSyxDQUFDLE9BQU8sS0FBSyxFQUFFLENBQUMsS0FBSyxDQUFDLEdBQUcsQ0FBQyxDQUFDLElBQUksS0FBSyxDQUFDLE9BQU8sS0FBSyxFQUFFLENBQUMsS0FBSyxDQUFDLEdBQUcsQ0FBQyxLQUFLLEVBQUU7WUFDakYsSUFBSSxDQUFDLFdBQVcsR0FBRyxJQUFJLENBQUM7U0FDM0I7YUFBTSxJQUFJLEtBQUssQ0FBQyxPQUFPLEtBQUssRUFBRSxDQUFDLEtBQUssQ0FBQyxHQUFHLENBQUMsS0FBSyxFQUFFO1lBQzdDLElBQUksQ0FBQyxPQUFPLEdBQUcsSUFBSSxDQUFDO1NBQ3ZCO2FBQU0sSUFBSSxLQUFLLENBQUMsT0FBTyxLQUFLLEVBQUUsQ0FBQyxLQUFLLENBQUMsR0FBRyxDQUFDLENBQUMsSUFBSSxLQUFLLENBQUMsT0FBTyxLQUFLLEVBQUUsQ0FBQyxLQUFLLENBQUMsR0FBRyxDQUFDLEVBQUUsSUFBSSxLQUFLLENBQUMsT0FBTyxLQUFLLEVBQUUsQ0FBQyxLQUFLLENBQUMsR0FBRyxDQUFDLEtBQUssRUFBRTtZQUN0SCxJQUFJLENBQUMsUUFBUSxHQUFHLElBQUksQ0FBQztZQUNyQixJQUFJLENBQUMsUUFBUSxHQUFHLElBQUksQ0FBQztTQUN4QjtJQUNMLENBQUM7SUFFTyx3QkFBTyxHQUFmLFVBQWdCLEtBQTZCO1FBQ3pDLElBQUksS0FBSyxDQUFDLE9BQU8sS0FBSyxFQUFFLENBQUMsS0FBSyxDQUFDLEdBQUcsQ0FBQyxDQUFDLElBQUksS0FBSyxDQUFDLE9BQU8sS0FBSyxFQUFFLENBQUMsS0FBSyxDQUFDLEdBQUcsQ0FBQyxJQUFJLEVBQUU7WUFDekUsSUFBSSxDQUFDLFVBQVUsR0FBRyxLQUFLLENBQUM7U0FDM0I7YUFBTSxJQUFJLEtBQUssQ0FBQyxPQUFPLEtBQUssRUFBRSxDQUFDLEtBQUssQ0FBQyxHQUFHLENBQUMsQ0FBQyxJQUFJLEtBQUssQ0FBQyxPQUFPLEtBQUssRUFBRSxDQUFDLEtBQUssQ0FBQyxHQUFHLENBQUMsS0FBSyxFQUFFO1lBQ2pGLElBQUksQ0FBQyxXQUFXLEdBQUcsS0FBSyxDQUFDO1NBQzVCO2FBQU0sSUFBSSxLQUFLLENBQUMsT0FBTyxLQUFLLEVBQUUsQ0FBQyxLQUFLLENBQUMsR0FBRyxDQUFDLEtBQUssRUFBRTtZQUM3QyxJQUFJLENBQUMsT0FBTyxHQUFHLEtBQUssQ0FBQztTQUN4QjthQUFNLElBQUksS0FBSyxDQUFDLE9BQU8sS0FBSyxFQUFFLENBQUMsS0FBSyxDQUFDLEdBQUcsQ0FBQyxDQUFDLElBQUksS0FBSyxDQUFDLE9BQU8sS0FBSyxFQUFFLENBQUMsS0FBSyxDQUFDLEdBQUcsQ0FBQyxFQUFFLElBQUksS0FBSyxDQUFDLE9BQU8sS0FBSyxFQUFFLENBQUMsS0FBSyxDQUFDLEdBQUcsQ0FBQyxLQUFLLEVBQUU7WUFDdEgsSUFBSSxDQUFDLFFBQVEsR0FBRyxLQUFLLENBQUM7U0FDekI7SUFDTCxDQUFDO0lBRU8sZ0NBQWUsR0FBdkIsVUFBd0IsRUFBVTtRQUM5QixJQUFNLFNBQVMsR0FBRyxJQUFJLENBQUMsU0FBUyxJQUFJLElBQUksQ0FBQyxRQUFRLEdBQUcsQ0FBQyxDQUFDO1FBQ3RELElBQU0sS0FBSyxHQUFHLFNBQVMsQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLGFBQWEsQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLGVBQWUsQ0FBQztRQUNwRSxJQUFJLENBQUMsS0FBSyxJQUFJLENBQUMsSUFBSSxDQUFDLFVBQVU7WUFBRSxPQUFPO1FBRXZDLElBQU0sU0FBUyxHQUFHLFNBQVMsQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLGNBQWMsQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLGdCQUFnQixDQUFDO1FBQzFFLElBQU0sU0FBUyxHQUFHLFNBQVMsQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLGNBQWMsQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLGdCQUFnQixDQUFDO1FBQzFFLElBQU0sVUFBVSxHQUFHLFNBQVMsQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLGVBQWUsQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLGlCQUFpQixDQUFDO1FBRTdFLElBQU0sVUFBVSxHQUFHLElBQUksQ0FBQyxJQUFJLENBQUMsY0FBYyxDQUFDLFFBQVEsQ0FBQyxDQUFDO1FBQ3RELElBQUksVUFBVTtZQUFFLFVBQVUsQ0FBQyxNQUFNLEdBQUcsS0FBSyxDQUFDO1FBRTFDLElBQUksSUFBSSxDQUFDLFFBQVEsRUFBRTtZQUNmLElBQU0sQ0FBQyxHQUFHLEtBQUssQ0FBQyxjQUFjLENBQUMsU0FBUyxDQUFDLENBQUM7WUFDMUMsSUFBSSxDQUFDO2dCQUFFLElBQUksQ0FBQyxVQUFVLENBQUMsV0FBVyxHQUFHLENBQUMsQ0FBQztZQUN2QyxPQUFPO1NBQ1Y7UUFFRCxJQUFJLElBQUksQ0FBQyxHQUFHLENBQUMsSUFBSSxDQUFDLEVBQUUsQ0FBQyxjQUFjLENBQUMsQ0FBQyxDQUFDLEdBQUcsQ0FBQyxFQUFFO1lBQ3hDLElBQUksQ0FBQyxXQUFXLEdBQUcsQ0FBQyxDQUFDO1lBQ3JCLElBQUksQ0FBQyxhQUFhLEdBQUcsQ0FBQyxDQUFDO1lBQ3ZCLElBQU0sQ0FBQyxHQUFHLEtBQUssQ0FBQyxjQUFjLENBQUMsU0FBUyxDQUFDLENBQUM7WUFDMUMsSUFBSSxDQUFDO2dCQUFFLElBQUksQ0FBQyxVQUFVLENBQUMsV0FBVyxHQUFHLENBQUMsQ0FBQztZQUN2QyxPQUFPO1NBQ1Y7UUFFRCxvQkFBb0I7UUFDcEIsSUFBSSxDQUFDLGFBQWEsSUFBSSxFQUFFLENBQUM7UUFDekIsSUFBSSxJQUFJLENBQUMsYUFBYSxJQUFJLEdBQUcsRUFBRTtZQUMzQixJQUFJLENBQUMsYUFBYSxHQUFHLENBQUMsQ0FBQztZQUN2QixJQUFJLENBQUMsV0FBVyxHQUFHLENBQUMsSUFBSSxDQUFDLFdBQVcsR0FBRyxDQUFDLENBQUMsR0FBRyxVQUFVLENBQUMsTUFBTSxDQUFDO1lBQzlELElBQU0sQ0FBQyxHQUFHLEtBQUssQ0FBQyxjQUFjLENBQUMsVUFBVSxDQUFDLElBQUksQ0FBQyxXQUFXLENBQUMsQ0FBQyxDQUFDO1lBQzdELElBQUksQ0FBQztnQkFBRSxJQUFJLENBQUMsVUFBVSxDQUFDLFdBQVcsR0FBRyxDQUFDLENBQUM7U0FDMUM7SUFDTCxDQUFDO0lBRU8sNEJBQVcsR0FBbkI7UUFDSSxJQUFNLFNBQVMsR0FBRyxJQUFJLENBQUMsU0FBUyxJQUFJLElBQUksQ0FBQyxRQUFRLEdBQUcsQ0FBQyxDQUFDO1FBQ3RELElBQUksQ0FBQyxXQUFXLEdBQUcsU0FBUyxDQUFDLENBQUMsQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQztRQUN4QyxJQUFJLENBQUMsSUFBSSxDQUFDLE1BQU0sR0FBRyxJQUFJLENBQUMsU0FBUyxHQUFHLElBQUksQ0FBQyxXQUFXLENBQUM7UUFDckQsSUFBSSxDQUFDLElBQUksQ0FBQyxNQUFNLEdBQUcsSUFBSSxDQUFDLFdBQVcsQ0FBQztRQUNwQyxJQUFJLENBQUMsSUFBSSxDQUFDLFVBQVUsRUFBRTtZQUNsQixPQUFPO1NBQ1Y7UUFDRCxJQUFJLFNBQVMsSUFBSSxJQUFJLENBQUMsYUFBYSxFQUFFO1lBQ2pDLElBQUksQ0FBQyxVQUFVLENBQUMsV0FBVyxHQUFHLElBQUksQ0FBQyxhQUFhLENBQUMsY0FBYyxDQUFDLElBQUksQ0FBQyxjQUFjLENBQUMsQ0FBQztTQUN4RjthQUFNLElBQUksQ0FBQyxTQUFTLElBQUksSUFBSSxDQUFDLGVBQWUsRUFBRTtZQUMzQyxJQUFJLENBQUMsVUFBVSxDQUFDLFdBQVcsR0FBRyxJQUFJLENBQUMsZUFBZSxDQUFDLGNBQWMsQ0FBQyxJQUFJLENBQUMsZ0JBQWdCLENBQUMsQ0FBQztTQUM1RjtJQUNMLENBQUM7SUFFTyxpQ0FBZ0IsR0FBeEIsVUFBeUIsRUFBVTtRQUMvQixJQUFJLENBQUMsSUFBSSxDQUFDLFVBQVUsRUFBRTtZQUNsQixPQUFPO1NBQ1Y7UUFDRCxJQUFJLElBQUksQ0FBQyxRQUFRLEdBQUcsQ0FBQyxFQUFFO1lBQ25CLElBQUksQ0FBQyxjQUFjLElBQUksRUFBRSxDQUFDO1lBQzFCLElBQU0sR0FBRyxHQUFHLElBQUksQ0FBQyxLQUFLLENBQUMsSUFBSSxDQUFDLGNBQWMsR0FBRyxJQUFJLENBQUMsR0FBRyxJQUFJLENBQUMsaUJBQWlCLENBQUMsTUFBTSxDQUFDO1lBQ25GLElBQUksQ0FBQyxJQUFJLENBQUMsS0FBSyxHQUFHLElBQUksQ0FBQyxpQkFBaUIsQ0FBQyxHQUFHLENBQUMsQ0FBQztTQUNqRDthQUFNO1lBQ0gsSUFBSSxDQUFDLGNBQWMsR0FBRyxDQUFDLENBQUM7WUFDeEIsSUFBSSxDQUFDLElBQUksQ0FBQyxLQUFLLEdBQUcsRUFBRSxDQUFDLEtBQUssQ0FBQyxLQUFLLENBQUM7U0FDcEM7SUFDTCxDQUFDO0lBdFlEO1FBREMsUUFBUSxFQUFFO3NEQUN3QjtJQUduQztRQURDLFFBQVEsRUFBRTsrQ0FDZTtJQUcxQjtRQURDLFFBQVEsRUFBRTs0Q0FDWTtJQUd2QjtRQURDLFFBQVEsRUFBRTtnREFDZ0I7SUFHM0I7UUFEQyxRQUFRLEVBQUU7c0RBQ3VCO0lBR2xDO1FBREMsUUFBUSxFQUFFO21EQUNtQjtJQUc5QjtRQURDLFFBQVEsRUFBRTtzREFDdUI7SUFHbEM7UUFEQyxRQUFRLEVBQUU7aURBQ2lCO0lBRzVCO1FBREMsUUFBUSxFQUFFO21EQUNvQjtJQUcvQjtRQURDLFFBQVEsQ0FBQyxFQUFFLElBQUksRUFBRSxFQUFFLENBQUMsU0FBUyxFQUFFLENBQUM7NENBQ0g7SUFHOUI7UUFEQyxRQUFRLENBQUMsRUFBRSxJQUFJLEVBQUUsRUFBRSxDQUFDLFNBQVMsRUFBRSxDQUFDOzZDQUNGO0lBRy9CO1FBREMsUUFBUSxDQUFDLEVBQUUsQ0FBQyxJQUFJLENBQUM7MkNBQ007SUFHeEI7UUFEQyxRQUFRLENBQUMsRUFBRSxDQUFDLFdBQVcsQ0FBQzs2Q0FDUTtJQXRDaEIsTUFBTTtRQUQxQixPQUFPO09BQ2EsTUFBTSxDQXlZMUI7SUFBRCxhQUFDO0NBellELEFBeVlDLENBelltQyxFQUFFLENBQUMsU0FBUyxHQXlZL0M7a0JBellvQixNQUFNIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiLy8gQHRzLW5vY2hlY2tcbmNvbnN0IHsgY2NjbGFzcywgcHJvcGVydHkgfSA9IGNjLl9kZWNvcmF0b3I7XG5cbkBjY2NsYXNzXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBQbGF5ZXIgZXh0ZW5kcyBjYy5Db21wb25lbnQge1xuICAgIEBwcm9wZXJ0eSgpXG4gICAgZGVidWdDb2xsaXNpb25Mb2dzOiBib29sZWFuID0gdHJ1ZTtcblxuICAgIEBwcm9wZXJ0eSgpXG4gICAgcGxheWVyU3BlZWQ6IG51bWJlciA9IDE1MDtcblxuICAgIEBwcm9wZXJ0eSgpXG4gICAgcnVuU3BlZWQ6IG51bWJlciA9IDI0MDtcblxuICAgIEBwcm9wZXJ0eSgpXG4gICAganVtcFZlbG9jaXR5OiBudW1iZXIgPSAzNjA7XG5cbiAgICBAcHJvcGVydHkoKVxuICAgIGdyb3VuZEFjY2VsZXJhdGlvbjogbnVtYmVyID0gMTIwMDtcblxuICAgIEBwcm9wZXJ0eSgpXG4gICAgYWlyQWNjZWxlcmF0aW9uOiBudW1iZXIgPSA2NTA7XG5cbiAgICBAcHJvcGVydHkoKVxuICAgIGdyb3VuZERlY2VsZXJhdGlvbjogbnVtYmVyID0gMTUwMDtcblxuICAgIEBwcm9wZXJ0eSgpXG4gICAganVtcEhvbGRGb3JjZTogbnVtYmVyID0gNzIwO1xuXG4gICAgQHByb3BlcnR5KClcbiAgICBtYXhKdW1wSG9sZFRpbWU6IG51bWJlciA9IDAuMTg7XG5cbiAgICBAcHJvcGVydHkoeyB0eXBlOiBjYy5BdWRpb0NsaXAgfSlcbiAgICBkaWVTb3VuZDogY2MuQXVkaW9DbGlwID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IGNjLkF1ZGlvQ2xpcCB9KVxuICAgIGp1bXBTb3VuZDogY2MuQXVkaW9DbGlwID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eShjYy5Ob2RlKVxuICAgIGdhbWVNZ3I6IGNjLk5vZGUgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KGNjLlNwcml0ZUZyYW1lKVxuICAgIGp1bXBGcmFtZTogY2MuU3ByaXRlRnJhbWUgPSBudWxsO1xuXG4gICAgZmFsbERvd246IGJvb2xlYW4gPSBmYWxzZTtcblxuICAgIHByaXZhdGUgcmI6IGNjLlJpZ2lkQm9keSA9IG51bGw7XG4gICAgcHJpdmF0ZSBjb252ZXlvckZhY3RvcjogbnVtYmVyID0gMTtcbiAgICBwcml2YXRlIG1vdmluZ0xlZnQ6IGJvb2xlYW4gPSBmYWxzZTtcbiAgICBwcml2YXRlIG1vdmluZ1JpZ2h0OiBib29sZWFuID0gZmFsc2U7XG4gICAgcHJpdmF0ZSBydW5IZWxkOiBib29sZWFuID0gZmFsc2U7XG4gICAgcHJpdmF0ZSB3YW50SnVtcDogYm9vbGVhbiA9IGZhbHNlO1xuICAgIHByaXZhdGUganVtcEhlbGQ6IGJvb2xlYW4gPSBmYWxzZTtcbiAgICBwcml2YXRlIGp1bXBIb2xkVGltZXI6IG51bWJlciA9IDA7XG4gICAgcHJpdmF0ZSBpbnZpbmNpYmxlVGltZTogbnVtYmVyID0gMDtcbiAgICBwcml2YXRlIHBvd2VyZWRVcDogYm9vbGVhbiA9IGZhbHNlO1xuICAgIHByaXZhdGUgc3RhclRpbWU6IG51bWJlciA9IDA7XG4gICAgcHJpdmF0ZSBzdGFyRmxhc2hUaW1lcjogbnVtYmVyID0gMDtcbiAgICBwcml2YXRlIGZhY2luZ0RpcjogbnVtYmVyID0gMTtcbiAgICBwcml2YXRlIHZpc3VhbFNjYWxlOiBudW1iZXIgPSAxO1xuICAgIHByaXZhdGUgcmVib3JuUG9zOiBjYy5WZWMyID0gY2MudjIoLTEyMCwgLTEyMCk7XG4gICAgcHJpdmF0ZSBtaW5YOiBudW1iZXIgPSAtOTk5OTk7XG4gICAgcHJpdmF0ZSBtYXhYOiBudW1iZXIgPSA5OTk5OTtcblxuICAgIHByaXZhdGUgc3ByaXRlQ29tcDogY2MuU3ByaXRlID0gbnVsbDtcbiAgICBwcml2YXRlIG1hcmlvU21hbGxBdGxhczogY2MuU3ByaXRlQXRsYXMgPSBudWxsO1xuICAgIHByaXZhdGUgbWFyaW9CaWdBdGxhczogY2MuU3ByaXRlQXRsYXMgPSBudWxsO1xuICAgIHByaXZhdGUgd2Fsa0FuaW1UaW1lcjogbnVtYmVyID0gMDtcbiAgICBwcml2YXRlIHdhbGtBbmltSWR4OiBudW1iZXIgPSAwO1xuICAgIHByaXZhdGUgcmVhZG9ubHkgU01BTExfV0FMS19GUkFNRVMgPSBbJ21hcmlvX3NtYWxsXzEnLCAnbWFyaW9fc21hbGxfOCcsICdtYXJpb19zbWFsbF8xNSddO1xuICAgIHByaXZhdGUgcmVhZG9ubHkgU01BTExfSURMRV9GUkFNRSA9ICdtYXJpb19zbWFsbF8wJztcbiAgICBwcml2YXRlIHJlYWRvbmx5IFNNQUxMX0pVTVBfRlJBTUUgPSAnbWFyaW9fc21hbGxfNCc7XG4gICAgcHJpdmF0ZSByZWFkb25seSBCSUdfV0FMS19GUkFNRVMgPSBbJ21hcmlvX2JpZ18xMCcsICdtYXJpb19iaWdfMTEnLCAnbWFyaW9fYmlnXzEyJ107XG4gICAgcHJpdmF0ZSByZWFkb25seSBCSUdfSURMRV9GUkFNRSA9ICdtYXJpb19iaWdfMCc7XG4gICAgcHJpdmF0ZSByZWFkb25seSBCSUdfSlVNUF9GUkFNRSA9ICdtYXJpb19iaWdfMSc7XG4gICAgcHJpdmF0ZSByZWFkb25seSBTVEFSX0ZMQVNIX0NPTE9SUyA9IFtcbiAgICAgICAgbmV3IGNjLkNvbG9yKDI1NSwgMjU1LCAyNTUsIDI1NSksXG4gICAgICAgIG5ldyBjYy5Db2xvcigyNTUsIDI0NCwgOTIsIDI1NSksXG4gICAgICAgIG5ldyBjYy5Db2xvcigxMjAsIDI1NSwgMjU1LCAyNTUpLFxuICAgICAgICBuZXcgY2MuQ29sb3IoMjU1LCAxNDAsIDIyMCwgMjU1KSxcbiAgICBdO1xuXG4gICAgc3RhcnQoKSB7XG4gICAgICAgIHRoaXMucmIgPSB0aGlzLmdldENvbXBvbmVudChjYy5SaWdpZEJvZHkpO1xuICAgICAgICB0aGlzLnNwcml0ZUNvbXAgPSB0aGlzLmdldENvbXBvbmVudChjYy5TcHJpdGUpO1xuICAgICAgICBpZiAodGhpcy5zcHJpdGVDb21wKSB7XG4gICAgICAgICAgICB0aGlzLnNwcml0ZUNvbXAuc2l6ZU1vZGUgPSBjYy5TcHJpdGUuU2l6ZU1vZGUuUkFXO1xuICAgICAgICB9XG4gICAgICAgIGNjLnN5c3RlbUV2ZW50Lm9uKGNjLlN5c3RlbUV2ZW50LkV2ZW50VHlwZS5LRVlfRE9XTiwgdGhpcy5vbktleURvd24sIHRoaXMpO1xuICAgICAgICBjYy5zeXN0ZW1FdmVudC5vbihjYy5TeXN0ZW1FdmVudC5FdmVudFR5cGUuS0VZX1VQLCB0aGlzLm9uS2V5VXAsIHRoaXMpO1xuXG4gICAgICAgIGNjLmxvYWRlci5sb2FkUmVzKCdtYXJpb19zbWFsbCcsIGNjLlNwcml0ZUF0bGFzLCAoZXJyOiBFcnJvciwgYXRsYXM6IGNjLlNwcml0ZUF0bGFzKSA9PiB7XG4gICAgICAgICAgICBpZiAoZXJyIHx8ICFhdGxhcykgeyBjYy53YXJuKCdbUGxheWVyXSBtYXJpb19zbWFsbCBhdGxhcyBsb2FkIGZhaWxlZDonLCBlcnIpOyByZXR1cm47IH1cbiAgICAgICAgICAgIHRoaXMubWFyaW9TbWFsbEF0bGFzID0gYXRsYXM7XG4gICAgICAgICAgICBpZiAodGhpcy5zcHJpdGVDb21wICYmICF0aGlzLnBvd2VyZWRVcCkge1xuICAgICAgICAgICAgICAgIHRoaXMuc3ByaXRlQ29tcC5zcHJpdGVGcmFtZSA9IGF0bGFzLmdldFNwcml0ZUZyYW1lKHRoaXMuU01BTExfSURMRV9GUkFNRSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuXG4gICAgICAgIGNjLmxvYWRlci5sb2FkUmVzKCdtYXJpb19iaWcnLCBjYy5TcHJpdGVBdGxhcywgKGVycjogRXJyb3IsIGF0bGFzOiBjYy5TcHJpdGVBdGxhcykgPT4ge1xuICAgICAgICAgICAgaWYgKGVyciB8fCAhYXRsYXMpIHsgY2Mud2FybignW1BsYXllcl0gbWFyaW9fYmlnIGF0bGFzIGxvYWQgZmFpbGVkOicsIGVycik7IHJldHVybjsgfVxuICAgICAgICAgICAgdGhpcy5tYXJpb0JpZ0F0bGFzID0gYXRsYXM7XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIG9uRGVzdHJveSgpIHtcbiAgICAgICAgY2Muc3lzdGVtRXZlbnQub2ZmKGNjLlN5c3RlbUV2ZW50LkV2ZW50VHlwZS5LRVlfRE9XTiwgdGhpcy5vbktleURvd24sIHRoaXMpO1xuICAgICAgICBjYy5zeXN0ZW1FdmVudC5vZmYoY2MuU3lzdGVtRXZlbnQuRXZlbnRUeXBlLktFWV9VUCwgdGhpcy5vbktleVVwLCB0aGlzKTtcbiAgICB9XG5cbiAgICB1cGRhdGUoZHQ6IG51bWJlcikge1xuICAgICAgICB0aGlzLmludmluY2libGVUaW1lID0gTWF0aC5tYXgoMCwgdGhpcy5pbnZpbmNpYmxlVGltZSAtIGR0KTtcbiAgICAgICAgdGhpcy5zdGFyVGltZSA9IE1hdGgubWF4KDAsIHRoaXMuc3RhclRpbWUgLSBkdCk7XG5cbiAgICAgICAgY29uc3QgaXNIaXQgPSB0aGlzLnJheWNhc3RUZXN0QXRPZmZzZXQoMTIpIHx8IHRoaXMucmF5Y2FzdFRlc3RBdE9mZnNldCgtMTIpO1xuICAgICAgICB0aGlzLmZhbGxEb3duID0gIWlzSGl0O1xuXG4gICAgICAgIGNvbnN0IG1vdmVEaXIgPSAodGhpcy5tb3ZpbmdSaWdodCA/IDEgOiAwKSAtICh0aGlzLm1vdmluZ0xlZnQgPyAxIDogMCk7XG4gICAgICAgIGlmIChtb3ZlRGlyICE9PSAwKSB7XG4gICAgICAgICAgICB0aGlzLmZhY2luZ0RpciA9IG1vdmVEaXIgPj0gMCA/IDEgOiAtMTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLm5vZGUuc2NhbGVYID0gdGhpcy5mYWNpbmdEaXIgKiB0aGlzLnZpc3VhbFNjYWxlO1xuICAgICAgICB0aGlzLm5vZGUuc2NhbGVZID0gdGhpcy52aXN1YWxTY2FsZTtcbiAgICAgICAgdGhpcy51cGRhdGVTdGFyVmlzdWFsKGR0KTtcblxuICAgICAgICBsZXQgdnggPSB0aGlzLnJiLmxpbmVhclZlbG9jaXR5Lng7XG4gICAgICAgIGNvbnN0IHRhcmdldFNwZWVkID0gKHRoaXMucnVuSGVsZCA/IHRoaXMucnVuU3BlZWQgOiB0aGlzLnBsYXllclNwZWVkKSAqIG1vdmVEaXI7XG4gICAgICAgIGNvbnN0IGFjY2VsID0gdGhpcy5mYWxsRG93biA/IHRoaXMuYWlyQWNjZWxlcmF0aW9uIDogdGhpcy5ncm91bmRBY2NlbGVyYXRpb247XG5cbiAgICAgICAgaWYgKG1vdmVEaXIgIT09IDApIHtcbiAgICAgICAgICAgIHZ4ID0gdGhpcy5tb3ZlVG93YXJkKHZ4LCB0YXJnZXRTcGVlZCwgYWNjZWwgKiBkdCk7XG4gICAgICAgIH0gZWxzZSBpZiAoIXRoaXMuZmFsbERvd24pIHtcbiAgICAgICAgICAgIHZ4ID0gdGhpcy5tb3ZlVG93YXJkKHZ4LCAwLCB0aGlzLmdyb3VuZERlY2VsZXJhdGlvbiAqIGR0KTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICghdGhpcy5mYWxsRG93bikge1xuICAgICAgICAgICAgdnggKj0gdGhpcy5jb252ZXlvckZhY3RvcjtcbiAgICAgICAgfVxuXG4gICAgICAgIHRoaXMucmIubGluZWFyVmVsb2NpdHkgPSBjYy52Mih2eCwgdGhpcy5yYi5saW5lYXJWZWxvY2l0eS55KTtcblxuICAgICAgICBpZiAodGhpcy53YW50SnVtcCAmJiAhdGhpcy5mYWxsRG93bikge1xuICAgICAgICAgICAgdGhpcy5yYi5saW5lYXJWZWxvY2l0eSA9IGNjLnYyKHRoaXMucmIubGluZWFyVmVsb2NpdHkueCwgdGhpcy5qdW1wVmVsb2NpdHkpO1xuICAgICAgICAgICAgdGhpcy5qdW1wSG9sZFRpbWVyID0gMDtcbiAgICAgICAgICAgIGlmICh0aGlzLmp1bXBTb3VuZCkge1xuICAgICAgICAgICAgICAgIGNjLmF1ZGlvRW5naW5lLnBsYXlFZmZlY3QodGhpcy5qdW1wU291bmQsIGZhbHNlKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGlmICh0aGlzLmp1bXBIZWxkICYmIHRoaXMucmIubGluZWFyVmVsb2NpdHkueSA+IDAgJiYgdGhpcy5qdW1wSG9sZFRpbWVyIDwgdGhpcy5tYXhKdW1wSG9sZFRpbWUpIHtcbiAgICAgICAgICAgIHRoaXMuanVtcEhvbGRUaW1lciArPSBkdDtcbiAgICAgICAgICAgIHRoaXMucmIubGluZWFyVmVsb2NpdHkgPSBjYy52Mih0aGlzLnJiLmxpbmVhclZlbG9jaXR5LngsIHRoaXMucmIubGluZWFyVmVsb2NpdHkueSArIHRoaXMuanVtcEhvbGRGb3JjZSAqIGR0KTtcbiAgICAgICAgfVxuXG4gICAgICAgIHRoaXMud2FudEp1bXAgPSBmYWxzZTtcblxuICAgICAgICBpZiAodGhpcy5ub2RlLnggPCB0aGlzLm1pblgpIHtcbiAgICAgICAgICAgIHRoaXMubm9kZS54ID0gdGhpcy5taW5YO1xuICAgICAgICAgICAgdGhpcy5yYi5saW5lYXJWZWxvY2l0eSA9IGNjLnYyKE1hdGgubWF4KDAsIHRoaXMucmIubGluZWFyVmVsb2NpdHkueCksIHRoaXMucmIubGluZWFyVmVsb2NpdHkueSk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAodGhpcy5ub2RlLnggPiB0aGlzLm1heFgpIHtcbiAgICAgICAgICAgIHRoaXMubm9kZS54ID0gdGhpcy5tYXhYO1xuICAgICAgICAgICAgdGhpcy5yYi5saW5lYXJWZWxvY2l0eSA9IGNjLnYyKDAsIHRoaXMucmIubGluZWFyVmVsb2NpdHkueSk7XG4gICAgICAgIH1cblxuICAgICAgICB0aGlzLnBsYXllckFuaW1hdGlvbihkdCk7XG4gICAgfVxuXG4gICAgc2V0Q29udmV5b3JGYWN0b3IoZmFjdG9yOiBudW1iZXIpIHtcbiAgICAgICAgdGhpcy5jb252ZXlvckZhY3RvciA9IGZhY3RvcjtcbiAgICB9XG5cbiAgICBzZXRSZWJvcm5Qb3NpdGlvbihwb3M6IGNjLlZlYzIpIHtcbiAgICAgICAgdGhpcy5yZWJvcm5Qb3MgPSBwb3M7XG4gICAgfVxuXG4gICAgc2V0SG9yaXpvbnRhbEJvdW5kcyhtaW5YOiBudW1iZXIsIG1heFg6IG51bWJlcikge1xuICAgICAgICB0aGlzLm1pblggPSBtaW5YO1xuICAgICAgICB0aGlzLm1heFggPSBtYXhYO1xuICAgIH1cblxuICAgIHJlYm9ybigpIHtcbiAgICAgICAgdGhpcy5ub2RlLnBvc2l0aW9uID0gdGhpcy5yZWJvcm5Qb3M7XG4gICAgICAgIHRoaXMucmIubGluZWFyVmVsb2NpdHkgPSBjYy52MigpO1xuICAgICAgICAvLyBEbyBOT1QgY2xlYXIgbW92aW5nTGVmdC9tb3ZpbmdSaWdodC9ydW5IZWxkIOKAlCB0aGV5IG1pcnJvciBwaHlzaWNhbFxuICAgICAgICAvLyBrZXlib2FyZCBzdGF0ZS4gQ2xlYXJpbmcgdGhlbSB3aGlsZSBhIGtleSBpcyBoZWxkIHdvdWxkIGxlYXZlIE1hcmlvXG4gICAgICAgIC8vIGZyb3plbiBiZWNhdXNlIG5vIG5ldyBrZXlEb3duIGV2ZW50IGZpcmVzIGZvciBhbiBhbHJlYWR5LWhlbGQga2V5LlxuICAgICAgICB0aGlzLnBvd2VyZWRVcCA9IGZhbHNlO1xuICAgICAgICB0aGlzLnN0YXJUaW1lID0gMDtcbiAgICAgICAgdGhpcy5jb252ZXlvckZhY3RvciA9IDE7XG4gICAgICAgIHRoaXMucmVmcmVzaEZvcm0oKTtcbiAgICAgICAgdGhpcy5pbnZpbmNpYmxlVGltZSA9IDEuMjtcbiAgICAgICAgdGhpcy5qdW1wSGVsZCA9IGZhbHNlO1xuICAgICAgICB0aGlzLndhbnRKdW1wID0gZmFsc2U7XG4gICAgfVxuXG4gICAgcGxheWVyRGllKCkge1xuICAgICAgICBjYy5hdWRpb0VuZ2luZS5wbGF5RWZmZWN0KHRoaXMuZGllU291bmQsIGZhbHNlKTtcbiAgICB9XG5cbiAgICBhcHBseU11c2hyb29tQnVmZigpIHtcbiAgICAgICAgaWYgKHRoaXMuZGVidWdDb2xsaXNpb25Mb2dzKSB7XG4gICAgICAgICAgICBjYy5sb2coJ1tQbGF5ZXJdIGFwcGx5TXVzaHJvb21CdWZmIC0+IHBvd2VyZWRVcD10cnVlLCBzd2l0Y2hpbmcgdG8gbWFyaW9fYmlnJyk7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5wb3dlcmVkVXAgPSB0cnVlO1xuICAgICAgICB0aGlzLnJlZnJlc2hGb3JtKCk7XG4gICAgfVxuXG4gICAgZ3JhbnRTdGFyUG93ZXIoc2Vjb25kczogbnVtYmVyKSB7XG4gICAgICAgIHRoaXMuc3RhclRpbWUgPSBNYXRoLm1heCh0aGlzLnN0YXJUaW1lLCBzZWNvbmRzKTtcbiAgICAgICAgdGhpcy5pbnZpbmNpYmxlVGltZSA9IE1hdGgubWF4KHRoaXMuaW52aW5jaWJsZVRpbWUsIHNlY29uZHMpO1xuICAgICAgICB0aGlzLnJlZnJlc2hGb3JtKCk7XG4gICAgfVxuXG4gICAgYXBwbHlUZW1wU2l6ZUJ1ZmYoc2NhbGU6IG51bWJlciwgZHVyYXRpb246IG51bWJlcikge1xuICAgICAgICBpZiAodGhpcy5kZWJ1Z0NvbGxpc2lvbkxvZ3MpIHtcbiAgICAgICAgICAgIGNjLmxvZyhgW1BsYXllcl0gYXBwbHlUZW1wU2l6ZUJ1ZmYgc2NhbGU9JHtzY2FsZX0gZHVyYXRpb249JHtkdXJhdGlvbn1gKTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLm5vZGUuc2NhbGUgPSBzY2FsZTtcbiAgICAgICAgdGhpcy51bnNjaGVkdWxlKHRoaXMucmV2ZXJ0VGVtcFNpemUpO1xuICAgICAgICB0aGlzLnNjaGVkdWxlT25jZSh0aGlzLnJldmVydFRlbXBTaXplLCBkdXJhdGlvbik7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSByZXZlcnRUZW1wU2l6ZSgpIHtcbiAgICAgICAgdGhpcy5ub2RlLnNjYWxlID0gdGhpcy5wb3dlcmVkVXAgPyAxIDogMTtcbiAgICAgICAgaWYgKHRoaXMuZGVidWdDb2xsaXNpb25Mb2dzKSB7XG4gICAgICAgICAgICBjYy5sb2coJ1tQbGF5ZXJdIHJldmVydFRlbXBTaXplIC0+IHNjYWxlIHJlc3RvcmVkJyk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBjYW5CcmVha0JyaWNrKCk6IGJvb2xlYW4ge1xuICAgICAgICByZXR1cm4gdGhpcy5wb3dlcmVkVXAgfHwgdGhpcy5zdGFyVGltZSA+IDA7XG4gICAgfVxuXG4gICAgdGFrZUhpdCgpOiBib29sZWFuIHtcbiAgICAgICAgaWYgKHRoaXMuZGVidWdDb2xsaXNpb25Mb2dzKSB7XG4gICAgICAgICAgICBjYy5sb2coYFtQbGF5ZXJdIHRha2VIaXQgY2FsbGVkIGludmluY2libGVUaW1lPSR7dGhpcy5pbnZpbmNpYmxlVGltZS50b0ZpeGVkKDIpfSBwb3dlcmVkVXA9JHt0aGlzLnBvd2VyZWRVcH1gKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICh0aGlzLmludmluY2libGVUaW1lID4gMCkge1xuICAgICAgICAgICAgaWYgKHRoaXMuZGVidWdDb2xsaXNpb25Mb2dzKSB7XG4gICAgICAgICAgICAgICAgY2MubG9nKFwiW1BsYXllcl0gdGFrZUhpdCBpZ25vcmVkOiBpbnZpbmNpYmxlXCIpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHRoaXMucG93ZXJlZFVwKSB7XG4gICAgICAgICAgICB0aGlzLnBvd2VyZWRVcCA9IGZhbHNlO1xuICAgICAgICAgICAgdGhpcy5yZWZyZXNoRm9ybSgpO1xuICAgICAgICAgICAgdGhpcy5pbnZpbmNpYmxlVGltZSA9IDE7XG4gICAgICAgICAgICBpZiAodGhpcy5zcHJpdGVDb21wICYmIHRoaXMubWFyaW9TbWFsbEF0bGFzKSB7XG4gICAgICAgICAgICAgICAgdGhpcy5zcHJpdGVDb21wLnNwcml0ZUZyYW1lID0gdGhpcy5tYXJpb1NtYWxsQXRsYXMuZ2V0U3ByaXRlRnJhbWUodGhpcy5TTUFMTF9JRExFX0ZSQU1FKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmICh0aGlzLmRlYnVnQ29sbGlzaW9uTG9ncykge1xuICAgICAgICAgICAgICAgIGNjLmxvZyhcIltQbGF5ZXJdIHRha2VIaXQgY29uc3VtZWQgcG93ZXItdXAgLT4gcGxheWVyIHNocmlua3MsIG5vIGxpZmUgbG9zc1wiKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgfVxuXG4gICAgICAgIHRoaXMuaW52aW5jaWJsZVRpbWUgPSAxLjI7XG4gICAgICAgIGlmICh0aGlzLmRlYnVnQ29sbGlzaW9uTG9ncykge1xuICAgICAgICAgICAgY2MubG9nKFwiW1BsYXllcl0gdGFrZUhpdCAtPiBsaWZlIHNob3VsZCBiZSByZWR1Y2VkXCIpO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cblxuICAgIGdyYW50SW52aW5jaWJsZShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgICAgdGhpcy5pbnZpbmNpYmxlVGltZSA9IE1hdGgubWF4KHRoaXMuaW52aW5jaWJsZVRpbWUsIHNlY29uZHMpO1xuICAgIH1cblxuICAgIG9uQmVnaW5Db250YWN0KGNvbnRhY3Q6IGNjLlBoeXNpY3NDb250YWN0LCBzZWxmQ29sbGlkZXI6IGNjLlBoeXNpY3NDb2xsaWRlciwgb3RoZXJDb2xsaWRlcjogY2MuUGh5c2ljc0NvbGxpZGVyKSB7XG4gICAgICAgIGlmICghdGhpcy5kZWJ1Z0NvbGxpc2lvbkxvZ3MpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IG1hbmlmb2xkID0gY29udGFjdC5nZXRXb3JsZE1hbmlmb2xkKCk7XG4gICAgICAgIGNvbnN0IG5vcm1hbCA9IG1hbmlmb2xkID8gbWFuaWZvbGQubm9ybWFsIDogY2MudjIoKTtcbiAgICAgICAgY2MubG9nKFxuICAgICAgICAgICAgYFtQbGF5ZXJdIG9uQmVnaW5Db250YWN0IHNlbGY9JHtzZWxmQ29sbGlkZXIubm9kZS5uYW1lfSBvdGhlcj0ke290aGVyQ29sbGlkZXIubm9kZS5uYW1lfSBub3JtYWw9KCR7bm9ybWFsLngudG9GaXhlZCgyKX0sICR7bm9ybWFsLnkudG9GaXhlZCgyKX0pIHBvcz0oJHt0aGlzLm5vZGUueC50b0ZpeGVkKDEpfSwgJHt0aGlzLm5vZGUueS50b0ZpeGVkKDEpfSkgdmVsPSgke3RoaXMucmIubGluZWFyVmVsb2NpdHkueC50b0ZpeGVkKDEpfSwgJHt0aGlzLnJiLmxpbmVhclZlbG9jaXR5LnkudG9GaXhlZCgxKX0pYCxcbiAgICAgICAgKTtcbiAgICB9XG5cbiAgICBwcml2YXRlIHJheWNhc3RUZXN0QXRPZmZzZXQob2Zmc2V0WDogbnVtYmVyKTogYm9vbGVhbiB7XG4gICAgICAgIGxldCBwb2ludCA9IGNjLnYyKHRoaXMubm9kZS54LCB0aGlzLm5vZGUueSk7XG4gICAgICAgIHBvaW50LmFkZFNlbGYoY2MudjIob2Zmc2V0WCwgMikpO1xuICAgICAgICBwb2ludCA9IHRoaXMubm9kZS5wYXJlbnQuY29udmVydFRvV29ybGRTcGFjZUFSKHBvaW50KTtcbiAgICAgICAgcmV0dXJuIHRoaXMucmF5Y2FzdFRlc3QocG9pbnQsIGNjLnYyKDAsIC02KSk7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSByYXljYXN0VGVzdChzdGFydDogY2MuVmVjMiwgZGlyZWN0aW9uOiBjYy5WZWMyKTogYm9vbGVhbiB7XG4gICAgICAgIGNvbnN0IG1ncjogYW55ID0gdGhpcy5nYW1lTWdyLmdldENvbXBvbmVudCgnR2FtZU1ncicpO1xuICAgICAgICBjb25zdCByZXN1bHQgPSBtZ3IucGh5c2ljTWFuYWdlci5yYXlDYXN0KHN0YXJ0LCBzdGFydC5hZGQoZGlyZWN0aW9uKSwgY2MuUmF5Q2FzdFR5cGUuQWxsQ2xvc2VzdCk7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgcmVzdWx0Lmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgICBpZiAocmVzdWx0W2ldLmNvbGxpZGVyLm5vZGUgIT09IHRoaXMubm9kZSkge1xuICAgICAgICAgICAgICAgIHJldHVybiB0cnVlO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICBwcml2YXRlIG1vdmVUb3dhcmQoY3VycmVudDogbnVtYmVyLCB0YXJnZXQ6IG51bWJlciwgbWF4RGVsdGE6IG51bWJlcik6IG51bWJlciB7XG4gICAgICAgIGlmIChNYXRoLmFicyh0YXJnZXQgLSBjdXJyZW50KSA8PSBtYXhEZWx0YSkge1xuICAgICAgICAgICAgcmV0dXJuIHRhcmdldDtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gY3VycmVudCArIE1hdGguc2lnbih0YXJnZXQgLSBjdXJyZW50KSAqIG1heERlbHRhO1xuICAgIH1cblxuICAgIHByaXZhdGUgb25LZXlEb3duKGV2ZW50OiBjYy5FdmVudC5FdmVudEtleWJvYXJkKSB7XG4gICAgICAgIGlmIChldmVudC5rZXlDb2RlID09PSBjYy5tYWNyby5LRVkuYSB8fCBldmVudC5rZXlDb2RlID09PSBjYy5tYWNyby5LRVkubGVmdCkge1xuICAgICAgICAgICAgdGhpcy5tb3ZpbmdMZWZ0ID0gdHJ1ZTtcbiAgICAgICAgfSBlbHNlIGlmIChldmVudC5rZXlDb2RlID09PSBjYy5tYWNyby5LRVkuZCB8fCBldmVudC5rZXlDb2RlID09PSBjYy5tYWNyby5LRVkucmlnaHQpIHtcbiAgICAgICAgICAgIHRoaXMubW92aW5nUmlnaHQgPSB0cnVlO1xuICAgICAgICB9IGVsc2UgaWYgKGV2ZW50LmtleUNvZGUgPT09IGNjLm1hY3JvLktFWS5zaGlmdCkge1xuICAgICAgICAgICAgdGhpcy5ydW5IZWxkID0gdHJ1ZTtcbiAgICAgICAgfSBlbHNlIGlmIChldmVudC5rZXlDb2RlID09PSBjYy5tYWNyby5LRVkudyB8fCBldmVudC5rZXlDb2RlID09PSBjYy5tYWNyby5LRVkudXAgfHwgZXZlbnQua2V5Q29kZSA9PT0gY2MubWFjcm8uS0VZLnNwYWNlKSB7XG4gICAgICAgICAgICB0aGlzLndhbnRKdW1wID0gdHJ1ZTtcbiAgICAgICAgICAgIHRoaXMuanVtcEhlbGQgPSB0cnVlO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBvbktleVVwKGV2ZW50OiBjYy5FdmVudC5FdmVudEtleWJvYXJkKSB7XG4gICAgICAgIGlmIChldmVudC5rZXlDb2RlID09PSBjYy5tYWNyby5LRVkuYSB8fCBldmVudC5rZXlDb2RlID09PSBjYy5tYWNyby5LRVkubGVmdCkge1xuICAgICAgICAgICAgdGhpcy5tb3ZpbmdMZWZ0ID0gZmFsc2U7XG4gICAgICAgIH0gZWxzZSBpZiAoZXZlbnQua2V5Q29kZSA9PT0gY2MubWFjcm8uS0VZLmQgfHwgZXZlbnQua2V5Q29kZSA9PT0gY2MubWFjcm8uS0VZLnJpZ2h0KSB7XG4gICAgICAgICAgICB0aGlzLm1vdmluZ1JpZ2h0ID0gZmFsc2U7XG4gICAgICAgIH0gZWxzZSBpZiAoZXZlbnQua2V5Q29kZSA9PT0gY2MubWFjcm8uS0VZLnNoaWZ0KSB7XG4gICAgICAgICAgICB0aGlzLnJ1bkhlbGQgPSBmYWxzZTtcbiAgICAgICAgfSBlbHNlIGlmIChldmVudC5rZXlDb2RlID09PSBjYy5tYWNyby5LRVkudyB8fCBldmVudC5rZXlDb2RlID09PSBjYy5tYWNyby5LRVkudXAgfHwgZXZlbnQua2V5Q29kZSA9PT0gY2MubWFjcm8uS0VZLnNwYWNlKSB7XG4gICAgICAgICAgICB0aGlzLmp1bXBIZWxkID0gZmFsc2U7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwcml2YXRlIHBsYXllckFuaW1hdGlvbihkdDogbnVtYmVyKSB7XG4gICAgICAgIGNvbnN0IGlzQmlnRm9ybSA9IHRoaXMucG93ZXJlZFVwIHx8IHRoaXMuc3RhclRpbWUgPiAwO1xuICAgICAgICBjb25zdCBhdGxhcyA9IGlzQmlnRm9ybSA/IHRoaXMubWFyaW9CaWdBdGxhcyA6IHRoaXMubWFyaW9TbWFsbEF0bGFzO1xuICAgICAgICBpZiAoIWF0bGFzIHx8ICF0aGlzLnNwcml0ZUNvbXApIHJldHVybjtcblxuICAgICAgICBjb25zdCBpZGxlRnJhbWUgPSBpc0JpZ0Zvcm0gPyB0aGlzLkJJR19JRExFX0ZSQU1FIDogdGhpcy5TTUFMTF9JRExFX0ZSQU1FO1xuICAgICAgICBjb25zdCBqdW1wRnJhbWUgPSBpc0JpZ0Zvcm0gPyB0aGlzLkJJR19KVU1QX0ZSQU1FIDogdGhpcy5TTUFMTF9KVU1QX0ZSQU1FO1xuICAgICAgICBjb25zdCB3YWxrRnJhbWVzID0gaXNCaWdGb3JtID8gdGhpcy5CSUdfV0FMS19GUkFNRVMgOiB0aGlzLlNNQUxMX1dBTEtfRlJBTUVTO1xuXG4gICAgICAgIGNvbnN0IGVmZmVjdE5vZGUgPSB0aGlzLm5vZGUuZ2V0Q2hpbGRCeU5hbWUoJ2VmZmVjdCcpO1xuICAgICAgICBpZiAoZWZmZWN0Tm9kZSkgZWZmZWN0Tm9kZS5hY3RpdmUgPSBmYWxzZTtcblxuICAgICAgICBpZiAodGhpcy5mYWxsRG93bikge1xuICAgICAgICAgICAgY29uc3QgZiA9IGF0bGFzLmdldFNwcml0ZUZyYW1lKGp1bXBGcmFtZSk7XG4gICAgICAgICAgICBpZiAoZikgdGhpcy5zcHJpdGVDb21wLnNwcml0ZUZyYW1lID0gZjtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChNYXRoLmFicyh0aGlzLnJiLmxpbmVhclZlbG9jaXR5LngpIDwgOCkge1xuICAgICAgICAgICAgdGhpcy53YWxrQW5pbUlkeCA9IDA7XG4gICAgICAgICAgICB0aGlzLndhbGtBbmltVGltZXIgPSAwO1xuICAgICAgICAgICAgY29uc3QgZiA9IGF0bGFzLmdldFNwcml0ZUZyYW1lKGlkbGVGcmFtZSk7XG4gICAgICAgICAgICBpZiAoZikgdGhpcy5zcHJpdGVDb21wLnNwcml0ZUZyYW1lID0gZjtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIHdhbGtpbmcgYW5pbWF0aW9uXG4gICAgICAgIHRoaXMud2Fsa0FuaW1UaW1lciArPSBkdDtcbiAgICAgICAgaWYgKHRoaXMud2Fsa0FuaW1UaW1lciA+PSAwLjEpIHtcbiAgICAgICAgICAgIHRoaXMud2Fsa0FuaW1UaW1lciA9IDA7XG4gICAgICAgICAgICB0aGlzLndhbGtBbmltSWR4ID0gKHRoaXMud2Fsa0FuaW1JZHggKyAxKSAlIHdhbGtGcmFtZXMubGVuZ3RoO1xuICAgICAgICAgICAgY29uc3QgZiA9IGF0bGFzLmdldFNwcml0ZUZyYW1lKHdhbGtGcmFtZXNbdGhpcy53YWxrQW5pbUlkeF0pO1xuICAgICAgICAgICAgaWYgKGYpIHRoaXMuc3ByaXRlQ29tcC5zcHJpdGVGcmFtZSA9IGY7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwcml2YXRlIHJlZnJlc2hGb3JtKCkge1xuICAgICAgICBjb25zdCBpc0JpZ0Zvcm0gPSB0aGlzLnBvd2VyZWRVcCB8fCB0aGlzLnN0YXJUaW1lID4gMDtcbiAgICAgICAgdGhpcy52aXN1YWxTY2FsZSA9IGlzQmlnRm9ybSA/IDEuNDUgOiAxO1xuICAgICAgICB0aGlzLm5vZGUuc2NhbGVYID0gdGhpcy5mYWNpbmdEaXIgKiB0aGlzLnZpc3VhbFNjYWxlO1xuICAgICAgICB0aGlzLm5vZGUuc2NhbGVZID0gdGhpcy52aXN1YWxTY2FsZTtcbiAgICAgICAgaWYgKCF0aGlzLnNwcml0ZUNvbXApIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBpZiAoaXNCaWdGb3JtICYmIHRoaXMubWFyaW9CaWdBdGxhcykge1xuICAgICAgICAgICAgdGhpcy5zcHJpdGVDb21wLnNwcml0ZUZyYW1lID0gdGhpcy5tYXJpb0JpZ0F0bGFzLmdldFNwcml0ZUZyYW1lKHRoaXMuQklHX0lETEVfRlJBTUUpO1xuICAgICAgICB9IGVsc2UgaWYgKCFpc0JpZ0Zvcm0gJiYgdGhpcy5tYXJpb1NtYWxsQXRsYXMpIHtcbiAgICAgICAgICAgIHRoaXMuc3ByaXRlQ29tcC5zcHJpdGVGcmFtZSA9IHRoaXMubWFyaW9TbWFsbEF0bGFzLmdldFNwcml0ZUZyYW1lKHRoaXMuU01BTExfSURMRV9GUkFNRSk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwcml2YXRlIHVwZGF0ZVN0YXJWaXN1YWwoZHQ6IG51bWJlcikge1xuICAgICAgICBpZiAoIXRoaXMuc3ByaXRlQ29tcCkge1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGlmICh0aGlzLnN0YXJUaW1lID4gMCkge1xuICAgICAgICAgICAgdGhpcy5zdGFyRmxhc2hUaW1lciArPSBkdDtcbiAgICAgICAgICAgIGNvbnN0IGlkeCA9IE1hdGguZmxvb3IodGhpcy5zdGFyRmxhc2hUaW1lciAvIDAuMDgpICUgdGhpcy5TVEFSX0ZMQVNIX0NPTE9SUy5sZW5ndGg7XG4gICAgICAgICAgICB0aGlzLm5vZGUuY29sb3IgPSB0aGlzLlNUQVJfRkxBU0hfQ09MT1JTW2lkeF07XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0aGlzLnN0YXJGbGFzaFRpbWVyID0gMDtcbiAgICAgICAgICAgIHRoaXMubm9kZS5jb2xvciA9IGNjLkNvbG9yLldISVRFO1xuICAgICAgICB9XG4gICAgfVxufVxuIl19
//------QC-SOURCE-SPLIT------

                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/Scripts/StartScene.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '5349eCW5qZOWYzmLLRTrJMy', 'StartScene');
// Scripts/StartScene.ts

/**
 * StartScene.ts
 * Attach to a node in start.fire scene.
 * Wire up the @property fields in the Cocos Inspector:
 *   - playerNameInput  : cc.EditBox  (player name field)
 *   - startButton      : cc.Button   (START GAME button)
 *   - scoreboardButton : cc.Button   (SCOREBOARD button)
 *   - lastScoreLabel   : cc.Label    (shows score from last game, hidden if none)
 *   - scoreListLabel   : cc.Label    (multi-line top-10 scoreboard)
 *   - scoreboardPanel  : cc.Node     (panel to show/hide for scoreboard)
 */
Object.defineProperty(exports, "__esModule", { value: true });
// @ts-nocheck
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var StartScene = /** @class */ (function (_super) {
    __extends(StartScene, _super);
    function StartScene() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.playerNameInput = null;
        _this.startButton = null;
        _this.scoreboardButton = null;
        _this.lastScoreLabel = null;
        _this.scoreListLabel = null;
        _this.scoreboardPanel = null;
        _this.closeScoreboardButton = null;
        _this.onStartTouchEnd = function () { return _this.onStartClicked(); };
        _this.onScoreboardTouchEnd = function () { return _this.onScoreboardClicked(); };
        _this.onCloseScoreboardTouchEnd = function () { return _this.onCloseScoreboardClicked(); };
        return _this;
    }
    StartScene_1 = StartScene;
    StartScene.prototype.onLoad = function () {
        // Show last score if any
        var lastScore = cc.sys.localStorage.getItem('sm_last_score');
        if (this.lastScoreLabel) {
            if (lastScore !== null) {
                this.lastScoreLabel.string = 'LAST SCORE: ' + ('000000' + lastScore).slice(-6);
                this.lastScoreLabel.node.active = true;
            }
            else {
                this.lastScoreLabel.node.active = false;
            }
        }
        // Hide scoreboard panel initially
        if (this.scoreboardPanel) {
            this.scoreboardPanel.active = false;
        }
        // Wire button click handlers
        if (this.startButton) {
            this.startButton.node.on('click', this.onStartClicked, this);
            this.startButton.node.on(cc.Node.EventType.TOUCH_END, this.onStartTouchEnd, this);
        }
        if (this.scoreboardButton) {
            this.scoreboardButton.node.on('click', this.onScoreboardClicked, this);
            this.scoreboardButton.node.on(cc.Node.EventType.TOUCH_END, this.onScoreboardTouchEnd, this);
        }
        if (this.closeScoreboardButton) {
            this.closeScoreboardButton.node.on('click', this.onCloseScoreboardClicked, this);
            this.closeScoreboardButton.node.on(cc.Node.EventType.TOUCH_END, this.onCloseScoreboardTouchEnd, this);
        }
    };
    StartScene.prototype.onDestroy = function () {
        if (this.startButton) {
            this.startButton.node.off('click', this.onStartClicked, this);
            this.startButton.node.off(cc.Node.EventType.TOUCH_END, this.onStartTouchEnd, this);
        }
        if (this.scoreboardButton) {
            this.scoreboardButton.node.off('click', this.onScoreboardClicked, this);
            this.scoreboardButton.node.off(cc.Node.EventType.TOUCH_END, this.onScoreboardTouchEnd, this);
        }
        if (this.closeScoreboardButton) {
            this.closeScoreboardButton.node.off('click', this.onCloseScoreboardClicked, this);
            this.closeScoreboardButton.node.off(cc.Node.EventType.TOUCH_END, this.onCloseScoreboardTouchEnd, this);
        }
    };
    StartScene.prototype.onStartClicked = function () {
        var name = this.playerNameInput
            ? (this.playerNameInput.string.trim() || 'PLAYER')
            : 'PLAYER';
        // Pass name to game scene via localStorage so GameMgr can pick it up
        cc.sys.localStorage.setItem('sm_player_name', name);
        cc.director.loadScene('game');
    };
    StartScene.prototype.onScoreboardClicked = function () {
        if (!this.scoreboardPanel) {
            return;
        }
        var nowOpen = !this.scoreboardPanel.active;
        this.scoreboardPanel.active = nowOpen;
        if (nowOpen) {
            this.refreshScoreboard();
        }
    };
    StartScene.prototype.onCloseScoreboardClicked = function () {
        if (!this.scoreboardPanel) {
            return;
        }
        this.scoreboardPanel.active = false;
    };
    StartScene.prototype.refreshScoreboard = function () {
        if (!this.scoreListLabel) {
            return;
        }
        var entries = this.loadScores();
        if (entries.length === 0) {
            this.scoreListLabel.string = 'NO SCORES YET';
            return;
        }
        var lines = [];
        var maxRows = Math.min(entries.length, 10);
        for (var i = 0; i < maxRows; i++) {
            var e = entries[i];
            var name = (e.name + '          ').slice(0, 10);
            var score = ('000000' + e.score).slice(-6);
            lines.push((i + 1) + '. ' + name + '  ' + score);
        }
        this.scoreListLabel.string = lines.join('\n');
    };
    StartScene.prototype.loadScores = function () {
        try {
            var raw = cc.sys.localStorage.getItem(StartScene_1.SCORE_KEY);
            return raw ? JSON.parse(raw) : [];
        }
        catch (e) {
            return [];
        }
    };
    var StartScene_1;
    StartScene.SCORE_KEY = 'sm_scores';
    __decorate([
        property(cc.EditBox)
    ], StartScene.prototype, "playerNameInput", void 0);
    __decorate([
        property(cc.Button)
    ], StartScene.prototype, "startButton", void 0);
    __decorate([
        property(cc.Button)
    ], StartScene.prototype, "scoreboardButton", void 0);
    __decorate([
        property(cc.Label)
    ], StartScene.prototype, "lastScoreLabel", void 0);
    __decorate([
        property(cc.Label)
    ], StartScene.prototype, "scoreListLabel", void 0);
    __decorate([
        property(cc.Node)
    ], StartScene.prototype, "scoreboardPanel", void 0);
    __decorate([
        property(cc.Button)
    ], StartScene.prototype, "closeScoreboardButton", void 0);
    StartScene = StartScene_1 = __decorate([
        ccclass
    ], StartScene);
    return StartScene;
}(cc.Component));
exports.default = StartScene;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9TY3JpcHRzL1N0YXJ0U2NlbmUudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7Ozs7Ozs7Ozs7R0FVRzs7QUFFSCxjQUFjO0FBQ1IsSUFBQSxLQUF3QixFQUFFLENBQUMsVUFBVSxFQUFuQyxPQUFPLGFBQUEsRUFBRSxRQUFRLGNBQWtCLENBQUM7QUFRNUM7SUFBd0MsOEJBQVk7SUFBcEQ7UUFBQSxxRUEwSEM7UUF2SEcscUJBQWUsR0FBZSxJQUFJLENBQUM7UUFHbkMsaUJBQVcsR0FBYyxJQUFJLENBQUM7UUFHOUIsc0JBQWdCLEdBQWMsSUFBSSxDQUFDO1FBR25DLG9CQUFjLEdBQWEsSUFBSSxDQUFDO1FBR2hDLG9CQUFjLEdBQWEsSUFBSSxDQUFDO1FBR2hDLHFCQUFlLEdBQVksSUFBSSxDQUFDO1FBR2hDLDJCQUFxQixHQUFjLElBQUksQ0FBQztRQUd2QixxQkFBZSxHQUFHLGNBQU0sT0FBQSxLQUFJLENBQUMsY0FBYyxFQUFFLEVBQXJCLENBQXFCLENBQUM7UUFDOUMsMEJBQW9CLEdBQUcsY0FBTSxPQUFBLEtBQUksQ0FBQyxtQkFBbUIsRUFBRSxFQUExQixDQUEwQixDQUFDO1FBQ3hELCtCQUF5QixHQUFHLGNBQU0sT0FBQSxLQUFJLENBQUMsd0JBQXdCLEVBQUUsRUFBL0IsQ0FBK0IsQ0FBQzs7SUFnR3ZGLENBQUM7bUJBMUhvQixVQUFVO0lBNEIzQiwyQkFBTSxHQUFOO1FBQ0kseUJBQXlCO1FBQ3pCLElBQU0sU0FBUyxHQUFHLEVBQUUsQ0FBQyxHQUFHLENBQUMsWUFBWSxDQUFDLE9BQU8sQ0FBQyxlQUFlLENBQUMsQ0FBQztRQUMvRCxJQUFJLElBQUksQ0FBQyxjQUFjLEVBQUU7WUFDckIsSUFBSSxTQUFTLEtBQUssSUFBSSxFQUFFO2dCQUNwQixJQUFJLENBQUMsY0FBYyxDQUFDLE1BQU0sR0FBRyxjQUFjLEdBQUcsQ0FBQyxRQUFRLEdBQUcsU0FBUyxDQUFDLENBQUMsS0FBSyxDQUFDLENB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RDtRQURDLFFBQVEsQ0FBQyxFQUFFLENBQUMsT0FBTyxDQUFDO3VEQUNjO0lBR25DO1FBREMsUUFBUSxDQUFDLEVBQUUsQ0FBQyxNQUFNLENBQUM7bURBQ1U7SUFHOUI7UUFEQyxRQUFRLENBQUMsRUFBRSxDQUFDLE1BQU0sQ0FBQzt3REFDZTtJQUduQztRQURDLFFBQVEsQ0FBQyxFQUFFLENBQUMsS0FBSyxDQUFDO3NEQUNhO0lBR2hDO1FBREMsUUFBUSxDQUFDLEVBQUUsQ0FBQyxLQUFLLENBQUM7c0RBQ2E7SUFHaEM7UUFEQyxRQUFRLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQzt1REFDYztJQUdoQztRQURDLFFBQVEsQ0FBQyxFQUFFLENBQUMsTUFBTSxDQUFDOzZEQUNvQjtJQXJCdkIsVUFBVTtRQUQ5QixPQUFPO09BQ2EsVUFBVSxDQTBIOUI7SUFBRCxpQkFBQztDQTFIRCxBQTBIQyxDQTFIdUMsRUFBRSxDQUFDLFNBQVMsR0EwSG5EO2tCQTFIb0IsVUFBVSIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbIi8qKlxuICogU3RhcnRTY2VuZS50c1xuICogQXR0YWNoIHRvIGEgbm9kZSBpbiBzdGFydC5maXJlIHNjZW5lLlxuICogV2lyZSB1cCB0aGUgQHByb3BlcnR5IGZpZWxkcyBpbiB0aGUgQ29jb3MgSW5zcGVjdG9yOlxuICogICAtIHBsYXllck5hbWVJbnB1dCAgOiBjYy5FZGl0Qm94ICAocGxheWVyIG5hbWUgZmllbGQpXG4gKiAgIC0gc3RhcnRCdXR0b24gICAgICA6IGNjLkJ1dHRvbiAgIChTVEFSVCBHQU1FIGJ1dHRvbilcbiAqICAgLSBzY29yZWJvYXJkQnV0dG9uIDogY2MuQnV0dG9uICAgKFNDT1JFQk9BUkQgYnV0dG9uKVxuICogICAtIGxhc3RTY29yZUxhYmVsICAgOiBjYy5MYWJlbCAgICAoc2hvd3Mgc2NvcmUgZnJvbSBsYXN0IGdhbWUsIGhpZGRlbiBpZiBub25lKVxuICogICAtIHNjb3JlTGlzdExhYmVsICAgOiBjYy5MYWJlbCAgICAobXVsdGktbGluZSB0b3AtMTAgc2NvcmVib2FyZClcbiAqICAgLSBzY29yZWJvYXJkUGFuZWwgIDogY2MuTm9kZSAgICAgKHBhbmVsIHRvIHNob3cvaGlkZSBmb3Igc2NvcmVib2FyZClcbiAqL1xuXG4vLyBAdHMtbm9jaGVja1xuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gY2MuX2RlY29yYXRvcjtcblxuaW50ZXJmYWNlIFNjb3JlRW50cnkge1xuICAgIG5hbWU6IHN0cmluZztcbiAgICBzY29yZTogbnVtYmVyO1xufVxuXG5AY2NjbGFzc1xuZXhwb3J0IGRlZmF1bHQgY2xhc3MgU3RhcnRTY2VuZSBleHRlbmRzIGNjLkNvbXBvbmVudCB7XG5cbiAgICBAcHJvcGVydHkoY2MuRWRpdEJveClcbiAgICBwbGF5ZXJOYW1lSW5wdXQ6IGNjLkVkaXRCb3ggPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KGNjLkJ1dHRvbilcbiAgICBzdGFydEJ1dHRvbjogY2MuQnV0dG9uID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eShjYy5CdXR0b24pXG4gICAgc2NvcmVib2FyZEJ1dHRvbjogY2MuQnV0dG9uID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eShjYy5MYWJlbClcbiAgICBsYXN0U2NvcmVMYWJlbDogY2MuTGFiZWwgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KGNjLkxhYmVsKVxuICAgIHNjb3JlTGlzdExhYmVsOiBjYy5MYWJlbCA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoY2MuTm9kZSlcbiAgICBzY29yZWJvYXJkUGFuZWw6IGNjLk5vZGUgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KGNjLkJ1dHRvbilcbiAgICBjbG9zZVNjb3JlYm9hcmRCdXR0b246IGNjLkJ1dHRvbiA9IG51bGw7XG5cbiAgICBwcml2YXRlIHN0YXRpYyByZWFkb25seSBTQ09SRV9LRVkgPSAnc21fc2NvcmVzJztcbiAgICBwcml2YXRlIHJlYWRvbmx5IG9uU3RhcnRUb3VjaEVuZCA9ICgpID0+IHRoaXMub25TdGFydENsaWNrZWQoKTtcbiAgICBwcml2YXRlIHJlYWRvbmx5IG9uU2NvcmVib2FyZFRvdWNoRW5kID0gKCkgPT4gdGhpcy5vblNjb3JlYm9hcmRDbGlja2VkKCk7XG4gICAgcHJpdmF0ZSByZWFkb25seSBvbkNsb3NlU2NvcmVib2FyZFRvdWNoRW5kID0gKCkgPT4gdGhpcy5vbkNsb3NlU2NvcmVib2FyZENsaWNrZWQoKTtcblxuICAgIG9uTG9hZCgpIHtcbiAgICAgICAgLy8gU2hvdyBsYXN0IHNjb3JlIGlmIGFueVxuICAgICAgICBjb25zdCBsYXN0U2NvcmUgPSBjYy5zeXMubG9jYWxTdG9yYWdlLmdldEl0ZW0oJ3NtX2xhc3Rfc2NvcmUnKTtcbiAgICAgICAgaWYgKHRoaXMubGFzdFNjb3JlTGFiZWwpIHtcbiAgICAgICAgICAgIGlmIChsYXN0U2NvcmUgIT09IG51bGwpIHtcbiAgICAgICAgICAgICAgICB0aGlzLmxhc3RTY29yZUxhYmVsLnN0cmluZyA9ICdMQVNUIFNDT1JFOiAnICsgKCcwMDAwMDAnICsgbGFzdFNjb3JlKS5zbGljZSgtNik7XG4gICAgICAgICAgICAgICAgdGhpcy5sYXN0U2NvcmVMYWJlbC5ub2RlLmFjdGl2ZSA9IHRydWU7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIHRoaXMubGFzdFNjb3JlTGFiZWwubm9kZS5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIC8vIEhpZGUgc2NvcmVib2FyZCBwYW5lbCBpbml0aWFsbHlcbiAgICAgICAgaWYgKHRoaXMuc2NvcmVib2FyZFBhbmVsKSB7XG4gICAgICAgICAgICB0aGlzLnNjb3JlYm9hcmRQYW5lbC5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIFdpcmUgYnV0dG9uIGNsaWNrIGhhbmRsZXJzXG4gICAgICAgIGlmICh0aGlzLnN0YXJ0QnV0dG9uKSB7XG4gICAgICAgICAgICB0aGlzLnN0YXJ0QnV0dG9uLm5vZGUub24oJ2NsaWNrJywgdGhpcy5vblN0YXJ0Q2xpY2tlZCwgdGhpcyk7XG4gICAgICAgICAgICB0aGlzLnN0YXJ0QnV0dG9uLm5vZGUub24oY2MuTm9kZS5FdmVudFR5cGUuVE9VQ0hfRU5ELCB0aGlzLm9uU3RhcnRUb3VjaEVuZCwgdGhpcyk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHRoaXMuc2NvcmVib2FyZEJ1dHRvbikge1xuICAgICAgICAgICAgdGhpcy5zY29yZWJvYXJkQnV0dG9uLm5vZGUub24oJ2NsaWNrJywgdGhpcy5vblNjb3JlYm9hcmRDbGlja2VkLCB0aGlzKTtcbiAgICAgICAgICAgIHRoaXMuc2NvcmVib2FyZEJ1dHRvbi5ub2RlLm9uKGNjLk5vZGUuRXZlbnRUeXBlLlRPVUNIX0VORCwgdGhpcy5vblNjb3JlYm9hcmRUb3VjaEVuZCwgdGhpcyk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHRoaXMuY2xvc2VTY29yZWJvYXJkQnV0dG9uKSB7XG4gICAgICAgICAgICB0aGlzLmNsb3NlU2NvcmVib2FyZEJ1dHRvbi5ub2RlLm9uKCdjbGljaycsIHRoaXMub25DbG9zZVNjb3JlYm9hcmRDbGlja2VkLCB0aGlzKTtcbiAgICAgICAgICAgIHRoaXMuY2xvc2VTY29yZWJvYXJkQnV0dG9uLm5vZGUub24oY2MuTm9kZS5FdmVudFR5cGUuVE9VQ0hfRU5ELCB0aGlzLm9uQ2xvc2VTY29yZWJvYXJkVG91Y2hFbmQsIHRoaXMpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgb25EZXN0cm95KCkge1xuICAgICAgICBpZiAodGhpcy5zdGFydEJ1dHRvbikge1xuICAgICAgICAgICAgdGhpcy5zdGFydEJ1dHRvbi5ub2RlLm9mZignY2xpY2snLCB0aGlzLm9uU3RhcnRDbGlja2VkLCB0aGlzKTtcbiAgICAgICAgICAgIHRoaXMuc3RhcnRCdXR0b24ubm9kZS5vZmYoY2MuTm9kZS5FdmVudFR5cGUuVE9VQ0hfRU5ELCB0aGlzLm9uU3RhcnRUb3VjaEVuZCwgdGhpcyk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHRoaXMuc2NvcmVib2FyZEJ1dHRvbikge1xuICAgICAgICAgICAgdGhpcy5zY29yZWJvYXJkQnV0dG9uLm5vZGUub2ZmKCdjbGljaycsIHRoaXMub25TY29yZWJvYXJkQ2xpY2tlZCwgdGhpcyk7XG4gICAgICAgICAgICB0aGlzLnNjb3JlYm9hcmRCdXR0b24ubm9kZS5vZmYoY2MuTm9kZS5FdmVudFR5cGUuVE9VQ0hfRU5ELCB0aGlzLm9uU2NvcmVib2FyZFRvdWNoRW5kLCB0aGlzKTtcbiAgICAgICAgfVxuICAgICAgICBpZiAodGhpcy5jbG9zZVNjb3JlYm9hcmRCdXR0b24pIHtcbiAgICAgICAgICAgIHRoaXMuY2xvc2VTY29yZWJvYXJkQnV0dG9uLm5vZGUub2ZmKCdjbGljaycsIHRoaXMub25DbG9zZVNjb3JlYm9hcmRDbGlja2VkLCB0aGlzKTtcbiAgICAgICAgICAgIHRoaXMuY2xvc2VTY29yZWJvYXJkQnV0dG9uLm5vZGUub2ZmKGNjLk5vZGUuRXZlbnRUeXBlLlRPVUNIX0VORCwgdGhpcy5vbkNsb3NlU2NvcmVib2FyZFRvdWNoRW5kLCB0aGlzKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHByaXZhdGUgb25TdGFydENsaWNrZWQoKSB7XG4gICAgICAgIGNvbnN0IG5hbWUgPSB0aGlzLnBsYXllck5hbWVJbnB1dFxuICAgICAgICAgICAgPyAodGhpcy5wbGF5ZXJOYW1lSW5wdXQuc3RyaW5nLnRyaW0oKSB8fCAnUExBWUVSJylcbiAgICAgICAgICAgIDogJ1BMQVlFUic7XG4gICAgICAgIC8vIFBhc3MgbmFtZSB0byBnYW1lIHNjZW5lIHZpYSBsb2NhbFN0b3JhZ2Ugc28gR2FtZU1nciBjYW4gcGljayBpdCB1cFxuICAgICAgICBjYy5zeXMubG9jYWxTdG9yYWdlLnNldEl0ZW0oJ3NtX3BsYXllcl9uYW1lJywgbmFtZSk7XG4gICAgICAgIGNjLmRpcmVjdG9yLmxvYWRTY2VuZSgnZ2FtZScpO1xuICAgIH1cblxuICAgIHByaXZhdGUgb25TY29yZWJvYXJkQ2xpY2tlZCgpIHtcbiAgICAgICAgaWYgKCF0aGlzLnNjb3JlYm9hcmRQYW5lbCkgeyByZXR1cm47IH1cbiAgICAgICAgY29uc3Qgbm93T3BlbiA9ICF0aGlzLnNjb3JlYm9hcmRQYW5lbC5hY3RpdmU7XG4gICAgICAgIHRoaXMuc2NvcmVib2FyZFBhbmVsLmFjdGl2ZSA9IG5vd09wZW47XG4gICAgICAgIGlmIChub3dPcGVuKSB7IHRoaXMucmVmcmVzaFNjb3JlYm9hcmQoKTsgfVxuICAgIH1cblxuICAgIHByaXZhdGUgb25DbG9zZVNjb3JlYm9hcmRDbGlja2VkKCkge1xuICAgICAgICBpZiAoIXRoaXMuc2NvcmVib2FyZFBhbmVsKSB7IHJldHVybjsgfVxuICAgICAgICB0aGlzLnNjb3JlYm9hcmRQYW5lbC5hY3RpdmUgPSBmYWxzZTtcbiAgICB9XG5cbiAgICBwcml2YXRlIHJlZnJlc2hTY29yZWJvYXJkKCkge1xuICAgICAgICBpZiAoIXRoaXMuc2NvcmVMaXN0TGFiZWwpIHsgcmV0dXJuOyB9XG4gICAgICAgIGNvbnN0IGVudHJpZXMgPSB0aGlzLmxvYWRTY29yZXMoKTtcbiAgICAgICAgaWYgKGVudHJpZXMubGVuZ3RoID09PSAwKSB7XG4gICAgICAgICAgICB0aGlzLnNjb3JlTGlzdExhYmVsLnN0cmluZyA9ICdOTyBTQ09SRVMgWUVUJztcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBsaW5lczogc3RyaW5nW10gPSBbXTtcbiAgICAgICAgY29uc3QgbWF4Um93cyA9IE1hdGgubWluKGVudHJpZXMubGVuZ3RoLCAxMCk7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgbWF4Um93czsgaSsrKSB7XG4gICAgICAgICAgICBjb25zdCBlID0gZW50cmllc1tpXTtcbiAgICAgICAgICAgIGNvbnN0IG5hbWUgPSAoZS5uYW1lICsgJyAgICAgICAgICAnKS5zbGljZSgwLCAxMCk7XG4gICAgICAgICAgICBjb25zdCBzY29yZSA9ICgnMDAwMDAwJyArIGUuc2NvcmUpLnNsaWNlKC02KTtcbiAgICAgICAgICAgIGxpbmVzLnB1c2goKGkgKyAxKSArICcuICcgKyBuYW1lICsgJyAgJyArIHNjb3JlKTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLnNjb3JlTGlzdExhYmVsLnN0cmluZyA9IGxpbmVzLmpvaW4oJ1xcbicpO1xuICAgIH1cblxuICAgIHByaXZhdGUgbG9hZFNjb3JlcygpOiBTY29yZUVudHJ5W10ge1xuICAgICAgICB0cnkge1xuICAgICAgICAgICAgY29uc3QgcmF3ID0gY2Muc3lzLmxvY2FsU3RvcmFnZS5nZXRJdGVtKFN0YXJ0U2NlbmUuU0NPUkVfS0VZKTtcbiAgICAgICAgICAgIHJldHVybiByYXcgPyAoSlNPTi5wYXJzZShyYXcpIGFzIFNjb3JlRW50cnlbXSkgOiBbXTtcbiAgICAgICAgfSBjYXRjaCAoZSkge1xuICAgICAgICAgICAgcmV0dXJuIFtdO1xuICAgICAgICB9XG4gICAgfVxufVxuIl19
//------QC-SOURCE-SPLIT------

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
// @ts-nocheck
var ccclass = cc._decorator.ccclass;
var StartupMgr = /** @class */ (function (_super) {
    __extends(StartupMgr, _super);
    function StartupMgr() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    StartupMgr = __decorate([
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9TY3JpcHRzL1N0YXJ0dXBNZ3IudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLGNBQWM7QUFDTixJQUFBLE9BQU8sR0FBSyxFQUFFLENBQUMsVUFBVSxRQUFsQixDQUFtQjtBQUVsQztJQUF3Qyw4QkFBWTtJQUFwRDs7SUFBc0QsQ0FBQztJQUFsQyxVQUFVO1FBRDlCLE9BQU87T0FDYSxVQUFVLENBQXdCO0lBQUQsaUJBQUM7Q0FBdkQsQUFBdUQsQ0FBZixFQUFFLENBQUMsU0FBUyxHQUFHO2tCQUFsQyxVQUFVIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiLy8gQHRzLW5vY2hlY2tcbmNvbnN0IHsgY2NjbGFzcyB9ID0gY2MuX2RlY29yYXRvcjtcbkBjY2NsYXNzXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBTdGFydHVwTWdyIGV4dGVuZHMgY2MuQ29tcG9uZW50IHt9XG4iXX0=
//------QC-SOURCE-SPLIT------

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
// @ts-nocheck
var Player_1 = require("./Player");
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
        _this.worldObjects = null;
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
        _this.questionBlockSound = null;
        _this.coinSound = null;
        _this.flowerTouchSound = null;
        _this.mushroomSound = null;
        _this.starSound = null;
        _this.gameOverSceneName = 'game_over';
        _this.victorySceneName = 'victory';
        _this.debugCollider = null;
        _this.physicManager = null;
        _this.coinsCollected = 0; // Only coins increment score
        _this.highestScore = 0;
        _this.pause = false;
        _this.inGame = false;
        _this.maxLives = 3;
        _this.lives = 3;
        _this.totalTime = 60;
        _this.remainTime = 60;
        _this.selectedLevel = 1;
        _this.coins = 0;
        _this.COIN_POINTS = 1;
        _this.QUESTION_BLOCK_POINTS = 50;
        _this.MUSHROOM_POINTS = 200;
        _this.STAR_POINTS = 300;
        _this.ENEMY_POINTS = 100;
        _this.hudScoreLabel = null;
        _this.hudCoinLabel = null;
        _this.hudTimeLabel = null;
        _this.hudHeartsLabel = null;
        _this.sideScoreLabel = null;
        _this.sideLivesLabel = null;
        _this.sideTimerLabel = null;
        _this.playerName = 'PLAYER';
        _this.cameraBaseY = -62;
        _this.cameraLeadX = 52;
        _this.tileSize = 16;
        _this.stageTileLength = 162;
        _this.stageStartX = -152;
        _this.groundTopY = -168;
        _this.flagX = 0;
        _this.cameraMaxX = 0;
        _this.levelCleared = false;
        return _this;
    }
    GameMgr_1 = GameMgr;
    GameMgr.prototype.onLoad = function () {
        this.physicManager = cc.director.getPhysicsManager();
        this.physicManager.enabled = true;
        this.physicManager.gravity = cc.v2(0, -200);
        cc.systemEvent.on(cc.SystemEvent.EventType.KEY_DOWN, this.onKeyDown, this);
        var canvas = cc.find("Canvas");
        if (canvas) {
            canvas.on(cc.Node.EventType.TOUCH_START, this.ensureBgmPlaying, this);
        }
    };
    GameMgr.prototype.start = function () {
        // Pick up player name passed from the start scene
        var savedName = cc.sys.localStorage.getItem('sm_player_name');
        if (savedName) {
            this.playerName = savedName.trim() || 'PLAYER';
        }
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
        // Auto-start the game immediately (no startup overlay needed)
        this.gameStart();
    };
    GameMgr.prototype.onDestroy = function () {
        cc.systemEvent.off(cc.SystemEvent.EventType.KEY_DOWN, this.onKeyDown, this);
        var canvas = cc.find("Canvas");
        if (canvas) {
            canvas.off(cc.Node.EventType.TOUCH_START, this.ensureBgmPlaying, this);
        }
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
        if (this.sideTimerLabel) {
            this.sideTimerLabel.string = 'TIME\n' + Math.ceil(this.remainTime);
        }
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
        if (this.debugCollider) {
            this.debugCollider.y = 22;
        }
    };
    GameMgr.prototype.gameStart = function () {
        if (this.startIcon) {
            this.startIcon.active = false;
        }
        this.inGame = true;
        this.levelCleared = false;
        this.buildWorld11();
        if (this.coinsCollected > this.highestScore) {
            this.updateHighestScore(this.coinsCollected);
        }
        this.coinsCollected = 0;
        this.updateScore();
        this.coins = 0;
        this.lives = this.maxLives;
        this.remainTime = this.totalTime;
        this.updateLifeLabel();
        this.updateTimerLabel();
        this.updateCoinLabel();
        this.player.node.active = true;
        this.player.setRebornPosition(cc.v2(this.tileToX(2), this.groundTopY + 1));
        this.player.setHorizontalBounds(this.tileToX(0) - 8, this.tileToX(this.stageTileLength));
        this.player.reborn();
        this.camera.position = cc.v2(this.tileToX(8), this.cameraBaseY);
        this.ensureBgmPlaying();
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
        GameMgr_1.saveScore(this.playerName, this.coinsCollected);
        cc.sys.localStorage.setItem('sm_last_score', String(this.coinsCollected));
        this.goToResultScene(this.gameOverSceneName, 'GAME OVER');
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
        this.addPoints(this.ENEMY_POINTS);
    };
    GameMgr.prototype.onQuestionBlockTriggered = function () {
        this.addPoints(this.QUESTION_BLOCK_POINTS);
    };
    GameMgr.prototype.onMushroomCollected = function () {
        this.addPoints(this.MUSHROOM_POINTS);
    };
    GameMgr.prototype.onStarCollected = function () {
        this.addPoints(this.STAR_POINTS);
    };
    GameMgr.prototype.onPlayerDamaged = function () {
        if (!this.inGame) {
            return;
        }
        this.loseLife();
    };
    GameMgr.prototype.setPlayerName = function (name) {
        this.playerName = (name || 'PLAYER').trim() || 'PLAYER';
    };
    GameMgr.saveScore = function (name, score) {
        var raw = cc.sys.localStorage.getItem(GameMgr_1.SCORE_KEY);
        var entries = raw ? JSON.parse(raw) : [];
        entries.push({ name: (name || 'PLAYER').trim(), score: score });
        entries.sort(function (a, b) { return b.score - a.score; });
        if (entries.length > 10) {
            entries.length = 10;
        }
        cc.sys.localStorage.setItem(GameMgr_1.SCORE_KEY, JSON.stringify(entries));
    };
    GameMgr.prototype.applyLevelConfig = function (level) {
        this.selectedLevel = level;
        if (level === 2) {
            this.totalTime = 95;
        }
        else {
            this.totalTime = 120;
        }
        this.remainTime = this.totalTime;
    };
    GameMgr.prototype.onKeyDown = function (event) {
        this.ensureBgmPlaying();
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
        // --- Side-panel HUD: wired via @property in the editor ---
        // sideScoreLabel and sideLivesLabel are assigned in Cocos Creator inspector
        if (this.sideScoreLabel) {
            this.sideScoreLabel.string = 'SCORE\n000000';
        }
        if (this.sideLivesLabel) {
            this.sideLivesLabel.string = 'LIVES\n\u2665 \u2665 \u2665';
        }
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
        this.addPoints(this.COIN_POINTS);
        this.updateScore();
        this.updateCoinLabel();
    };
    GameMgr.prototype.addPoints = function (points) {
        this.coinsCollected += points;
        this.updateScore();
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
        if (this.sideLivesLabel) {
            var hearts = '';
            for (var i = 0; i < this.maxLives; i++) {
                if (i > 0) {
                    hearts += ' ';
                }
                hearts += i < this.lives ? '\u2665' : '\u2661';
            }
            this.sideLivesLabel.string = "LIVES\n" + this.lives + " " + hearts;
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
        if (!this.highestScoreNode) {
            return;
        }
        var label = this.highestScoreNode.getComponent(cc.Label);
        if (label) {
            label.string = (Array(4).join("0") + this.highestScore.toString()).slice(-4);
        }
    };
    GameMgr.prototype.updateScore = function () {
        // Score is just coins collected
        var padded = ('000000' + this.coinsCollected).slice(-6);
        if (this.scoreNode) {
            this.scoreNode.getComponent(cc.Label).string = padded.slice(-4);
        }
        if (this.hudScoreLabel) {
            this.hudScoreLabel.string = padded;
        }
        if (this.sideScoreLabel) {
            this.sideScoreLabel.string = 'SCORE\n' + padded;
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
            [136, 162],
        ];
        for (var i = 0; i < groundSegments.length; i++) {
            this.spawnGroundSegment(groundSegments[i][0], groundSegments[i][1]);
        }
        this.spawnBrickBlock(this.tileToX(16), this.groundTopY + 52);
        this.spawnBrickBlock(this.tileToX(18), this.groundTopY + 52);
        this.spawnBrickBlock(this.tileToX(20), this.groundTopY + 52);
        this.spawnPipe(38, 2);
        this.spawnPipe(46, 3);
        this.spawnPipe(56, 4);
        this.spawnPipe(66, 4);
        // --- Floating platforms & block rows mid-stage ---
        this.spawnBlockPlatform(this.tileToX(78), this.groundTopY + 28, 3);
        this.spawnBrickBlock(this.tileToX(77), this.groundTopY + 80);
        this.spawnBrickBlock(this.tileToX(79), this.groundTopY + 80);
        this.spawnBlockPlatform(this.tileToX(92), this.groundTopY + 36, 2);
        this.spawnBlockPlatform(this.tileToX(101), this.groundTopY + 96, 2);
        this.spawnBlockPlatform(this.tileToX(111), this.groundTopY + 52, 3);
        this.spawnBrickBlock(this.tileToX(106), this.groundTopY + 92);
        this.spawnBlockPlatform(this.tileToX(124), this.groundTopY + 36, 4);
        this.spawnBlockPlatform(this.tileToX(136), this.groundTopY + 92, 3);
        this.spawnBlockPlatform(this.tileToX(145), this.groundTopY + 48, 2);
        this.spawnBrickBlock(this.tileToX(122), this.groundTopY + 84);
        this.spawnBrickBlock(this.tileToX(124), this.groundTopY + 84);
        this.resetWorldObjects();
        for (var step = 0; step < 5; step++) {
            var tx = 148 + step;
            for (var h = 0; h <= step; h++) {
                this.spawnBrickBlock(this.tileToX(tx), this.groundTopY + 8 + h * this.tileSize);
            }
        }
        this.spawnFlagpole(158);
        // Coins: row above ground near start
        for (var t = 1; t <= 11; t++) {
            this.spawnCoin(this.tileToX(t), this.groundTopY + 28);
        }
        // Coins: above first block row
        for (var t = 16; t <= 20; t++) {
            this.spawnCoin(this.tileToX(t), this.groundTopY + 84);
        }
        // Coins: on mid-stage floating platform
        for (var t = 76; t <= 78; t++) {
            this.spawnCoin(this.tileToX(t), this.groundTopY + 56);
        }
        // Coins: small cluster after first pipe section
        for (var t = 112; t <= 118; t++) {
            this.spawnCoin(this.tileToX(t), this.groundTopY + 28);
        }
        // Coins: on second mid-stage platform
        for (var t = 124; t <= 127; t++) {
            this.spawnCoin(this.tileToX(t), this.groundTopY + 64);
        }
        // Coins: third platform row
        for (var t = 136; t <= 138; t++) {
            this.spawnCoin(this.tileToX(t), this.groundTopY + 120);
        }
        // Coins: on the final pyramid
        for (var step = 0; step < 5; step++) {
            var tx = 148 + step;
            var coinY = this.groundTopY + 28 + step * this.tileSize;
            this.spawnCoin(this.tileToX(tx), coinY);
        }
        this.flagX = this.tileToX(158);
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
        node.addComponent("BrickBlock");
    };
    GameMgr.prototype.resetWorldObjects = function () {
        var parent = this.worldObjects || this.platforms;
        // Remove previously spawned dynamic world objects
        if (this.worldObjects) {
            this.worldObjects.removeAllChildren();
        }
        // Enemies
        this.spawnEnemy(this.tileToX(22), this.groundTopY + 11);
        this.spawnEnemy(this.tileToX(50), this.groundTopY + 11);
        this.spawnEnemy(this.tileToX(53), this.groundTopY + 11);
        this.spawnEnemy(this.tileToX(111), this.groundTopY + 11);
        this.spawnEnemy(this.tileToX(125), this.groundTopY + 11);
        this.spawnEnemy(this.tileToX(140), this.groundTopY + 11);
        // Flowers on pipes
        this.spawnFlower(this.tileToX(46) + this.tileSize / 2, this.groundTopY + 3 * this.tileSize + 8);
        this.spawnFlower(this.tileToX(56) + this.tileSize / 2, this.groundTopY + 4 * this.tileSize + 8);
        this.spawnFlower(this.tileToX(66) + this.tileSize / 2, this.groundTopY + 4 * this.tileSize + 8);
        // Question blocks
        this.spawnQuestionBlock(this.tileToX(17), this.groundTopY + 52);
        this.spawnQuestionBlock(this.tileToX(19), this.groundTopY + 52);
        this.spawnQuestionBlock(this.tileToX(24), this.groundTopY + 84);
        this.spawnQuestionBlock(this.tileToX(78), this.groundTopY + 84);
        this.spawnQuestionBlock(this.tileToX(105), this.groundTopY + 92);
        this.spawnQuestionBlock(this.tileToX(107), this.groundTopY + 92);
        this.spawnQuestionBlock(this.tileToX(123), this.groundTopY + 84);
    };
    GameMgr.prototype.spawnEnemy = function (x, y) {
        var parent = this.worldObjects || this.platforms;
        var enemyNode = new cc.Node('Enemy');
        enemyNode.parent = parent;
        enemyNode.position = cc.v2(x, y);
        var rb = enemyNode.addComponent(cc.RigidBody);
        rb.type = cc.RigidBodyType.Dynamic;
        rb.gravityScale = 1;
        rb.fixedRotation = true;
        rb.enabledContactListener = true;
        var collider = enemyNode.addComponent(cc.PhysicsBoxCollider);
        collider.size = cc.size(14, 14);
        collider.apply();
        enemyNode.addComponent("Enemy");
    };
    GameMgr.prototype.spawnFlower = function (x, y) {
        var parent = this.worldObjects || this.platforms;
        var flowerNode = new cc.Node('FlowerEnemy');
        flowerNode.parent = parent;
        flowerNode.position = cc.v2(x, y);
        flowerNode.width = 16;
        flowerNode.height = 16;
        var rb = flowerNode.addComponent(cc.RigidBody);
        rb.type = cc.RigidBodyType.Static;
        rb.enabledContactListener = true;
        var collider = flowerNode.addComponent(cc.PhysicsBoxCollider);
        collider.sensor = true;
        collider.size = cc.size(14, 14);
        collider.apply();
        flowerNode.addComponent(cc.Sprite);
        var flower = flowerNode.addComponent('FlowerEnemy');
        if (flower) {
            flower.touchSound = this.flowerTouchSound;
        }
    };
    GameMgr.prototype.spawnQuestionBlock = function (x, y) {
        var parent = this.worldObjects || this.platforms;
        var blockNode = new cc.Node('QuestionBlock');
        blockNode.parent = parent;
        blockNode.position = cc.v2(x, y);
        var rb = blockNode.addComponent(cc.RigidBody);
        rb.type = cc.RigidBodyType.Static;
        rb.enabledContactListener = true;
        var collider = blockNode.addComponent(cc.PhysicsBoxCollider);
        collider.size = cc.size(this.tileSize, this.tileSize);
        collider.apply();
        blockNode.addComponent(cc.Sprite);
        var questionBlock = blockNode.addComponent("QuestionBlock");
        if (questionBlock) {
            questionBlock.hitSound = this.questionBlockSound;
            questionBlock.mushroomSound = this.mushroomSound;
            questionBlock.starSound = this.starSound;
        }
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
        var coin = node.addComponent("Coin");
        if (coin) {
            coin.collectSound = this.coinSound;
        }
    };
    GameMgr.prototype.onReachFlagpole = function () {
        this.levelCleared = true;
        this.inGame = false;
        if (this.startIcon) {
            this.startIcon.active = false;
        }
        cc.audioEngine.stopMusic();
        GameMgr_1.saveScore(this.playerName, this.coinsCollected);
        cc.sys.localStorage.setItem('sm_last_score', String(this.coinsCollected));
        this.goToResultScene(this.victorySceneName, 'VICTORY');
    };
    GameMgr.prototype.goToResultScene = function (sceneName, resultText) {
        cc.sys.localStorage.setItem('sm_last_result', resultText || 'RESULT');
        cc.sys.localStorage.setItem('sm_last_player', this.playerName || 'PLAYER');
        if (sceneName && sceneName.trim().length > 0) {
            cc.director.loadScene(sceneName.trim());
            return;
        }
        cc.director.loadScene('start');
    };
    GameMgr.prototype.ensureBgmPlaying = function () {
        if (!this.bgm || !this.inGame) {
            return;
        }
        if (cc.audioEngine.isMusicPlaying && cc.audioEngine.isMusicPlaying()) {
            return;
        }
        cc.audioEngine.stopMusic();
        cc.audioEngine.playMusic(this.bgm, true);
        cc.audioEngine.setMusicVolume(1);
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
    var GameMgr_1;
    GameMgr.SCORE_KEY = 'sm_scores';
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
        property(cc.Node)
    ], GameMgr.prototype, "worldObjects", void 0);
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
    __decorate([
        property({ type: cc.AudioClip })
    ], GameMgr.prototype, "questionBlockSound", void 0);
    __decorate([
        property({ type: cc.AudioClip })
    ], GameMgr.prototype, "coinSound", void 0);
    __decorate([
        property({ type: cc.AudioClip })
    ], GameMgr.prototype, "flowerTouchSound", void 0);
    __decorate([
        property({ type: cc.AudioClip })
    ], GameMgr.prototype, "mushroomSound", void 0);
    __decorate([
        property({ type: cc.AudioClip })
    ], GameMgr.prototype, "starSound", void 0);
    __decorate([
        property()
    ], GameMgr.prototype, "gameOverSceneName", void 0);
    __decorate([
        property()
    ], GameMgr.prototype, "victorySceneName", void 0);
    __decorate([
        property(cc.Label)
    ], GameMgr.prototype, "sideScoreLabel", void 0);
    __decorate([
        property(cc.Label)
    ], GameMgr.prototype, "sideLivesLabel", void 0);
    __decorate([
        property(cc.Label)
    ], GameMgr.prototype, "sideTimerLabel", void 0);
    GameMgr = GameMgr_1 = __decorate([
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9TY3JpcHRzL0dhbWVNZ3IudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLGNBQWM7QUFDZCxtQ0FBOEI7QUFFeEIsSUFBQSxLQUF3QixFQUFFLENBQUMsVUFBVSxFQUFuQyxPQUFPLGFBQUEsRUFBRSxRQUFRLGNBQWtCLENBQUM7QUFHNUM7SUFBcUMsMkJBQVk7SUFBakQ7UUFBQSxxRUFxN0JDO1FBbjdCRyxlQUFTLEdBQVksS0FBSyxDQUFDO1FBRzNCLGdCQUFVLEdBQVksSUFBSSxDQUFDO1FBRzNCLFVBQUksR0FBWSxJQUFJLENBQUM7UUFHckIsWUFBTSxHQUFXLElBQUksQ0FBQztRQUd0QixlQUFTLEdBQVksSUFBSSxDQUFDO1FBRzFCLGtCQUFZLEdBQVksSUFBSSxDQUFDO1FBRzdCLHFCQUFlLEdBQWdCLEVBQUUsQ0FBQztRQUdsQyxlQUFTLEdBQVksSUFBSSxDQUFDO1FBRzFCLGVBQVMsR0FBWSxJQUFJLENBQUM7UUFHMUIsZUFBUyxHQUFZLElBQUksQ0FBQztRQUcxQixzQkFBZ0IsR0FBWSxJQUFJLENBQUM7UUFHakMsWUFBTSxHQUFZLElBQUksQ0FBQztRQUd2QixlQUFTLEdBQWEsSUFBSSxDQUFDO1FBRzNCLGdCQUFVLEdBQWEsSUFBSSxDQUFDO1FBRzVCLG9CQUFjLEdBQWEsSUFBSSxDQUFDO1FBR2hDLFNBQUcsR0FBaUIsSUFBSSxDQUFDO1FBR3pCLHdCQUFrQixHQUFpQixJQUFJLENBQUM7UUFHeEMsZUFBUyxHQUFpQixJQUFJLENBQUM7UUFHL0Isc0JBQWdCLEdBQWlCLElBQUksQ0FBQztRQUd0QyxtQkFBYSxHQUFpQixJQUFJLENBQUM7UUFHbkMsZUFBUyxHQUFpQixJQUFJLENBQUM7UUFHL0IsdUJBQWlCLEdBQVcsV0FBVyxDQUFDO1FBR3hDLHNCQUFnQixHQUFXLFNBQVMsQ0FBQztRQUVyQyxtQkFBYSxHQUFZLElBQUksQ0FBQztRQUV0QixtQkFBYSxHQUFzQixJQUFJLENBQUM7UUFDeEMsb0JBQWMsR0FBVyxDQUFDLENBQUMsQ0FBQyw2QkFBNkI7UUFDekQsa0JBQVksR0FBVyxDQUFDLENBQUM7UUFDekIsV0FBSyxHQUFZLEtBQUssQ0FBQztRQUN2QixZQUFNLEdBQVksS0FBSyxDQUFDO1FBQ3hCLGNBQVEsR0FBVyxDQUFDLENBQUM7UUFDckIsV0FBSyxHQUFXLENBQUMsQ0FBQztRQUNsQixlQUFTLEdBQVcsRUFBRSxDQUFDO1FBQ3ZCLGdCQUFVLEdBQVcsRUFBRSxDQUFDO1FBQ3hCLG1CQUFhLEdBQVcsQ0FBQyxDQUFDO1FBQzFCLFdBQUssR0FBVyxDQUFDLENBQUM7UUFDVCxpQkFBVyxHQUFXLENBQUMsQ0FBQztRQUN4QiwyQkFBcUIsR0FBVyxFQUFFLENBQUM7UUFDbkMscUJBQWUsR0FBVyxHQUFHLENBQUM7UUFDOUIsaUJBQVcsR0FBVyxHQUFHLENBQUM7UUFDMUIsa0JBQVksR0FBVyxHQUFHLENBQUM7UUFDcEMsbUJBQWEsR0FBYSxJQUFJLENBQUM7UUFDL0Isa0JBQVksR0FBYSxJQUFJLENBQUM7UUFDOUIsa0JBQVksR0FBYSxJQUFJLENBQUM7UUFDOUIsb0JBQWMsR0FBYSxJQUFJLENBQUM7UUFFeEMsb0JBQWMsR0FBYSxJQUFJLENBQUM7UUFHaEMsb0JBQWMsR0FBYSxJQUFJLENBQUM7UUFHaEMsb0JBQWMsR0FBYSxJQUFJLENBQUM7UUFFeEIsZ0JBQVUsR0FBVyxRQUFRLENBQUM7UUFDOUIsaUJBQVcsR0FBVyxDQUFDLEVBQUUsQ0FBQztRQUMxQixpQkFBVyxHQUFXLEVBQUUsQ0FBQztRQUN6QixjQUFRLEdBQVcsRUFBRSxDQUFDO1FBQ3RCLHFCQUFlLEdBQVcsR0FBRyxDQUFDO1FBQzlCLGlCQUFXLEdBQVcsQ0FBQyxHQUFHLENBQUM7UUFDM0IsZ0JBQVUsR0FBVyxDQUFDLEdBQUcsQ0FBQztRQUMxQixXQUFLLEdBQVcsQ0FBQyxDQUFDO1FBQ2xCLGdCQUFVLEdBQVcsQ0FBQyxDQUFDO1FBQ3ZCLGtCQUFZLEdBQVksS0FBSyxDQUFDOztJQXUwQjFDLENBQUM7Z0JBcjdCb0IsT0FBTztJQWdIeEIsd0JBQU0sR0FBTjtRQUNJLElBQUksQ0FBQyxhQUFhLEdBQUcsRUFBRSxDQUFDLFFBQVEsQ0FBQyxpQkFBaUIsRUFBRSxDQUFDO1FBQ3JELElBQUksQ0FBQyxhQUFhLENBQUMsT0FBTyxHQUFHLElBQUksQ0FBQztRQUNsQyxJQUFJLENBQUMsYUFBYSxDQUFDLE9BQU8sR0FBRyxFQUFFLENBQUMsRUFBRSxDQUFDLENBQUMsRUFBRSxDQUFDLEdBQUcsQ0FBQyxDQUFDO1FBQzVDLEVBQUUsQ0FBQyxXQUFXLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxXQUFXLENBQUMsU0FBUyxDQUFDLFFBQVEsRUFBRSxJQUFJLENBQUMsU0FBUyxFQUFFLElBQUksQ0FBQyxDQUFDO1FBQzNFLElBQU0sTUFBTSxHQUFHLEVBQUUsQ0FBQyxJQUFJLENBQUMsUUFBUSxDQUFDLENBQUM7UUFDakMsSUFBSSxNQUFNLEVBQUU7WUFDUixNQUFNLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxJQUFJLENBQUMsU0FBUyxDQUFDLFdBQVcsRUFBRSxJQUFJLENBQUMsZ0JBQWdCLEVBQUUsSUFBSSxDQUFDLENBQUM7U0FDekU7SUFDTCxDQUFDO0lBRUQsdUJBQUssR0FBTDtRQUNJLGtEQUFrRDtRQUNsRCxJQUFNLFNBQVMsR0FBRyxFQUFFLENBQUMsR0FBRyxDQUFDLFlBQVksQ0FBQyxPQUFPLENBQUMsZ0JBQWdCLENBQUMsQ0FBQztRQUNoRSxJQUFJLFNBQVMsRUFBRTtZQUFFLElBQUksQ0FBQyxVQUFVLEdBQUcsU0FBUyxDQUFDLElBQUksRUFBRSxJQUFJLFFBQVEsQ0FBQztTQUFFO1FBRWxFLElBQUksQ0FBQyxhQUFhLEdBQUcsSUFBSSxDQUFDLElBQUksQ0FBQyxjQUFjLENBQUMsZUFBZSxDQUFDLENBQUM7UUFDL0QsSUFBSSxJQUFJLENBQUMsYUFBYSxFQUFFO1lBQ3BCLElBQUksQ0FBQyxhQUFhLENBQUMsTUFBTSxHQUFHLElBQUksQ0FBQyxTQUFTLENBQUM7U0FDOUM7UUFDRCxJQUFNLFNBQVMsR0FBRyxJQUFJLENBQUMsY0FBYyxDQUFDLEVBQUUsQ0FBQyxJQUFJLENBQUMsUUFBUSxDQUFDLEVBQUUsS0FBSyxDQUFDLENBQUM7UUFDaEUsSUFBSSxTQUFTLEVBQUU7WUFDWCxTQUFTLENBQUMsTUFBTSxHQUFHLEtBQUssQ0FBQztTQUM1QjtRQUNELElBQUksSUFBSSxDQUFDLFNBQVMsRUFBRTtZQUFFLElBQUksQ0FBQyxTQUFTLENBQUMsTUFBTSxHQUFHLEtBQUssQ0FBQztTQUFFO1FBRXRELElBQUksQ0FBQyxrQkFBa0IsQ0FBQyxDQUFDLENBQUMsQ0FBQztRQUMzQixJQUFJLENBQUMsS0FBSyxHQUFHLENBQUMsQ0FBQztRQUNmLElBQUksQ0FBQyxTQUFTLEVBQUUsQ0FBQztRQUNqQixJQUFJLENBQUMsZ0JBQWdCLENBQUMsSUFBSSxDQUFDLGFBQWEsQ0FBQyxDQUFDO1FBQzFDLElBQUksQ0FBQyxlQUFlLEVBQUUsQ0FBQztRQUN2QixJQUFJLENBQUMsZ0JBQWdCLEVBQUUsQ0FBQztRQUN4QixJQUFJLENBQUMsZUFBZSxFQUFFLENBQUM7UUFDdkIsSUFBSSxDQUFDLFlBQVksRUFBRSxDQUFDO1FBRXBCLDhEQUE4RDtRQUM5RCxJQUFJLENBQUMsU0FBUyxFQUFFLENBQUM7SUFDckIsQ0FBQztJQUVELDJCQUFTLEdBQVQ7UUFDSSxFQUFFLENBQUMsV0FBVyxDQUFDLEdBQUcsQ0FBQyxFQUFFLENBQUMsV0FBVyxDQUFDLFNBQVMsQ0FBQyxRQUFRLEVBQUUsSUFBSSxDQUFDLFNBQVMsRUFBRSxJQUFJLENBQUMsQ0FBQztRQUM1RSxJQUFNLE1BQU0sR0FBRyxFQUFFLENBQUMsSUFBSSxDQUFDLFFBQVEsQ0FBQyxDQUFDO1FBQ2pDLElBQUksTUFBTSxFQUFFO1lBQ1IsTUFBTSxDQUFDLEdBQUcsQ0FBQyxFQUFFLENBQUMsSUFBSSxDQUFDLFNBQVMsQ0FBQyxXQUFXLEVBQUUsSUFBSSxDQUFDLGdCQUFnQixFQUFFLElBQUksQ0FBQyxDQUFDO1NBQzFFO0lBQ0wsQ0FBQztJQUVELHdCQUFNLEdBQU4sVUFBTyxFQUFVO1FBQ2IsSUFBSSxDQUFDLElBQUksQ0FBQyxNQUFNLEVBQUU7WUFDZCxJQUFJLENBQUMsTUFBTSxDQUFDLFFBQVEsR0FBRyxFQUFFLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDLEVBQUUsSUFBSSxDQUFDLFdBQVcsQ0FBQyxDQUFDO1lBQ2hFLElBQUksQ0FBQyxVQUFVLENBQUMsQ0FBQyxHQUFHLENBQUMsQ0FBQztZQUN0QixJQUFJLENBQUMsZUFBZSxFQUFFLENBQUM7WUFDdkIsT0FBTztTQUNWO1FBRUQsSUFBSSxDQUFDLFVBQVUsR0FBRyxJQUFJLENBQUMsR0FBRyxDQUFDLENBQUMsRUFBRSxJQUFJLENBQUMsVUFBVSxHQUFHLEVBQUUsQ0FBQyxDQUFDO1FBQ3BELElBQUksQ0FBQyxnQkFBZ0IsRUFBRSxDQUFDO1FBQ3hCLElBQUksSUFBSSxDQUFDLGNBQWMsRUFBRTtZQUNyQixJQUFJLENBQUMsY0FBYyxDQUFDLE1BQU0sR0FBRyxRQUFRLEdBQUcsSUFBSSxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUMsVUFBVSxDQUFDLENBQUM7U0FDdEU7UUFFRCxJQUFJLElBQUksQ0FBQyxVQUFVLElBQUksQ0FBQyxFQUFFO1lBQ3RCLElBQUksQ0FBQyxRQUFRLEVBQUUsQ0FBQztZQUNoQixPQUFPO1NBQ1Y7UUFFRCxJQUFNLE9BQU8sR0FBRyxJQUFJLENBQUMsR0FBRyxDQUFDLElBQUksQ0FBQyxVQUFVLEVBQUUsSUFBSSxDQUFDLE1BQU0sQ0FBQyxJQUFJLENBQUMsQ0FBQyxHQUFHLElBQUksQ0FBQyxXQUFXLENBQUMsQ0FBQztRQUNqRixJQUFJLE9BQU8sR0FBRyxJQUFJLENBQUMsTUFBTSxDQUFDLENBQUMsRUFBRTtZQUN6QixJQUFJLENBQUMsTUFBTSxDQUFDLENBQUMsR0FBRyxPQUFPLENBQUM7U0FDM0I7UUFDRCxJQUFJLENBQUMsTUFBTSxDQUFDLENBQUMsR0FBRyxJQUFJLENBQUMsV0FBVyxDQUFDO1FBQ2pDLElBQUksQ0FBQyxVQUFVLENBQUMsQ0FBQyxHQUFHLElBQUksQ0FBQyxNQUFNLENBQUMsQ0FBQyxHQUFHLElBQUksQ0FBQztRQUV6QyxJQUFJLElBQUksQ0FBQyxNQUFNLENBQUMsSUFBSSxDQUFDLENBQUMsSUFBSSxDQUFDLEdBQUcsRUFBRTtZQUM1QixJQUFJLENBQUMsUUFBUSxFQUFFLENBQUM7WUFDaEIsT0FBTztTQUNWO1FBRUQsSUFBSSxDQUFDLElBQUksQ0FBQyxZQUFZLElBQUksSUFBSSxDQUFDLE1BQU0sQ0FBQyxJQUFJLENBQUMsQ0FBQyxJQUFJLElBQUksQ0FBQyxLQUFLLEVBQUU7WUFDeEQsSUFBSSxDQUFDLGVBQWUsRUFBRSxDQUFDO1lBQ3ZCLE9BQU87U0FDVjtRQUVELElBQUksSUFBSSxDQUFDLGFBQWEsRUFBRTtZQUNwQixJQUFJLENBQUMsYUFBYSxDQUFDLENBQUMsR0FBRyxFQUFFLENBQUM7U0FDN0I7SUFDTCxDQUFDO0lBRUQsMkJBQVMsR0FBVDtRQUNJLElBQUksSUFBSSxDQUFDLFNBQVMsRUFBRTtZQUFFLElBQUksQ0FBQyxTQUFTLENBQUMsTUFBTSxHQUFHLEtBQUssQ0FBQztTQUFFO1FBQ3RELElBQUksQ0FBQyxNQUFNLEdBQUcsSUFBSSxDQUFDO1FBQ25CLElBQUksQ0FBQyxZQUFZLEdBQUcsS0FBSyxDQUFDO1FBQzFCLElBQUksQ0FBQyxZQUFZLEVBQUUsQ0FBQztRQUVwQixJQUFJLElBQUksQ0FBQyxjQUFjLEdBQUcsSUFBSSxDQUFDLFlBQVksRUFBRTtZQUN6QyxJQUFJLENBQUMsa0JBQWtCLENBQUMsSUFBSSxDQUFDLGNBQWMsQ0FBQyxDQUFDO1NBQ2hEO1FBRUQsSUFBSSxDQUFDLGNBQWMsR0FBRyxDQUFDLENBQUM7UUFDeEIsSUFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDO1FBQ25CLElBQUksQ0FBQyxLQUFLLEdBQUcsQ0FBQyxDQUFDO1FBQ2YsSUFBSSxDQUFDLEtBQUssR0FBRyxJQUFJLENBQUMsUUFBUSxDQUFDO1FBQzNCLElBQUksQ0FBQyxVQUFVLEdBQUcsSUFBSSxDQUFDLFNBQVMsQ0FBQztRQUNqQyxJQUFJLENBQUMsZUFBZSxFQUFFLENBQUM7UUFDdkIsSUFBSSxDQUFDLGdCQUFnQixFQUFFLENBQUM7UUFDeEIsSUFBSSxDQUFDLGVBQWUsRUFBRSxDQUFDO1FBRXZCLElBQUksQ0FBQyxNQUFNLENBQUMsSUFBSSxDQUFDLE1BQU0sR0FBRyxJQUFJLENBQUM7UUFDL0IsSUFBSSxDQUFDLE1BQU0sQ0FBQyxpQkFBaUIsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDLEVBQUUsSUFBSSxDQUFDLFVBQVUsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDO1FBQzNFLElBQUksQ0FBQyxNQUFNLENBQUMsbUJBQW1CLENBQUMsSUFBSSxDQUFDLE9BQU8sQ0FBQyxDQUFDLENBQUMsR0FBRyxDQUFDLEVBQUUsSUFBSSxDQUFDLE9BQU8sQ0FBQyxJQUFJLENBQUMsZUFBZSxDQUFDLENBQUMsQ0FBQztRQUN6RixJQUFJLENBQUMsTUFBTSxDQUFDLE1BQU0sRUFBRSxDQUFDO1FBRXJCLElBQUksQ0FBQyxNQUFNLENBQUMsUUFBUSxHQUFHLEVBQUUsQ0FBQyxFQUFFLENBQUMsSUFBSSxDQUFDLE9BQU8sQ0FBQyxDQUFDLENBQUMsRUFBRSxJQUFJLENBQUMsV0FBVyxDQUFDLENBQUM7UUFFaEUsSUFBSSxDQUFDLGdCQUFnQixFQUFFLENBQUM7SUFDNUIsQ0FBQztJQUVELDJCQUFTLEdBQVQ7UUFDSSxJQUFJLENBQUMsS0FBSyxHQUFHLENBQUMsSUFBSSxDQUFDLEtBQUssQ0FBQztRQUN6QixJQUFJLElBQUksQ0FBQyxLQUFLLEVBQUU7WUFDWixJQUFJLENBQUMsU0FBUyxDQUFDLE1BQU0sR0FBRyxJQUFJLENBQUM7WUFDN0IsSUFBSSxDQUFDLFlBQVksQ0FBQyxjQUFNLE9BQUEsRUFBRSxDQUFDLElBQUksQ0FBQyxLQUFLLEVBQUUsRUFBZixDQUFlLEVBQUUsR0FBRyxDQUFDLENBQUM7U0FDakQ7YUFBTTtZQUNILElBQUksQ0FBQyxTQUFTLENBQUMsTUFBTSxHQUFHLEtBQUssQ0FBQztZQUM5QixFQUFFLENBQUMsSUFBSSxDQUFDLE1BQU0sRUFBRSxDQUFDO1NBQ3BCO0lBQ0wsQ0FBQztJQUVELDBCQUFRLEdBQVI7UUFDSSxJQUFJLElBQUksQ0FBQyxTQUFTLEVBQUU7WUFBRSxJQUFJLENBQUMsU0FBUyxDQUFDLE1BQU0sR0FBRyxLQUFLLENBQUM7U0FBRTtRQUN0RCxJQUFJLENBQUMsTUFBTSxDQUFDLElBQUksQ0FBQyxNQUFNLEdBQUcsS0FBSyxDQUFDO1FBQ2hDLElBQUksQ0FBQyxNQUFNLEdBQUcsS0FBSyxDQUFDO1FBQ3BCLEVBQUUsQ0FBQyxXQUFXLENBQUMsU0FBUyxFQUFFLENBQUM7UUFDM0IsU0FBTyxDQUFDLFNBQVMsQ0FBQyxJQUFJLENBQUMsVUFBVSxFQUFFLElBQUksQ0FBQyxjQUFjLENBQUMsQ0FBQztRQUN4RCxFQUFFLENBQUMsR0FBRyxDQUFDLFlBQVksQ0FBQyxPQUFPLENBQUMsZUFBZSxFQUFFLE1BQU0sQ0FBQyxJQUFJLENBQUMsY0FBYyxDQUFDLENBQUMsQ0FBQztRQUMxRSxJQUFJLENBQUMsZUFBZSxDQUFDLElBQUksQ0FBQyxpQkFBaUIsRUFBRSxXQUFXLENBQUMsQ0FBQztJQUM5RCxDQUFDO0lBRUQsMEJBQVEsR0FBUjtRQUNJLElBQUksQ0FBQyxJQUFJLENBQUMsTUFBTSxFQUFFO1lBQ2QsT0FBTztTQUNWO1FBRUQsSUFBSSxDQUFDLEtBQUssSUFBSSxDQUFDLENBQUM7UUFDaEIsSUFBSSxDQUFDLGVBQWUsRUFBRSxDQUFDO1FBQ3ZCLElBQUksQ0FBQyxNQUFNLENBQUMsU0FBUyxFQUFFLENBQUM7UUFFeEIsSUFBSSxJQUFJLENBQUMsS0FBSyxJQUFJLENBQUMsRUFBRTtZQUNqQixJQUFJLENBQUMsUUFBUSxFQUFFLENBQUM7WUFDaEIsT0FBTztTQUNWO1FBRUQsSUFBSSxDQUFDLE1BQU0sQ0FBQyxNQUFNLEVBQUUsQ0FBQztRQUNyQixJQUFJLENBQUMsTUFBTSxDQUFDLFFBQVEsR0FBRyxFQUFFLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDLEVBQUUsSUFBSSxDQUFDLFdBQVcsQ0FBQyxDQUFDO0lBQ3BFLENBQUM7SUFFRCwrQkFBYSxHQUFiO1FBQ0ksSUFBSSxDQUFDLFNBQVMsQ0FBQyxJQUFJLENBQUMsWUFBWSxDQUFDLENBQUM7SUFDdEMsQ0FBQztJQUVELDBDQUF3QixHQUF4QjtRQUNJLElBQUksQ0FBQyxTQUFTLENBQUMsSUFBSSxDQUFDLHFCQUFxQixDQUFDLENBQUM7SUFDL0MsQ0FBQztJQUVELHFDQUFtQixHQUFuQjtRQUNJLElBQUksQ0FBQyxTQUFTLENBQUMsSUFBSSxDQUFDLGVBQWUsQ0FBQyxDQUFDO0lBQ3pDLENBQUM7SUFFRCxpQ0FBZSxHQUFmO1FBQ0ksSUFBSSxDQUFDLFNBQVMsQ0FBQyxJQUFJLENBQUMsV0FBVyxDQUFDLENBQUM7SUFDckMsQ0FBQztJQUVELGlDQUFlLEdBQWY7UUFDSSxJQUFJLENBQUMsSUFBSSxDQUFDLE1BQU0sRUFBRTtZQUNkLE9BQU87U0FDVjtRQUNELElBQUksQ0FBQyxRQUFRLEVBQUUsQ0FBQztJQUNwQixDQUFDO0lBRUQsK0JBQWEsR0FBYixVQUFjLElBQVk7UUFDdEIsSUFBSSxDQUFDLFVBQVUsR0FBRyxDQUFDLElBQUksSUFBSSxRQUFRLENBQUMsQ0FBQyxJQUFJLEVBQUUsSUFBSSxRQUFRLENBQUM7SUFDNUQsQ0FBQztJQUlNLGlCQUFTLEdBQWhCLFVBQWlCLElBQVksRUFBRSxLQUFhO1FBQ3hDLElBQU0sR0FBRyxHQUFHLEVBQUUsQ0FBQyxHQUFHLENBQUMsWUFBWSxDQUFDLE9BQU8sQ0FBQyxTQUFPLENBQUMsU0FBUyxDQUFDLENBQUM7UUFDM0QsSUFBTSxPQUFPLEdBQXNDLEdBQUcsQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLEtBQUssQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDO1FBQzlFLE9BQU8sQ0FBQyxJQUFJLENBQUMsRUFBRSxJQUFJLEVBQUUsQ0FBQyxJQUFJLElBQUksUUFBUSxDQUFDLENBQUMsSUFBSSxFQUFFLEVBQUUsS0FBSyxPQUFBLEVBQUUsQ0FBQyxDQUFDO1FBQ3pELE9BQU8sQ0FBQyxJQUFJLENBQUMsVUFBQyxDQUFDLEVBQUUsQ0FBQyxJQUFLLE9BQUEsQ0FBQyxDQUFDLEtBQUssR0FBRyxDQUFDLENBQUMsS0FBSyxFQUFqQixDQUFpQixDQUFDLENBQUM7UUFDMUMsSUFBSSxPQUFPLENBQUMsTUFBTSxHQUFHLEVBQUUsRUFBRTtZQUFFLE9BQU8sQ0FBQyxNQUFNLEdBQUcsRUFBRSxDQUFDO1NBQUU7UUFDakQsRUFBRSxDQUFDLEdBQUcsQ0FBQyxZQUFZLENBQUMsT0FBTyxDQUFDLFNBQU8sQ0FBQyxTQUFTLEVBQUUsSUFBSSxDQUFDLFNBQVMsQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDO0lBQzVFLENBQUM7SUFFTyxrQ0FBZ0IsR0FBeEIsVUFBeUIsS0FBYTtRQUNsQyxJQUFJLENBQUMsYUFBYSxHQUFHLEtBQUssQ0FBQztRQUMzQixJQUFJLEtBQUssS0FBSyxDQUFDLEVBQUU7WUFDYixJQUFJLENBQUMsU0FBUyxHQUFHLEVBQUUsQ0FBQztTQUN2QjthQUFNO1lBQ0gsSUFBSSxDQUFDLFNBQVMsR0FBRyxHQUFHLENBQUM7U0FDeEI7UUFDRCxJQUFJLENBQUMsVUFBVSxHQUFHLElBQUksQ0FBQyxTQUFTLENBQUM7SUFDckMsQ0FBQztJQUVPLDJCQUFTLEdBQWpCLFVBQWtCLEtBQTZCO1FBQzNDLElBQUksQ0FBQyxnQkFBZ0IsRUFBRSxDQUFDO1FBQ3hCLElBQUksSUFBSSxDQUFDLE1BQU0sRUFBRTtZQUNiLE9BQU87U0FDVjtRQUVELElBQUksS0FBSyxDQUFDLE9BQU8sS0FBSyxFQUFFLENBQUMsS0FBSyxDQUFDLEdBQUcsQ0FBQyxHQUFHLENBQUMsRUFBRTtZQUNyQyxJQUFJLENBQUMsZ0JBQWdCLENBQUMsQ0FBQyxDQUFDLENBQUM7U0FDNUI7YUFBTSxJQUFJLEtBQUssQ0FBQyxPQUFPLEtBQUssRUFBRSxDQUFDLEtBQUssQ0FBQyxHQUFHLENBQUMsR0FBRyxDQUFDLEVBQUU7WUFDNUMsSUFBSSxDQUFDLGdCQUFnQixDQUFDLENBQUMsQ0FBQyxDQUFDO1NBQzVCO0lBQ0wsQ0FBQztJQUVPLDJCQUFTLEdBQWpCO1FBQ0ksdUVBQXVFO1FBQ3ZFLElBQUksSUFBSSxDQUFDLFNBQVMsRUFBRTtZQUFFLElBQUksQ0FBQyxTQUFTLENBQUMsTUFBTSxHQUFHLEtBQUssQ0FBQztTQUFFO1FBQ3RELElBQUksSUFBSSxDQUFDLGdCQUFnQixFQUFFO1lBQUUsSUFBSSxDQUFDLGdCQUFnQixDQUFDLE1BQU0sR0FBRyxLQUFLLENBQUM7U0FBRTtRQUNwRSxJQUFJLElBQUksQ0FBQyxVQUFVLEVBQUU7WUFBRSxJQUFJLENBQUMsVUFBVSxDQUFDLElBQUksQ0FBQyxNQUFNLEdBQUcsS0FBSyxDQUFDO1NBQUU7UUFFN0QsSUFBSSxDQUFDLElBQUksQ0FBQyxTQUFTLEVBQUU7WUFDakIsSUFBSSxDQUFDLFNBQVMsR0FBRyxJQUFJLENBQUMsY0FBYyxDQUFDLFdBQVcsRUFBRSxFQUFFLENBQUMsRUFBRSxDQUFDLENBQUMsR0FBRyxFQUFFLEdBQUcsQ0FBQyxFQUFFLEVBQUUsQ0FBQyxDQUFDO1NBQzNFO1FBQ0QsSUFBSSxDQUFDLElBQUksQ0FBQyxjQUFjLEVBQUU7WUFDdEIsSUFBSSxDQUFDLGNBQWMsR0FBRyxJQUFJLENBQUMsY0FBYyxDQUFDLFdBQVcsRUFBRSxFQUFFLENBQUMsRUFBRSxDQUFDLENBQUMsRUFBRSxDQUFDLEdBQUcsQ0FBQyxFQUFFLEVBQUUsQ0FBQyxDQUFDO1NBQzlFO1FBRUQsbUVBQW1FO1FBQ25FLElBQU0sS0FBSyxHQUFHLElBQUksQ0FBQyxJQUFJLENBQUMsY0FBYyxDQUFDLFVBQVUsQ0FBQyxDQUFDO1FBQ25ELElBQUksS0FBSyxFQUFFO1lBQUUsS0FBSyxDQUFDLE9BQU8sRUFBRSxDQUFDO1NBQUU7UUFDL0IsSUFBTSxXQUFXLEdBQUcsSUFBSSxDQUFDLElBQUksQ0FBQyxjQUFjLENBQUMsV0FBVyxDQUFDLENBQUM7UUFDMUQsSUFBSSxXQUFXLEVBQUU7WUFBRSxXQUFXLENBQUMsT0FBTyxFQUFFLENBQUM7U0FBRTtRQUUzQyxJQUFNLEtBQUssR0FBRyxJQUFJLEVBQUUsQ0FBQyxJQUFJLENBQUMsVUFBVSxDQUFDLENBQUM7UUFDdEMsS0FBSyxDQUFDLE1BQU0sR0FBRyxJQUFJLENBQUMsSUFBSSxDQUFDO1FBQ3pCLElBQUksQ0FBQyxhQUFhLENBQUMsS0FBSyxDQUFDLENBQUM7UUFFMUIscUVBQXFFO1FBQ3JFLElBQU0sVUFBVSxHQUFHLElBQUksRUFBRSxDQUFDLElBQUksQ0FBQyxXQUFXLENBQUMsQ0FBQztRQUM1QyxVQUFVLENBQUMsTUFBTSxHQUFHLElBQUksQ0FBQyxJQUFJLENBQUM7UUFDOUIsVUFBVSxDQUFDLFFBQVEsR0FBRyxFQUFFLENBQUMsRUFBRSxDQUFDLENBQUMsR0FBRyxFQUFFLEdBQUcsQ0FBQyxDQUFDO1FBQ3ZDLFVBQVUsQ0FBQyxLQUFLLEdBQUcsSUFBSSxFQUFFLENBQUMsS0FBSyxDQUFDLEdBQUcsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEdBQUcsQ0FBQyxDQUFDO1FBQ2xELElBQU0sU0FBUyxHQUFHLFVBQVUsQ0FBQyxZQUFZLENBQUMsRUFBRSxDQUFDLEtBQUssQ0FBQyxDQUFDO1FBQ3BELFNBQVMsQ0FBQyxNQUFNLEdBQUcsc0JBQXNCLENBQUM7UUFDMUMsU0FBUyxDQUFDLFFBQVEsR0FBRyxFQUFFLENBQUM7UUFDeEIsU0FBUyxDQUFDLFVBQVUsR0FBRyxFQUFFLENBQUM7UUFDMUIsU0FBUyxDQUFDLGVBQWUsR0FBRyxFQUFFLENBQUMsS0FBSyxDQUFDLGVBQWUsQ0FBQyxJQUFJLENBQUM7UUFDMUQsSUFBSSxDQUFDLGNBQWMsR0FBRyxTQUFTLENBQUM7UUFFaEMsRUFBRSxDQUFDLE1BQU0sQ0FBQyxPQUFPLENBQUMsWUFBWSxFQUFFLEVBQUUsQ0FBQyxVQUFVLEVBQUUsVUFBQyxHQUFVLEVBQUUsSUFBbUI7WUFDM0UsSUFBSSxHQUFHLElBQUksQ0FBQyxJQUFJLEVBQUU7Z0JBQUUsRUFBRSxDQUFDLElBQUksQ0FBQyw4QkFBOEIsRUFBRSxHQUFHLENBQUMsQ0FBQztnQkFBQyxPQUFPO2FBQUU7WUFDM0UsSUFBTSxNQUFNLEdBQUcsS0FBSyxDQUFDLHVCQUF1QixDQUFDLEVBQUUsQ0FBQyxLQUFLLENBQUMsQ0FBQztZQUN2RCxLQUFLLElBQUksQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLEdBQUcsTUFBTSxDQUFDLE1BQU0sRUFBRSxDQUFDLEVBQUUsRUFBRTtnQkFDcEMsTUFBTSxDQUFDLENBQUMsQ0FBQyxDQUFDLElBQUksR0FBRyxJQUFJLENBQUM7YUFDekI7UUFDTCxDQUFDLENBQUMsQ0FBQztRQUVILDREQUE0RDtRQUM1RCw0RUFBNEU7UUFDNUUsSUFBSSxJQUFJLENBQUMsY0FBYyxFQUFFO1lBQUUsSUFBSSxDQUFDLGNBQWMsQ0FBQyxNQUFNLEdBQUcsZUFBZSxDQUFDO1NBQUU7UUFDMUUsSUFBSSxJQUFJLENBQUMsY0FBYyxFQUFFO1lBQUUsSUFBSSxDQUFDLGNBQWMsQ0FBQyxNQUFNLEdBQUcsNkJBQTZCLENBQUM7U0FBRTtJQUM1RixDQUFDO0lBRUQsbUZBQW1GO0lBQzNFLCtCQUFhLEdBQXJCLFVBQXNCLEtBQWM7UUFDaEMsSUFBTSxLQUFLLEdBQUcsQ0FBQyxDQUFDO1FBQ2hCLElBQU0sR0FBRyxHQUFHLEdBQUcsQ0FBQztRQUNoQixJQUFNLEtBQUssR0FBRyxHQUFHLEdBQUcsRUFBRSxDQUFDO1FBRXZCLCtCQUErQjtRQUMvQixJQUFJLENBQUMsWUFBWSxDQUFDLEtBQUssRUFBRSxPQUFPLEVBQUUsRUFBRSxDQUFDLEVBQUUsQ0FBQyxDQUFDLEdBQUcsRUFBRSxHQUFHLENBQUMsRUFBRSxLQUFLLENBQUMsQ0FBQztRQUMzRCxJQUFNLFNBQVMsR0FBRyxJQUFJLENBQUMsWUFBWSxDQUFDLEtBQUssRUFBRSxRQUFRLEVBQUUsRUFBRSxDQUFDLEVBQUUsQ0FBQyxDQUFDLEdBQUcsRUFBRSxLQUFLLENBQUMsRUFBRSxLQUFLLENBQUMsQ0FBQztRQUNoRixJQUFJLENBQUMsYUFBYSxHQUFHLFNBQVMsQ0FBQyxZQUFZLENBQUMsRUFBRSxDQUFDLEtBQUssQ0FBQyxDQUFDO1FBRXRELG9CQUFvQjtRQUNwQixJQUFNLFlBQVksR0FBRyxJQUFJLEVBQUUsQ0FBQyxJQUFJLENBQUMsVUFBVSxDQUFDLENBQUM7UUFDN0MsWUFBWSxDQUFDLE1BQU0sR0FBRyxLQUFLLENBQUM7UUFDNUIsWUFBWSxDQUFDLFFBQVEsR0FBRyxFQUFFLENBQUMsRUFBRSxDQUFDLENBQUMsR0FBRyxFQUFFLEdBQUcsR0FBRyxFQUFFLENBQUMsQ0FBQztRQUM5QyxZQUFZLENBQUMsS0FBSyxHQUFHLEtBQUssQ0FBQztRQUMzQixFQUFFLENBQUMsTUFBTSxDQUFDLE9BQU8sQ0FBQyxPQUFPLEVBQUUsRUFBRSxDQUFDLFdBQVcsRUFBRSxVQUFDLEdBQVUsRUFBRSxLQUFxQjtZQUN6RSxJQUFJLEdBQUcsSUFBSSxDQUFDLEtBQUssRUFBRTtnQkFBRSxPQUFPO2FBQUU7WUFDOUIsSUFBTSxFQUFFLEdBQUcsWUFBWSxDQUFDLFlBQVksQ0FBQyxFQUFFLENBQUMsTUFBTSxDQUFDLENBQUM7WUFDaEQsRUFBRSxDQUFDLFFBQVEsR0FBRyxFQUFFLENBQUMsTUFBTSxDQUFDLFFBQVEsQ0FBQyxHQUFHLENBQUM7WUFDckMsSUFBTSxLQUFLLEdBQUcsS0FBSyxDQUFDLGNBQWMsQ0FBQyxTQUFTLENBQUMsQ0FBQztZQUM5QyxJQUFJLEtBQUssRUFBRTtnQkFBRSxFQUFFLENBQUMsV0FBVyxHQUFHLEtBQUssQ0FBQzthQUFFO1FBQzFDLENBQUMsQ0FBQyxDQUFDO1FBRUgsMENBQTBDO1FBQzFDLElBQU0sUUFBUSxHQUFHLElBQUksQ0FBQyxZQUFZLENBQUMsS0FBSyxFQUFFLEtBQUssRUFBRSxFQUFFLENBQUMsRUFBRSxDQUFDLENBQUMsR0FBRyxFQUFFLEdBQUcsR0FBRyxFQUFFLENBQUMsRUFBRSxLQUFLLENBQUMsQ0FBQztRQUMvRSxJQUFJLENBQUMsWUFBWSxHQUFHLFFBQVEsQ0FBQyxZQUFZLENBQUMsRUFBRSxDQUFDLEtBQUssQ0FBQyxDQUFDO1FBRXBELG9DQUFvQztRQUNwQyxJQUFJLENBQUMsWUFBWSxDQUFDLEtBQUssRUFBRSxPQUFPLEVBQUUsRUFBRSxDQUFDLEVBQUUsQ0FBQyxFQUFFLEVBQUUsR0FBRyxDQUFDLEVBQUUsS0FBSyxDQUFDLENBQUM7UUFDekQseUVBQXlFO1FBQ3pFLElBQU0sWUFBWSxHQUFHLElBQUksRUFBRSxDQUFDLElBQUksQ0FBQyxVQUFVLENBQUMsQ0FBQztRQUM3QyxZQUFZLENBQUMsTUFBTSxHQUFHLEtBQUssQ0FBQztRQUM1QixZQUFZLENBQUMsUUFBUSxHQUFHLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxFQUFFLEtBQUssQ0FBQyxDQUFDO1FBQ3pDLFlBQVksQ0FBQyxLQUFLLEdBQUcsRUFBRSxDQUFDLEtBQUssQ0FBQyxLQUFLLENBQUM7UUFDcEMsSUFBTSxRQUFRLEdBQUcsWUFBWSxDQUFDLFlBQVksQ0FBQyxFQUFFLENBQUMsS0FBSyxDQUFDLENBQUM7UUFDckQsUUFBUSxDQUFDLE1BQU0sR0FBRyxLQUFLLENBQUM7UUFDeEIsUUFBUSxDQUFDLFFBQVEsR0FBRyxFQUFFLENBQUM7UUFDdkIsUUFBUSxDQUFDLFVBQVUsR0FBRyxFQUFFLENBQUM7UUFFekIsb0VBQW9FO1FBQ3BFLElBQUksQ0FBQyxZQUFZLENBQUMsS0FBSyxFQUFFLE1BQU0sRUFBRSxFQUFFLENBQUMsRUFBRSxDQUFDLEdBQUcsRUFBRSxHQUFHLENBQUMsRUFBRSxLQUFLLENBQUMsQ0FBQztRQUN6RCxJQUFNLFFBQVEsR0FBRyxJQUFJLENBQUMsWUFBWSxDQUFDLEtBQUssRUFBRSxLQUFLLEVBQUUsRUFBRSxDQUFDLEVBQUUsQ0FBQyxHQUFHLEVBQUUsS0FBSyxDQUFDLEVBQUUsS0FBSyxDQUFDLENBQUM7UUFDM0UsSUFBSSxDQUFDLFlBQVksR0FBRyxRQUFRLENBQUMsWUFBWSxDQUFDLEVBQUUsQ0FBQyxLQUFLLENBQUMsQ0FBQztJQUN4RCxDQUFDO0lBRU8sOEJBQVksR0FBcEIsVUFBcUIsTUFBZSxFQUFFLElBQVksRUFBRSxHQUFZLEVBQUUsS0FBYTtRQUMzRSxJQUFNLElBQUksR0FBRyxJQUFJLEVBQUUsQ0FBQyxJQUFJLEVBQUUsQ0FBQztRQUMzQixJQUFJLENBQUMsTUFBTSxHQUFHLE1BQU0sQ0FBQztRQUNyQixJQUFJLENBQUMsUUFBUSxHQUFHLEdBQUcsQ0FBQztRQUNwQixJQUFJLENBQUMsS0FBSyxHQUFHLEtBQUssQ0FBQztRQUNuQixJQUFJLENBQUMsS0FBSyxHQUFHLEVBQUUsQ0FBQyxLQUFLLENBQUMsS0FBSyxDQUFDO1FBQzVCLElBQU0sR0FBRyxHQUFHLElBQUksQ0FBQyxZQUFZLENBQUMsRUFBRSxDQUFDLEtBQUssQ0FBQyxDQUFDO1FBQ3hDLEdBQUcsQ0FBQyxNQUFNLEdBQUcsSUFBSSxDQUFDO1FBQ2xCLEdBQUcsQ0FBQyxlQUFlLEdBQUcsRUFBRSxDQUFDLEtBQUssQ0FBQyxlQUFlLENBQUMsSUFBSSxDQUFDO1FBQ3BELE9BQU8sSUFBSSxDQUFDO0lBQ2hCLENBQUM7SUFFTyxnQ0FBYyxHQUF0QixVQUF1QixJQUFZLEVBQUUsR0FBWSxFQUFFLFFBQWdCO1FBQy9ELElBQU0sSUFBSSxHQUFHLElBQUksRUFBRSxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQztRQUMvQixJQUFJLENBQUMsTUFBTSxHQUFHLElBQUksQ0FBQyxJQUFJLENBQUM7UUFDeEIsSUFBSSxDQUFDLFFBQVEsR0FBRyxHQUFHLENBQUM7UUFDcEIsSUFBTSxLQUFLLEdBQUcsSUFBSSxDQUFDLFlBQVksQ0FBQyxFQUFFLENBQUMsS0FBSyxDQUFDLENBQUM7UUFDMUMsS0FBSyxDQUFDLFFBQVEsR0FBRyxRQUFRLENBQUM7UUFDMUIsS0FBSyxDQUFDLFVBQVUsR0FBRyxRQUFRLEdBQUcsQ0FBQyxDQUFDO1FBQ2hDLE9BQU8sS0FBSyxDQUFDO0lBQ2pCLENBQUM7SUFFRCxpQ0FBZSxHQUFmO1FBQ0ksSUFBSSxDQUFDLEtBQUssSUFBSSxDQUFDLENBQUM7UUFDaEIsSUFBSSxDQUFDLFNBQVMsQ0FBQyxJQUFJLENBQUMsV0FBVyxDQUFDLENBQUM7UUFDakMsSUFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDO1FBQ25CLElBQUksQ0FBQyxlQUFlLEVBQUUsQ0FBQztJQUMzQixDQUFDO0lBRU8sMkJBQVMsR0FBakIsVUFBa0IsTUFBYztRQUM1QixJQUFJLENBQUMsY0FBYyxJQUFJLE1BQU0sQ0FBQztRQUM5QixJQUFJLENBQUMsV0FBVyxFQUFFLENBQUM7SUFDdkIsQ0FBQztJQUVPLGlDQUFlLEdBQXZCO1FBQ0ksSUFBSSxJQUFJLENBQUMsU0FBUyxFQUFFO1lBQ2hCLElBQUksQ0FBQyxTQUFTLENBQUMsTUFBTSxHQUFHLFdBQVMsSUFBSSxDQUFDLEtBQU8sQ0FBQztTQUNqRDtRQUNELElBQUksSUFBSSxDQUFDLGNBQWMsRUFBRTtZQUNyQixJQUFJLENBQUMsR0FBRyxFQUFFLENBQUM7WUFDWCxLQUFLLElBQUksQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLEdBQUcsSUFBSSxDQUFDLFFBQVEsRUFBRSxDQUFDLEVBQUUsRUFBRTtnQkFDcEMsSUFBSSxDQUFDLEdBQUcsQ0FBQyxFQUFFO29CQUFFLENBQUMsSUFBSSxHQUFHLENBQUM7aUJBQUU7Z0JBQ3hCLENBQUMsSUFBSSxDQUFDLEdBQUcsSUFBSSxDQUFDLEtBQUssQ0FBQyxDQUFDLENBQUMsUUFBUSxDQUFDLENBQUMsQ0FBQyxRQUFRLENBQUM7YUFDN0M7WUFDRCxJQUFJLENBQUMsY0FBYyxDQUFDLE1BQU0sR0FBRyxDQUFDLENBQUM7U0FDbEM7UUFDRCxJQUFJLElBQUksQ0FBQyxjQUFjLEVBQUU7WUFDckIsSUFBSSxNQUFNLEdBQUcsRUFBRSxDQUFDO1lBQ2hCLEtBQUssSUFBSSxDQUFDLEdBQUcsQ0FBQyxFQUFFLENBQUMsR0FBRyxJQUFJLENBQUMsUUFBUSxFQUFFLENBQUMsRUFBRSxFQUFFO2dCQUNwQyxJQUFJLENBQUMsR0FBRyxDQUFDLEVBQUU7b0JBQUUsTUFBTSxJQUFJLEdBQUcsQ0FBQztpQkFBRTtnQkFDN0IsTUFBTSxJQUFJLENBQUMsR0FBRyxJQUFJLENBQUMsS0FBSyxDQUFDLENBQUMsQ0FBQyxRQUFRLENBQUMsQ0FBQyxDQUFDLFFBQVEsQ0FBQzthQUNsRDtZQUNELElBQUksQ0FBQyxjQUFjLENBQUMsTUFBTSxHQUFHLFlBQVUsSUFBSSxDQUFDLEtBQUssU0FBSSxNQUFRLENBQUM7U0FDakU7SUFDTCxDQUFDO0lBRU8saUNBQWUsR0FBdkI7UUFDSSxJQUFJLElBQUksQ0FBQyxZQUFZLEVBQUU7WUFDbkIsSUFBTSxDQUFDLEdBQUcsSUFBSSxDQUFDLEtBQUssR0FBRyxHQUFHLENBQUMsQ0FBQyxDQUFDLElBQUksQ0FBQyxLQUFLLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQztZQUM3QyxJQUFJLENBQUMsWUFBWSxDQUFDLE1BQU0sR0FBRyxHQUFHLEdBQUcsQ0FBQyxDQUFDLEdBQUcsRUFBRSxDQUFDLENBQUMsQ0FBQyxHQUFHLEdBQUcsQ0FBQyxDQUFDLENBQUMsQ0FBQyxFQUFFLEdBQUcsQ0FBQyxDQUFDLENBQUM7U0FDaEU7SUFDTCxDQUFDO0lBRU8sa0NBQWdCLEdBQXhCO1FBQ0ksSUFBSSxJQUFJLENBQUMsVUFBVSxFQUFFO1lBQ2pCLElBQUksQ0FBQyxVQUFVLENBQUMsTUFBTSxHQUFHLFdBQVMsSUFBSSxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUMsVUFBVSxDQUFHLENBQUM7U0FDbEU7UUFDRCxJQUFJLElBQUksQ0FBQyxZQUFZLEVBQUU7WUFDbkIsSUFBSSxDQUFDLFlBQVksQ0FBQyxNQUFNLEdBQUcsSUFBSSxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUMsVUFBVSxDQUFDLENBQUMsUUFBUSxFQUFFLENBQUM7U0FDcEU7SUFDTCxDQUFDO0lBRU8saUNBQWUsR0FBdkI7UUFDSSxJQUFJLENBQUMsSUFBSSxDQUFDLGNBQWMsRUFBRTtZQUN0QixPQUFPO1NBQ1Y7UUFFRCxJQUFJLElBQUksQ0FBQyxZQUFZLEVBQUU7WUFDbkIsSUFBSSxDQUFDLGNBQWMsQ0FBQyxNQUFNLEdBQUcsaUJBQWlCLENBQUM7WUFDL0MsT0FBTztTQUNWO1FBRUQsSUFBSSxDQUFDLGNBQWMsQ0FBQyxNQUFNLEdBQUcsNENBQTRDLENBQUM7SUFDOUUsQ0FBQztJQUVPLG9DQUFrQixHQUExQixVQUEyQixLQUFhO1FBQ3BDLElBQUksQ0FBQyxZQUFZLEdBQUcsS0FBSyxDQUFDO1FBQzFCLElBQUksQ0FBQyxJQUFJLENBQUMsZ0JBQWdCLEVBQUU7WUFDeEIsT0FBTztTQUNWO1FBRUQsSUFBTSxLQUFLLEdBQUcsSUFBSSxDQUFDLGdCQUFnQixDQUFDLFlBQVksQ0FBQyxFQUFFLENBQUMsS0FBSyxDQUFDLENBQUM7UUFDM0QsSUFBSSxLQUFLLEVBQUU7WUFDUCxLQUFLLENBQUMsTUFBTSxHQUFHLENBQUMsS0FBSyxDQUFDLENBQUMsQ0FBQyxDQUFDLElBQUksQ0FBQyxHQUFHLENBQUMsR0FBRyxJQUFJLENBQUMsWUFBWSxDQUFDLFFBQVEsRUFBRSxDQUFDLENBQUMsS0FBSyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUM7U0FDaEY7SUFDTCxDQUFDO0lBRU8sNkJBQVcsR0FBbkI7UUFDSSxnQ0FBZ0M7UUFDaEMsSUFBTSxNQUFNLEdBQUcsQ0FBQyxRQUFRLEdBQUcsSUFBSSxDQUFDLGNBQWMsQ0FBQyxDQUFDLEtBQUssQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDO1FBQzFELElBQUksSUFBSSxDQUFDLFNBQVMsRUFBRTtZQUNoQixJQUFJLENBQUMsU0FBUyxDQUFDLFlBQVksQ0FBQyxFQUFFLENBQUMsS0FBSyxDQUFDLENBQUMsTUFBTSxHQUFHLE1BQU0sQ0FBQyxLQUFLLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQztTQUNuRTtRQUNELElBQUksSUFBSSxDQUFDLGFBQWEsRUFBRTtZQUNwQixJQUFJLENBQUMsYUFBYSxDQUFDLE1BQU0sR0FBRyxNQUFNLENBQUM7U0FDdEM7UUFDRCxJQUFJLElBQUksQ0FBQyxjQUFjLEVBQUU7WUFDckIsSUFBSSxDQUFDLGNBQWMsQ0FBQyxNQUFNLEdBQUcsU0FBUyxHQUFHLE1BQU0sQ0FBQztTQUNuRDtJQUNMLENBQUM7SUFFTyx5QkFBTyxHQUFmLFVBQWdCLFNBQWlCO1FBQzdCLE9BQU8sSUFBSSxDQUFDLFdBQVcsR0FBRyxTQUFTLEdBQUcsSUFBSSxDQUFDLFFBQVEsQ0FBQztJQUN4RCxDQUFDO0lBRU8sOEJBQVksR0FBcEI7UUFDSSxJQUFJLENBQUMsU0FBUyxDQUFDLGlCQUFpQixFQUFFLENBQUM7UUFDbkMsSUFBSSxDQUFDLHFCQUFxQixFQUFFLENBQUM7UUFFN0IsSUFBTSxjQUFjLEdBQUc7WUFDbkIsQ0FBQyxDQUFDLEVBQUUsRUFBRSxDQUFDO1lBQ1AsQ0FBQyxFQUFFLEVBQUUsR0FBRyxDQUFDO1lBQ1QsQ0FBQyxHQUFHLEVBQUUsR0FBRyxDQUFDO1NBQ2IsQ0FBQztRQUVGLEtBQUssSUFBSSxDQUFDLEdBQUcsQ0FBQyxFQUFFLENBQUMsR0FBRyxjQUFjLENBQUMsTUFBTSxFQUFFLENBQUMsRUFBRSxFQUFFO1lBQzVDLElBQUksQ0FBQyxrQkFBa0IsQ0FBQyxjQUFjLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLEVBQUUsY0FBYyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUM7U0FDdkU7UUFFRCxJQUFJLENBQUMsZUFBZSxDQUFDLElBQUksQ0FBQyxPQUFPLENBQUMsRUFBRSxDQUFDLEVBQUUsSUFBSSxDQUFDLFVBQVUsR0FBRyxFQUFFLENBQUMsQ0FBQztRQUM3RCxJQUFJLENBQUMsZUFBZSxDQUFDLElBQUksQ0FBQyxPQUFPLENBQUMsRUFBRSxDQUFDLEVBQUUsSUFBSSxDQUFDLFVBQVUsR0FBRyxFQUFFLENBQUMsQ0FBQztRQUM3RCxJQUFJLENBQUMsZUFBZSxDQUFDLElBQUksQ0FBQyxPQUFPLENBQUMsRUFBRSxDQUFDLEVBQUUsSUFBSSxDQUFDLFVBQVUsR0FBRyxFQUFFLENBQUMsQ0FBQztRQUU3RCxJQUFJLENBQUMsU0FBUyxDQUFDLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQztRQUN0QixJQUFJLENBQUMsU0FBUyxDQUFDLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQztRQUN0QixJQUFJLENBQUMsU0FBUyxDQUFDLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQztRQUN0QixJQUFJLENBQUMsU0FBUyxDQUFDLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQztRQUV0QixvREFBb0Q7UUFDcEQsSUFBSSxDQUFDLGtCQUFrQixDQUFDLElBQUksQ0FBQyxPQUFPLENBQUMsRUFBRSxDQUFDLEVBQUUsSUFBSSxDQUFDLFVBQVUsR0FBRyxFQUFFLEVBQUUsQ0FBQyxDQUFDLENBQUM7UUFDbkUsSUFBSSxDQUFDLGVBQWUsQ0FBQyxJQUFJLENBQUMsT0FBTyxDQUFDLEVBQUUsQ0FBQyxFQUFFLElBQUksQ0FBQyxVQUFVLEdBQUcsRUFBRSxDQUFDLENBQUM7UUFDN0QsSUFBSSxDQUFDLGVBQWUsQ0FBQyxJQUFJLENBQUMsT0FBTyxDQUFDLEVBQUUsQ0FBQyxFQUFFLElBQUksQ0FBQyxVQUFVLEdBQUcsRUFBRSxDQUFDLENBQUM7UUFFN0QsSUFBSSxDQUFDLGtCQUFrQixDQUFDLElBQUksQ0FBQyxPQUFPLENBQUMsRUFBRSxDQUFDLEVBQUUsSUFBSSxDQUFDLFVBQVUsR0FBRyxFQUFFLEVBQUUsQ0FBQyxDQUFDLENBQUM7UUFDbkUsSUFBSSxDQUFDLGtCQUFrQixDQUFDLElBQUksQ0FBQyxPQUFPLENBQUMsR0FBRyxDQUFDLEVBQUUsSUFBSSxDQUFDLFVBQVUsR0FBRyxFQUFFLEVBQUUsQ0FBQyxDQUFDLENBQUM7UUFDcEUsSUFBSSxDQUFDLGtCQUFrQixDQUFDLElBQUksQ0FBQyxPQUFPLENBQUMsR0FBRyxDQUFDLEVBQUUsSUFBSSxDQUFDLFVBQVUsR0FBRyxFQUFFLEVBQUUsQ0FBQyxDQUFDLENBQUM7UUFDcEUsSUFBSSxDQUFDLGVBQWUsQ0FBQyxJQUFJLENBQUMsT0FBTyxDQUFDLEdBQUcsQ0FBQyxFQUFFLElBQUksQ0FBQyxVQUFVLEdBQUcsRUFBRSxDQUFDLENBQUM7UUFFOUQsSUFBSSxDQUFDLGtCQUFrQixDQUFDLElBQUksQ0FBQyxPQUFPLENBQUMsR0FBRyxDQUFDLEVBQUUsSUFBSSxDQUFDLFVBQVUsR0FBRyxFQUFFLEVBQUUsQ0FBQyxDQUFDLENBQUM7UUFDcEUsSUFBSSxDQUFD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Q0FBQyxLQUFLLENBQUM7bURBQ2E7SUFHaEM7UUFEQyxRQUFRLENBQUMsRUFBRSxJQUFJLEVBQUUsRUFBRSxDQUFDLFNBQVMsRUFBRSxDQUFDO3dDQUNSO0lBR3pCO1FBREMsUUFBUSxDQUFDLEVBQUUsSUFBSSxFQUFFLEVBQUUsQ0FBQyxTQUFTLEVBQUUsQ0FBQzt1REFDTztJQUd4QztRQURDLFFBQVEsQ0FBQyxFQUFFLElBQUksRUFBRSxFQUFFLENBQUMsU0FBUyxFQUFFLENBQUM7OENBQ0Y7SUFHL0I7UUFEQyxRQUFRLENBQUMsRUFBRSxJQUFJLEVBQUUsRUFBRSxDQUFDLFNBQVMsRUFBRSxDQUFDO3FEQUNLO0lBR3RDO1FBREMsUUFBUSxDQUFDLEVBQUUsSUFBSSxFQUFFLEVBQUUsQ0FBQyxTQUFTLEVBQUUsQ0FBQztrREFDRTtJQUduQztRQURDLFFBQVEsQ0FBQyxFQUFFLElBQUksRUFBRSxFQUFFLENBQUMsU0FBUyxFQUFFLENBQUM7OENBQ0Y7SUFHL0I7UUFEQyxRQUFRLEVBQUU7c0RBQzZCO0lBR3hDO1FBREMsUUFBUSxFQUFFO3FEQUMwQjtJQXlCckM7UUFEQyxRQUFRLENBQUMsRUFBRSxDQUFDLEtBQUssQ0FBQzttREFDYTtJQUdoQztRQURDLFFBQVEsQ0FBQyxFQUFFLENBQUMsS0FBSyxDQUFDO21EQUNhO0lBR2hDO1FBREMsUUFBUSxDQUFDLEVBQUUsQ0FBQyxLQUFLLENBQUM7bURBQ2E7SUFuR2YsT0FBTztRQUQzQixPQUFPO09BQ2EsT0FBTyxDQXE3QjNCO0lBQUQsY0FBQztDQXI3QkQsQUFxN0JDLENBcjdCb0MsRUFBRSxDQUFDLFNBQVMsR0FxN0JoRDtrQkFyN0JvQixPQUFPIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiLy8gQHRzLW5vY2hlY2tcbmltcG9ydCBQbGF5ZXIgZnJvbSBcIi4vUGxheWVyXCI7XG5cbmNvbnN0IHsgY2NjbGFzcywgcHJvcGVydHkgfSA9IGNjLl9kZWNvcmF0b3I7XG5cbkBjY2NsYXNzXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBHYW1lTWdyIGV4dGVuZHMgY2MuQ29tcG9uZW50IHtcbiAgICBAcHJvcGVydHkoKVxuICAgIG5vRGllTW9kZTogYm9vbGVhbiA9IGZhbHNlO1xuXG4gICAgQHByb3BlcnR5KGNjLk5vZGUpXG4gICAgYmFja2dyb3VuZDogY2MuTm9kZSA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoY2MuTm9kZSlcbiAgICB3YWxsOiBjYy5Ob2RlID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eShQbGF5ZXIpXG4gICAgcGxheWVyOiBQbGF5ZXIgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KGNjLk5vZGUpXG4gICAgcGxhdGZvcm1zOiBjYy5Ob2RlID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eShjYy5Ob2RlKVxuICAgIHdvcmxkT2JqZWN0czogY2MuTm9kZSA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoW2NjLlByZWZhYl0pXG4gICAgcGxhdGZvcm1QcmVmYWJzOiBjYy5QcmVmYWJbXSA9IFtdO1xuXG4gICAgQHByb3BlcnR5KGNjLk5vZGUpXG4gICAgc3RhcnRJY29uOiBjYy5Ob2RlID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eShjYy5Ob2RlKVxuICAgIHBhdXNlSWNvbjogY2MuTm9kZSA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoY2MuTm9kZSlcbiAgICBzY29yZU5vZGU6IGNjLk5vZGUgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KGNjLk5vZGUpXG4gICAgaGlnaGVzdFNjb3JlTm9kZTogY2MuTm9kZSA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoY2MuTm9kZSlcbiAgICBjYW1lcmE6IGNjLk5vZGUgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KGNjLkxhYmVsKVxuICAgIGxpZmVMYWJlbDogY2MuTGFiZWwgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KGNjLkxhYmVsKVxuICAgIHRpbWVyTGFiZWw6IGNjLkxhYmVsID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eShjYy5MYWJlbClcbiAgICBsZXZlbEhpbnRMYWJlbDogY2MuTGFiZWwgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHsgdHlwZTogY2MuQXVkaW9DbGlwIH0pXG4gICAgYmdtOiBjYy5BdWRpb0NsaXAgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHsgdHlwZTogY2MuQXVkaW9DbGlwIH0pXG4gICAgcXVlc3Rpb25CbG9ja1NvdW5kOiBjYy5BdWRpb0NsaXAgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHsgdHlwZTogY2MuQXVkaW9DbGlwIH0pXG4gICAgY29pblNvdW5kOiBjYy5BdWRpb0NsaXAgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHsgdHlwZTogY2MuQXVkaW9DbGlwIH0pXG4gICAgZmxvd2VyVG91Y2hTb3VuZDogY2MuQXVkaW9DbGlwID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IGNjLkF1ZGlvQ2xpcCB9KVxuICAgIG11c2hyb29tU291bmQ6IGNjLkF1ZGlvQ2xpcCA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoeyB0eXBlOiBjYy5BdWRpb0NsaXAgfSlcbiAgICBzdGFyU291bmQ6IGNjLkF1ZGlvQ2xpcCA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoKVxuICAgIGdhbWVPdmVyU2NlbmVOYW1lOiBzdHJpbmcgPSAnZ2FtZV9vdmVyJztcblxuICAgIEBwcm9wZXJ0eSgpXG4gICAgdmljdG9yeVNjZW5lTmFtZTogc3RyaW5nID0gJ3ZpY3RvcnknO1xuXG4gICAgZGVidWdDb2xsaWRlcjogY2MuTm9kZSA9IG51bGw7XG5cbiAgICBwcml2YXRlIHBoeXNpY01hbmFnZXI6IGNjLlBoeXNpY3NNYW5hZ2VyID0gbnVsbDtcbiAgICBwcml2YXRlIGNvaW5zQ29sbGVjdGVkOiBudW1iZXIgPSAwOyAvLyBPbmx5IGNvaW5zIGluY3JlbWVudCBzY29yZVxuICAgIHByaXZhdGUgaGlnaGVzdFNjb3JlOiBudW1iZXIgPSAwO1xuICAgIHByaXZhdGUgcGF1c2U6IGJvb2xlYW4gPSBmYWxzZTtcbiAgICBwcml2YXRlIGluR2FtZTogYm9vbGVhbiA9IGZhbHNlO1xuICAgIHByaXZhdGUgbWF4TGl2ZXM6IG51bWJlciA9IDM7XG4gICAgcHJpdmF0ZSBsaXZlczogbnVtYmVyID0gMztcbiAgICBwcml2YXRlIHRvdGFsVGltZTogbnVtYmVyID0gNjA7XG4gICAgcHJpdmF0ZSByZW1haW5UaW1lOiBudW1iZXIgPSA2MDtcbiAgICBwcml2YXRlIHNlbGVjdGVkTGV2ZWw6IG51bWJlciA9IDE7XG4gICAgcHJpdmF0ZSBjb2luczogbnVtYmVyID0gMDtcbiAgICBwcml2YXRlIHJlYWRvbmx5IENPSU5fUE9JTlRTOiBudW1iZXIgPSAxO1xuICAgIHByaXZhdGUgcmVhZG9ubHkgUVVFU1RJT05fQkxPQ0tfUE9JTlRTOiBudW1iZXIgPSA1MDtcbiAgICBwcml2YXRlIHJlYWRvbmx5IE1VU0hST09NX1BPSU5UUzogbnVtYmVyID0gMjAwO1xuICAgIHByaXZhdGUgcmVhZG9ubHkgU1RBUl9QT0lOVFM6IG51bWJlciA9IDMwMDtcbiAgICBwcml2YXRlIHJlYWRvbmx5IEVORU1ZX1BPSU5UUzogbnVtYmVyID0gMTAwO1xuICAgIHByaXZhdGUgaHVkU2NvcmVMYWJlbDogY2MuTGFiZWwgPSBudWxsO1xuICAgIHByaXZhdGUgaHVkQ29pbkxhYmVsOiBjYy5MYWJlbCA9IG51bGw7XG4gICAgcHJpdmF0ZSBodWRUaW1lTGFiZWw6IGNjLkxhYmVsID0gbnVsbDtcbiAgICBwcml2YXRlIGh1ZEhlYXJ0c0xhYmVsOiBjYy5MYWJlbCA9IG51bGw7XG4gICAgQHByb3BlcnR5KGNjLkxhYmVsKVxuICAgIHNpZGVTY29yZUxhYmVsOiBjYy5MYWJlbCA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoY2MuTGFiZWwpXG4gICAgc2lkZUxpdmVzTGFiZWw6IGNjLkxhYmVsID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eShjYy5MYWJlbClcbiAgICBzaWRlVGltZXJMYWJlbDogY2MuTGFiZWwgPSBudWxsO1xuXG4gICAgcHJpdmF0ZSBwbGF5ZXJOYW1lOiBzdHJpbmcgPSAnUExBWUVSJztcbiAgICBwcml2YXRlIGNhbWVyYUJhc2VZOiBudW1iZXIgPSAtNjI7XG4gICAgcHJpdmF0ZSBjYW1lcmFMZWFkWDogbnVtYmVyID0gNTI7XG4gICAgcHJpdmF0ZSB0aWxlU2l6ZTogbnVtYmVyID0gMTY7XG4gICAgcHJpdmF0ZSBzdGFnZVRpbGVMZW5ndGg6IG51bWJlciA9IDE2MjtcbiAgICBwcml2YXRlIHN0YWdlU3RhcnRYOiBudW1iZXIgPSAtMTUyO1xuICAgIHByaXZhdGUgZ3JvdW5kVG9wWTogbnVtYmVyID0gLTE2ODtcbiAgICBwcml2YXRlIGZsYWdYOiBudW1iZXIgPSAwO1xuICAgIHByaXZhdGUgY2FtZXJhTWF4WDogbnVtYmVyID0gMDtcbiAgICBwcml2YXRlIGxldmVsQ2xlYXJlZDogYm9vbGVhbiA9IGZhbHNlO1xuXG4gICAgb25Mb2FkKCkge1xuICAgICAgICB0aGlzLnBoeXNpY01hbmFnZXIgPSBjYy5kaXJlY3Rvci5nZXRQaHlzaWNzTWFuYWdlcigpO1xuICAgICAgICB0aGlzLnBoeXNpY01hbmFnZXIuZW5hYmxlZCA9IHRydWU7XG4gICAgICAgIHRoaXMucGh5c2ljTWFuYWdlci5ncmF2aXR5ID0gY2MudjIoMCwgLTIwMCk7XG4gICAgICAgIGNjLnN5c3RlbUV2ZW50Lm9uKGNjLlN5c3RlbUV2ZW50LkV2ZW50VHlwZS5LRVlfRE9XTiwgdGhpcy5vbktleURvd24sIHRoaXMpO1xuICAgICAgICBjb25zdCBjYW52YXMgPSBjYy5maW5kKFwiQ2FudmFzXCIpO1xuICAgICAgICBpZiAoY2FudmFzKSB7XG4gICAgICAgICAgICBjYW52YXMub24oY2MuTm9kZS5FdmVudFR5cGUuVE9VQ0hfU1RBUlQsIHRoaXMuZW5zdXJlQmdtUGxheWluZywgdGhpcyk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBzdGFydCgpIHtcbiAgICAgICAgLy8gUGljayB1cCBwbGF5ZXIgbmFtZSBwYXNzZWQgZnJvbSB0aGUgc3RhcnQgc2NlbmVcbiAgICAgICAgY29uc3Qgc2F2ZWROYW1lID0gY2Muc3lzLmxvY2FsU3RvcmFnZS5nZXRJdGVtKCdzbV9wbGF5ZXJfbmFtZScpO1xuICAgICAgICBpZiAoc2F2ZWROYW1lKSB7IHRoaXMucGxheWVyTmFtZSA9IHNhdmVkTmFtZS50cmltKCkgfHwgJ1BMQVlFUic7IH1cblxuICAgICAgICB0aGlzLmRlYnVnQ29sbGlkZXIgPSB0aGlzLm5vZGUuZ2V0Q2hpbGRCeU5hbWUoXCJEZWJ1Z0NvbGxpZGVyXCIpO1xuICAgICAgICBpZiAodGhpcy5kZWJ1Z0NvbGxpZGVyKSB7XG4gICAgICAgICAgICB0aGlzLmRlYnVnQ29sbGlkZXIuYWN0aXZlID0gdGhpcy5ub0RpZU1vZGU7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgbGVnYWN5QmFyID0gdGhpcy5maW5kTm9kZUJ5TmFtZShjYy5maW5kKFwiQ2FudmFzXCIpLCBcImJhclwiKTtcbiAgICAgICAgaWYgKGxlZ2FjeUJhcikge1xuICAgICAgICAgICAgbGVnYWN5QmFyLmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICB9XG4gICAgICAgIGlmICh0aGlzLnN0YXJ0SWNvbikgeyB0aGlzLnN0YXJ0SWNvbi5hY3RpdmUgPSBmYWxzZTsgfVxuXG4gICAgICAgIHRoaXMudXBkYXRlSGlnaGVzdFNjb3JlKDApO1xuICAgICAgICB0aGlzLmNvaW5zID0gMDtcbiAgICAgICAgdGhpcy5lbnN1cmVIdWQoKTtcbiAgICAgICAgdGhpcy5hcHBseUxldmVsQ29uZmlnKHRoaXMuc2VsZWN0ZWRMZXZlbCk7XG4gICAgICAgIHRoaXMudXBkYXRlTGlmZUxhYmVsKCk7XG4gICAgICAgIHRoaXMudXBkYXRlVGltZXJMYWJlbCgpO1xuICAgICAgICB0aGlzLnVwZGF0ZUxldmVsSGludCgpO1xuICAgICAgICB0aGlzLmJ1aWxkV29ybGQxMSgpO1xuXG4gICAgICAgIC8vIEF1dG8tc3RhcnQgdGhlIGdhbWUgaW1tZWRpYXRlbHkgKG5vIHN0YXJ0dXAgb3ZlcmxheSBuZWVkZWQpXG4gICAgICAgIHRoaXMuZ2FtZVN0YXJ0KCk7XG4gICAgfVxuXG4gICAgb25EZXN0cm95KCkge1xuICAgICAgICBjYy5zeXN0ZW1FdmVudC5vZmYoY2MuU3lzdGVtRXZlbnQuRXZlbnRUeXBlLktFWV9ET1dOLCB0aGlzLm9uS2V5RG93biwgdGhpcyk7XG4gICAgICAgIGNvbnN0IGNhbnZhcyA9IGNjLmZpbmQoXCJDYW52YXNcIik7XG4gICAgICAgIGlmIChjYW52YXMpIHtcbiAgICAgICAgICAgIGNhbnZhcy5vZmYoY2MuTm9kZS5FdmVudFR5cGUuVE9VQ0hfU1RBUlQsIHRoaXMuZW5zdXJlQmdtUGxheWluZywgdGhpcyk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICB1cGRhdGUoZHQ6IG51bWJlcikge1xuICAgICAgICBpZiAoIXRoaXMuaW5HYW1lKSB7XG4gICAgICAgICAgICB0aGlzLmNhbWVyYS5wb3NpdGlvbiA9IGNjLnYyKHRoaXMudGlsZVRvWCg4KSwgdGhpcy5jYW1lcmFCYXNlWSk7XG4gICAgICAgICAgICB0aGlzLmJhY2tncm91bmQueCA9IDA7XG4gICAgICAgICAgICB0aGlzLnVwZGF0ZUxldmVsSGludCgpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgdGhpcy5yZW1haW5UaW1lID0gTWF0aC5tYXgoMCwgdGhpcy5yZW1haW5UaW1lIC0gZHQpO1xuICAgICAgICB0aGlzLnVwZGF0ZVRpbWVyTGFiZWwoKTtcbiAgICAgICAgaWYgKHRoaXMuc2lkZVRpbWVyTGFiZWwpIHtcbiAgICAgICAgICAgIHRoaXMuc2lkZVRpbWVyTGFiZWwuc3RyaW5nID0gJ1RJTUVcXG4nICsgTWF0aC5jZWlsKHRoaXMucmVtYWluVGltZSk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAodGhpcy5yZW1haW5UaW1lIDw9IDApIHtcbiAgICAgICAgICAgIHRoaXMubG9zZUxpZmUoKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IHRhcmdldFggPSBNYXRoLm1pbih0aGlzLmNhbWVyYU1heFgsIHRoaXMucGxheWVyLm5vZGUueCAtIHRoaXMuY2FtZXJhTGVhZFgpO1xuICAgICAgICBpZiAodGFyZ2V0WCA+IHRoaXMuY2FtZXJhLngpIHtcbiAgICAgICAgICAgIHRoaXMuY2FtZXJhLnggPSB0YXJnZXRYO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuY2FtZXJhLnkgPSB0aGlzLmNhbWVyYUJhc2VZO1xuICAgICAgICB0aGlzLmJhY2tncm91bmQueCA9IHRoaXMuY2FtZXJhLnggKiAwLjM1O1xuXG4gICAgICAgIGlmICh0aGlzLnBsYXllci5ub2RlLnkgPD0gLTI1MCkge1xuICAgICAgICAgICAgdGhpcy5sb3NlTGlmZSgpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCF0aGlzLmxldmVsQ2xlYXJlZCAmJiB0aGlzLnBsYXllci5ub2RlLnggPj0gdGhpcy5mbGFnWCkge1xuICAgICAgICAgICAgdGhpcy5vblJlYWNoRmxhZ3BvbGUoKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICh0aGlzLmRlYnVnQ29sbGlkZXIpIHtcbiAgICAgICAgICAgIHRoaXMuZGVidWdDb2xsaWRlci55ID0gMjI7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBnYW1lU3RhcnQoKSB7XG4gICAgICAgIGlmICh0aGlzLnN0YXJ0SWNvbikgeyB0aGlzLnN0YXJ0SWNvbi5hY3RpdmUgPSBmYWxzZTsgfVxuICAgICAgICB0aGlzLmluR2FtZSA9IHRydWU7XG4gICAgICAgIHRoaXMubGV2ZWxDbGVhcmVkID0gZmFsc2U7XG4gICAgICAgIHRoaXMuYnVpbGRXb3JsZDExKCk7XG5cbiAgICAgICAgaWYgKHRoaXMuY29pbnNDb2xsZWN0ZWQgPiB0aGlzLmhpZ2hlc3RTY29yZSkge1xuICAgICAgICAgICAgdGhpcy51cGRhdGVIaWdoZXN0U2NvcmUodGhpcy5jb2luc0NvbGxlY3RlZCk7XG4gICAgICAgIH1cblxuICAgICAgICB0aGlzLmNvaW5zQ29sbGVjdGVkID0gMDtcbiAgICAgICAgdGhpcy51cGRhdGVTY29yZSgpO1xuICAgICAgICB0aGlzLmNvaW5zID0gMDtcbiAgICAgICAgdGhpcy5saXZlcyA9IHRoaXMubWF4TGl2ZXM7XG4gICAgICAgIHRoaXMucmVtYWluVGltZSA9IHRoaXMudG90YWxUaW1lO1xuICAgICAgICB0aGlzLnVwZGF0ZUxpZmVMYWJlbCgpO1xuICAgICAgICB0aGlzLnVwZGF0ZVRpbWVyTGFiZWwoKTtcbiAgICAgICAgdGhpcy51cGRhdGVDb2luTGFiZWwoKTtcblxuICAgICAgICB0aGlzLnBsYXllci5ub2RlLmFjdGl2ZSA9IHRydWU7XG4gICAgICAgIHRoaXMucGxheWVyLnNldFJlYm9yblBvc2l0aW9uKGNjLnYyKHRoaXMudGlsZVRvWCgyKSwgdGhpcy5ncm91bmRUb3BZICsgMSkpO1xuICAgICAgICB0aGlzLnBsYXllci5zZXRIb3Jpem9udGFsQm91bmRzKHRoaXMudGlsZVRvWCgwKSAtIDgsIHRoaXMudGlsZVRvWCh0aGlzLnN0YWdlVGlsZUxlbmd0aCkpO1xuICAgICAgICB0aGlzLnBsYXllci5yZWJvcm4oKTtcblxuICAgICAgICB0aGlzLmNhbWVyYS5wb3NpdGlvbiA9IGNjLnYyKHRoaXMudGlsZVRvWCg4KSwgdGhpcy5jYW1lcmFCYXNlWSk7XG5cbiAgICAgICAgdGhpcy5lbnN1cmVCZ21QbGF5aW5nKCk7XG4gICAgfVxuXG4gICAgZ2FtZVBhdXNlKCkge1xuICAgICAgICB0aGlzLnBhdXNlID0gIXRoaXMucGF1c2U7XG4gICAgICAgIGlmICh0aGlzLnBhdXNlKSB7XG4gICAgICAgICAgICB0aGlzLnBhdXNlSWNvbi5hY3RpdmUgPSB0cnVlO1xuICAgICAgICAgICAgdGhpcy5zY2hlZHVsZU9uY2UoKCkgPT4gY2MuZ2FtZS5wYXVzZSgpLCAwLjEpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGhpcy5wYXVzZUljb24uYWN0aXZlID0gZmFsc2U7XG4gICAgICAgICAgICBjYy5nYW1lLnJlc3VtZSgpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgZ2FtZU92ZXIoKSB7XG4gICAgICAgIGlmICh0aGlzLnN0YXJ0SWNvbikgeyB0aGlzLnN0YXJ0SWNvbi5hY3RpdmUgPSBmYWxzZTsgfVxuICAgICAgICB0aGlzLnBsYXllci5ub2RlLmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICB0aGlzLmluR2FtZSA9IGZhbHNlO1xuICAgICAgICBjYy5hdWRpb0VuZ2luZS5zdG9wTXVzaWMoKTtcbiAgICAgICAgR2FtZU1nci5zYXZlU2NvcmUodGhpcy5wbGF5ZXJOYW1lLCB0aGlzLmNvaW5zQ29sbGVjdGVkKTtcbiAgICAgICAgY2Muc3lzLmxvY2FsU3RvcmFnZS5zZXRJdGVtKCdzbV9sYXN0X3Njb3JlJywgU3RyaW5nKHRoaXMuY29pbnNDb2xsZWN0ZWQpKTtcbiAgICAgICAgdGhpcy5nb1RvUmVzdWx0U2NlbmUodGhpcy5nYW1lT3ZlclNjZW5lTmFtZSwgJ0dBTUUgT1ZFUicpO1xuICAgIH1cblxuICAgIGxvc2VMaWZlKCkge1xuICAgICAgICBpZiAoIXRoaXMuaW5HYW1lKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICB0aGlzLmxpdmVzIC09IDE7XG4gICAgICAgIHRoaXMudXBkYXRlTGlmZUxhYmVsKCk7XG4gICAgICAgIHRoaXMucGxheWVyLnBsYXllckRpZSgpO1xuXG4gICAgICAgIGlmICh0aGlzLmxpdmVzIDw9IDApIHtcbiAgICAgICAgICAgIHRoaXMuZ2FtZU92ZXIoKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIHRoaXMucGxheWVyLnJlYm9ybigpO1xuICAgICAgICB0aGlzLmNhbWVyYS5wb3NpdGlvbiA9IGNjLnYyKHRoaXMudGlsZVRvWCg4KSwgdGhpcy5jYW1lcmFCYXNlWSk7XG4gICAgfVxuXG4gICAgb25FbmVteUtpbGxlZCgpIHtcbiAgICAgICAgdGhpcy5hZGRQb2ludHModGhpcy5FTkVNWV9QT0lOVFMpO1xuICAgIH1cblxuICAgIG9uUXVlc3Rpb25CbG9ja1RyaWdnZXJlZCgpIHtcbiAgICAgICAgdGhpcy5hZGRQb2ludHModGhpcy5RVUVTVElPTl9CTE9DS19QT0lOVFMpO1xuICAgIH1cblxuICAgIG9uTXVzaHJvb21Db2xsZWN0ZWQoKSB7XG4gICAgICAgIHRoaXMuYWRkUG9pbnRzKHRoaXMuTVVTSFJPT01fUE9JTlRTKTtcbiAgICB9XG5cbiAgICBvblN0YXJDb2xsZWN0ZWQoKSB7XG4gICAgICAgIHRoaXMuYWRkUG9pbnRzKHRoaXMuU1RBUl9QT0lOVFMpO1xuICAgIH1cblxuICAgIG9uUGxheWVyRGFtYWdlZCgpIHtcbiAgICAgICAgaWYgKCF0aGlzLmluR2FtZSkge1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMubG9zZUxpZmUoKTtcbiAgICB9XG5cbiAgICBzZXRQbGF5ZXJOYW1lKG5hbWU6IHN0cmluZykge1xuICAgICAgICB0aGlzLnBsYXllck5hbWUgPSAobmFtZSB8fCAnUExBWUVSJykudHJpbSgpIHx8ICdQTEFZRVInO1xuICAgIH1cblxuICAgIHN0YXRpYyByZWFkb25seSBTQ09SRV9LRVkgPSAnc21fc2NvcmVzJztcblxuICAgIHN0YXRpYyBzYXZlU2NvcmUobmFtZTogc3RyaW5nLCBzY29yZTogbnVtYmVyKSB7XG4gICAgICAgIGNvbnN0IHJhdyA9IGNjLnN5cy5sb2NhbFN0b3JhZ2UuZ2V0SXRlbShHYW1lTWdyLlNDT1JFX0tFWSk7XG4gICAgICAgIGNvbnN0IGVudHJpZXM6IHsgbmFtZTogc3RyaW5nOyBzY29yZTogbnVtYmVyIH1bXSA9IHJhdyA/IEpTT04ucGFyc2UocmF3KSA6IFtdO1xuICAgICAgICBlbnRyaWVzLnB1c2goeyBuYW1lOiAobmFtZSB8fCAnUExBWUVSJykudHJpbSgpLCBzY29yZSB9KTtcbiAgICAgICAgZW50cmllcy5zb3J0KChhLCBiKSA9PiBiLnNjb3JlIC0gYS5zY29yZSk7XG4gICAgICAgIGlmIChlbnRyaWVzLmxlbmd0aCA+IDEwKSB7IGVudHJpZXMubGVuZ3RoID0gMTA7IH1cbiAgICAgICAgY2Muc3lzLmxvY2FsU3RvcmFnZS5zZXRJdGVtKEdhbWVNZ3IuU0NPUkVfS0VZLCBKU09OLnN0cmluZ2lmeShlbnRyaWVzKSk7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBhcHBseUxldmVsQ29uZmlnKGxldmVsOiBudW1iZXIpIHtcbiAgICAgICAgdGhpcy5zZWxlY3RlZExldmVsID0gbGV2ZWw7XG4gICAgICAgIGlmIChsZXZlbCA9PT0gMikge1xuICAgICAgICAgICAgdGhpcy50b3RhbFRpbWUgPSA5NTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRoaXMudG90YWxUaW1lID0gMTIwO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMucmVtYWluVGltZSA9IHRoaXMudG90YWxUaW1lO1xuICAgIH1cblxuICAgIHByaXZhdGUgb25LZXlEb3duKGV2ZW50OiBjYy5FdmVudC5FdmVudEtleWJvYXJkKSB7XG4gICAgICAgIHRoaXMuZW5zdXJlQmdtUGxheWluZygpO1xuICAgICAgICBpZiAodGhpcy5pbkdhbWUpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChldmVudC5rZXlDb2RlID09PSBjYy5tYWNyby5LRVlbXCIxXCJdKSB7XG4gICAgICAgICAgICB0aGlzLmFwcGx5TGV2ZWxDb25maWcoMSk7XG4gICAgICAgIH0gZWxzZSBpZiAoZXZlbnQua2V5Q29kZSA9PT0gY2MubWFjcm8uS0VZW1wiMlwiXSkge1xuICAgICAgICAgICAgdGhpcy5hcHBseUxldmVsQ29uZmlnKDIpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBlbnN1cmVIdWQoKSB7XG4gICAgICAgIC8vIEhpZGUgbGVnYWN5IHNjZW5lIHNjb3JlL3RpbWVyIG5vZGVzIHNvIG9ubHkgdGhlIEhVRCBzdHJpcCBpcyB2aXNpYmxlXG4gICAgICAgIGlmICh0aGlzLnNjb3JlTm9kZSkgeyB0aGlzLnNjb3JlTm9kZS5hY3RpdmUgPSBmYWxzZTsgfVxuICAgICAgICBpZiAodGhpcy5oaWdoZXN0U2NvcmVOb2RlKSB7IHRoaXMuaGlnaGVzdFNjb3JlTm9kZS5hY3RpdmUgPSBmYWxzZTsgfVxuICAgICAgICBpZiAodGhpcy50aW1lckxhYmVsKSB7IHRoaXMudGltZXJMYWJlbC5ub2RlLmFjdGl2ZSA9IGZhbHNlOyB9XG5cbiAgICAgICAgaWYgKCF0aGlzLmxpZmVMYWJlbCkge1xuICAgICAgICAgICAgdGhpcy5saWZlTGFiZWwgPSB0aGlzLmNyZWF0ZUh1ZExhYmVsKFwiTGlmZUxhYmVsXCIsIGNjLnYyKC0zOTAsIDIyMCksIDIwKTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoIXRoaXMubGV2ZWxIaW50TGFiZWwpIHtcbiAgICAgICAgICAgIHRoaXMubGV2ZWxIaW50TGFiZWwgPSB0aGlzLmNyZWF0ZUh1ZExhYmVsKFwiTGV2ZWxIaW50XCIsIGNjLnYyKDAsIC0yMDApLCAxNik7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBSZW1vdmUgc3RhbGUgSFVEIHN0cmlwIGFuZCBoZWFydHMgcm93IGZyb20gcHJldmlvdXMgZ2FtZSBzZXNzaW9uXG4gICAgICAgIGNvbnN0IHN0YWxlID0gdGhpcy5ub2RlLmdldENoaWxkQnlOYW1lKFwiSFVEU3RyaXBcIik7XG4gICAgICAgIGlmIChzdGFsZSkgeyBzdGFsZS5kZXN0cm95KCk7IH1cbiAgICAgICAgY29uc3Qgc3RhbGVIZWFydHMgPSB0aGlzLm5vZGUuZ2V0Q2hpbGRCeU5hbWUoXCJIZWFydHNSb3dcIik7XG4gICAgICAgIGlmIChzdGFsZUhlYXJ0cykgeyBzdGFsZUhlYXJ0cy5kZXN0cm95KCk7IH1cblxuICAgICAgICBjb25zdCBzdHJpcCA9IG5ldyBjYy5Ob2RlKFwiSFVEU3RyaXBcIik7XG4gICAgICAgIHN0cmlwLnBhcmVudCA9IHRoaXMubm9kZTtcbiAgICAgICAgdGhpcy5idWlsZEh1ZFN0cmlwKHN0cmlwKTtcblxuICAgICAgICAvLyBIZWFydHMgcm93IOKAkyBvdXRzaWRlIHRoZSBzdHJpcCBzbyBiaXRtYXAgZm9udCBpcyBOT1QgYXBwbGllZCB0byBpdFxuICAgICAgICBjb25zdCBoZWFydHNOb2RlID0gbmV3IGNjLk5vZGUoXCJIZWFydHNSb3dcIik7XG4gICAgICAgIGhlYXJ0c05vZGUucGFyZW50ID0gdGhpcy5ub2RlO1xuICAgICAgICBoZWFydHNOb2RlLnBvc2l0aW9uID0gY2MudjIoLTM4NSwgMjUyKTtcbiAgICAgICAgaGVhcnRzTm9kZS5jb2xvciA9IG5ldyBjYy5Db2xvcigyNTUsIDgwLCA4MCwgMjU1KTtcbiAgICAgICAgY29uc3QgaGVhcnRzTGJsID0gaGVhcnRzTm9kZS5hZGRDb21wb25lbnQoY2MuTGFiZWwpO1xuICAgICAgICBoZWFydHNMYmwuc3RyaW5nID0gJ1xcdTI2NjUgXFx1MjY2NSBcXHUyNjY1JztcbiAgICAgICAgaGVhcnRzTGJsLmZvbnRTaXplID0gMTg7XG4gICAgICAgIGhlYXJ0c0xibC5saW5lSGVpZ2h0ID0gMjA7XG4gICAgICAgIGhlYXJ0c0xibC5ob3Jpem9udGFsQWxpZ24gPSBjYy5MYWJlbC5Ib3Jpem9udGFsQWxpZ24uTEVGVDtcbiAgICAgICAgdGhpcy5odWRIZWFydHNMYWJlbCA9IGhlYXJ0c0xibDtcblxuICAgICAgICBjYy5sb2FkZXIubG9hZFJlcygnd2hpdGVfZm9udCcsIGNjLkJpdG1hcEZvbnQsIChlcnI6IEVycm9yLCBmb250OiBjYy5CaXRtYXBGb250KSA9PiB7XG4gICAgICAgICAgICBpZiAoZXJyIHx8ICFmb250KSB7IGNjLndhcm4oJ1tIVURdIHdoaXRlX2ZvbnQgbm90IGxvYWRlZDonLCBlcnIpOyByZXR1cm47IH1cbiAgICAgICAgICAgIGNvbnN0IGxhYmVscyA9IHN0cmlwLmdldENvbXBvbmVudHNJbkNoaWxkcmVuKGNjLkxhYmVsKTtcbiAgICAgICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgbGFiZWxzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgICAgICAgbGFiZWxzW2ldLmZvbnQgPSBmb250O1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcblxuICAgICAgICAvLyAtLS0gU2lkZS1wYW5lbCBIVUQ6IHdpcmVkIHZpYSBAcHJvcGVydHkgaW4gdGhlIGVkaXRvciAtLS1cbiAgICAgICAgLy8gc2lkZVNjb3JlTGFiZWwgYW5kIHNpZGVMaXZlc0xhYmVsIGFyZSBhc3NpZ25lZCBpbiBDb2NvcyBDcmVhdG9yIGluc3BlY3RvclxuICAgICAgICBpZiAodGhpcy5zaWRlU2NvcmVMYWJlbCkgeyB0aGlzLnNpZGVTY29yZUxhYmVsLnN0cmluZyA9ICdTQ09SRVxcbjAwMDAwMCc7IH1cbiAgICAgICAgaWYgKHRoaXMuc2lkZUxpdmVzTGFiZWwpIHsgdGhpcy5zaWRlTGl2ZXNMYWJlbC5zdHJpbmcgPSAnTElWRVNcXG5cXHUyNjY1IFxcdTI2NjUgXFx1MjY2NSc7IH1cbiAgICB9XG5cbiAgICAvKiogQnVpbGRzIHRoZSB0b3AgTWFyaW8tc3R5bGUgSFVEIHN0cmlwIChNQVJJTy9zY29yZSwgY29pbsOXY291bnQsIFdPUkxELCBUSU1FKS4gKi9cbiAgICBwcml2YXRlIGJ1aWxkSHVkU3RyaXAoc3RyaXA6IGNjLk5vZGUpIHtcbiAgICAgICAgY29uc3QgU0NBTEUgPSAyO1xuICAgICAgICBjb25zdCBUT1AgPSAzMDA7XG4gICAgICAgIGNvbnN0IFZBTF9ZID0gVE9QIC0gMjQ7XG5cbiAgICAgICAgLy8gLS0tIE1BUklPICsgc2NvcmUgKGxlZnQpIC0tLVxuICAgICAgICB0aGlzLmh1ZE1ha2VMYWJlbChzdHJpcCwgJ01BUklPJywgY2MudjIoLTM2NSwgVE9QKSwgU0NBTEUpO1xuICAgICAgICBjb25zdCBzY29yZU5vZGUgPSB0aGlzLmh1ZE1ha2VMYWJlbChzdHJpcCwgJzAwMDAwMCcsIGNjLnYyKC0zNjUsIFZBTF9ZKSwgU0NBTEUpO1xuICAgICAgICB0aGlzLmh1ZFNjb3JlTGFiZWwgPSBzY29yZU5vZGUuZ2V0Q29tcG9uZW50KGNjLkxhYmVsKTtcblxuICAgICAgICAvLyAtLS0gQ29pbiBpY29uIC0tLVxuICAgICAgICBjb25zdCBjb2luSWNvbk5vZGUgPSBuZXcgY2MuTm9kZSgnQ29pbkljb24nKTtcbiAgICAgICAgY29pbkljb25Ob2RlLnBhcmVudCA9IHN0cmlwO1xuICAgICAgICBjb2luSWNvbk5vZGUucG9zaXRpb24gPSBjYy52MigtMTQ4LCBUT1AgLSAxMik7XG4gICAgICAgIGNvaW5JY29uTm9kZS5zY2FsZSA9IFNDQUxFO1xuICAgICAgICBjYy5sb2FkZXIubG9hZFJlcygnaXRlbXMnLCBjYy5TcHJpdGVBdGxhcywgKGVycjogRXJyb3IsIGF0bGFzOiBjYy5TcHJpdGVBdGxhcykgPT4ge1xuICAgICAgICAgICAgaWYgKGVyciB8fCAhYXRsYXMpIHsgcmV0dXJuOyB9XG4gICAgICAgICAgICBjb25zdCBzcCA9IGNvaW5JY29uTm9kZS5hZGRDb21wb25lbnQoY2MuU3ByaXRlKTtcbiAgICAgICAgICAgIHNwLnNpemVNb2RlID0gY2MuU3ByaXRlLlNpemVNb2RlLlJBVztcbiAgICAgICAgICAgIGNvbnN0IGZyYW1lID0gYXRsYXMuZ2V0U3ByaXRlRnJhbWUoJ2l0ZW1zXzEnKTtcbiAgICAgICAgICAgIGlmIChmcmFtZSkgeyBzcC5zcHJpdGVGcmFtZSA9IGZyYW1lOyB9XG4gICAgICAgIH0pO1xuXG4gICAgICAgIC8vIC0tLSBDb2luIGNvdW50IChYICsgMi1kaWdpdCBudW1iZXIpIC0tLVxuICAgICAgICBjb25zdCBjb2luTm9kZSA9IHRoaXMuaHVkTWFrZUxhYmVsKHN0cmlwLCAnWDAwJywgY2MudjIoLTExOCwgVE9QIC0gMTIpLCBTQ0FMRSk7XG4gICAgICAgIHRoaXMuaHVkQ29pbkxhYmVsID0gY29pbk5vZGUuZ2V0Q29tcG9uZW50KGNjLkxhYmVsKTtcblxuICAgICAgICAvLyAtLS0gV09STEQgKyB3b3JsZCBJRCAoY2VudGVyKSAtLS1cbiAgICAgICAgdGhpcy5odWRNYWtlTGFiZWwoc3RyaXAsICdXT1JMRCcsIGNjLnYyKDM1LCBUT1ApLCBTQ0FMRSk7XG4gICAgICAgIC8vIFwiMS0xXCIgdXNlcyBhIHBsYWluIHdoaXRlIHN5c3RlbSBsYWJlbCBzaW5jZSBiaXRtYXAgZm9udCBsYWNrcyB0aGUgZGFzaFxuICAgICAgICBjb25zdCB3b3JsZFZhbE5vZGUgPSBuZXcgY2MuTm9kZSgnV29ybGRWYWwnKTtcbiAgICAgICAgd29ybGRWYWxOb2RlLnBhcmVudCA9IHN0cmlwO1xuICAgICAgICB3b3JsZFZhbE5vZGUucG9zaXRpb24gPSBjYy52Mig2MCwgVkFMX1kpO1xuICAgICAgICB3b3JsZFZhbE5vZGUuY29sb3IgPSBjYy5Db2xvci5XSElURTtcbiAgICAgICAgY29uc3Qgd29ybGRMYmwgPSB3b3JsZFZhbE5vZGUuYWRkQ29tcG9uZW50KGNjLkxhYmVsKTtcbiAgICAgICAgd29ybGRMYmwuc3RyaW5nID0gJzEtMSc7XG4gICAgICAgIHdvcmxkTGJsLmZvbnRTaXplID0gMTY7XG4gICAgICAgIHdvcmxkTGJsLmxpbmVIZWlnaHQgPSAxODtcblxuICAgICAgICAvLyAtLS0gVElNRSArIGNvdW50ZG93biAocmlnaHQsIHB1c2hlZCB0byB0aGUgZmFyLXJpZ2h0IHNlY3Rpb24pIC0tLVxuICAgICAgICB0aGlzLmh1ZE1ha2VMYWJlbChzdHJpcCwgJ1RJTUUnLCBjYy52MigzMDAsIFRPUCksIFNDQUxFKTtcbiAgICAgICAgY29uc3QgdGltZU5vZGUgPSB0aGlzLmh1ZE1ha2VMYWJlbChzdHJpcCwgJzQwMCcsIGNjLnYyKDMxNiwgVkFMX1kpLCBTQ0FMRSk7XG4gICAgICAgIHRoaXMuaHVkVGltZUxhYmVsID0gdGltZU5vZGUuZ2V0Q29tcG9uZW50KGNjLkxhYmVsKTtcbiAgICB9XG5cbiAgICBwcml2YXRlIGh1ZE1ha2VMYWJlbChwYXJlbnQ6IGNjLk5vZGUsIHRleHQ6IHN0cmluZywgcG9zOiBjYy5WZWMyLCBzY2FsZTogbnVtYmVyKTogY2MuTm9kZSB7XG4gICAgICAgIGNvbnN0IG5vZGUgPSBuZXcgY2MuTm9kZSgpO1xuICAgICAgICBub2RlLnBhcmVudCA9IHBhcmVudDtcbiAgICAgICAgbm9kZS5wb3NpdGlvbiA9IHBvcztcbiAgICAgICAgbm9kZS5zY2FsZSA9IHNjYWxlO1xuICAgICAgICBub2RlLmNvbG9yID0gY2MuQ29sb3IuV0hJVEU7XG4gICAgICAgIGNvbnN0IGxibCA9IG5vZGUuYWRkQ29tcG9uZW50KGNjLkxhYmVsKTtcbiAgICAgICAgbGJsLnN0cmluZyA9IHRleHQ7XG4gICAgICAgIGxibC5ob3Jpem9udGFsQWxpZ24gPSBjYy5MYWJlbC5Ib3Jpem9udGFsQWxpZ24uTEVGVDtcbiAgICAgICAgcmV0dXJuIG5vZGU7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBjcmVhdGVIdWRMYWJlbChuYW1lOiBzdHJpbmcsIHBvczogY2MuVmVjMiwgZm9udFNpemU6IG51bWJlcik6IGNjLkxhYmVsIHtcbiAgICAgICAgY29uc3Qgbm9kZSA9IG5ldyBjYy5Ob2RlKG5hbWUpO1xuICAgICAgICBub2RlLnBhcmVudCA9IHRoaXMubm9kZTtcbiAgICAgICAgbm9kZS5wb3NpdGlvbiA9IHBvcztcbiAgICAgICAgY29uc3QgbGFiZWwgPSBub2RlLmFkZENvbXBvbmVudChjYy5MYWJlbCk7XG4gICAgICAgIGxhYmVsLmZvbnRTaXplID0gZm9udFNpemU7XG4gICAgICAgIGxhYmVsLmxpbmVIZWlnaHQgPSBmb250U2l6ZSArIDY7XG4gICAgICAgIHJldHVybiBsYWJlbDtcbiAgICB9XG5cbiAgICBvbkNvaW5Db2xsZWN0ZWQoKSB7XG4gICAgICAgIHRoaXMuY29pbnMgKz0gMTtcbiAgICAgICAgdGhpcy5hZGRQb2ludHModGhpcy5DT0lOX1BPSU5UUyk7XG4gICAgICAgIHRoaXMudXBkYXRlU2NvcmUoKTtcbiAgICAgICAgdGhpcy51cGRhdGVDb2luTGFiZWwoKTtcbiAgICB9XG5cbiAgICBwcml2YXRlIGFkZFBvaW50cyhwb2ludHM6IG51bWJlcikge1xuICAgICAgICB0aGlzLmNvaW5zQ29sbGVjdGVkICs9IHBvaW50cztcbiAgICAgICAgdGhpcy51cGRhdGVTY29yZSgpO1xuICAgIH1cblxuICAgIHByaXZhdGUgdXBkYXRlTGlmZUxhYmVsKCkge1xuICAgICAgICBpZiAodGhpcy5saWZlTGFiZWwpIHtcbiAgICAgICAgICAgIHRoaXMubGlmZUxhYmVsLnN0cmluZyA9IGBMSUZFOiAke3RoaXMubGl2ZXN9YDtcbiAgICAgICAgfVxuICAgICAgICBpZiAodGhpcy5odWRIZWFydHNMYWJlbCkge1xuICAgICAgICAgICAgbGV0IHMgPSAnJztcbiAgICAgICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5tYXhMaXZlczsgaSsrKSB7XG4gICAgICAgICAgICAgICAgaWYgKGkgPiAwKSB7IHMgKz0gJyAnOyB9XG4gICAgICAgICAgICAgICAgcyArPSBpIDwgdGhpcy5saXZlcyA/ICdcXHUyNjY1JyA6ICdcXHUyNjYxJztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHRoaXMuaHVkSGVhcnRzTGFiZWwuc3RyaW5nID0gcztcbiAgICAgICAgfVxuICAgICAgICBpZiAodGhpcy5zaWRlTGl2ZXNMYWJlbCkge1xuICAgICAgICAgICAgbGV0IGhlYXJ0cyA9ICcnO1xuICAgICAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLm1heExpdmVzOyBpKyspIHtcbiAgICAgICAgICAgICAgICBpZiAoaSA+IDApIHsgaGVhcnRzICs9ICcgJzsgfVxuICAgICAgICAgICAgICAgIGhlYXJ0cyArPSBpIDwgdGhpcy5saXZlcyA/ICdcXHUyNjY1JyA6ICdcXHUyNjYxJztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHRoaXMuc2lkZUxpdmVzTGFiZWwuc3RyaW5nID0gYExJVkVTXFxuJHt0aGlzLmxpdmVzfSAke2hlYXJ0c31gO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgcHJpdmF0ZSB1cGRhdGVDb2luTGFiZWwoKSB7XG4gICAgICAgIGlmICh0aGlzLmh1ZENvaW5MYWJlbCkge1xuICAgICAgICAgICAgY29uc3QgbiA9IHRoaXMuY29pbnMgPCAxMDAgPyB0aGlzLmNvaW5zIDogOTk7XG4gICAgICAgICAgICB0aGlzLmh1ZENvaW5MYWJlbC5zdHJpbmcgPSAnWCcgKyAobiA8IDEwID8gJzAnICsgbiA6ICcnICsgbik7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwcml2YXRlIHVwZGF0ZVRpbWVyTGFiZWwoKSB7XG4gICAgICAgIGlmICh0aGlzLnRpbWVyTGFiZWwpIHtcbiAgICAgICAgICAgIHRoaXMudGltZXJMYWJlbC5zdHJpbmcgPSBgVElNRTogJHtNYXRoLmNlaWwodGhpcy5yZW1haW5UaW1lKX1gO1xuICAgICAgICB9XG4gICAgICAgIGlmICh0aGlzLmh1ZFRpbWVMYWJlbCkge1xuICAgICAgICAgICAgdGhpcy5odWRUaW1lTGFiZWwuc3RyaW5nID0gTWF0aC5jZWlsKHRoaXMucmVtYWluVGltZSkudG9TdHJpbmcoKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHByaXZhdGUgdXBkYXRlTGV2ZWxIaW50KCkge1xuICAgICAgICBpZiAoIXRoaXMubGV2ZWxIaW50TGFiZWwpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICh0aGlzLmxldmVsQ2xlYXJlZCkge1xuICAgICAgICAgICAgdGhpcy5sZXZlbEhpbnRMYWJlbC5zdHJpbmcgPSBcIldPUkxEIDEtMSBDTEVBUlwiO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgdGhpcy5sZXZlbEhpbnRMYWJlbC5zdHJpbmcgPSBgV29ybGQgMS0xIChwcmVzcyAxLzIpLCBjbGljayBzdGFydCB0byBwbGF5YDtcbiAgICB9XG5cbiAgICBwcml2YXRlIHVwZGF0ZUhpZ2hlc3RTY29yZShzY29yZTogbnVtYmVyKSB7XG4gICAgICAgIHRoaXMuaGlnaGVzdFNjb3JlID0gc2NvcmU7XG4gICAgICAgIGlmICghdGhpcy5oaWdoZXN0U2NvcmVOb2RlKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBsYWJlbCA9IHRoaXMuaGlnaGVzdFNjb3JlTm9kZS5nZXRDb21wb25lbnQoY2MuTGFiZWwpO1xuICAgICAgICBpZiAobGFiZWwpIHtcbiAgICAgICAgICAgIGxhYmVsLnN0cmluZyA9IChBcnJheSg0KS5qb2luKFwiMFwiKSArIHRoaXMuaGlnaGVzdFNjb3JlLnRvU3RyaW5nKCkpLnNsaWNlKC00KTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHByaXZhdGUgdXBkYXRlU2NvcmUoKSB7XG4gICAgICAgIC8vIFNjb3JlIGlzIGp1c3QgY29pbnMgY29sbGVjdGVkXG4gICAgICAgIGNvbnN0IHBhZGRlZCA9ICgnMDAwMDAwJyArIHRoaXMuY29pbnNDb2xsZWN0ZWQpLnNsaWNlKC02KTtcbiAgICAgICAgaWYgKHRoaXMuc2NvcmVOb2RlKSB7XG4gICAgICAgICAgICB0aGlzLnNjb3JlTm9kZS5nZXRDb21wb25lbnQoY2MuTGFiZWwpLnN0cmluZyA9IHBhZGRlZC5zbGljZSgtNCk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHRoaXMuaHVkU2NvcmVMYWJlbCkge1xuICAgICAgICAgICAgdGhpcy5odWRTY29yZUxhYmVsLnN0cmluZyA9IHBhZGRlZDtcbiAgICAgICAgfVxuICAgICAgICBpZiAodGhpcy5zaWRlU2NvcmVMYWJlbCkge1xuICAgICAgICAgICAgdGhpcy5zaWRlU2NvcmVMYWJlbC5zdHJpbmcgPSAnU0NPUkVcXG4nICsgcGFkZGVkO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgcHJpdmF0ZSB0aWxlVG9YKHRpbGVJbmRleDogbnVtYmVyKTogbnVtYmVyIHtcbiAgICAgICAgcmV0dXJuIHRoaXMuc3RhZ2VTdGFydFggKyB0aWxlSW5kZXggKiB0aGlzLnRpbGVTaXplO1xuICAgIH1cblxuICAgIHByaXZhdGUgYnVpbGRXb3JsZDExKCkge1xuICAgICAgICB0aGlzLnBsYXRmb3Jtcy5yZW1vdmVBbGxDaGlsZHJlbigpO1xuICAgICAgICB0aGlzLmRpc2FibGVMZWdhY3lHZW9tZXRyeSgpO1xuXG4gICAgICAgIGNvbnN0IGdyb3VuZFNlZ21lbnRzID0gW1xuICAgICAgICAgICAgWzAsIDgyXSxcbiAgICAgICAgICAgIFs4NSwgMTMyXSxcbiAgICAgICAgICAgIFsxMzYsIDE2Ml0sXG4gICAgICAgIF07XG5cbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBncm91bmRTZWdtZW50cy5sZW5ndGg7IGkrKykge1xuICAgICAgICAgICAgdGhpcy5zcGF3bkdyb3VuZFNlZ21lbnQoZ3JvdW5kU2VnbWVudHNbaV1bMF0sIGdyb3VuZFNlZ21lbnRzW2ldWzFdKTtcbiAgICAgICAgfVxuXG4gICAgICAgIHRoaXMuc3Bhd25Ccmlja0Jsb2NrKHRoaXMudGlsZVRvWCgxNiksIHRoaXMuZ3JvdW5kVG9wWSArIDUyKTtcbiAgICAgICAgdGhpcy5zcGF3bkJyaWNrQmxvY2sodGhpcy50aWxlVG9YKDE4KSwgdGhpcy5ncm91bmRUb3BZICsgNTIpO1xuICAgICAgICB0aGlzLnNwYXduQnJpY2tCbG9jayh0aGlzLnRpbGVUb1goMjApLCB0aGlzLmdyb3VuZFRvcFkgKyA1Mik7XG5cbiAgICAgICAgdGhpcy5zcGF3blBpcGUoMzgsIDIpO1xuICAgICAgICB0aGlzLnNwYXduUGlwZSg0NiwgMyk7XG4gICAgICAgIHRoaXMuc3Bhd25QaXBlKDU2LCA0KTtcbiAgICAgICAgdGhpcy5zcGF3blBpcGUoNjYsIDQpO1xuXG4gICAgICAgIC8vIC0tLSBGbG9hdGluZyBwbGF0Zm9ybXMgJiBibG9jayByb3dzIG1pZC1zdGFnZSAtLS1cbiAgICAgICAgdGhpcy5zcGF3bkJsb2NrUGxhdGZvcm0odGhpcy50aWxlVG9YKDc4KSwgdGhpcy5ncm91bmRUb3BZICsgMjgsIDMpO1xuICAgICAgICB0aGlzLnNwYXduQnJpY2tCbG9jayh0aGlzLnRpbGVUb1goNzcpLCB0aGlzLmdyb3VuZFRvcFkgKyA4MCk7XG4gICAgICAgIHRoaXMuc3Bhd25Ccmlja0Jsb2NrKHRoaXMudGlsZVRvWCg3OSksIHRoaXMuZ3JvdW5kVG9wWSArIDgwKTtcblxuICAgICAgICB0aGlzLnNwYXduQmxvY2tQbGF0Zm9ybSh0aGlzLnRpbGVUb1goOTIpLCB0aGlzLmdyb3VuZFRvcFkgKyAzNiwgMik7XG4gICAgICAgIHRoaXMuc3Bhd25CbG9ja1BsYXRmb3JtKHRoaXMudGlsZVRvWCgxMDEpLCB0aGlzLmdyb3VuZFRvcFkgKyA5NiwgMik7XG4gICAgICAgIHRoaXMuc3Bhd25CbG9ja1BsYXRmb3JtKHRoaXMudGlsZVRvWCgxMTEpLCB0aGlzLmdyb3VuZFRvcFkgKyA1MiwgMyk7XG4gICAgICAgIHRoaXMuc3Bhd25Ccmlja0Jsb2NrKHRoaXMudGlsZVRvWCgxMDYpLCB0aGlzLmdyb3VuZFRvcFkgKyA5Mik7XG5cbiAgICAgICAgdGhpcy5zcGF3bkJsb2NrUGxhdGZvcm0odGhpcy50aWxlVG9YKDEyNCksIHRoaXMuZ3JvdW5kVG9wWSArIDM2LCA0KTtcbiAgICAgICAgdGhpcy5zcGF3bkJsb2NrUGxhdGZvcm0odGhpcy50aWxlVG9YKDEzNiksIHRoaXMuZ3JvdW5kVG9wWSArIDkyLCAzKTtcbiAgICAgICAgdGhpcy5zcGF3bkJsb2NrUGxhdGZvcm0odGhpcy50aWxlVG9YKDE0NSksIHRoaXMuZ3JvdW5kVG9wWSArIDQ4LCAyKTtcbiAgICAgICAgdGhpcy5zcGF3bkJyaWNrQmxvY2sodGhpcy50aWxlVG9YKDEyMiksIHRoaXMuZ3JvdW5kVG9wWSArIDg0KTtcbiAgICAgICAgdGhpcy5zcGF3bkJyaWNrQmxvY2sodGhpcy50aWxlVG9YKDEyNCksIHRoaXMuZ3JvdW5kVG9wWSArIDg0KTtcblxuICAgICAgICB0aGlzLnJlc2V0V29ybGRPYmplY3RzKCk7XG5cbiAgICAgICAgZm9yIChsZXQgc3RlcCA9IDA7IHN0ZXAgPCA1OyBzdGVwKyspIHtcbiAgICAgICAgICAgIGNvbnN0IHR4ID0gMTQ4ICsgc3RlcDtcbiAgICAgICAgICAgIGZvciAobGV0IGggPSAwOyBoIDw9IHN0ZXA7IGgrKykge1xuICAgICAgICAgICAgICAgIHRoaXMuc3Bhd25Ccmlja0Jsb2NrKHRoaXMudGlsZVRvWCh0eCksIHRoaXMuZ3JvdW5kVG9wWSArIDggKyBoICogdGhpcy50aWxlU2l6ZSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICB0aGlzLnNwYXduRmxhZ3BvbGUoMTU4KTtcblxuICAgICAgICAvLyBDb2luczogcm93IGFib3ZlIGdyb3VuZCBuZWFyIHN0YXJ0XG4gICAgICAgIGZvciAobGV0IHQgPSAxOyB0IDw9IDExOyB0KyspIHtcbiAgICAgICAgICAgIHRoaXMuc3Bhd25Db2luKHRoaXMudGlsZVRvWCh0KSwgdGhpcy5ncm91bmRUb3BZICsgMjgpO1xuICAgICAgICB9XG4gICAgICAgIC8vIENvaW5zOiBhYm92ZSBmaXJzdCBibG9jayByb3dcbiAgICAgICAgZm9yIChsZXQgdCA9IDE2OyB0IDw9IDIwOyB0KyspIHtcbiAgICAgICAgICAgIHRoaXMuc3Bhd25Db2luKHRoaXMudGlsZVRvWCh0KSwgdGhpcy5ncm91bmRUb3BZICsgODQpO1xuICAgICAgICB9XG4gICAgICAgIC8vIENvaW5zOiBvbiBtaWQtc3RhZ2UgZmxvYXRpbmcgcGxhdGZvcm1cbiAgICAgICAgZm9yIChsZXQgdCA9IDc2OyB0IDw9IDc4OyB0KyspIHtcbiAgICAgICAgICAgIHRoaXMuc3Bhd25Db2luKHRoaXMudGlsZVRvWCh0KSwgdGhpcy5ncm91bmRUb3BZICsgNTYpO1xuICAgICAgICB9XG4gICAgICAgIC8vIENvaW5zOiBzbWFsbCBjbHVzdGVyIGFmdGVyIGZpcnN0IHBpcGUgc2VjdGlvblxuICAgICAgICBmb3IgKGxldCB0ID0gMTEyOyB0IDw9IDExODsgdCsrKSB7XG4gICAgICAgICAgICB0aGlzLnNwYXduQ29pbih0aGlzLnRpbGVUb1godCksIHRoaXMuZ3JvdW5kVG9wWSArIDI4KTtcbiAgICAgICAgfVxuICAgICAgICAvLyBDb2luczogb24gc2Vjb25kIG1pZC1zdGFnZSBwbGF0Zm9ybVxuICAgICAgICBmb3IgKGxldCB0ID0gMTI0OyB0IDw9IDEyNzsgdCsrKSB7XG4gICAgICAgICAgICB0aGlzLnNwYXduQ29pbih0aGlzLnRpbGVUb1godCksIHRoaXMuZ3JvdW5kVG9wWSArIDY0KTtcbiAgICAgICAgfVxuICAgICAgICAvLyBDb2luczogdGhpcmQgcGxhdGZvcm0gcm93XG4gICAgICAgIGZvciAobGV0IHQgPSAxMzY7IHQgPD0gMTM4OyB0KyspIHtcbiAgICAgICAgICAgIHRoaXMuc3Bhd25Db2luKHRoaXMudGlsZVRvWCh0KSwgdGhpcy5ncm91bmRUb3BZICsgMTIwKTtcbiAgICAgICAgfVxuICAgICAgICAvLyBDb2luczogb24gdGhlIGZpbmFsIHB5cmFtaWRcbiAgICAgICAgZm9yIChsZXQgc3RlcCA9IDA7IHN0ZXAgPCA1OyBzdGVwKyspIHtcbiAgICAgICAgICAgIGNvbnN0IHR4ID0gMTQ4ICsgc3RlcDtcbiAgICAgICAgICAgIGNvbnN0IGNvaW5ZID0gdGhpcy5ncm91bmRUb3BZICsgMjggKyBzdGVwICogdGhpcy50aWxlU2l6ZTtcbiAgICAgICAgICAgIHRoaXMuc3Bhd25Db2luKHRoaXMudGlsZVRvWCh0eCksIGNvaW5ZKTtcbiAgICAgICAgfVxuXG4gICAgICAgIHRoaXMuZmxhZ1ggPSB0aGlzLnRpbGVUb1goMTU4KTtcbiAgICAgICAgdGhpcy5jYW1lcmFNYXhYID0gdGhpcy50aWxlVG9YKHRoaXMuc3RhZ2VUaWxlTGVuZ3RoIC0gOSk7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBkaXNhYmxlTGVnYWN5R2VvbWV0cnkoKSB7XG4gICAgICAgIGNvbnN0IGZsb29yID0gY2MuZmluZChcIkNhbnZhcy9HYW1lL2Zsb29yXCIpO1xuICAgICAgICBpZiAoZmxvb3IpIHtcbiAgICAgICAgICAgIGZsb29yLmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICAgICAgY29uc3QgZmxvb3JDb2wgPSBmbG9vci5nZXRDb21wb25lbnQoY2MuUGh5c2ljc0JveENvbGxpZGVyKTtcbiAgICAgICAgICAgIGlmIChmbG9vckNvbCkge1xuICAgICAgICAgICAgICAgIGZsb29yQ29sLmVuYWJsZWQgPSBmYWxzZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IHdhbGxOb2RlID0gY2MuZmluZChcIkNhbnZhcy9HYW1lL3dhbGxcIik7XG4gICAgICAgIGlmICh3YWxsTm9kZSkge1xuICAgICAgICAgICAgY29uc3Qgd2FsbENvbHMgPSB3YWxsTm9kZS5nZXRDb21wb25lbnRzKGNjLlBoeXNpY3NCb3hDb2xsaWRlcik7XG4gICAgICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHdhbGxDb2xzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgICAgICAgd2FsbENvbHNbaV0uZW5hYmxlZCA9IGZhbHNlO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBzcGF3bkdyb3VuZFNlZ21lbnQoc3RhcnRUaWxlOiBudW1iZXIsIGVuZFRpbGU6IG51bWJlcikge1xuICAgICAgICBjb25zdCB0aWxlQ291bnQgPSBlbmRUaWxlIC0gc3RhcnRUaWxlICsgMTtcbiAgICAgICAgY29uc3Qgd2lkdGggPSB0aWxlQ291bnQgKiB0aGlzLnRpbGVTaXplO1xuICAgICAgICBjb25zdCBjZW50ZXJYID0gdGhpcy50aWxlVG9YKHN0YXJ0VGlsZSkgKyB3aWR0aCAvIDIgLSB0aGlzLnRpbGVTaXplIC8gMjtcbiAgICAgICAgY29uc3QgY2VudGVyWSA9IHRoaXMuZ3JvdW5kVG9wWSAtIHRoaXMudGlsZVNpemUgLyAyO1xuXG4gICAgICAgIGNvbnN0IG5vZGUgPSBuZXcgY2MuTm9kZShcIkdyb3VuZFNlZ21lbnRcIik7XG4gICAgICAgIG5vZGUucGFyZW50ID0gdGhpcy5wbGF0Zm9ybXM7XG4gICAgICAgIG5vZGUucG9zaXRpb24gPSBjYy52MihjZW50ZXJYLCBjZW50ZXJZKTtcblxuICAgICAgICBjb25zdCByYiA9IG5vZGUuYWRkQ29tcG9uZW50KGNjLlJpZ2lkQm9keSk7XG4gICAgICAgIHJiLnR5cGUgPSBjYy5SaWdpZEJvZHlUeXBlLlN0YXRpYztcblxuICAgICAgICBjb25zdCBjb2xsaWRlciA9IG5vZGUuYWRkQ29tcG9uZW50KGNjLlBoeXNpY3NCb3hDb2xsaWRlcik7XG4gICAgICAgIGNvbGxpZGVyLnNpemUgPSBjYy5zaXplKHdpZHRoLCB0aGlzLnRpbGVTaXplKTtcbiAgICAgICAgY29sbGlkZXIuYXBwbHkoKTtcblxuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRpbGVDb3VudDsgaSsrKSB7XG4gICAgICAgICAgICB0aGlzLmRyYXdUaWxlKG5vZGUsIChpIC0gKHRpbGVDb3VudCAtIDEpIC8gMikgKiB0aGlzLnRpbGVTaXplLCAwLCBuZXcgY2MuQ29sb3IoMjE4LCAxNjAsIDk0LCAyNTUpLCBuZXcgY2MuQ29sb3IoMTIwLCA3MiwgMjgsIDI1NSkpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBzcGF3blBpcGUodGlsZVg6IG51bWJlciwgaGVpZ2h0VGlsZXM6IG51bWJlcikge1xuICAgICAgICBjb25zdCB3aWR0aFRpbGVzID0gMjtcbiAgICAgICAgY29uc3Qgd2lkdGggPSB3aWR0aFRpbGVzICogdGhpcy50aWxlU2l6ZTtcbiAgICAgICAgY29uc3QgaGVpZ2h0ID0gaGVpZ2h0VGlsZXMgKiB0aGlzLnRpbGVTaXplO1xuICAgICAgICBjb25zdCBjZW50ZXJYID0gdGhpcy50aWxlVG9YKHRpbGVYKSArIHdpZHRoIC8gMiAtIHRoaXMudGlsZVNpemUgLyAyO1xuICAgICAgICBjb25zdCBjZW50ZXJZID0gdGhpcy5ncm91bmRUb3BZICsgaGVpZ2h0IC8gMjtcblxuICAgICAgICBjb25zdCBwaXBlID0gbmV3IGNjLk5vZGUoXCJQaXBlXCIpO1xuICAgICAgICBwaXBlLnBhcmVudCA9IHRoaXMucGxhdGZvcm1zO1xuICAgICAgICBwaXBlLnBvc2l0aW9uID0gY2MudjIoY2VudGVyWCwgY2VudGVyWSk7XG5cbiAgICAgICAgY29uc3QgcmIgPSBwaXBlLmFkZENvbXBvbmVudChjYy5SaWdpZEJvZHkpO1xuICAgICAgICByYi50eXBlID0gY2MuUmlnaWRCb2R5VHlwZS5TdGF0aWM7XG5cbiAgICAgICAgY29uc3QgY29sbGlkZXIgPSBwaXBlLmFkZENvbXBvbmVudChjYy5QaHlzaWNzQm94Q29sbGlkZXIpO1xuICAgICAgICBjb2xsaWRlci5zaXplID0gY2Muc2l6ZSh3aWR0aCwgaGVpZ2h0KTtcbiAgICAgICAgY29sbGlkZXIuYXBwbHkoKTtcblxuICAgICAgICBmb3IgKGxldCB4ID0gMDsgeCA8IHdpZHRoVGlsZXM7IHgrKykge1xuICAgICAgICAgICAgZm9yIChsZXQgeSA9IDA7IHkgPCBoZWlnaHRUaWxlczsgeSsrKSB7XG4gICAgICAgICAgICAgICAgdGhpcy5kcmF3VGlsZShcbiAgICAgICAgICAgICAgICAgICAgcGlwZSxcbiAgICAgICAgICAgICAgICAgICAgKHggLSAod2lkdGhUaWxlcyAtIDEpIC8gMikgKiB0aGlzLnRpbGVTaXplLFxuICAgICAgICAgICAgICAgICAgICAoeSAtIChoZWlnaHRUaWxlcyAtIDEpIC8gMikgKiB0aGlzLnRpbGVTaXplLFxuICAgICAgICAgICAgICAgICAgICBuZXcgY2MuQ29sb3IoNzYsIDE4MCwgNzYsIDI1NSksXG4gICAgICAgICAgICAgICAgICAgIG5ldyBjYy5Db2xvcigyMiwgOTAsIDIyLCAyNTUpLFxuICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwcml2YXRlIHNwYXduQmxvY2tQbGF0Zm9ybSh4OiBudW1iZXIsIHk6IG51bWJlciwgYmxvY2tDb3VudDogbnVtYmVyKTogY2MuVmVjMiB7XG4gICAgICAgIGNvbnN0IG5vZGUgPSBuZXcgY2MuTm9kZShcIkJsb2NrUGxhdGZvcm1cIik7XG4gICAgICAgIG5vZGUucGFyZW50ID0gdGhpcy5wbGF0Zm9ybXM7XG4gICAgICAgIG5vZGUucG9zaXRpb24gPSBjYy52Mih4LCB5KTtcblxuICAgICAgICBjb25zdCByYiA9IG5vZGUuYWRkQ29tcG9uZW50KGNjLlJpZ2lkQm9keSk7XG4gICAgICAgIHJiLnR5cGUgPSBjYy5SaWdpZEJvZHlUeXBlLlN0YXRpYztcblxuICAgICAgICBjb25zdCBjb2xsaWRlciA9IG5vZGUuYWRkQ29tcG9uZW50KGNjLlBoeXNpY3NCb3hDb2xsaWRlcik7XG4gICAgICAgIGNvbGxpZGVyLnNpemUgPSBjYy5zaXplKHRoaXMudGlsZVNpemUgKiBibG9ja0NvdW50LCB0aGlzLnRpbGVTaXplKTtcbiAgICAgICAgY29sbGlkZXIuYXBwbHkoKTtcblxuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGJsb2NrQ291bnQ7IGkrKykge1xuICAgICAgICAgICAgdGhpcy5kcmF3VGlsZShub2RlLCAoaSAtIChibG9ja0NvdW50IC0gMSkgLyAyKSAqIHRoaXMudGlsZVNpemUsIDAsIG5ldyBjYy5Db2xvcigyMzgsIDE4MCwgOTYsIDI1NSksIG5ldyBjYy5Db2xvcigxMjAsIDcyLCAyOCwgMjU1KSk7XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gbm9kZS5wb3NpdGlvbjtcbiAgICB9XG5cbiAgICBwcml2YXRlIHNwYXduQnJpY2tCbG9jayh4OiBudW1iZXIsIHk6IG51bWJlcikge1xuICAgICAgICBjb25zdCBub2RlID0gbmV3IGNjLk5vZGUoXCJCcmlja0Jsb2NrXCIpO1xuICAgICAgICBub2RlLnBhcmVudCA9IHRoaXMucGxhdGZvcm1zO1xuICAgICAgICBub2RlLnBvc2l0aW9uID0gY2MudjIoeCwgeSk7XG5cbiAgICAgICAgY29uc3QgcmIgPSBub2RlLmFkZENvbXBvbmVudChjYy5SaWdpZEJvZHkpO1xuICAgICAgICByYi50eXBlID0gY2MuUmlnaWRCb2R5VHlwZS5TdGF0aWM7XG5cbiAgICAgICAgcmIuZW5hYmxlZENvbnRhY3RMaXN0ZW5lciA9IHRydWU7XG5cbiAgICAgICAgY29uc3QgY29sbGlkZXIgPSBub2RlLmFkZENvbXBvbmVudChjYy5QaHlzaWNzQm94Q29sbGlkZXIpO1xuICAgICAgICBjb2xsaWRlci5zaXplID0gY2Muc2l6ZSh0aGlzLnRpbGVTaXplLCB0aGlzLnRpbGVTaXplKTtcbiAgICAgICAgY29sbGlkZXIuYXBwbHkoKTtcblxuICAgICAgICB0aGlzLmRyYXdUaWxlKG5vZGUsIDAsIDAsIG5ldyBjYy5Db2xvcigxODYsIDk2LCA0NiwgMjU1KSwgbmV3IGNjLkNvbG9yKDkyLCA0NiwgMTYsIDI1NSkpO1xuICAgICAgICBub2RlLmFkZENvbXBvbmVudChcIkJyaWNrQmxvY2tcIik7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSByZXNldFdvcmxkT2JqZWN0cygpIHtcbiAgICAgICAgY29uc3QgcGFyZW50ID0gdGhpcy53b3JsZE9iamVjdHMgfHwgdGhpcy5wbGF0Zm9ybXM7XG4gICAgICAgIC8vIFJlbW92ZSBwcmV2aW91c2x5IHNwYXduZWQgZHluYW1pYyB3b3JsZCBvYmplY3RzXG4gICAgICAgIGlmICh0aGlzLndvcmxkT2JqZWN0cykge1xuICAgICAgICAgICAgdGhpcy53b3JsZE9iamVjdHMucmVtb3ZlQWxsQ2hpbGRyZW4oKTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIEVuZW1pZXNcbiAgICAgICAgdGhpcy5zcGF3bkVuZW15KHRoaXMudGlsZVRvWCgyMiksICB0aGlzLmdyb3VuZFRvcFkgKyAxMSk7XG4gICAgICAgIHRoaXMuc3Bhd25FbmVteSh0aGlzLnRpbGVUb1goNTApLCAgdGhpcy5ncm91bmRUb3BZICsgMTEpO1xuICAgICAgICB0aGlzLnNwYXduRW5lbXkodGhpcy50aWxlVG9YKDUzKSwgIHRoaXMuZ3JvdW5kVG9wWSArIDExKTtcbiAgICAgICAgdGhpcy5zcGF3bkVuZW15KHRoaXMudGlsZVRvWCgxMTEpLCB0aGlzLmdyb3VuZFRvcFkgKyAxMSk7XG4gICAgICAgIHRoaXMuc3Bhd25FbmVteSh0aGlzLnRpbGVUb1goMTI1KSwgdGhpcy5ncm91bmRUb3BZICsgMTEpO1xuICAgICAgICB0aGlzLnNwYXduRW5lbXkodGhpcy50aWxlVG9YKDE0MCksIHRoaXMuZ3JvdW5kVG9wWSArIDExKTtcblxuICAgICAgICAvLyBGbG93ZXJzIG9uIHBpcGVzXG4gICAgICAgIHRoaXMuc3Bhd25GbG93ZXIodGhpcy50aWxlVG9YKDQ2KSArIHRoaXMudGlsZVNpemUgLyAyLCB0aGlzLmdyb3VuZFRvcFkgKyAzICogdGhpcy50aWxlU2l6ZSArIDgpO1xuICAgICAgICB0aGlzLnNwYXduRmxvd2VyKHRoaXMudGlsZVRvWCg1NikgKyB0aGlzLnRpbGVTaXplIC8gMiwgdGhpcy5ncm91bmRUb3BZICsgNCAqIHRoaXMudGlsZVNpemUgKyA4KTtcbiAgICAgICAgdGhpcy5zcGF3bkZsb3dlcih0aGlzLnRpbGVUb1goNjYpICsgdGhpcy50aWxlU2l6ZSAvIDIsIHRoaXMuZ3JvdW5kVG9wWSArIDQgKiB0aGlzLnRpbGVTaXplICsgOCk7XG5cbiAgICAgICAgLy8gUXVlc3Rpb24gYmxvY2tzXG4gICAgICAgIHRoaXMuc3Bhd25RdWVzdGlvbkJsb2NrKHRoaXMudGlsZVRvWCgxNyksICB0aGlzLmdyb3VuZFRvcFkgKyA1Mik7XG4gICAgICAgIHRoaXMuc3Bhd25RdWVzdGlvbkJsb2NrKHRoaXMudGlsZVRvWCgxOSksICB0aGlzLmdyb3VuZFRvcFkgKyA1Mik7XG4gICAgICAgIHRoaXMuc3Bhd25RdWVzdGlvbkJsb2NrKHRoaXMudGlsZVRvWCgyNCksICB0aGlzLmdyb3VuZFRvcFkgKyA4NCk7XG4gICAgICAgIHRoaXMuc3Bhd25RdWVzdGlvbkJsb2NrKHRoaXMudGlsZVRvWCg3OCksICB0aGlzLmdyb3VuZFRvcFkgKyA4NCk7XG4gICAgICAgIHRoaXMuc3Bhd25RdWVzdGlvbkJsb2NrKHRoaXMudGlsZVRvWCgxMDUpLCB0aGlzLmdyb3VuZFRvcFkgKyA5Mik7XG4gICAgICAgIHRoaXMuc3Bhd25RdWVzdGlvbkJsb2NrKHRoaXMudGlsZVRvWCgxMDcpLCB0aGlzLmdyb3VuZFRvcFkgKyA5Mik7XG4gICAgICAgIHRoaXMuc3Bhd25RdWVzdGlvbkJsb2NrKHRoaXMudGlsZVRvWCgxMjMpLCB0aGlzLmdyb3VuZFRvcFkgKyA4NCk7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBzcGF3bkVuZW15KHg6IG51bWJlciwgeTogbnVtYmVyKSB7XG4gICAgICAgIGNvbnN0IHBhcmVudCA9IHRoaXMud29ybGRPYmplY3RzIHx8IHRoaXMucGxhdGZvcm1zO1xuICAgICAgICBjb25zdCBlbmVteU5vZGUgPSBuZXcgY2MuTm9kZSgnRW5lbXknKTtcbiAgICAgICAgZW5lbXlOb2RlLnBhcmVudCA9IHBhcmVudDtcbiAgICAgICAgZW5lbXlOb2RlLnBvc2l0aW9uID0gY2MudjIoeCwgeSk7XG5cbiAgICAgICAgY29uc3QgcmIgPSBlbmVteU5vZGUuYWRkQ29tcG9uZW50KGNjLlJpZ2lkQm9keSk7XG4gICAgICAgIHJiLnR5cGUgPSBjYy5SaWdpZEJvZHlUeXBlLkR5bmFtaWM7XG4gICAgICAgIHJiLmdyYXZpdHlTY2FsZSA9IDE7XG4gICAgICAgIHJiLmZpeGVkUm90YXRpb24gPSB0cnVlO1xuICAgICAgICByYi5lbmFibGVkQ29udGFjdExpc3RlbmVyID0gdHJ1ZTtcblxuICAgICAgICBjb25zdCBjb2xsaWRlciA9IGVuZW15Tm9kZS5hZGRDb21wb25lbnQoY2MuUGh5c2ljc0JveENvbGxpZGVyKTtcbiAgICAgICAgY29sbGlkZXIuc2l6ZSA9IGNjLnNpemUoMTQsIDE0KTtcbiAgICAgICAgY29sbGlkZXIuYXBwbHkoKTtcblxuICAgICAgICBlbmVteU5vZGUuYWRkQ29tcG9uZW50KFwiRW5lbXlcIik7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBzcGF3bkZsb3dlcih4OiBudW1iZXIsIHk6IG51bWJlcikge1xuICAgICAgICBjb25zdCBwYXJlbnQgPSB0aGlzLndvcmxkT2JqZWN0cyB8fCB0aGlzLnBsYXRmb3JtcztcbiAgICAgICAgY29uc3QgZmxvd2VyTm9kZSA9IG5ldyBjYy5Ob2RlKCdGbG93ZXJFbmVteScpO1xuICAgICAgICBmbG93ZXJOb2RlLnBhcmVudCA9IHBhcmVudDtcbiAgICAgICAgZmxvd2VyTm9kZS5wb3NpdGlvbiA9IGNjLnYyKHgsIHkpO1xuICAgICAgICBmbG93ZXJOb2RlLndpZHRoID0gMTY7XG4gICAgICAgIGZsb3dlck5vZGUuaGVpZ2h0ID0gMTY7XG5cbiAgICAgICAgY29uc3QgcmIgPSBmbG93ZXJOb2RlLmFkZENvbXBvbmVudChjYy5SaWdpZEJvZHkpO1xuICAgICAgICByYi50eXBlID0gY2MuUmlnaWRCb2R5VHlwZS5TdGF0aWM7XG4gICAgICAgIHJiLmVuYWJsZWRDb250YWN0TGlzdGVuZXIgPSB0cnVlO1xuXG4gICAgICAgIGNvbnN0IGNvbGxpZGVyID0gZmxvd2VyTm9kZS5hZGRDb21wb25lbnQoY2MuUGh5c2ljc0JveENvbGxpZGVyKTtcbiAgICAgICAgY29sbGlkZXIuc2Vuc29yID0gdHJ1ZTtcbiAgICAgICAgY29sbGlkZXIuc2l6ZSA9IGNjLnNpemUoMTQsIDE0KTtcbiAgICAgICAgY29sbGlkZXIuYXBwbHkoKTtcblxuICAgICAgICBmbG93ZXJOb2RlLmFkZENvbXBvbmVudChjYy5TcHJpdGUpO1xuICAgICAgICBjb25zdCBmbG93ZXI6IGFueSA9IGZsb3dlck5vZGUuYWRkQ29tcG9uZW50KCdGbG93ZXJFbmVteScpO1xuICAgICAgICBpZiAoZmxvd2VyKSB7XG4gICAgICAgICAgICBmbG93ZXIudG91Y2hTb3VuZCA9IHRoaXMuZmxvd2VyVG91Y2hTb3VuZDtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHByaXZhdGUgc3Bhd25RdWVzdGlvbkJsb2NrKHg6IG51bWJlciwgeTogbnVtYmVyKSB7XG4gICAgICAgIGNvbnN0IHBhcmVudCA9IHRoaXMud29ybGRPYmplY3RzIHx8IHRoaXMucGxhdGZvcm1zO1xuICAgICAgICBjb25zdCBibG9ja05vZGUgPSBuZXcgY2MuTm9kZSgnUXVlc3Rpb25CbG9jaycpO1xuICAgICAgICBibG9ja05vZGUucGFyZW50ID0gcGFyZW50O1xuICAgICAgICBibG9ja05vZGUucG9zaXRpb24gPSBjYy52Mih4LCB5KTtcblxuICAgICAgICBjb25zdCByYiA9IGJsb2NrTm9kZS5hZGRDb21wb25lbnQoY2MuUmlnaWRCb2R5KTtcbiAgICAgICAgcmIudHlwZSA9IGNjLlJpZ2lkQm9keVR5cGUuU3RhdGljO1xuICAgICAgICByYi5lbmFibGVkQ29udGFjdExpc3RlbmVyID0gdHJ1ZTtcblxuICAgICAgICBjb25zdCBjb2xsaWRlciA9IGJsb2NrTm9kZS5hZGRDb21wb25lbnQoY2MuUGh5c2ljc0JveENvbGxpZGVyKTtcbiAgICAgICAgY29sbGlkZXIuc2l6ZSA9IGNjLnNpemUodGhpcy50aWxlU2l6ZSwgdGhpcy50aWxlU2l6ZSk7XG4gICAgICAgIGNvbGxpZGVyLmFwcGx5KCk7XG5cbiAgICAgICAgYmxvY2tOb2RlLmFkZENvbXBvbmVudChjYy5TcHJpdGUpO1xuICAgICAgICBjb25zdCBxdWVzdGlvbkJsb2NrOiBhbnkgPSBibG9ja05vZGUuYWRkQ29tcG9uZW50KFwiUXVlc3Rpb25CbG9ja1wiKTtcbiAgICAgICAgaWYgKHF1ZXN0aW9uQmxvY2spIHtcbiAgICAgICAgICAgIHF1ZXN0aW9uQmxvY2suaGl0U291bmQgPSB0aGlzLnF1ZXN0aW9uQmxvY2tTb3VuZDtcbiAgICAgICAgICAgIHF1ZXN0aW9uQmxvY2subXVzaHJvb21Tb3VuZCA9IHRoaXMubXVzaHJvb21Tb3VuZDtcbiAgICAgICAgICAgIHF1ZXN0aW9uQmxvY2suc3RhclNvdW5kID0gdGhpcy5zdGFyU291bmQ7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwcml2YXRlIHNwYXduRmxhZ3BvbGUodGlsZVg6IG51bWJlcikge1xuICAgICAgICBjb25zdCB4ID0gdGhpcy50aWxlVG9YKHRpbGVYKTtcbiAgICAgICAgY29uc3QgcG9sZUhlaWdodCA9IDkgKiB0aGlzLnRpbGVTaXplO1xuICAgICAgICBjb25zdCBjZW50ZXJZID0gdGhpcy5ncm91bmRUb3BZICsgcG9sZUhlaWdodCAvIDI7XG5cbiAgICAgICAgY29uc3QgcG9sZSA9IG5ldyBjYy5Ob2RlKFwiRmxhZ1BvbGVcIik7XG4gICAgICAgIHBvbGUucGFyZW50ID0gdGhpcy5wbGF0Zm9ybXM7XG4gICAgICAgIHBvbGUucG9zaXRpb24gPSBjYy52Mih4LCBjZW50ZXJZKTtcblxuICAgICAgICBjb25zdCByYiA9IHBvbGUuYWRkQ29tcG9uZW50KGNjLlJpZ2lkQm9keSk7XG4gICAgICAgIHJiLnR5cGUgPSBjYy5SaWdpZEJvZHlUeXBlLlN0YXRpYztcblxuICAgICAgICBjb25zdCBjb2xsaWRlciA9IHBvbGUuYWRkQ29tcG9uZW50KGNjLlBoeXNpY3NCb3hDb2xsaWRlcik7XG4gICAgICAgIGNvbGxpZGVyLnNlbnNvciA9IHRydWU7XG4gICAgICAgIGNvbGxpZGVyLnNpemUgPSBjYy5zaXplKDEyLCBwb2xlSGVpZ2h0KTtcbiAgICAgICAgY29sbGlkZXIuYXBwbHkoKTtcblxuICAgICAgICBjb25zdCBnID0gcG9sZS5hZGRDb21wb25lbnQoY2MuR3JhcGhpY3MpO1xuICAgICAgICBnLnN0cm9rZUNvbG9yID0gbmV3IGNjLkNvbG9yKDI0MCwgMjQwLCAyNDAsIDI1NSk7XG4gICAgICAgIGcubGluZVdpZHRoID0gMztcbiAgICAgICAgZy5tb3ZlVG8oMCwgLXBvbGVIZWlnaHQgLyAyKTtcbiAgICAgICAgZy5saW5lVG8oMCwgcG9sZUhlaWdodCAvIDIpO1xuICAgICAgICBnLnN0cm9rZSgpO1xuXG4gICAgICAgIGNvbnN0IGZsYWcgPSBuZXcgY2MuTm9kZShcIkZsYWdcIik7XG4gICAgICAgIGZsYWcucGFyZW50ID0gcG9sZTtcbiAgICAgICAgZmxhZy5wb3NpdGlvbiA9IGNjLnYyKDEwLCBwb2xlSGVpZ2h0IC8gMiAtIDI0KTtcbiAgICAgICAgY29uc3QgZmcgPSBmbGFnLmFkZENvbXBvbmVudChjYy5HcmFwaGljcyk7XG4gICAgICAgIGZnLmZpbGxDb2xvciA9IG5ldyBjYy5Db2xvcig5NiwgMjIwLCA5NiwgMjU1KTtcbiAgICAgICAgZmcubW92ZVRvKDAsIDEwKTtcbiAgICAgICAgZmcubGluZVRvKDI0LCA0KTtcbiAgICAgICAgZmcubGluZVRvKDAsIC0yKTtcbiAgICAgICAgZmcuY2xvc2UoKTtcbiAgICAgICAgZmcuZmlsbCgpO1xuICAgIH1cblxuICAgIHByaXZhdGUgZHJhd1RpbGUocGFyZW50OiBjYy5Ob2RlLCB4OiBudW1iZXIsIHk6IG51bWJlciwgZmlsbDogY2MuQ29sb3IsIHN0cm9rZTogY2MuQ29sb3IpIHtcbiAgICAgICAgY29uc3QgdGlsZSA9IG5ldyBjYy5Ob2RlKFwiVGlsZVwiKTtcbiAgICAgICAgdGlsZS5wYXJlbnQgPSBwYXJlbnQ7XG4gICAgICAgIHRpbGUucG9zaXRpb24gPSBjYy52Mih4LCB5KTtcblxuICAgICAgICBjb25zdCBnID0gdGlsZS5hZGRDb21wb25lbnQoY2MuR3JhcGhpY3MpO1xuICAgICAgICBnLmZpbGxDb2xvciA9IGZpbGw7XG4gICAgICAgIGcucmVjdCgtdGhpcy50aWxlU2l6ZSAvIDIsIC10aGlzLnRpbGVTaXplIC8gMiwgdGhpcy50aWxlU2l6ZSAtIDEsIHRoaXMudGlsZVNpemUgLSAxKTtcbiAgICAgICAgZy5maWxsKCk7XG4gICAgICAgIGcuc3Ryb2tlQ29sb3IgPSBzdHJva2U7XG4gICAgICAgIGcubGluZVdpZHRoID0gMS41O1xuICAgICAgICBnLnJlY3QoLXRoaXMudGlsZVNpemUgLyAyLCAtdGhpcy50aWxlU2l6ZSAvIDIsIHRoaXMudGlsZVNpemUgLSAxLCB0aGlzLnRpbGVTaXplIC0gMSk7XG4gICAgICAgIGcuc3Ryb2tlKCk7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBzcGF3bkNvaW4oeDogbnVtYmVyLCB5OiBudW1iZXIpIHtcbiAgICAgICAgY29uc3Qgbm9kZSA9IG5ldyBjYy5Ob2RlKCdDb2luJyk7XG4gICAgICAgIG5vZGUucGFyZW50ID0gdGhpcy5wbGF0Zm9ybXM7XG4gICAgICAgIG5vZGUucG9zaXRpb24gPSBjYy52Mih4LCB5KTtcblxuICAgICAgICBjb25zdCByYiA9IG5vZGUuYWRkQ29tcG9uZW50KGNjLlJpZ2lkQm9keSk7XG4gICAgICAgIHJiLnR5cGUgPSBjYy5SaWdpZEJvZHlUeXBlLlN0YXRpYztcbiAgICAgICAgcmIuZW5hYmxlZENvbnRhY3RMaXN0ZW5lciA9IHRydWU7XG5cbiAgICAgICAgY29uc3QgY29sbGlkZXIgPSBub2RlLmFkZENvbXBvbmVudChjYy5QaHlzaWNzQm94Q29sbGlkZXIpO1xuICAgICAgICBjb2xsaWRlci5zZW5zb3IgPSB0cnVlO1xuICAgICAgICBjb2xsaWRlci5zaXplID0gY2Muc2l6ZSgxMCwgMTYpO1xuICAgICAgICBjb2xsaWRlci5hcHBseSgpO1xuXG4gICAgICAgIGNvbnN0IGNvaW46IGFueSA9IG5vZGUuYWRkQ29tcG9uZW50KFwiQ29pblwiKTtcbiAgICAgICAgaWYgKGNvaW4pIHtcbiAgICAgICAgICAgIGNvaW4uY29sbGVjdFNvdW5kID0gdGhpcy5jb2luU291bmQ7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwcml2YXRlIG9uUmVhY2hGbGFncG9sZSgpIHtcbiAgICAgICAgdGhpcy5sZXZlbENsZWFyZWQgPSB0cnVlO1xuICAgICAgICB0aGlzLmluR2FtZSA9IGZhbHNlO1xuICAgICAgICBpZiAodGhpcy5zdGFydEljb24pIHsgdGhpcy5zdGFydEljb24uYWN0aXZlID0gZmFsc2U7IH1cbiAgICAgICAgY2MuYXVkaW9FbmdpbmUuc3RvcE11c2ljKCk7XG4gICAgICAgIEdhbWVNZ3Iuc2F2ZVNjb3JlKHRoaXMucGxheWVyTmFtZSwgdGhpcy5jb2luc0NvbGxlY3RlZCk7XG4gICAgICAgIGNjLnN5cy5sb2NhbFN0b3JhZ2Uuc2V0SXRlbSgnc21fbGFzdF9zY29yZScsIFN0cmluZyh0aGlzLmNvaW5zQ29sbGVjdGVkKSk7XG4gICAgICAgIHRoaXMuZ29Ub1Jlc3VsdFNjZW5lKHRoaXMudmljdG9yeVNjZW5lTmFtZSwgJ1ZJQ1RPUlknKTtcbiAgICB9XG5cbiAgICBwcml2YXRlIGdvVG9SZXN1bHRTY2VuZShzY2VuZU5hbWU6IHN0cmluZywgcmVzdWx0VGV4dDogc3RyaW5nKSB7XG4gICAgICAgIGNjLnN5cy5sb2NhbFN0b3JhZ2Uuc2V0SXRlbSgnc21fbGFzdF9yZXN1bHQnLCByZXN1bHRUZXh0IHx8ICdSRVNVTFQnKTtcbiAgICAgICAgY2Muc3lzLmxvY2FsU3RvcmFnZS5zZXRJdGVtKCdzbV9sYXN0X3BsYXllcicsIHRoaXMucGxheWVyTmFtZSB8fCAnUExBWUVSJyk7XG5cbiAgICAgICAgaWYgKHNjZW5lTmFtZSAmJiBzY2VuZU5hbWUudHJpbSgpLmxlbmd0aCA+IDApIHtcbiAgICAgICAgICAgIGNjLmRpcmVjdG9yLmxvYWRTY2VuZShzY2VuZU5hbWUudHJpbSgpKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIGNjLmRpcmVjdG9yLmxvYWRTY2VuZSgnc3RhcnQnKTtcbiAgICB9XG5cbiAgICBwcml2YXRlIGVuc3VyZUJnbVBsYXlpbmcoKSB7XG4gICAgICAgIGlmICghdGhpcy5iZ20gfHwgIXRoaXMuaW5HYW1lKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGNjLmF1ZGlvRW5naW5lLmlzTXVzaWNQbGF5aW5nICYmIGNjLmF1ZGlvRW5naW5lLmlzTXVzaWNQbGF5aW5nKCkpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBjYy5hdWRpb0VuZ2luZS5zdG9wTXVzaWMoKTtcbiAgICAgICAgY2MuYXVkaW9FbmdpbmUucGxheU11c2ljKHRoaXMuYmdtLCB0cnVlKTtcbiAgICAgICAgY2MuYXVkaW9FbmdpbmUuc2V0TXVzaWNWb2x1bWUoMSk7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBmaW5kTm9kZUJ5TmFtZShyb290OiBjYy5Ob2RlLCBuYW1lOiBzdHJpbmcpOiBjYy5Ob2RlIHtcbiAgICAgICAgaWYgKCFyb290KSB7XG4gICAgICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgICAgfVxuICAgICAgICBpZiAocm9vdC5uYW1lID09PSBuYW1lKSB7XG4gICAgICAgICAgICByZXR1cm4gcm9vdDtcbiAgICAgICAgfVxuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHJvb3QuY2hpbGRyZW5Db3VudDsgaSsrKSB7XG4gICAgICAgICAgICBjb25zdCBmb3VuZCA9IHRoaXMuZmluZE5vZGVCeU5hbWUocm9vdC5jaGlsZHJlbltpXSwgbmFtZSk7XG4gICAgICAgICAgICBpZiAoZm91bmQpIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gZm91bmQ7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxufVxuIl19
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
//------QC-SOURCE-SPLIT------
