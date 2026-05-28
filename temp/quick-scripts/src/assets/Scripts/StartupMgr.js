"use strict";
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