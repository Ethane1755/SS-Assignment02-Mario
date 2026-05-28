"use strict";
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