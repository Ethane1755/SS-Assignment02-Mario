"use strict";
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