// @ts-nocheck
const { ccclass, property } = cc._decorator;

@ccclass
export default class EndScene extends cc.Component {
    @property(cc.Button)
    backToStartButton: cc.Button = null;

    @property(cc.Label)
    titleLabel: cc.Label = null;

    @property(cc.Label)
    scoreLabel: cc.Label = null;

    @property(cc.Label)
    playerLabel: cc.Label = null;

    @property()
    defaultTitleText: string = 'RESULT';

    @property()
    startSceneName: string = 'start';

    private readonly onBackTouchEnd = () => this.onBackClicked();

    onLoad() {
        if (this.backToStartButton) {
            this.backToStartButton.node.on('click', this.onBackClicked, this);
            this.backToStartButton.node.on(cc.Node.EventType.TOUCH_END, this.onBackTouchEnd, this);
        }

        const result = cc.sys.localStorage.getItem('sm_last_result') || this.defaultTitleText;
        const playerName = cc.sys.localStorage.getItem('sm_last_player') || 'PLAYER';
        const scoreRaw = cc.sys.localStorage.getItem('sm_last_score');
        const score = scoreRaw !== null ? ('000000' + scoreRaw).slice(-6) : '000000';

        if (this.titleLabel) {
            this.titleLabel.string = result;
        }
        if (this.scoreLabel) {
            this.scoreLabel.string = 'SCORE: ' + score;
        }
        if (this.playerLabel) {
            this.playerLabel.string = 'PLAYER: ' + playerName;
        }
    }

    onDestroy() {
        if (this.backToStartButton) {
            this.backToStartButton.node.off('click', this.onBackClicked, this);
            this.backToStartButton.node.off(cc.Node.EventType.TOUCH_END, this.onBackTouchEnd, this);
        }
    }

    private onBackClicked() {
        const target = (this.startSceneName || 'start').trim() || 'start';
        cc.director.loadScene(target);
    }
}
