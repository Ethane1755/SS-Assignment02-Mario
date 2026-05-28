// @ts-nocheck
import Player from "./Player";

const { ccclass, property } = cc._decorator;

@ccclass
export default class GameMgr extends cc.Component {
    @property()
    noDieMode: boolean = false;

    @property(cc.Node)
    background: cc.Node = null;

    @property(cc.Node)
    wall: cc.Node = null;

    @property(Player)
    player: Player = null;

    @property(cc.Node)
    platforms: cc.Node = null;

    @property(cc.Node)
    worldObjects: cc.Node = null;

    @property([cc.Prefab])
    platformPrefabs: cc.Prefab[] = [];

    @property(cc.Node)
    startIcon: cc.Node = null;

    @property(cc.Node)
    pauseIcon: cc.Node = null;

    @property(cc.Node)
    scoreNode: cc.Node = null;

    @property(cc.Node)
    highestScoreNode: cc.Node = null;

    @property(cc.Node)
    camera: cc.Node = null;

    @property(cc.Label)
    lifeLabel: cc.Label = null;

    @property(cc.Label)
    timerLabel: cc.Label = null;

    @property(cc.Label)
    levelHintLabel: cc.Label = null;

    @property({ type: cc.AudioClip })
    bgm: cc.AudioClip = null;

    @property({ type: cc.AudioClip })
    questionBlockSound: cc.AudioClip = null;

    @property({ type: cc.AudioClip })
    coinSound: cc.AudioClip = null;

    @property({ type: cc.AudioClip })
    flowerTouchSound: cc.AudioClip = null;

    @property({ type: cc.AudioClip })
    mushroomSound: cc.AudioClip = null;

    @property({ type: cc.AudioClip })
    starSound: cc.AudioClip = null;

    @property()
    gameOverSceneName: string = 'game_over';

    @property()
    victorySceneName: string = 'victory';

    debugCollider: cc.Node = null;

    private physicManager: cc.PhysicsManager = null;
    private coinsCollected: number = 0; // Only coins increment score
    private highestScore: number = 0;
    private pause: boolean = false;
    private inGame: boolean = false;
    private maxLives: number = 3;
    private lives: number = 3;
    private totalTime: number = 60;
    private remainTime: number = 60;
    private selectedLevel: number = 1;
    private coins: number = 0;
    private readonly COIN_POINTS: number = 1;
    private readonly QUESTION_BLOCK_POINTS: number = 50;
    private readonly MUSHROOM_POINTS: number = 200;
    private readonly STAR_POINTS: number = 300;
    private readonly ENEMY_POINTS: number = 100;
    private hudScoreLabel: cc.Label = null;
    private hudCoinLabel: cc.Label = null;
    private hudTimeLabel: cc.Label = null;
    private hudHeartsLabel: cc.Label = null;
    @property(cc.Label)
    sideScoreLabel: cc.Label = null;

    @property(cc.Label)
    sideLivesLabel: cc.Label = null;

    @property(cc.Label)
    sideTimerLabel: cc.Label = null;

    private playerName: string = 'PLAYER';
    private cameraBaseY: number = -62;
    private cameraLeadX: number = 52;
    private tileSize: number = 16;
    private stageTileLength: number = 162;
    private stageStartX: number = -152;
    private groundTopY: number = -168;
    private flagX: number = 0;
    private cameraMaxX: number = 0;
    private levelCleared: boolean = false;

    onLoad() {
        this.physicManager = cc.director.getPhysicsManager();
        this.physicManager.enabled = true;
        this.physicManager.gravity = cc.v2(0, -200);
        cc.systemEvent.on(cc.SystemEvent.EventType.KEY_DOWN, this.onKeyDown, this);
        const canvas = cc.find("Canvas");
        if (canvas) {
            canvas.on(cc.Node.EventType.TOUCH_START, this.ensureBgmPlaying, this);
        }
    }

    start() {
        // Pick up player name passed from the start scene
        const savedName = cc.sys.localStorage.getItem('sm_player_name');
        if (savedName) { this.playerName = savedName.trim() || 'PLAYER'; }

        this.debugCollider = this.node.getChildByName("DebugCollider");
        if (this.debugCollider) {
            this.debugCollider.active = this.noDieMode;
        }
        const legacyBar = this.findNodeByName(cc.find("Canvas"), "bar");
        if (legacyBar) {
            legacyBar.active = false;
        }
        if (this.startIcon) { this.startIcon.active = false; }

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
    }

    onDestroy() {
        cc.systemEvent.off(cc.SystemEvent.EventType.KEY_DOWN, this.onKeyDown, this);
        const canvas = cc.find("Canvas");
        if (canvas) {
            canvas.off(cc.Node.EventType.TOUCH_START, this.ensureBgmPlaying, this);
        }
    }

    update(dt: number) {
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

        const targetX = Math.min(this.cameraMaxX, this.player.node.x - this.cameraLeadX);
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
    }

    gameStart() {
        if (this.startIcon) { this.startIcon.active = false; }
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
    }

    gamePause() {
        this.pause = !this.pause;
        if (this.pause) {
            this.pauseIcon.active = true;
            this.scheduleOnce(() => cc.game.pause(), 0.1);
        } else {
            this.pauseIcon.active = false;
            cc.game.resume();
        }
    }

    gameOver() {
        if (this.startIcon) { this.startIcon.active = false; }
        this.player.node.active = false;
        this.inGame = false;
        cc.audioEngine.stopMusic();
        GameMgr.saveScore(this.playerName, this.coinsCollected);
        cc.sys.localStorage.setItem('sm_last_score', String(this.coinsCollected));
        this.goToResultScene(this.gameOverSceneName, 'GAME OVER');
    }

    loseLife() {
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
    }

    onEnemyKilled() {
        this.addPoints(this.ENEMY_POINTS);
    }

    onQuestionBlockTriggered() {
        this.addPoints(this.QUESTION_BLOCK_POINTS);
    }

    onMushroomCollected() {
        this.addPoints(this.MUSHROOM_POINTS);
    }

    onStarCollected() {
        this.addPoints(this.STAR_POINTS);
    }

    onPlayerDamaged() {
        if (!this.inGame) {
            return;
        }
        this.loseLife();
    }

    setPlayerName(name: string) {
        this.playerName = (name || 'PLAYER').trim() || 'PLAYER';
    }

    static readonly SCORE_KEY = 'sm_scores';

    static saveScore(name: string, score: number) {
        const raw = cc.sys.localStorage.getItem(GameMgr.SCORE_KEY);
        const entries: { name: string; score: number }[] = raw ? JSON.parse(raw) : [];
        entries.push({ name: (name || 'PLAYER').trim(), score });
        entries.sort((a, b) => b.score - a.score);
        if (entries.length > 10) { entries.length = 10; }
        cc.sys.localStorage.setItem(GameMgr.SCORE_KEY, JSON.stringify(entries));
    }

    private applyLevelConfig(level: number) {
        this.selectedLevel = level;
        if (level === 2) {
            this.totalTime = 95;
        } else {
            this.totalTime = 120;
        }
        this.remainTime = this.totalTime;
    }

    private onKeyDown(event: cc.Event.EventKeyboard) {
        this.ensureBgmPlaying();
        if (this.inGame) {
            return;
        }

        if (event.keyCode === cc.macro.KEY["1"]) {
            this.applyLevelConfig(1);
        } else if (event.keyCode === cc.macro.KEY["2"]) {
            this.applyLevelConfig(2);
        }
    }

    private ensureHud() {
        // Hide legacy scene score/timer nodes so only the HUD strip is visible
        if (this.scoreNode) { this.scoreNode.active = false; }
        if (this.highestScoreNode) { this.highestScoreNode.active = false; }
        if (this.timerLabel) { this.timerLabel.node.active = false; }

        if (!this.lifeLabel) {
            this.lifeLabel = this.createHudLabel("LifeLabel", cc.v2(-390, 220), 20);
        }
        if (!this.levelHintLabel) {
            this.levelHintLabel = this.createHudLabel("LevelHint", cc.v2(0, -200), 16);
        }

        // Remove stale HUD strip and hearts row from previous game session
        const stale = this.node.getChildByName("HUDStrip");
        if (stale) { stale.destroy(); }
        const staleHearts = this.node.getChildByName("HeartsRow");
        if (staleHearts) { staleHearts.destroy(); }

        const strip = new cc.Node("HUDStrip");
        strip.parent = this.node;
        this.buildHudStrip(strip);

        // Hearts row – outside the strip so bitmap font is NOT applied to it
        const heartsNode = new cc.Node("HeartsRow");
        heartsNode.parent = this.node;
        heartsNode.position = cc.v2(-385, 252);
        heartsNode.color = new cc.Color(255, 80, 80, 255);
        const heartsLbl = heartsNode.addComponent(cc.Label);
        heartsLbl.string = '\u2665 \u2665 \u2665';
        heartsLbl.fontSize = 18;
        heartsLbl.lineHeight = 20;
        heartsLbl.horizontalAlign = cc.Label.HorizontalAlign.LEFT;
        this.hudHeartsLabel = heartsLbl;

        cc.loader.loadRes('white_font', cc.BitmapFont, (err: Error, font: cc.BitmapFont) => {
            if (err || !font) { cc.warn('[HUD] white_font not loaded:', err); return; }
            const labels = strip.getComponentsInChildren(cc.Label);
            for (let i = 0; i < labels.length; i++) {
                labels[i].font = font;
            }
        });

        // --- Side-panel HUD: wired via @property in the editor ---
        // sideScoreLabel and sideLivesLabel are assigned in Cocos Creator inspector
        if (this.sideScoreLabel) { this.sideScoreLabel.string = 'SCORE\n000000'; }
        if (this.sideLivesLabel) { this.sideLivesLabel.string = 'LIVES\n\u2665 \u2665 \u2665'; }
    }

    /** Builds the top Mario-style HUD strip (MARIO/score, coin×count, WORLD, TIME). */
    private buildHudStrip(strip: cc.Node) {
        const SCALE = 2;
        const TOP = 300;
        const VAL_Y = TOP - 24;

        // --- MARIO + score (left) ---
        this.hudMakeLabel(strip, 'MARIO', cc.v2(-365, TOP), SCALE);
        const scoreNode = this.hudMakeLabel(strip, '000000', cc.v2(-365, VAL_Y), SCALE);
        this.hudScoreLabel = scoreNode.getComponent(cc.Label);

        // --- Coin icon ---
        const coinIconNode = new cc.Node('CoinIcon');
        coinIconNode.parent = strip;
        coinIconNode.position = cc.v2(-148, TOP - 12);
        coinIconNode.scale = SCALE;
        cc.loader.loadRes('items', cc.SpriteAtlas, (err: Error, atlas: cc.SpriteAtlas) => {
            if (err || !atlas) { return; }
            const sp = coinIconNode.addComponent(cc.Sprite);
            sp.sizeMode = cc.Sprite.SizeMode.RAW;
            const frame = atlas.getSpriteFrame('items_1');
            if (frame) { sp.spriteFrame = frame; }
        });

        // --- Coin count (X + 2-digit number) ---
        const coinNode = this.hudMakeLabel(strip, 'X00', cc.v2(-118, TOP - 12), SCALE);
        this.hudCoinLabel = coinNode.getComponent(cc.Label);

        // --- WORLD + world ID (center) ---
        this.hudMakeLabel(strip, 'WORLD', cc.v2(35, TOP), SCALE);
        // "1-1" uses a plain white system label since bitmap font lacks the dash
        const worldValNode = new cc.Node('WorldVal');
        worldValNode.parent = strip;
        worldValNode.position = cc.v2(60, VAL_Y);
        worldValNode.color = cc.Color.WHITE;
        const worldLbl = worldValNode.addComponent(cc.Label);
        worldLbl.string = '1-1';
        worldLbl.fontSize = 16;
        worldLbl.lineHeight = 18;

        // --- TIME + countdown (right, pushed to the far-right section) ---
        this.hudMakeLabel(strip, 'TIME', cc.v2(300, TOP), SCALE);
        const timeNode = this.hudMakeLabel(strip, '400', cc.v2(316, VAL_Y), SCALE);
        this.hudTimeLabel = timeNode.getComponent(cc.Label);
    }

    private hudMakeLabel(parent: cc.Node, text: string, pos: cc.Vec2, scale: number): cc.Node {
        const node = new cc.Node();
        node.parent = parent;
        node.position = pos;
        node.scale = scale;
        node.color = cc.Color.WHITE;
        const lbl = node.addComponent(cc.Label);
        lbl.string = text;
        lbl.horizontalAlign = cc.Label.HorizontalAlign.LEFT;
        return node;
    }

    private createHudLabel(name: string, pos: cc.Vec2, fontSize: number): cc.Label {
        const node = new cc.Node(name);
        node.parent = this.node;
        node.position = pos;
        const label = node.addComponent(cc.Label);
        label.fontSize = fontSize;
        label.lineHeight = fontSize + 6;
        return label;
    }

    onCoinCollected() {
        this.coins += 1;
        this.addPoints(this.COIN_POINTS);
        this.updateScore();
        this.updateCoinLabel();
    }

    private addPoints(points: number) {
        this.coinsCollected += points;
        this.updateScore();
    }

    private updateLifeLabel() {
        if (this.lifeLabel) {
            this.lifeLabel.string = `LIFE: ${this.lives}`;
        }
        if (this.hudHeartsLabel) {
            let s = '';
            for (let i = 0; i < this.maxLives; i++) {
                if (i > 0) { s += ' '; }
                s += i < this.lives ? '\u2665' : '\u2661';
            }
            this.hudHeartsLabel.string = s;
        }
        if (this.sideLivesLabel) {
            let hearts = '';
            for (let i = 0; i < this.maxLives; i++) {
                if (i > 0) { hearts += ' '; }
                hearts += i < this.lives ? '\u2665' : '\u2661';
            }
            this.sideLivesLabel.string = `LIVES\n${this.lives} ${hearts}`;
        }
    }

    private updateCoinLabel() {
        if (this.hudCoinLabel) {
            const n = this.coins < 100 ? this.coins : 99;
            this.hudCoinLabel.string = 'X' + (n < 10 ? '0' + n : '' + n);
        }
    }

    private updateTimerLabel() {
        if (this.timerLabel) {
            this.timerLabel.string = `TIME: ${Math.ceil(this.remainTime)}`;
        }
        if (this.hudTimeLabel) {
            this.hudTimeLabel.string = Math.ceil(this.remainTime).toString();
        }
    }

    private updateLevelHint() {
        if (!this.levelHintLabel) {
            return;
        }

        if (this.levelCleared) {
            this.levelHintLabel.string = "WORLD 1-1 CLEAR";
            return;
        }

        this.levelHintLabel.string = `World 1-1 (press 1/2), click start to play`;
    }

    private updateHighestScore(score: number) {
        this.highestScore = score;
        if (!this.highestScoreNode) {
            return;
        }

        const label = this.highestScoreNode.getComponent(cc.Label);
        if (label) {
            label.string = (Array(4).join("0") + this.highestScore.toString()).slice(-4);
        }
    }

    private updateScore() {
        // Score is just coins collected
        const padded = ('000000' + this.coinsCollected).slice(-6);
        if (this.scoreNode) {
            this.scoreNode.getComponent(cc.Label).string = padded.slice(-4);
        }
        if (this.hudScoreLabel) {
            this.hudScoreLabel.string = padded;
        }
        if (this.sideScoreLabel) {
            this.sideScoreLabel.string = 'SCORE\n' + padded;
        }
    }

    private tileToX(tileIndex: number): number {
        return this.stageStartX + tileIndex * this.tileSize;
    }

    private buildWorld11() {
        this.platforms.removeAllChildren();
        this.disableLegacyGeometry();

        const groundSegments = [
            [0, 82],
            [85, 132],
            [136, 162],
        ];

        for (let i = 0; i < groundSegments.length; i++) {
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

        for (let step = 0; step < 5; step++) {
            const tx = 148 + step;
            for (let h = 0; h <= step; h++) {
                this.spawnBrickBlock(this.tileToX(tx), this.groundTopY + 8 + h * this.tileSize);
            }
        }

        this.spawnFlagpole(158);

        // Coins: row above ground near start
        for (let t = 1; t <= 11; t++) {
            this.spawnCoin(this.tileToX(t), this.groundTopY + 28);
        }
        // Coins: above first block row
        for (let t = 16; t <= 20; t++) {
            this.spawnCoin(this.tileToX(t), this.groundTopY + 84);
        }
        // Coins: on mid-stage floating platform
        for (let t = 76; t <= 78; t++) {
            this.spawnCoin(this.tileToX(t), this.groundTopY + 56);
        }
        // Coins: small cluster after first pipe section
        for (let t = 112; t <= 118; t++) {
            this.spawnCoin(this.tileToX(t), this.groundTopY + 28);
        }
        // Coins: on second mid-stage platform
        for (let t = 124; t <= 127; t++) {
            this.spawnCoin(this.tileToX(t), this.groundTopY + 64);
        }
        // Coins: third platform row
        for (let t = 136; t <= 138; t++) {
            this.spawnCoin(this.tileToX(t), this.groundTopY + 120);
        }
        // Coins: on the final pyramid
        for (let step = 0; step < 5; step++) {
            const tx = 148 + step;
            const coinY = this.groundTopY + 28 + step * this.tileSize;
            this.spawnCoin(this.tileToX(tx), coinY);
        }

        this.flagX = this.tileToX(158);
        this.cameraMaxX = this.tileToX(this.stageTileLength - 9);
    }

    private disableLegacyGeometry() {
        const floor = cc.find("Canvas/Game/floor");
        if (floor) {
            floor.active = false;
            const floorCol = floor.getComponent(cc.PhysicsBoxCollider);
            if (floorCol) {
                floorCol.enabled = false;
            }
        }

        const wallNode = cc.find("Canvas/Game/wall");
        if (wallNode) {
            const wallCols = wallNode.getComponents(cc.PhysicsBoxCollider);
            for (let i = 0; i < wallCols.length; i++) {
                wallCols[i].enabled = false;
            }
        }
    }

    private spawnGroundSegment(startTile: number, endTile: number) {
        const tileCount = endTile - startTile + 1;
        const width = tileCount * this.tileSize;
        const centerX = this.tileToX(startTile) + width / 2 - this.tileSize / 2;
        const centerY = this.groundTopY - this.tileSize / 2;

        const node = new cc.Node("GroundSegment");
        node.parent = this.platforms;
        node.position = cc.v2(centerX, centerY);

        const rb = node.addComponent(cc.RigidBody);
        rb.type = cc.RigidBodyType.Static;

        const collider = node.addComponent(cc.PhysicsBoxCollider);
        collider.size = cc.size(width, this.tileSize);
        collider.apply();

        for (let i = 0; i < tileCount; i++) {
            this.drawTile(node, (i - (tileCount - 1) / 2) * this.tileSize, 0, new cc.Color(218, 160, 94, 255), new cc.Color(120, 72, 28, 255));
        }
    }

    private spawnPipe(tileX: number, heightTiles: number) {
        const widthTiles = 2;
        const width = widthTiles * this.tileSize;
        const height = heightTiles * this.tileSize;
        const centerX = this.tileToX(tileX) + width / 2 - this.tileSize / 2;
        const centerY = this.groundTopY + height / 2;

        const pipe = new cc.Node("Pipe");
        pipe.parent = this.platforms;
        pipe.position = cc.v2(centerX, centerY);

        const rb = pipe.addComponent(cc.RigidBody);
        rb.type = cc.RigidBodyType.Static;

        const collider = pipe.addComponent(cc.PhysicsBoxCollider);
        collider.size = cc.size(width, height);
        collider.apply();

        for (let x = 0; x < widthTiles; x++) {
            for (let y = 0; y < heightTiles; y++) {
                this.drawTile(
                    pipe,
                    (x - (widthTiles - 1) / 2) * this.tileSize,
                    (y - (heightTiles - 1) / 2) * this.tileSize,
                    new cc.Color(76, 180, 76, 255),
                    new cc.Color(22, 90, 22, 255),
                );
            }
        }
    }

    private spawnBlockPlatform(x: number, y: number, blockCount: number): cc.Vec2 {
        const node = new cc.Node("BlockPlatform");
        node.parent = this.platforms;
        node.position = cc.v2(x, y);

        const rb = node.addComponent(cc.RigidBody);
        rb.type = cc.RigidBodyType.Static;

        const collider = node.addComponent(cc.PhysicsBoxCollider);
        collider.size = cc.size(this.tileSize * blockCount, this.tileSize);
        collider.apply();

        for (let i = 0; i < blockCount; i++) {
            this.drawTile(node, (i - (blockCount - 1) / 2) * this.tileSize, 0, new cc.Color(238, 180, 96, 255), new cc.Color(120, 72, 28, 255));
        }

        return node.position;
    }

    private spawnBrickBlock(x: number, y: number) {
        const node = new cc.Node("BrickBlock");
        node.parent = this.platforms;
        node.position = cc.v2(x, y);

        const rb = node.addComponent(cc.RigidBody);
        rb.type = cc.RigidBodyType.Static;

        rb.enabledContactListener = true;

        const collider = node.addComponent(cc.PhysicsBoxCollider);
        collider.size = cc.size(this.tileSize, this.tileSize);
        collider.apply();

        this.drawTile(node, 0, 0, new cc.Color(186, 96, 46, 255), new cc.Color(92, 46, 16, 255));
        node.addComponent("BrickBlock");
    }

    private resetWorldObjects() {
        const parent = this.worldObjects || this.platforms;
        // Remove previously spawned dynamic world objects
        if (this.worldObjects) {
            this.worldObjects.removeAllChildren();
        }

        // Enemies
        this.spawnEnemy(this.tileToX(22),  this.groundTopY + 11);
        this.spawnEnemy(this.tileToX(50),  this.groundTopY + 11);
        this.spawnEnemy(this.tileToX(53),  this.groundTopY + 11);
        this.spawnEnemy(this.tileToX(111), this.groundTopY + 11);
        this.spawnEnemy(this.tileToX(125), this.groundTopY + 11);
        this.spawnEnemy(this.tileToX(140), this.groundTopY + 11);

        // Flowers on pipes
        this.spawnFlower(this.tileToX(46) + this.tileSize / 2, this.groundTopY + 3 * this.tileSize + 8);
        this.spawnFlower(this.tileToX(56) + this.tileSize / 2, this.groundTopY + 4 * this.tileSize + 8);
        this.spawnFlower(this.tileToX(66) + this.tileSize / 2, this.groundTopY + 4 * this.tileSize + 8);

        // Question blocks
        this.spawnQuestionBlock(this.tileToX(17),  this.groundTopY + 52);
        this.spawnQuestionBlock(this.tileToX(19),  this.groundTopY + 52);
        this.spawnQuestionBlock(this.tileToX(24),  this.groundTopY + 84);
        this.spawnQuestionBlock(this.tileToX(78),  this.groundTopY + 84);
        this.spawnQuestionBlock(this.tileToX(105), this.groundTopY + 92);
        this.spawnQuestionBlock(this.tileToX(107), this.groundTopY + 92);
        this.spawnQuestionBlock(this.tileToX(123), this.groundTopY + 84);
    }

    private spawnEnemy(x: number, y: number) {
        const parent = this.worldObjects || this.platforms;
        const enemyNode = new cc.Node('Enemy');
        enemyNode.parent = parent;
        enemyNode.position = cc.v2(x, y);

        const rb = enemyNode.addComponent(cc.RigidBody);
        rb.type = cc.RigidBodyType.Dynamic;
        rb.gravityScale = 1;
        rb.fixedRotation = true;
        rb.enabledContactListener = true;

        const collider = enemyNode.addComponent(cc.PhysicsBoxCollider);
        collider.size = cc.size(14, 14);
        collider.apply();

        enemyNode.addComponent("Enemy");
    }

    private spawnFlower(x: number, y: number) {
        const parent = this.worldObjects || this.platforms;
        const flowerNode = new cc.Node('FlowerEnemy');
        flowerNode.parent = parent;
        flowerNode.position = cc.v2(x, y);
        flowerNode.width = 16;
        flowerNode.height = 16;

        const rb = flowerNode.addComponent(cc.RigidBody);
        rb.type = cc.RigidBodyType.Static;
        rb.enabledContactListener = true;

        const collider = flowerNode.addComponent(cc.PhysicsBoxCollider);
        collider.sensor = true;
        collider.size = cc.size(14, 14);
        collider.apply();

        flowerNode.addComponent(cc.Sprite);
        const flower: any = flowerNode.addComponent('FlowerEnemy');
        if (flower) {
            flower.touchSound = this.flowerTouchSound;
        }
    }

    private spawnQuestionBlock(x: number, y: number) {
        const parent = this.worldObjects || this.platforms;
        const blockNode = new cc.Node('QuestionBlock');
        blockNode.parent = parent;
        blockNode.position = cc.v2(x, y);

        const rb = blockNode.addComponent(cc.RigidBody);
        rb.type = cc.RigidBodyType.Static;
        rb.enabledContactListener = true;

        const collider = blockNode.addComponent(cc.PhysicsBoxCollider);
        collider.size = cc.size(this.tileSize, this.tileSize);
        collider.apply();

        blockNode.addComponent(cc.Sprite);
        const questionBlock: any = blockNode.addComponent("QuestionBlock");
        if (questionBlock) {
            questionBlock.hitSound = this.questionBlockSound;
            questionBlock.mushroomSound = this.mushroomSound;
            questionBlock.starSound = this.starSound;
        }
    }

    private spawnFlagpole(tileX: number) {
        const x = this.tileToX(tileX);
        const poleHeight = 9 * this.tileSize;
        const centerY = this.groundTopY + poleHeight / 2;

        const pole = new cc.Node("FlagPole");
        pole.parent = this.platforms;
        pole.position = cc.v2(x, centerY);

        const rb = pole.addComponent(cc.RigidBody);
        rb.type = cc.RigidBodyType.Static;

        const collider = pole.addComponent(cc.PhysicsBoxCollider);
        collider.sensor = true;
        collider.size = cc.size(12, poleHeight);
        collider.apply();

        const g = pole.addComponent(cc.Graphics);
        g.strokeColor = new cc.Color(240, 240, 240, 255);
        g.lineWidth = 3;
        g.moveTo(0, -poleHeight / 2);
        g.lineTo(0, poleHeight / 2);
        g.stroke();

        const flag = new cc.Node("Flag");
        flag.parent = pole;
        flag.position = cc.v2(10, poleHeight / 2 - 24);
        const fg = flag.addComponent(cc.Graphics);
        fg.fillColor = new cc.Color(96, 220, 96, 255);
        fg.moveTo(0, 10);
        fg.lineTo(24, 4);
        fg.lineTo(0, -2);
        fg.close();
        fg.fill();
    }

    private drawTile(parent: cc.Node, x: number, y: number, fill: cc.Color, stroke: cc.Color) {
        const tile = new cc.Node("Tile");
        tile.parent = parent;
        tile.position = cc.v2(x, y);

        const g = tile.addComponent(cc.Graphics);
        g.fillColor = fill;
        g.rect(-this.tileSize / 2, -this.tileSize / 2, this.tileSize - 1, this.tileSize - 1);
        g.fill();
        g.strokeColor = stroke;
        g.lineWidth = 1.5;
        g.rect(-this.tileSize / 2, -this.tileSize / 2, this.tileSize - 1, this.tileSize - 1);
        g.stroke();
    }

    private spawnCoin(x: number, y: number) {
        const node = new cc.Node('Coin');
        node.parent = this.platforms;
        node.position = cc.v2(x, y);

        const rb = node.addComponent(cc.RigidBody);
        rb.type = cc.RigidBodyType.Static;
        rb.enabledContactListener = true;

        const collider = node.addComponent(cc.PhysicsBoxCollider);
        collider.sensor = true;
        collider.size = cc.size(10, 16);
        collider.apply();

        const coin: any = node.addComponent("Coin");
        if (coin) {
            coin.collectSound = this.coinSound;
        }
    }

    private onReachFlagpole() {
        this.levelCleared = true;
        this.inGame = false;
        if (this.startIcon) { this.startIcon.active = false; }
        cc.audioEngine.stopMusic();
        GameMgr.saveScore(this.playerName, this.coinsCollected);
        cc.sys.localStorage.setItem('sm_last_score', String(this.coinsCollected));
        this.goToResultScene(this.victorySceneName, 'VICTORY');
    }

    private goToResultScene(sceneName: string, resultText: string) {
        cc.sys.localStorage.setItem('sm_last_result', resultText || 'RESULT');
        cc.sys.localStorage.setItem('sm_last_player', this.playerName || 'PLAYER');

        if (sceneName && sceneName.trim().length > 0) {
            cc.director.loadScene(sceneName.trim());
            return;
        }

        cc.director.loadScene('start');
    }

    private ensureBgmPlaying() {
        if (!this.bgm || !this.inGame) {
            return;
        }
        if (cc.audioEngine.isMusicPlaying && cc.audioEngine.isMusicPlaying()) {
            return;
        }
        cc.audioEngine.stopMusic();
        cc.audioEngine.playMusic(this.bgm, true);
        cc.audioEngine.setMusicVolume(1);
    }

    private findNodeByName(root: cc.Node, name: string): cc.Node {
        if (!root) {
            return null;
        }
        if (root.name === name) {
            return root;
        }
        for (let i = 0; i < root.childrenCount; i++) {
            const found = this.findNodeByName(root.children[i], name);
            if (found) {
                return found;
            }
        }
        return null;
    }
}
