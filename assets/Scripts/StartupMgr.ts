const { ccclass } = cc._decorator;

interface ScoreEntry {
    name: string;
    score: number;
}

@ccclass
export default class StartupMgr extends cc.Component {
    private static readonly SCORE_KEY = 'sm_scores';

    private nameInput: string = 'PLAYER';
    private scoreboardPanel: cc.Node = null;
    private msgNode: cc.Node = null;
    private nameDisplayNode: cc.Node = null;

    /**
     * Called by GameMgr right after addComponent.
     * The node is already parented to GameMgr (same screen-space coords as HUD).
     * Builds UI but starts hidden; call show() to display.
     */
    init() {
        this.node.active = false;
        this.buildUI();
    }

    show(lastScore?: number) {
        this.node.active = true;
        if (this.scoreboardPanel) { this.scoreboardPanel.active = false; }
        if (this.msgNode) {
            const lbl = this.msgNode.getComponent(cc.Label);
            if (lbl) {
                lbl.string = lastScore !== undefined
                    ? 'Last Score: ' + ('000000' + lastScore).slice(-6)
                    : '';
            }
        }
        this.updateNameDisplay();
    }

    hide() {
        this.node.active = false;
    }

    getPlayerName(): string {
        const name = this.nameInput.trim();
        return name.length > 0 ? name : 'PLAYER';
    }

    static saveScore(name: string, score: number) {
        const entries = StartupMgr.loadScoresStatic();
        entries.push({ name: (name || 'PLAYER').trim(), score });
        entries.sort((a, b) => b.score - a.score);
        if (entries.length > 10) { entries.length = 10; }
        cc.sys.localStorage.setItem(StartupMgr.SCORE_KEY, JSON.stringify(entries));
    }

    private static loadScoresStatic(): ScoreEntry[] {
        try {
            const raw = cc.sys.localStorage.getItem(StartupMgr.SCORE_KEY);
            return raw ? (JSON.parse(raw) as ScoreEntry[]) : [];
        } catch (e) {
            return [];
        }
    }

    private buildUI() {
        const bgNode = new cc.Node('StartBG');
        bgNode.parent = this.node;
        bgNode.zIndex = -1;
        const bgG = bgNode.addComponent(cc.Graphics);
        bgG.fillColor = new cc.Color(10, 10, 40, 210);
        bgG.rect(-480, -320, 960, 640);
        bgG.fill();

        this.makeLbl(this.node, 'SUPER MARIO BROS', cc.v2(0, 235), 38, new cc.Color(255, 210, 0, 255));
        this.makeLbl(this.node, 'PLAYER NAME', cc.v2(0, 163), 18, new cc.Color(200, 200, 200, 255));

        const nameBgNode = new cc.Node('NameBg');
        nameBgNode.parent = this.node;
        nameBgNode.position = cc.v2(0, 118);
        const nbg = nameBgNode.addComponent(cc.Graphics);
        nbg.fillColor = new cc.Color(30, 30, 75, 255);
        nbg.rect(-140, -24, 280, 48);
        nbg.fill();
        nbg.strokeColor = new cc.Color(140, 140, 220, 200);
        nbg.lineWidth = 2;
        nbg.rect(-140, -24, 280, 48);
        nbg.stroke();

        const nameNode = new cc.Node('NameDisplay');
        nameNode.parent = this.node;
        nameNode.position = cc.v2(0, 118);
        nameNode.color = cc.Color.WHITE;
        const nameLbl = nameNode.addComponent(cc.Label);
        nameLbl.string = this.nameInput;
        nameLbl.fontSize = 20;
        nameLbl.horizontalAlign = cc.Label.HorizontalAlign.CENTER;
        this.nameDisplayNode = nameNode;

        const editNode = new cc.Node('NameEdit');
        editNode.parent = this.node;
        editNode.position = cc.v2(0, 118);
        editNode.setContentSize(272, 44);
        const eb = editNode.addComponent(cc.EditBox);
        eb.string = this.nameInput;
        eb.placeholder = 'PLAYER';
        eb.fontSize = 20;
        eb.maxLength = 12;
        eb.returnType = cc.EditBox.KeyboardReturnType.DONE;
        eb.inputMode = cc.EditBox.InputMode.SINGLE_LINE;
        eb.node.on('text-changed', () => {
            this.nameInput = eb.string || this.nameInput;
            this.updateNameDisplay();
        }, this);
        eb.node.on('editing-ended', () => {
            this.nameInput = eb.string || this.nameInput;
            this.updateNameDisplay();
        }, this);

        this.msgNode = new cc.Node('MsgLabel');
        this.msgNode.parent = this.node;
        this.msgNode.position = cc.v2(0, 57);
        this.msgNode.color = new cc.Color(255, 220, 80, 255);
        const msgLbl = this.msgNode.addComponent(cc.Label);
        msgLbl.string = '';
        msgLbl.fontSize = 18;
        msgLbl.horizontalAlign = cc.Label.HorizontalAlign.CENTER;

        this.makeBtn(this.node, 'START  GAME', cc.v2(0, -10), () => { this.onStartClicked(); });
        this.makeBtn(this.node, 'SCOREBOARD', cc.v2(0, -80), () => { this.onScoreboardClicked(); });

        this.scoreboardPanel = this.buildScoreboardPanel(this.node);
        this.scoreboardPanel.active = false;
    }

    private updateNameDisplay() {
        if (!this.nameDisplayNode) { return; }
        const lbl = this.nameDisplayNode.getComponent(cc.Label);
        if (lbl) { lbl.string = this.nameInput || 'PLAYER'; }
    }

    private onStartClicked() {
        const mgrNode = cc.find('Canvas/Main Camera/GameMgr');
        if (!mgrNode) { cc.warn('[StartupMgr] GameMgr node not found'); return; }
        const mgr = mgrNode.getComponent('GameMgr') as any;
        if (!mgr) { cc.warn('[StartupMgr] GameMgr component not found'); return; }
        mgr.setPlayerName(this.getPlayerName());
        this.hide();
        mgr.gameStart();
    }

    private onScoreboardClicked() {
        if (!this.scoreboardPanel) { return; }
        const opening = !this.scoreboardPanel.active;
        this.scoreboardPanel.active = opening;
        if (opening) { this.refreshScoreboard(); }
    }

    private buildScoreboardPanel(parent: cc.Node): cc.Node {
        const panel = new cc.Node('ScoreboardPanel');
        panel.parent = parent;
        panel.position = cc.v2(0, -205);

        const bg = panel.addComponent(cc.Graphics);
        bg.fillColor = new cc.Color(8, 8, 45, 240);
        bg.rect(-190, -110, 380, 220);
        bg.fill();
        bg.strokeColor = new cc.Color(140, 140, 220, 180);
        bg.lineWidth = 1.5;
        bg.rect(-190, -110, 380, 220);
        bg.stroke();

        const titleNode = new cc.Node('SBTitle');
        titleNode.parent = panel;
        titleNode.position = cc.v2(0, 88);
        titleNode.color = new cc.Color(255, 220, 0, 255);
        const tl = titleNode.addComponent(cc.Label);
        tl.string = '--- TOP SCORES ---';
        tl.fontSize = 18;
        tl.horizontalAlign = cc.Label.HorizontalAlign.CENTER;

        return panel;
    }

    private refreshScoreboard() {
        if (!this.scoreboardPanel) { return; }
        const children = this.scoreboardPanel.children.slice();
        for (let i = 0; i < children.length; i++) {
            if (children[i].name !== 'SBTitle') { children[i].destroy(); }
        }

        const scores = StartupMgr.loadScoresStatic();
        if (scores.length === 0) {
            const empty = new cc.Node('Empty');
            empty.parent = this.scoreboardPanel;
            empty.position = cc.v2(0, 45);
            empty.color = new cc.Color(160, 160, 160, 255);
            const el = empty.addComponent(cc.Label);
            el.string = 'No scores yet!';
            el.fontSize = 16;
            el.horizontalAlign = cc.Label.HorizontalAlign.CENTER;
            return;
        }

        const maxRows = Math.min(scores.length, 7);
        for (let i = 0; i < maxRows; i++) {
            const e = scores[i];
            const row = new cc.Node('Row' + i);
            row.parent = this.scoreboardPanel;
            row.position = cc.v2(0, 60 - i * 22);
            row.color = i === 0 ? new cc.Color(255, 220, 0, 255) : cc.Color.WHITE;
            const lbl = row.addComponent(cc.Label);
            const nameStr = (e.name + '          ').slice(0, 10);
            lbl.string = (i + 1) + '.  ' + nameStr + '  ' + ('000000' + e.score).slice(-6);
            lbl.fontSize = 15;
            lbl.horizontalAlign = cc.Label.HorizontalAlign.CENTER;
        }
    }

    private makeLbl(parent: cc.Node, text: string, pos: cc.Vec2, size: number, color: cc.Color): cc.Node {
        const node = new cc.Node();
        node.parent = parent;
        node.position = pos;
        node.color = color;
        const lbl = node.addComponent(cc.Label);
        lbl.string = text;
        lbl.fontSize = size;
        lbl.lineHeight = size + 4;
        lbl.horizontalAlign = cc.Label.HorizontalAlign.CENTER;
        return node;
    }

    private makeBtn(parent: cc.Node, text: string, pos: cc.Vec2, cb: () => void): cc.Node {
        const btn = new cc.Node(text + 'Btn');
        btn.parent = parent;
        btn.position = pos;
        btn.setContentSize(240, 52);

        const g = btn.addComponent(cc.Graphics);
        g.fillColor = new cc.Color(180, 50, 10, 255);
        g.rect(-120, -26, 240, 52);
        g.fill();
        g.strokeColor = new cc.Color(230, 110, 60, 255);
        g.lineWidth = 2;
        g.rect(-120, -26, 240, 52);
        g.stroke();

        const lblNode = new cc.Node('Lbl');
        lblNode.parent = btn;
        lblNode.position = cc.v2(0, 2);
        lblNode.color = cc.Color.WHITE;
        const lbl = lblNode.addComponent(cc.Label);
        lbl.string = text;
        lbl.fontSize = 22;
        lbl.horizontalAlign = cc.Label.HorizontalAlign.CENTER;

        btn.on(cc.Node.EventType.TOUCH_END, cb, this);
        return btn;
    }
}
