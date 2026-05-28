"use strict";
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