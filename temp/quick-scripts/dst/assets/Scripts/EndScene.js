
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