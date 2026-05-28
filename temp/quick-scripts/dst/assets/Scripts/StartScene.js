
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