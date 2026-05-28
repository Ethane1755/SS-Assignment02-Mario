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

// @ts-nocheck
const { ccclass, property } = cc._decorator;

interface ScoreEntry {
    name: string;
    score: number;
}

@ccclass
export default class StartScene extends cc.Component {

    @property(cc.EditBox)
    playerNameInput: cc.EditBox = null;

    @property(cc.Button)
    startButton: cc.Button = null;

    @property(cc.Button)
    scoreboardButton: cc.Button = null;

    @property(cc.Label)
    lastScoreLabel: cc.Label = null;

    @property(cc.Label)
    scoreListLabel: cc.Label = null;

    @property(cc.Node)
    scoreboardPanel: cc.Node = null;

    @property(cc.Button)
    closeScoreboardButton: cc.Button = null;

    private static readonly SCORE_KEY = 'sm_scores';
    private readonly onStartTouchEnd = () => this.onStartClicked();
    private readonly onScoreboardTouchEnd = () => this.onScoreboardClicked();
    private readonly onCloseScoreboardTouchEnd = () => this.onCloseScoreboardClicked();

    onLoad() {
        // Show last score if any
        const lastScore = cc.sys.localStorage.getItem('sm_last_score');
        if (this.lastScoreLabel) {
            if (lastScore !== null) {
                this.lastScoreLabel.string = 'LAST SCORE: ' + ('000000' + lastScore).slice(-6);
                this.lastScoreLabel.node.active = true;
            } else {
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
    }

    onDestroy() {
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
    }

    private onStartClicked() {
        const name = this.playerNameInput
            ? (this.playerNameInput.string.trim() || 'PLAYER')
            : 'PLAYER';
        // Pass name to game scene via localStorage so GameMgr can pick it up
        cc.sys.localStorage.setItem('sm_player_name', name);
        cc.director.loadScene('game');
    }

    private onScoreboardClicked() {
        if (!this.scoreboardPanel) { return; }
        const nowOpen = !this.scoreboardPanel.active;
        this.scoreboardPanel.active = nowOpen;
        if (nowOpen) { this.refreshScoreboard(); }
    }

    private onCloseScoreboardClicked() {
        if (!this.scoreboardPanel) { return; }
        this.scoreboardPanel.active = false;
    }

    private refreshScoreboard() {
        if (!this.scoreListLabel) { return; }
        const entries = this.loadScores();
        if (entries.length === 0) {
            this.scoreListLabel.string = 'NO SCORES YET';
            return;
        }
        const lines: string[] = [];
        const maxRows = Math.min(entries.length, 10);
        for (let i = 0; i < maxRows; i++) {
            const e = entries[i];
            const name = (e.name + '          ').slice(0, 10);
            const score = ('000000' + e.score).slice(-6);
            lines.push((i + 1) + '. ' + name + '  ' + score);
        }
        this.scoreListLabel.string = lines.join('\n');
    }

    private loadScores(): ScoreEntry[] {
        try {
            const raw = cc.sys.localStorage.getItem(StartScene.SCORE_KEY);
            return raw ? (JSON.parse(raw) as ScoreEntry[]) : [];
        } catch (e) {
            return [];
        }
    }
}
