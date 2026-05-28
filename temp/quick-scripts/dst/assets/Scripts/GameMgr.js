
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/Scripts/GameMgr.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9TY3JpcHRzL0dhbWVNZ3IudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLGNBQWM7QUFDZCxtQ0FBOEI7QUFFeEIsSUFBQSxLQUF3QixFQUFFLENBQUMsVUFBVSxFQUFuQyxPQUFPLGFBQUEsRUFBRSxRQUFRLGNBQWtCLENBQUM7QUFHNUM7SUFBcUMsMkJBQVk7SUFBakQ7UUFBQSxxRUFxN0JDO1FBbjdCRyxlQUFTLEdBQVksS0FBSyxDQUFDO1FBRzNCLGdCQUFVLEdBQVksSUFBSSxDQUFDO1FBRzNCLFVBQUksR0FBWSxJQUFJLENBQUM7UUFHckIsWUFBTSxHQUFXLElBQUksQ0FBQztRQUd0QixlQUFTLEdBQVksSUFBSSxDQUFDO1FBRzFCLGtCQUFZLEdBQVksSUFBSSxDQUFDO1FBRzdCLHFCQUFlLEdBQWdCLEVBQUUsQ0FBQztRQUdsQyxlQUFTLEdBQVksSUFBSSxDQUFDO1FBRzFCLGVBQVMsR0FBWSxJQUFJLENBQUM7UUFHMUIsZUFBUyxHQUFZLElBQUksQ0FBQztRQUcxQixzQkFBZ0IsR0FBWSxJQUFJLENBQUM7UUFHakMsWUFBTSxHQUFZLElBQUksQ0FBQztRQUd2QixlQUFTLEdBQWEsSUFBSSxDQUFDO1FBRzNCLGdCQUFVLEdBQWEsSUFBSSxDQUFDO1FBRzVCLG9CQUFjLEdBQWEsSUFBSSxDQUFDO1FBR2hDLFNBQUcsR0FBaUIsSUFBSSxDQUFDO1FBR3pCLHdCQUFrQixHQUFpQixJQUFJLENBQUM7UUFHeEMsZUFBUyxHQUFpQixJQUFJLENBQUM7UUFHL0Isc0JBQWdCLEdBQWlCLElBQUksQ0FBQztRQUd0QyxtQkFBYSxHQUFpQixJQUFJLENBQUM7UUFHbkMsZUFBUyxHQUFpQixJQUFJLENBQUM7UUFHL0IsdUJBQWlCLEdBQVcsV0FBVyxDQUFDO1FBR3hDLHNCQUFnQixHQUFXLFNBQVMsQ0FBQztRQUVyQyxtQkFBYSxHQUFZLElBQUksQ0FBQztRQUV0QixtQkFBYSxHQUFzQixJQUFJLENBQUM7UUFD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QUFJLENBQUMsU0FBUyxDQUFDLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQztRQUV0QixvREFBb0Q7UUFDcEQsSUFBSSxDQUFDLGtCQUFrQixDQUFDLElBQUksQ0FBQyxPQUFPLENBQUMsRUFBRSxDQUFDLEVBQUUsSUFBSSxDQUFDLFVBQVUsR0FBRyxFQUFFLEVBQUUsQ0FBQyxDQUFDLENBQUM7UUFDbkUsSUFBSSxDQUFDLGVBQWUsQ0FBQyxJQUFJLENBQUMsT0FBTyxDQUFDLEVBQUUsQ0FBQyxFQUFFLElBQUksQ0FBQyxVQUFVLEdBQUcsRUFBRSxDQUFDLENBQUM7UUFDN0QsSUFBSSxDQUFDLGVBQWUsQ0FBQyxJQUFJLENBQUMsT0FBTyxDQUFDLEVBQUUsQ0FBQyxFQUFFLElBQUksQ0FBQyxVQUFVLEdBQUcsRUFBRSxDQUFDLENBQUM7UUFFN0QsSUFBSSxDQUFDLGtCQUFrQixDQUFDLElBQUksQ0FBQyxPQUFPLENBQUMsRUFBRSxDQUFDLEVBQUUsSUFBSSxDQUFDLFVBQVUsR0FBRyxFQUFFLEVBQUUsQ0FBQyxDQUFDLENBQUM7UUFDbkUsSUFBSSxDQUFDLGtCQUFrQixDQUFDLElBQUksQ0FBQyxPQUFPLENBQUMsR0FBRyxDQUFDLEVBQUUsSUFBSSxDQUFDLFVBQVUsR0FBRyxFQUFFLEVBQUUsQ0FBQyxDQUFDLENBQUM7UUFDcEUsSUFBSSxDQUFDLGtCQUFrQixDQUFDLElBQUksQ0FBQyxPQUFPLENBQUMsR0FBRyxDQUFDLEVBQUUsSUFBSSxDQUFDLFVBQVUsR0FBRyxFQUFFLEVBQUUsQ0FBQyxDQUFDLENBQUM7UUFDcEUsSUFBSSxDQUFDLGVBQWUsQ0FBQyxJQUFJLENBQUMsT0FBTyxDQUFDLEdBQUcsQ0FBQyxFQUFFLElBQUksQ0FBQyxVQUFVLEdBQUcsRUFBRSxDQUFDLENBQUM7UUFFOUQsSUFBSSxDQUFDLGtCQUFrQixDQUFDLElBQUksQ0FBQyxPQUFPLENBQUMsR0FBRyxDQUFDLEVBQUUsSUFBSSxDQUFDLFVBQVUsR0FBRyxFQUFFLEVBQUUsQ0FBQyxDQUFDLENBQUM7UUFDcEUsSUFBSSxDQUFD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Q0FBQyxLQUFLLENBQUM7bURBQ2E7SUFHaEM7UUFEQyxRQUFRLENBQUMsRUFBRSxJQUFJLEVBQUUsRUFBRSxDQUFDLFNBQVMsRUFBRSxDQUFDO3dDQUNSO0lBR3pCO1FBREMsUUFBUSxDQUFDLEVBQUUsSUFBSSxFQUFFLEVBQUUsQ0FBQyxTQUFTLEVBQUUsQ0FBQzt1REFDTztJQUd4QztRQURDLFFBQVEsQ0FBQyxFQUFFLElBQUksRUFBRSxFQUFFLENBQUMsU0FBUyxFQUFFLENBQUM7OENBQ0Y7SUFHL0I7UUFEQyxRQUFRLENBQUMsRUFBRSxJQUFJLEVBQUUsRUFBRSxDQUFDLFNBQVMsRUFBRSxDQUFDO3FEQUNLO0lBR3RDO1FBREMsUUFBUSxDQUFDLEVBQUUsSUFBSSxFQUFFLEVBQUUsQ0FBQyxTQUFTLEVBQUUsQ0FBQztrREFDRTtJQUduQztRQURDLFFBQVEsQ0FBQyxFQUFFLElBQUksRUFBRSxFQUFFLENBQUMsU0FBUyxFQUFFLENBQUM7OENBQ0Y7SUFHL0I7UUFEQyxRQUFRLEVBQUU7c0RBQzZCO0lBR3hDO1FBREMsUUFBUSxFQUFFO3FEQUMwQjtJQXlCckM7UUFEQyxRQUFRLENBQUMsRUFBRSxDQUFDLEtBQUssQ0FBQzttREFDYTtJQUdoQztRQURDLFFBQVEsQ0FBQyxFQUFFLENBQUMsS0FBSyxDQUFDO21EQUNhO0lBR2hDO1FBREMsUUFBUSxDQUFDLEVBQUUsQ0FBQyxLQUFLLENBQUM7bURBQ2E7SUFuR2YsT0FBTztRQUQzQixPQUFPO09BQ2EsT0FBTyxDQXE3QjNCO0lBQUQsY0FBQztDQXI3QkQsQUFxN0JDLENBcjdCb0MsRUFBRSxDQUFDLFNBQVMsR0FxN0JoRDtrQkFyN0JvQixPQUFPIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiLy8gQHRzLW5vY2hlY2tcbmltcG9ydCBQbGF5ZXIgZnJvbSBcIi4vUGxheWVyXCI7XG5cbmNvbnN0IHsgY2NjbGFzcywgcHJvcGVydHkgfSA9IGNjLl9kZWNvcmF0b3I7XG5cbkBjY2NsYXNzXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBHYW1lTWdyIGV4dGVuZHMgY2MuQ29tcG9uZW50IHtcbiAgICBAcHJvcGVydHkoKVxuICAgIG5vRGllTW9kZTogYm9vbGVhbiA9IGZhbHNlO1xuXG4gICAgQHByb3BlcnR5KGNjLk5vZGUpXG4gICAgYmFja2dyb3VuZDogY2MuTm9kZSA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoY2MuTm9kZSlcbiAgICB3YWxsOiBjYy5Ob2RlID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eShQbGF5ZXIpXG4gICAgcGxheWVyOiBQbGF5ZXIgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KGNjLk5vZGUpXG4gICAgcGxhdGZvcm1zOiBjYy5Ob2RlID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eShjYy5Ob2RlKVxuICAgIHdvcmxkT2JqZWN0czogY2MuTm9kZSA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoW2NjLlByZWZhYl0pXG4gICAgcGxhdGZvcm1QcmVmYWJzOiBjYy5QcmVmYWJbXSA9IFtdO1xuXG4gICAgQHByb3BlcnR5KGNjLk5vZGUpXG4gICAgc3RhcnRJY29uOiBjYy5Ob2RlID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eShjYy5Ob2RlKVxuICAgIHBhdXNlSWNvbjogY2MuTm9kZSA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoY2MuTm9kZSlcbiAgICBzY29yZU5vZGU6IGNjLk5vZGUgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KGNjLk5vZGUpXG4gICAgaGlnaGVzdFNjb3JlTm9kZTogY2MuTm9kZSA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoY2MuTm9kZSlcbiAgICBjYW1lcmE6IGNjLk5vZGUgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KGNjLkxhYmVsKVxuICAgIGxpZmVMYWJlbDogY2MuTGFiZWwgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KGNjLkxhYmVsKVxuICAgIHRpbWVyTGFiZWw6IGNjLkxhYmVsID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eShjYy5MYWJlbClcbiAgICBsZXZlbEhpbnRMYWJlbDogY2MuTGFiZWwgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHsgdHlwZTogY2MuQXVkaW9DbGlwIH0pXG4gICAgYmdtOiBjYy5BdWRpb0NsaXAgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHsgdHlwZTogY2MuQXVkaW9DbGlwIH0pXG4gICAgcXVlc3Rpb25CbG9ja1NvdW5kOiBjYy5BdWRpb0NsaXAgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHsgdHlwZTogY2MuQXVkaW9DbGlwIH0pXG4gICAgY29pblNvdW5kOiBjYy5BdWRpb0NsaXAgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHsgdHlwZTogY2MuQXVkaW9DbGlwIH0pXG4gICAgZmxvd2VyVG91Y2hTb3VuZDogY2MuQXVkaW9DbGlwID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IGNjLkF1ZGlvQ2xpcCB9KVxuICAgIG11c2hyb29tU291bmQ6IGNjLkF1ZGlvQ2xpcCA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoeyB0eXBlOiBjYy5BdWRpb0NsaXAgfSlcbiAgICBzdGFyU291bmQ6IGNjLkF1ZGlvQ2xpcCA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoKVxuICAgIGdhbWVPdmVyU2NlbmVOYW1lOiBzdHJpbmcgPSAnZ2FtZV9vdmVyJztcblxuICAgIEBwcm9wZXJ0eSgpXG4gICAgdmljdG9yeVNjZW5lTmFtZTogc3RyaW5nID0gJ3ZpY3RvcnknO1xuXG4gICAgZGVidWdDb2xsaWRlcjogY2MuTm9kZSA9IG51bGw7XG5cbiAgICBwcml2YXRlIHBoeXNpY01hbmFnZXI6IGNjLlBoeXNpY3NNYW5hZ2VyID0gbnVsbDtcbiAgICBwcml2YXRlIGNvaW5zQ29sbGVjdGVkOiBudW1iZXIgPSAwOyAvLyBPbmx5IGNvaW5zIGluY3JlbWVudCBzY29yZVxuICAgIHByaXZhdGUgaGlnaGVzdFNjb3JlOiBudW1iZXIgPSAwO1xuICAgIHByaXZhdGUgcGF1c2U6IGJvb2xlYW4gPSBmYWxzZTtcbiAgICBwcml2YXRlIGluR2FtZTogYm9vbGVhbiA9IGZhbHNlO1xuICAgIHByaXZhdGUgbWF4TGl2ZXM6IG51bWJlciA9IDM7XG4gICAgcHJpdmF0ZSBsaXZlczogbnVtYmVyID0gMztcbiAgICBwcml2YXRlIHRvdGFsVGltZTogbnVtYmVyID0gNjA7XG4gICAgcHJpdmF0ZSByZW1haW5UaW1lOiBudW1iZXIgPSA2MDtcbiAgICBwcml2YXRlIHNlbGVjdGVkTGV2ZWw6IG51bWJlciA9IDE7XG4gICAgcHJpdmF0ZSBjb2luczogbnVtYmVyID0gMDtcbiAgICBwcml2YXRlIHJlYWRvbmx5IENPSU5fUE9JTlRTOiBudW1iZXIgPSAxO1xuICAgIHByaXZhdGUgcmVhZG9ubHkgUVVFU1RJT05fQkxPQ0tfUE9JTlRTOiBudW1iZXIgPSA1MDtcbiAgICBwcml2YXRlIHJlYWRvbmx5IE1VU0hST09NX1BPSU5UUzogbnVtYmVyID0gMjAwO1xuICAgIHByaXZhdGUgcmVhZG9ubHkgU1RBUl9QT0lOVFM6IG51bWJlciA9IDMwMDtcbiAgICBwcml2YXRlIHJlYWRvbmx5IEVORU1ZX1BPSU5UUzogbnVtYmVyID0gMTAwO1xuICAgIHByaXZhdGUgaHVkU2NvcmVMYWJlbDogY2MuTGFiZWwgPSBudWxsO1xuICAgIHByaXZhdGUgaHVkQ29pbkxhYmVsOiBjYy5MYWJlbCA9IG51bGw7XG4gICAgcHJpdmF0ZSBodWRUaW1lTGFiZWw6IGNjLkxhYmVsID0gbnVsbDtcbiAgICBwcml2YXRlIGh1ZEhlYXJ0c0xhYmVsOiBjYy5MYWJlbCA9IG51bGw7XG4gICAgQHByb3BlcnR5KGNjLkxhYmVsKVxuICAgIHNpZGVTY29yZUxhYmVsOiBjYy5MYWJlbCA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoY2MuTGFiZWwpXG4gICAgc2lkZUxpdmVzTGFiZWw6IGNjLkxhYmVsID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eShjYy5MYWJlbClcbiAgICBzaWRlVGltZXJMYWJlbDogY2MuTGFiZWwgPSBudWxsO1xuXG4gICAgcHJpdmF0ZSBwbGF5ZXJOYW1lOiBzdHJpbmcgPSAnUExBWUVSJztcbiAgICBwcml2YXRlIGNhbWVyYUJhc2VZOiBudW1iZXIgPSAtNjI7XG4gICAgcHJpdmF0ZSBjYW1lcmFMZWFkWDogbnVtYmVyID0gNTI7XG4gICAgcHJpdmF0ZSB0aWxlU2l6ZTogbnVtYmVyID0gMTY7XG4gICAgcHJpdmF0ZSBzdGFnZVRpbGVMZW5ndGg6IG51bWJlciA9IDE2MjtcbiAgICBwcml2YXRlIHN0YWdlU3RhcnRYOiBudW1iZXIgPSAtMTUyO1xuICAgIHByaXZhdGUgZ3JvdW5kVG9wWTogbnVtYmVyID0gLTE2ODtcbiAgICBwcml2YXRlIGZsYWdYOiBudW1iZXIgPSAwO1xuICAgIHByaXZhdGUgY2FtZXJhTWF4WDogbnVtYmVyID0gMDtcbiAgICBwcml2YXRlIGxldmVsQ2xlYXJlZDogYm9vbGVhbiA9IGZhbHNlO1xuXG4gICAgb25Mb2FkKCkge1xuICAgICAgICB0aGlzLnBoeXNpY01hbmFnZXIgPSBjYy5kaXJlY3Rvci5nZXRQaHlzaWNzTWFuYWdlcigpO1xuICAgICAgICB0aGlzLnBoeXNpY01hbmFnZXIuZW5hYmxlZCA9IHRydWU7XG4gICAgICAgIHRoaXMucGh5c2ljTWFuYWdlci5ncmF2aXR5ID0gY2MudjIoMCwgLTIwMCk7XG4gICAgICAgIGNjLnN5c3RlbUV2ZW50Lm9uKGNjLlN5c3RlbUV2ZW50LkV2ZW50VHlwZS5LRVlfRE9XTiwgdGhpcy5vbktleURvd24sIHRoaXMpO1xuICAgICAgICBjb25zdCBjYW52YXMgPSBjYy5maW5kKFwiQ2FudmFzXCIpO1xuICAgICAgICBpZiAoY2FudmFzKSB7XG4gICAgICAgICAgICBjYW52YXMub24oY2MuTm9kZS5FdmVudFR5cGUuVE9VQ0hfU1RBUlQsIHRoaXMuZW5zdXJlQmdtUGxheWluZywgdGhpcyk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBzdGFydCgpIHtcbiAgICAgICAgLy8gUGljayB1cCBwbGF5ZXIgbmFtZSBwYXNzZWQgZnJvbSB0aGUgc3RhcnQgc2NlbmVcbiAgICAgICAgY29uc3Qgc2F2ZWROYW1lID0gY2Muc3lzLmxvY2FsU3RvcmFnZS5nZXRJdGVtKCdzbV9wbGF5ZXJfbmFtZScpO1xuICAgICAgICBpZiAoc2F2ZWROYW1lKSB7IHRoaXMucGxheWVyTmFtZSA9IHNhdmVkTmFtZS50cmltKCkgfHwgJ1BMQVlFUic7IH1cblxuICAgICAgICB0aGlzLmRlYnVnQ29sbGlkZXIgPSB0aGlzLm5vZGUuZ2V0Q2hpbGRCeU5hbWUoXCJEZWJ1Z0NvbGxpZGVyXCIpO1xuICAgICAgICBpZiAodGhpcy5kZWJ1Z0NvbGxpZGVyKSB7XG4gICAgICAgICAgICB0aGlzLmRlYnVnQ29sbGlkZXIuYWN0aXZlID0gdGhpcy5ub0RpZU1vZGU7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgbGVnYWN5QmFyID0gdGhpcy5maW5kTm9kZUJ5TmFtZShjYy5maW5kKFwiQ2FudmFzXCIpLCBcImJhclwiKTtcbiAgICAgICAgaWYgKGxlZ2FjeUJhcikge1xuICAgICAgICAgICAgbGVnYWN5QmFyLmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICB9XG4gICAgICAgIGlmICh0aGlzLnN0YXJ0SWNvbikgeyB0aGlzLnN0YXJ0SWNvbi5hY3RpdmUgPSBmYWxzZTsgfVxuXG4gICAgICAgIHRoaXMudXBkYXRlSGlnaGVzdFNjb3JlKDApO1xuICAgICAgICB0aGlzLmNvaW5zID0gMDtcbiAgICAgICAgdGhpcy5lbnN1cmVIdWQoKTtcbiAgICAgICAgdGhpcy5hcHBseUxldmVsQ29uZmlnKHRoaXMuc2VsZWN0ZWRMZXZlbCk7XG4gICAgICAgIHRoaXMudXBkYXRlTGlmZUxhYmVsKCk7XG4gICAgICAgIHRoaXMudXBkYXRlVGltZXJMYWJlbCgpO1xuICAgICAgICB0aGlzLnVwZGF0ZUxldmVsSGludCgpO1xuICAgICAgICB0aGlzLmJ1aWxkV29ybGQxMSgpO1xuXG4gICAgICAgIC8vIEF1dG8tc3RhcnQgdGhlIGdhbWUgaW1tZWRpYXRlbHkgKG5vIHN0YXJ0dXAgb3ZlcmxheSBuZWVkZWQpXG4gICAgICAgIHRoaXMuZ2FtZVN0YXJ0KCk7XG4gICAgfVxuXG4gICAgb25EZXN0cm95KCkge1xuICAgICAgICBjYy5zeXN0ZW1FdmVudC5vZmYoY2MuU3lzdGVtRXZlbnQuRXZlbnRUeXBlLktFWV9ET1dOLCB0aGlzLm9uS2V5RG93biwgdGhpcyk7XG4gICAgICAgIGNvbnN0IGNhbnZhcyA9IGNjLmZpbmQoXCJDYW52YXNcIik7XG4gICAgICAgIGlmIChjYW52YXMpIHtcbiAgICAgICAgICAgIGNhbnZhcy5vZmYoY2MuTm9kZS5FdmVudFR5cGUuVE9VQ0hfU1RBUlQsIHRoaXMuZW5zdXJlQmdtUGxheWluZywgdGhpcyk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICB1cGRhdGUoZHQ6IG51bWJlcikge1xuICAgICAgICBpZiAoIXRoaXMuaW5HYW1lKSB7XG4gICAgICAgICAgICB0aGlzLmNhbWVyYS5wb3NpdGlvbiA9IGNjLnYyKHRoaXMudGlsZVRvWCg4KSwgdGhpcy5jYW1lcmFCYXNlWSk7XG4gICAgICAgICAgICB0aGlzLmJhY2tncm91bmQueCA9IDA7XG4gICAgICAgICAgICB0aGlzLnVwZGF0ZUxldmVsSGludCgpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgdGhpcy5yZW1haW5UaW1lID0gTWF0aC5tYXgoMCwgdGhpcy5yZW1haW5UaW1lIC0gZHQpO1xuICAgICAgICB0aGlzLnVwZGF0ZVRpbWVyTGFiZWwoKTtcbiAgICAgICAgaWYgKHRoaXMuc2lkZVRpbWVyTGFiZWwpIHtcbiAgICAgICAgICAgIHRoaXMuc2lkZVRpbWVyTGFiZWwuc3RyaW5nID0gJ1RJTUVcXG4nICsgTWF0aC5jZWlsKHRoaXMucmVtYWluVGltZSk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAodGhpcy5yZW1haW5UaW1lIDw9IDApIHtcbiAgICAgICAgICAgIHRoaXMubG9zZUxpZmUoKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IHRhcmdldFggPSBNYXRoLm1pbih0aGlzLmNhbWVyYU1heFgsIHRoaXMucGxheWVyLm5vZGUueCAtIHRoaXMuY2FtZXJhTGVhZFgpO1xuICAgICAgICBpZiAodGFyZ2V0WCA+IHRoaXMuY2FtZXJhLngpIHtcbiAgICAgICAgICAgIHRoaXMuY2FtZXJhLnggPSB0YXJnZXRYO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuY2FtZXJhLnkgPSB0aGlzLmNhbWVyYUJhc2VZO1xuICAgICAgICB0aGlzLmJhY2tncm91bmQueCA9IHRoaXMuY2FtZXJhLnggKiAwLjM1O1xuXG4gICAgICAgIGlmICh0aGlzLnBsYXllci5ub2RlLnkgPD0gLTI1MCkge1xuICAgICAgICAgICAgdGhpcy5sb3NlTGlmZSgpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCF0aGlzLmxldmVsQ2xlYXJlZCAmJiB0aGlzLnBsYXllci5ub2RlLnggPj0gdGhpcy5mbGFnWCkge1xuICAgICAgICAgICAgdGhpcy5vblJlYWNoRmxhZ3BvbGUoKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICh0aGlzLmRlYnVnQ29sbGlkZXIpIHtcbiAgICAgICAgICAgIHRoaXMuZGVidWdDb2xsaWRlci55ID0gMjI7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBnYW1lU3RhcnQoKSB7XG4gICAgICAgIGlmICh0aGlzLnN0YXJ0SWNvbikgeyB0aGlzLnN0YXJ0SWNvbi5hY3RpdmUgPSBmYWxzZTsgfVxuICAgICAgICB0aGlzLmluR2FtZSA9IHRydWU7XG4gICAgICAgIHRoaXMubGV2ZWxDbGVhcmVkID0gZmFsc2U7XG4gICAgICAgIHRoaXMuYnVpbGRXb3JsZDExKCk7XG5cbiAgICAgICAgaWYgKHRoaXMuY29pbnNDb2xsZWN0ZWQgPiB0aGlzLmhpZ2hlc3RTY29yZSkge1xuICAgICAgICAgICAgdGhpcy51cGRhdGVIaWdoZXN0U2NvcmUodGhpcy5jb2luc0NvbGxlY3RlZCk7XG4gICAgICAgIH1cblxuICAgICAgICB0aGlzLmNvaW5zQ29sbGVjdGVkID0gMDtcbiAgICAgICAgdGhpcy51cGRhdGVTY29yZSgpO1xuICAgICAgICB0aGlzLmNvaW5zID0gMDtcbiAgICAgICAgdGhpcy5saXZlcyA9IHRoaXMubWF4TGl2ZXM7XG4gICAgICAgIHRoaXMucmVtYWluVGltZSA9IHRoaXMudG90YWxUaW1lO1xuICAgICAgICB0aGlzLnVwZGF0ZUxpZmVMYWJlbCgpO1xuICAgICAgICB0aGlzLnVwZGF0ZVRpbWVyTGFiZWwoKTtcbiAgICAgICAgdGhpcy51cGRhdGVDb2luTGFiZWwoKTtcblxuICAgICAgICB0aGlzLnBsYXllci5ub2RlLmFjdGl2ZSA9IHRydWU7XG4gICAgICAgIHRoaXMucGxheWVyLnNldFJlYm9yblBvc2l0aW9uKGNjLnYyKHRoaXMudGlsZVRvWCgyKSwgdGhpcy5ncm91bmRUb3BZICsgMSkpO1xuICAgICAgICB0aGlzLnBsYXllci5zZXRIb3Jpem9udGFsQm91bmRzKHRoaXMudGlsZVRvWCgwKSAtIDgsIHRoaXMudGlsZVRvWCh0aGlzLnN0YWdlVGlsZUxlbmd0aCkpO1xuICAgICAgICB0aGlzLnBsYXllci5yZWJvcm4oKTtcblxuICAgICAgICB0aGlzLmNhbWVyYS5wb3NpdGlvbiA9IGNjLnYyKHRoaXMudGlsZVRvWCg4KSwgdGhpcy5jYW1lcmFCYXNlWSk7XG5cbiAgICAgICAgdGhpcy5lbnN1cmVCZ21QbGF5aW5nKCk7XG4gICAgfVxuXG4gICAgZ2FtZVBhdXNlKCkge1xuICAgICAgICB0aGlzLnBhdXNlID0gIXRoaXMucGF1c2U7XG4gICAgICAgIGlmICh0aGlzLnBhdXNlKSB7XG4gICAgICAgICAgICB0aGlzLnBhdXNlSWNvbi5hY3RpdmUgPSB0cnVlO1xuICAgICAgICAgICAgdGhpcy5zY2hlZHVsZU9uY2UoKCkgPT4gY2MuZ2FtZS5wYXVzZSgpLCAwLjEpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGhpcy5wYXVzZUljb24uYWN0aXZlID0gZmFsc2U7XG4gICAgICAgICAgICBjYy5nYW1lLnJlc3VtZSgpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgZ2FtZU92ZXIoKSB7XG4gICAgICAgIGlmICh0aGlzLnN0YXJ0SWNvbikgeyB0aGlzLnN0YXJ0SWNvbi5hY3RpdmUgPSBmYWxzZTsgfVxuICAgICAgICB0aGlzLnBsYXllci5ub2RlLmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICB0aGlzLmluR2FtZSA9IGZhbHNlO1xuICAgICAgICBjYy5hdWRpb0VuZ2luZS5zdG9wTXVzaWMoKTtcbiAgICAgICAgR2FtZU1nci5zYXZlU2NvcmUodGhpcy5wbGF5ZXJOYW1lLCB0aGlzLmNvaW5zQ29sbGVjdGVkKTtcbiAgICAgICAgY2Muc3lzLmxvY2FsU3RvcmFnZS5zZXRJdGVtKCdzbV9sYXN0X3Njb3JlJywgU3RyaW5nKHRoaXMuY29pbnNDb2xsZWN0ZWQpKTtcbiAgICAgICAgdGhpcy5nb1RvUmVzdWx0U2NlbmUodGhpcy5nYW1lT3ZlclNjZW5lTmFtZSwgJ0dBTUUgT1ZFUicpO1xuICAgIH1cblxuICAgIGxvc2VMaWZlKCkge1xuICAgICAgICBpZiAoIXRoaXMuaW5HYW1lKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICB0aGlzLmxpdmVzIC09IDE7XG4gICAgICAgIHRoaXMudXBkYXRlTGlmZUxhYmVsKCk7XG4gICAgICAgIHRoaXMucGxheWVyLnBsYXllckRpZSgpO1xuXG4gICAgICAgIGlmICh0aGlzLmxpdmVzIDw9IDApIHtcbiAgICAgICAgICAgIHRoaXMuZ2FtZU92ZXIoKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIHRoaXMucGxheWVyLnJlYm9ybigpO1xuICAgICAgICB0aGlzLmNhbWVyYS5wb3NpdGlvbiA9IGNjLnYyKHRoaXMudGlsZVRvWCg4KSwgdGhpcy5jYW1lcmFCYXNlWSk7XG4gICAgfVxuXG4gICAgb25FbmVteUtpbGxlZCgpIHtcbiAgICAgICAgdGhpcy5hZGRQb2ludHModGhpcy5FTkVNWV9QT0lOVFMpO1xuICAgIH1cblxuICAgIG9uUXVlc3Rpb25CbG9ja1RyaWdnZXJlZCgpIHtcbiAgICAgICAgdGhpcy5hZGRQb2ludHModGhpcy5RVUVTVElPTl9CTE9DS19QT0lOVFMpO1xuICAgIH1cblxuICAgIG9uTXVzaHJvb21Db2xsZWN0ZWQoKSB7XG4gICAgICAgIHRoaXMuYWRkUG9pbnRzKHRoaXMuTVVTSFJPT01fUE9JTlRTKTtcbiAgICB9XG5cbiAgICBvblN0YXJDb2xsZWN0ZWQoKSB7XG4gICAgICAgIHRoaXMuYWRkUG9pbnRzKHRoaXMuU1RBUl9QT0lOVFMpO1xuICAgIH1cblxuICAgIG9uUGxheWVyRGFtYWdlZCgpIHtcbiAgICAgICAgaWYgKCF0aGlzLmluR2FtZSkge1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMubG9zZUxpZmUoKTtcbiAgICB9XG5cbiAgICBzZXRQbGF5ZXJOYW1lKG5hbWU6IHN0cmluZykge1xuICAgICAgICB0aGlzLnBsYXllck5hbWUgPSAobmFtZSB8fCAnUExBWUVSJykudHJpbSgpIHx8ICdQTEFZRVInO1xuICAgIH1cblxuICAgIHN0YXRpYyByZWFkb25seSBTQ09SRV9LRVkgPSAnc21fc2NvcmVzJztcblxuICAgIHN0YXRpYyBzYXZlU2NvcmUobmFtZTogc3RyaW5nLCBzY29yZTogbnVtYmVyKSB7XG4gICAgICAgIGNvbnN0IHJhdyA9IGNjLnN5cy5sb2NhbFN0b3JhZ2UuZ2V0SXRlbShHYW1lTWdyLlNDT1JFX0tFWSk7XG4gICAgICAgIGNvbnN0IGVudHJpZXM6IHsgbmFtZTogc3RyaW5nOyBzY29yZTogbnVtYmVyIH1bXSA9IHJhdyA/IEpTT04ucGFyc2UocmF3KSA6IFtdO1xuICAgICAgICBlbnRyaWVzLnB1c2goeyBuYW1lOiAobmFtZSB8fCAnUExBWUVSJykudHJpbSgpLCBzY29yZSB9KTtcbiAgICAgICAgZW50cmllcy5zb3J0KChhLCBiKSA9PiBiLnNjb3JlIC0gYS5zY29yZSk7XG4gICAgICAgIGlmIChlbnRyaWVzLmxlbmd0aCA+IDEwKSB7IGVudHJpZXMubGVuZ3RoID0gMTA7IH1cbiAgICAgICAgY2Muc3lzLmxvY2FsU3RvcmFnZS5zZXRJdGVtKEdhbWVNZ3IuU0NPUkVfS0VZLCBKU09OLnN0cmluZ2lmeShlbnRyaWVzKSk7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBhcHBseUxldmVsQ29uZmlnKGxldmVsOiBudW1iZXIpIHtcbiAgICAgICAgdGhpcy5zZWxlY3RlZExldmVsID0gbGV2ZWw7XG4gICAgICAgIGlmIChsZXZlbCA9PT0gMikge1xuICAgICAgICAgICAgdGhpcy50b3RhbFRpbWUgPSA5NTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRoaXMudG90YWxUaW1lID0gMTIwO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMucmVtYWluVGltZSA9IHRoaXMudG90YWxUaW1lO1xuICAgIH1cblxuICAgIHByaXZhdGUgb25LZXlEb3duKGV2ZW50OiBjYy5FdmVudC5FdmVudEtleWJvYXJkKSB7XG4gICAgICAgIHRoaXMuZW5zdXJlQmdtUGxheWluZygpO1xuICAgICAgICBpZiAodGhpcy5pbkdhbWUpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChldmVudC5rZXlDb2RlID09PSBjYy5tYWNyby5LRVlbXCIxXCJdKSB7XG4gICAgICAgICAgICB0aGlzLmFwcGx5TGV2ZWxDb25maWcoMSk7XG4gICAgICAgIH0gZWxzZSBpZiAoZXZlbnQua2V5Q29kZSA9PT0gY2MubWFjcm8uS0VZW1wiMlwiXSkge1xuICAgICAgICAgICAgdGhpcy5hcHBseUxldmVsQ29uZmlnKDIpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBlbnN1cmVIdWQoKSB7XG4gICAgICAgIC8vIEhpZGUgbGVnYWN5IHNjZW5lIHNjb3JlL3RpbWVyIG5vZGVzIHNvIG9ubHkgdGhlIEhVRCBzdHJpcCBpcyB2aXNpYmxlXG4gICAgICAgIGlmICh0aGlzLnNjb3JlTm9kZSkgeyB0aGlzLnNjb3JlTm9kZS5hY3RpdmUgPSBmYWxzZTsgfVxuICAgICAgICBpZiAodGhpcy5oaWdoZXN0U2NvcmVOb2RlKSB7IHRoaXMuaGlnaGVzdFNjb3JlTm9kZS5hY3RpdmUgPSBmYWxzZTsgfVxuICAgICAgICBpZiAodGhpcy50aW1lckxhYmVsKSB7IHRoaXMudGltZXJMYWJlbC5ub2RlLmFjdGl2ZSA9IGZhbHNlOyB9XG5cbiAgICAgICAgaWYgKCF0aGlzLmxpZmVMYWJlbCkge1xuICAgICAgICAgICAgdGhpcy5saWZlTGFiZWwgPSB0aGlzLmNyZWF0ZUh1ZExhYmVsKFwiTGlmZUxhYmVsXCIsIGNjLnYyKC0zOTAsIDIyMCksIDIwKTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoIXRoaXMubGV2ZWxIaW50TGFiZWwpIHtcbiAgICAgICAgICAgIHRoaXMubGV2ZWxIaW50TGFiZWwgPSB0aGlzLmNyZWF0ZUh1ZExhYmVsKFwiTGV2ZWxIaW50XCIsIGNjLnYyKDAsIC0yMDApLCAxNik7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBSZW1vdmUgc3RhbGUgSFVEIHN0cmlwIGFuZCBoZWFydHMgcm93IGZyb20gcHJldmlvdXMgZ2FtZSBzZXNzaW9uXG4gICAgICAgIGNvbnN0IHN0YWxlID0gdGhpcy5ub2RlLmdldENoaWxkQnlOYW1lKFwiSFVEU3RyaXBcIik7XG4gICAgICAgIGlmIChzdGFsZSkgeyBzdGFsZS5kZXN0cm95KCk7IH1cbiAgICAgICAgY29uc3Qgc3RhbGVIZWFydHMgPSB0aGlzLm5vZGUuZ2V0Q2hpbGRCeU5hbWUoXCJIZWFydHNSb3dcIik7XG4gICAgICAgIGlmIChzdGFsZUhlYXJ0cykgeyBzdGFsZUhlYXJ0cy5kZXN0cm95KCk7IH1cblxuICAgICAgICBjb25zdCBzdHJpcCA9IG5ldyBjYy5Ob2RlKFwiSFVEU3RyaXBcIik7XG4gICAgICAgIHN0cmlwLnBhcmVudCA9IHRoaXMubm9kZTtcbiAgICAgICAgdGhpcy5idWlsZEh1ZFN0cmlwKHN0cmlwKTtcblxuICAgICAgICAvLyBIZWFydHMgcm93IOKAkyBvdXRzaWRlIHRoZSBzdHJpcCBzbyBiaXRtYXAgZm9udCBpcyBOT1QgYXBwbGllZCB0byBpdFxuICAgICAgICBjb25zdCBoZWFydHNOb2RlID0gbmV3IGNjLk5vZGUoXCJIZWFydHNSb3dcIik7XG4gICAgICAgIGhlYXJ0c05vZGUucGFyZW50ID0gdGhpcy5ub2RlO1xuICAgICAgICBoZWFydHNOb2RlLnBvc2l0aW9uID0gY2MudjIoLTM4NSwgMjUyKTtcbiAgICAgICAgaGVhcnRzTm9kZS5jb2xvciA9IG5ldyBjYy5Db2xvcigyNTUsIDgwLCA4MCwgMjU1KTtcbiAgICAgICAgY29uc3QgaGVhcnRzTGJsID0gaGVhcnRzTm9kZS5hZGRDb21wb25lbnQoY2MuTGFiZWwpO1xuICAgICAgICBoZWFydHNMYmwuc3RyaW5nID0gJ1xcdTI2NjUgXFx1MjY2NSBcXHUyNjY1JztcbiAgICAgICAgaGVhcnRzTGJsLmZvbnRTaXplID0gMTg7XG4gICAgICAgIGhlYXJ0c0xibC5saW5lSGVpZ2h0ID0gMjA7XG4gICAgICAgIGhlYXJ0c0xibC5ob3Jpem9udGFsQWxpZ24gPSBjYy5MYWJlbC5Ib3Jpem9udGFsQWxpZ24uTEVGVDtcbiAgICAgICAgdGhpcy5odWRIZWFydHNMYWJlbCA9IGhlYXJ0c0xibDtcblxuICAgICAgICBjYy5sb2FkZXIubG9hZFJlcygnd2hpdGVfZm9udCcsIGNjLkJpdG1hcEZvbnQsIChlcnI6IEVycm9yLCBmb250OiBjYy5CaXRtYXBGb250KSA9PiB7XG4gICAgICAgICAgICBpZiAoZXJyIHx8ICFmb250KSB7IGNjLndhcm4oJ1tIVURdIHdoaXRlX2ZvbnQgbm90IGxvYWRlZDonLCBlcnIpOyByZXR1cm47IH1cbiAgICAgICAgICAgIGNvbnN0IGxhYmVscyA9IHN0cmlwLmdldENvbXBvbmVudHNJbkNoaWxkcmVuKGNjLkxhYmVsKTtcbiAgICAgICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgbGFiZWxzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgICAgICAgbGFiZWxzW2ldLmZvbnQgPSBmb250O1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcblxuICAgICAgICAvLyAtLS0gU2lkZS1wYW5lbCBIVUQ6IHdpcmVkIHZpYSBAcHJvcGVydHkgaW4gdGhlIGVkaXRvciAtLS1cbiAgICAgICAgLy8gc2lkZVNjb3JlTGFiZWwgYW5kIHNpZGVMaXZlc0xhYmVsIGFyZSBhc3NpZ25lZCBpbiBDb2NvcyBDcmVhdG9yIGluc3BlY3RvclxuICAgICAgICBpZiAodGhpcy5zaWRlU2NvcmVMYWJlbCkgeyB0aGlzLnNpZGVTY29yZUxhYmVsLnN0cmluZyA9ICdTQ09SRVxcbjAwMDAwMCc7IH1cbiAgICAgICAgaWYgKHRoaXMuc2lkZUxpdmVzTGFiZWwpIHsgdGhpcy5zaWRlTGl2ZXNMYWJlbC5zdHJpbmcgPSAnTElWRVNcXG5cXHUyNjY1IFxcdTI2NjUgXFx1MjY2NSc7IH1cbiAgICB9XG5cbiAgICAvKiogQnVpbGRzIHRoZSB0b3AgTWFyaW8tc3R5bGUgSFVEIHN0cmlwIChNQVJJTy9zY29yZSwgY29pbsOXY291bnQsIFdPUkxELCBUSU1FKS4gKi9cbiAgICBwcml2YXRlIGJ1aWxkSHVkU3RyaXAoc3RyaXA6IGNjLk5vZGUpIHtcbiAgICAgICAgY29uc3QgU0NBTEUgPSAyO1xuICAgICAgICBjb25zdCBUT1AgPSAzMDA7XG4gICAgICAgIGNvbnN0IFZBTF9ZID0gVE9QIC0gMjQ7XG5cbiAgICAgICAgLy8gLS0tIE1BUklPICsgc2NvcmUgKGxlZnQpIC0tLVxuICAgICAgICB0aGlzLmh1ZE1ha2VMYWJlbChzdHJpcCwgJ01BUklPJywgY2MudjIoLTM2NSwgVE9QKSwgU0NBTEUpO1xuICAgICAgICBjb25zdCBzY29yZU5vZGUgPSB0aGlzLmh1ZE1ha2VMYWJlbChzdHJpcCwgJzAwMDAwMCcsIGNjLnYyKC0zNjUsIFZBTF9ZKSwgU0NBTEUpO1xuICAgICAgICB0aGlzLmh1ZFNjb3JlTGFiZWwgPSBzY29yZU5vZGUuZ2V0Q29tcG9uZW50KGNjLkxhYmVsKTtcblxuICAgICAgICAvLyAtLS0gQ29pbiBpY29uIC0tLVxuICAgICAgICBjb25zdCBjb2luSWNvbk5vZGUgPSBuZXcgY2MuTm9kZSgnQ29pbkljb24nKTtcbiAgICAgICAgY29pbkljb25Ob2RlLnBhcmVudCA9IHN0cmlwO1xuICAgICAgICBjb2luSWNvbk5vZGUucG9zaXRpb24gPSBjYy52MigtMTQ4LCBUT1AgLSAxMik7XG4gICAgICAgIGNvaW5JY29uTm9kZS5zY2FsZSA9IFNDQUxFO1xuICAgICAgICBjYy5sb2FkZXIubG9hZFJlcygnaXRlbXMnLCBjYy5TcHJpdGVBdGxhcywgKGVycjogRXJyb3IsIGF0bGFzOiBjYy5TcHJpdGVBdGxhcykgPT4ge1xuICAgICAgICAgICAgaWYgKGVyciB8fCAhYXRsYXMpIHsgcmV0dXJuOyB9XG4gICAgICAgICAgICBjb25zdCBzcCA9IGNvaW5JY29uTm9kZS5hZGRDb21wb25lbnQoY2MuU3ByaXRlKTtcbiAgICAgICAgICAgIHNwLnNpemVNb2RlID0gY2MuU3ByaXRlLlNpemVNb2RlLlJBVztcbiAgICAgICAgICAgIGNvbnN0IGZyYW1lID0gYXRsYXMuZ2V0U3ByaXRlRnJhbWUoJ2l0ZW1zXzEnKTtcbiAgICAgICAgICAgIGlmIChmcmFtZSkgeyBzcC5zcHJpdGVGcmFtZSA9IGZyYW1lOyB9XG4gICAgICAgIH0pO1xuXG4gICAgICAgIC8vIC0tLSBDb2luIGNvdW50IChYICsgMi1kaWdpdCBudW1iZXIpIC0tLVxuICAgICAgICBjb25zdCBjb2luTm9kZSA9IHRoaXMuaHVkTWFrZUxhYmVsKHN0cmlwLCAnWDAwJywgY2MudjIoLTExOCwgVE9QIC0gMTIpLCBTQ0FMRSk7XG4gICAgICAgIHRoaXMuaHVkQ29pbkxhYmVsID0gY29pbk5vZGUuZ2V0Q29tcG9uZW50KGNjLkxhYmVsKTtcblxuICAgICAgICAvLyAtLS0gV09STEQgKyB3b3JsZCBJRCAoY2VudGVyKSAtLS1cbiAgICAgICAgdGhpcy5odWRNYWtlTGFiZWwoc3RyaXAsICdXT1JMRCcsIGNjLnYyKDM1LCBUT1ApLCBTQ0FMRSk7XG4gICAgICAgIC8vIFwiMS0xXCIgdXNlcyBhIHBsYWluIHdoaXRlIHN5c3RlbSBsYWJlbCBzaW5jZSBiaXRtYXAgZm9udCBsYWNrcyB0aGUgZGFzaFxuICAgICAgICBjb25zdCB3b3JsZFZhbE5vZGUgPSBuZXcgY2MuTm9kZSgnV29ybGRWYWwnKTtcbiAgICAgICAgd29ybGRWYWxOb2RlLnBhcmVudCA9IHN0cmlwO1xuICAgICAgICB3b3JsZFZhbE5vZGUucG9zaXRpb24gPSBjYy52Mig2MCwgVkFMX1kpO1xuICAgICAgICB3b3JsZFZhbE5vZGUuY29sb3IgPSBjYy5Db2xvci5XSElURTtcbiAgICAgICAgY29uc3Qgd29ybGRMYmwgPSB3b3JsZFZhbE5vZGUuYWRkQ29tcG9uZW50KGNjLkxhYmVsKTtcbiAgICAgICAgd29ybGRMYmwuc3RyaW5nID0gJzEtMSc7XG4gICAgICAgIHdvcmxkTGJsLmZvbnRTaXplID0gMTY7XG4gICAgICAgIHdvcmxkTGJsLmxpbmVIZWlnaHQgPSAxODtcblxuICAgICAgICAvLyAtLS0gVElNRSArIGNvdW50ZG93biAocmlnaHQsIHB1c2hlZCB0byB0aGUgZmFyLXJpZ2h0IHNlY3Rpb24pIC0tLVxuICAgICAgICB0aGlzLmh1ZE1ha2VMYWJlbChzdHJpcCwgJ1RJTUUnLCBjYy52MigzMDAsIFRPUCksIFNDQUxFKTtcbiAgICAgICAgY29uc3QgdGltZU5vZGUgPSB0aGlzLmh1ZE1ha2VMYWJlbChzdHJpcCwgJzQwMCcsIGNjLnYyKDMxNiwgVkFMX1kpLCBTQ0FMRSk7XG4gICAgICAgIHRoaXMuaHVkVGltZUxhYmVsID0gdGltZU5vZGUuZ2V0Q29tcG9uZW50KGNjLkxhYmVsKTtcbiAgICB9XG5cbiAgICBwcml2YXRlIGh1ZE1ha2VMYWJlbChwYXJlbnQ6IGNjLk5vZGUsIHRleHQ6IHN0cmluZywgcG9zOiBjYy5WZWMyLCBzY2FsZTogbnVtYmVyKTogY2MuTm9kZSB7XG4gICAgICAgIGNvbnN0IG5vZGUgPSBuZXcgY2MuTm9kZSgpO1xuICAgICAgICBub2RlLnBhcmVudCA9IHBhcmVudDtcbiAgICAgICAgbm9kZS5wb3NpdGlvbiA9IHBvcztcbiAgICAgICAgbm9kZS5zY2FsZSA9IHNjYWxlO1xuICAgICAgICBub2RlLmNvbG9yID0gY2MuQ29sb3IuV0hJVEU7XG4gICAgICAgIGNvbnN0IGxibCA9IG5vZGUuYWRkQ29tcG9uZW50KGNjLkxhYmVsKTtcbiAgICAgICAgbGJsLnN0cmluZyA9IHRleHQ7XG4gICAgICAgIGxibC5ob3Jpem9udGFsQWxpZ24gPSBjYy5MYWJlbC5Ib3Jpem9udGFsQWxpZ24uTEVGVDtcbiAgICAgICAgcmV0dXJuIG5vZGU7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBjcmVhdGVIdWRMYWJlbChuYW1lOiBzdHJpbmcsIHBvczogY2MuVmVjMiwgZm9udFNpemU6IG51bWJlcik6IGNjLkxhYmVsIHtcbiAgICAgICAgY29uc3Qgbm9kZSA9IG5ldyBjYy5Ob2RlKG5hbWUpO1xuICAgICAgICBub2RlLnBhcmVudCA9IHRoaXMubm9kZTtcbiAgICAgICAgbm9kZS5wb3NpdGlvbiA9IHBvcztcbiAgICAgICAgY29uc3QgbGFiZWwgPSBub2RlLmFkZENvbXBvbmVudChjYy5MYWJlbCk7XG4gICAgICAgIGxhYmVsLmZvbnRTaXplID0gZm9udFNpemU7XG4gICAgICAgIGxhYmVsLmxpbmVIZWlnaHQgPSBmb250U2l6ZSArIDY7XG4gICAgICAgIHJldHVybiBsYWJlbDtcbiAgICB9XG5cbiAgICBvbkNvaW5Db2xsZWN0ZWQoKSB7XG4gICAgICAgIHRoaXMuY29pbnMgKz0gMTtcbiAgICAgICAgdGhpcy5hZGRQb2ludHModGhpcy5DT0lOX1BPSU5UUyk7XG4gICAgICAgIHRoaXMudXBkYXRlU2NvcmUoKTtcbiAgICAgICAgdGhpcy51cGRhdGVDb2luTGFiZWwoKTtcbiAgICB9XG5cbiAgICBwcml2YXRlIGFkZFBvaW50cyhwb2ludHM6IG51bWJlcikge1xuICAgICAgICB0aGlzLmNvaW5zQ29sbGVjdGVkICs9IHBvaW50cztcbiAgICAgICAgdGhpcy51cGRhdGVTY29yZSgpO1xuICAgIH1cblxuICAgIHByaXZhdGUgdXBkYXRlTGlmZUxhYmVsKCkge1xuICAgICAgICBpZiAodGhpcy5saWZlTGFiZWwpIHtcbiAgICAgICAgICAgIHRoaXMubGlmZUxhYmVsLnN0cmluZyA9IGBMSUZFOiAke3RoaXMubGl2ZXN9YDtcbiAgICAgICAgfVxuICAgICAgICBpZiAodGhpcy5odWRIZWFydHNMYWJlbCkge1xuICAgICAgICAgICAgbGV0IHMgPSAnJztcbiAgICAgICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5tYXhMaXZlczsgaSsrKSB7XG4gICAgICAgICAgICAgICAgaWYgKGkgPiAwKSB7IHMgKz0gJyAnOyB9XG4gICAgICAgICAgICAgICAgcyArPSBpIDwgdGhpcy5saXZlcyA/ICdcXHUyNjY1JyA6ICdcXHUyNjYxJztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHRoaXMuaHVkSGVhcnRzTGFiZWwuc3RyaW5nID0gcztcbiAgICAgICAgfVxuICAgICAgICBpZiAodGhpcy5zaWRlTGl2ZXNMYWJlbCkge1xuICAgICAgICAgICAgbGV0IGhlYXJ0cyA9ICcnO1xuICAgICAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLm1heExpdmVzOyBpKyspIHtcbiAgICAgICAgICAgICAgICBpZiAoaSA+IDApIHsgaGVhcnRzICs9ICcgJzsgfVxuICAgICAgICAgICAgICAgIGhlYXJ0cyArPSBpIDwgdGhpcy5saXZlcyA/ICdcXHUyNjY1JyA6ICdcXHUyNjYxJztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHRoaXMuc2lkZUxpdmVzTGFiZWwuc3RyaW5nID0gYExJVkVTXFxuJHt0aGlzLmxpdmVzfSAke2hlYXJ0c31gO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgcHJpdmF0ZSB1cGRhdGVDb2luTGFiZWwoKSB7XG4gICAgICAgIGlmICh0aGlzLmh1ZENvaW5MYWJlbCkge1xuICAgICAgICAgICAgY29uc3QgbiA9IHRoaXMuY29pbnMgPCAxMDAgPyB0aGlzLmNvaW5zIDogOTk7XG4gICAgICAgICAgICB0aGlzLmh1ZENvaW5MYWJlbC5zdHJpbmcgPSAnWCcgKyAobiA8IDEwID8gJzAnICsgbiA6ICcnICsgbik7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwcml2YXRlIHVwZGF0ZVRpbWVyTGFiZWwoKSB7XG4gICAgICAgIGlmICh0aGlzLnRpbWVyTGFiZWwpIHtcbiAgICAgICAgICAgIHRoaXMudGltZXJMYWJlbC5zdHJpbmcgPSBgVElNRTogJHtNYXRoLmNlaWwodGhpcy5yZW1haW5UaW1lKX1gO1xuICAgICAgICB9XG4gICAgICAgIGlmICh0aGlzLmh1ZFRpbWVMYWJlbCkge1xuICAgICAgICAgICAgdGhpcy5odWRUaW1lTGFiZWwuc3RyaW5nID0gTWF0aC5jZWlsKHRoaXMucmVtYWluVGltZSkudG9TdHJpbmcoKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHByaXZhdGUgdXBkYXRlTGV2ZWxIaW50KCkge1xuICAgICAgICBpZiAoIXRoaXMubGV2ZWxIaW50TGFiZWwpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICh0aGlzLmxldmVsQ2xlYXJlZCkge1xuICAgICAgICAgICAgdGhpcy5sZXZlbEhpbnRMYWJlbC5zdHJpbmcgPSBcIldPUkxEIDEtMSBDTEVBUlwiO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgdGhpcy5sZXZlbEhpbnRMYWJlbC5zdHJpbmcgPSBgV29ybGQgMS0xIChwcmVzcyAxLzIpLCBjbGljayBzdGFydCB0byBwbGF5YDtcbiAgICB9XG5cbiAgICBwcml2YXRlIHVwZGF0ZUhpZ2hlc3RTY29yZShzY29yZTogbnVtYmVyKSB7XG4gICAgICAgIHRoaXMuaGlnaGVzdFNjb3JlID0gc2NvcmU7XG4gICAgICAgIGlmICghdGhpcy5oaWdoZXN0U2NvcmVOb2RlKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBsYWJlbCA9IHRoaXMuaGlnaGVzdFNjb3JlTm9kZS5nZXRDb21wb25lbnQoY2MuTGFiZWwpO1xuICAgICAgICBpZiAobGFiZWwpIHtcbiAgICAgICAgICAgIGxhYmVsLnN0cmluZyA9IChBcnJheSg0KS5qb2luKFwiMFwiKSArIHRoaXMuaGlnaGVzdFNjb3JlLnRvU3RyaW5nKCkpLnNsaWNlKC00KTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHByaXZhdGUgdXBkYXRlU2NvcmUoKSB7XG4gICAgICAgIC8vIFNjb3JlIGlzIGp1c3QgY29pbnMgY29sbGVjdGVkXG4gICAgICAgIGNvbnN0IHBhZGRlZCA9ICgnMDAwMDAwJyArIHRoaXMuY29pbnNDb2xsZWN0ZWQpLnNsaWNlKC02KTtcbiAgICAgICAgaWYgKHRoaXMuc2NvcmVOb2RlKSB7XG4gICAgICAgICAgICB0aGlzLnNjb3JlTm9kZS5nZXRDb21wb25lbnQoY2MuTGFiZWwpLnN0cmluZyA9IHBhZGRlZC5zbGljZSgtNCk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHRoaXMuaHVkU2NvcmVMYWJlbCkge1xuICAgICAgICAgICAgdGhpcy5odWRTY29yZUxhYmVsLnN0cmluZyA9IHBhZGRlZDtcbiAgICAgICAgfVxuICAgICAgICBpZiAodGhpcy5zaWRlU2NvcmVMYWJlbCkge1xuICAgICAgICAgICAgdGhpcy5zaWRlU2NvcmVMYWJlbC5zdHJpbmcgPSAnU0NPUkVcXG4nICsgcGFkZGVkO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgcHJpdmF0ZSB0aWxlVG9YKHRpbGVJbmRleDogbnVtYmVyKTogbnVtYmVyIHtcbiAgICAgICAgcmV0dXJuIHRoaXMuc3RhZ2VTdGFydFggKyB0aWxlSW5kZXggKiB0aGlzLnRpbGVTaXplO1xuICAgIH1cblxuICAgIHByaXZhdGUgYnVpbGRXb3JsZDExKCkge1xuICAgICAgICB0aGlzLnBsYXRmb3Jtcy5yZW1vdmVBbGxDaGlsZHJlbigpO1xuICAgICAgICB0aGlzLmRpc2FibGVMZWdhY3lHZW9tZXRyeSgpO1xuXG4gICAgICAgIGNvbnN0IGdyb3VuZFNlZ21lbnRzID0gW1xuICAgICAgICAgICAgWzAsIDgyXSxcbiAgICAgICAgICAgIFs4NSwgMTMyXSxcbiAgICAgICAgICAgIFsxMzYsIDE2Ml0sXG4gICAgICAgIF07XG5cbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBncm91bmRTZWdtZW50cy5sZW5ndGg7IGkrKykge1xuICAgICAgICAgICAgdGhpcy5zcGF3bkdyb3VuZFNlZ21lbnQoZ3JvdW5kU2VnbWVudHNbaV1bMF0sIGdyb3VuZFNlZ21lbnRzW2ldWzFdKTtcbiAgICAgICAgfVxuXG4gICAgICAgIHRoaXMuc3Bhd25Ccmlja0Jsb2NrKHRoaXMudGlsZVRvWCgxNiksIHRoaXMuZ3JvdW5kVG9wWSArIDUyKTtcbiAgICAgICAgdGhpcy5zcGF3bkJyaWNrQmxvY2sodGhpcy50aWxlVG9YKDE4KSwgdGhpcy5ncm91bmRUb3BZICsgNTIpO1xuICAgICAgICB0aGlzLnNwYXduQnJpY2tCbG9jayh0aGlzLnRpbGVUb1goMjApLCB0aGlzLmdyb3VuZFRvcFkgKyA1Mik7XG5cbiAgICAgICAgdGhpcy5zcGF3blBpcGUoMzgsIDIpO1xuICAgICAgICB0aGlzLnNwYXduUGlwZSg0NiwgMyk7XG4gICAgICAgIHRoaXMuc3Bhd25QaXBlKDU2LCA0KTtcbiAgICAgICAgdGhpcy5zcGF3blBpcGUoNjYsIDQpO1xuXG4gICAgICAgIC8vIC0tLSBGbG9hdGluZyBwbGF0Zm9ybXMgJiBibG9jayByb3dzIG1pZC1zdGFnZSAtLS1cbiAgICAgICAgdGhpcy5zcGF3bkJsb2NrUGxhdGZvcm0odGhpcy50aWxlVG9YKDc4KSwgdGhpcy5ncm91bmRUb3BZICsgMjgsIDMpO1xuICAgICAgICB0aGlzLnNwYXduQnJpY2tCbG9jayh0aGlzLnRpbGVUb1goNzcpLCB0aGlzLmdyb3VuZFRvcFkgKyA4MCk7XG4gICAgICAgIHRoaXMuc3Bhd25Ccmlja0Jsb2NrKHRoaXMudGlsZVRvWCg3OSksIHRoaXMuZ3JvdW5kVG9wWSArIDgwKTtcblxuICAgICAgICB0aGlzLnNwYXduQmxvY2tQbGF0Zm9ybSh0aGlzLnRpbGVUb1goOTIpLCB0aGlzLmdyb3VuZFRvcFkgKyAzNiwgMik7XG4gICAgICAgIHRoaXMuc3Bhd25CbG9ja1BsYXRmb3JtKHRoaXMudGlsZVRvWCgxMDEpLCB0aGlzLmdyb3VuZFRvcFkgKyA5NiwgMik7XG4gICAgICAgIHRoaXMuc3Bhd25CbG9ja1BsYXRmb3JtKHRoaXMudGlsZVRvWCgxMTEpLCB0aGlzLmdyb3VuZFRvcFkgKyA1MiwgMyk7XG4gICAgICAgIHRoaXMuc3Bhd25Ccmlja0Jsb2NrKHRoaXMudGlsZVRvWCgxMDYpLCB0aGlzLmdyb3VuZFRvcFkgKyA5Mik7XG5cbiAgICAgICAgdGhpcy5zcGF3bkJsb2NrUGxhdGZvcm0odGhpcy50aWxlVG9YKDEyNCksIHRoaXMuZ3JvdW5kVG9wWSArIDM2LCA0KTtcbiAgICAgICAgdGhpcy5zcGF3bkJsb2NrUGxhdGZvcm0odGhpcy50aWxlVG9YKDEzNiksIHRoaXMuZ3JvdW5kVG9wWSArIDkyLCAzKTtcbiAgICAgICAgdGhpcy5zcGF3bkJsb2NrUGxhdGZvcm0odGhpcy50aWxlVG9YKDE0NSksIHRoaXMuZ3JvdW5kVG9wWSArIDQ4LCAyKTtcbiAgICAgICAgdGhpcy5zcGF3bkJyaWNrQmxvY2sodGhpcy50aWxlVG9YKDEyMiksIHRoaXMuZ3JvdW5kVG9wWSArIDg0KTtcbiAgICAgICAgdGhpcy5zcGF3bkJyaWNrQmxvY2sodGhpcy50aWxlVG9YKDEyNCksIHRoaXMuZ3JvdW5kVG9wWSArIDg0KTtcblxuICAgICAgICB0aGlzLnJlc2V0V29ybGRPYmplY3RzKCk7XG5cbiAgICAgICAgZm9yIChsZXQgc3RlcCA9IDA7IHN0ZXAgPCA1OyBzdGVwKyspIHtcbiAgICAgICAgICAgIGNvbnN0IHR4ID0gMTQ4ICsgc3RlcDtcbiAgICAgICAgICAgIGZvciAobGV0IGggPSAwOyBoIDw9IHN0ZXA7IGgrKykge1xuICAgICAgICAgICAgICAgIHRoaXMuc3Bhd25Ccmlja0Jsb2NrKHRoaXMudGlsZVRvWCh0eCksIHRoaXMuZ3JvdW5kVG9wWSArIDggKyBoICogdGhpcy50aWxlU2l6ZSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICB0aGlzLnNwYXduRmxhZ3BvbGUoMTU4KTtcblxuICAgICAgICAvLyBDb2luczogcm93IGFib3ZlIGdyb3VuZCBuZWFyIHN0YXJ0XG4gICAgICAgIGZvciAobGV0IHQgPSAxOyB0IDw9IDExOyB0KyspIHtcbiAgICAgICAgICAgIHRoaXMuc3Bhd25Db2luKHRoaXMudGlsZVRvWCh0KSwgdGhpcy5ncm91bmRUb3BZICsgMjgpO1xuICAgICAgICB9XG4gICAgICAgIC8vIENvaW5zOiBhYm92ZSBmaXJzdCBibG9jayByb3dcbiAgICAgICAgZm9yIChsZXQgdCA9IDE2OyB0IDw9IDIwOyB0KyspIHtcbiAgICAgICAgICAgIHRoaXMuc3Bhd25Db2luKHRoaXMudGlsZVRvWCh0KSwgdGhpcy5ncm91bmRUb3BZICsgODQpO1xuICAgICAgICB9XG4gICAgICAgIC8vIENvaW5zOiBvbiBtaWQtc3RhZ2UgZmxvYXRpbmcgcGxhdGZvcm1cbiAgICAgICAgZm9yIChsZXQgdCA9IDc2OyB0IDw9IDc4OyB0KyspIHtcbiAgICAgICAgICAgIHRoaXMuc3Bhd25Db2luKHRoaXMudGlsZVRvWCh0KSwgdGhpcy5ncm91bmRUb3BZICsgNTYpO1xuICAgICAgICB9XG4gICAgICAgIC8vIENvaW5zOiBzbWFsbCBjbHVzdGVyIGFmdGVyIGZpcnN0IHBpcGUgc2VjdGlvblxuICAgICAgICBmb3IgKGxldCB0ID0gMTEyOyB0IDw9IDExODsgdCsrKSB7XG4gICAgICAgICAgICB0aGlzLnNwYXduQ29pbih0aGlzLnRpbGVUb1godCksIHRoaXMuZ3JvdW5kVG9wWSArIDI4KTtcbiAgICAgICAgfVxuICAgICAgICAvLyBDb2luczogb24gc2Vjb25kIG1pZC1zdGFnZSBwbGF0Zm9ybVxuICAgICAgICBmb3IgKGxldCB0ID0gMTI0OyB0IDw9IDEyNzsgdCsrKSB7XG4gICAgICAgICAgICB0aGlzLnNwYXduQ29pbih0aGlzLnRpbGVUb1godCksIHRoaXMuZ3JvdW5kVG9wWSArIDY0KTtcbiAgICAgICAgfVxuICAgICAgICAvLyBDb2luczogdGhpcmQgcGxhdGZvcm0gcm93XG4gICAgICAgIGZvciAobGV0IHQgPSAxMzY7IHQgPD0gMTM4OyB0KyspIHtcbiAgICAgICAgICAgIHRoaXMuc3Bhd25Db2luKHRoaXMudGlsZVRvWCh0KSwgdGhpcy5ncm91bmRUb3BZICsgMTIwKTtcbiAgICAgICAgfVxuICAgICAgICAvLyBDb2luczogb24gdGhlIGZpbmFsIHB5cmFtaWRcbiAgICAgICAgZm9yIChsZXQgc3RlcCA9IDA7IHN0ZXAgPCA1OyBzdGVwKyspIHtcbiAgICAgICAgICAgIGNvbnN0IHR4ID0gMTQ4ICsgc3RlcDtcbiAgICAgICAgICAgIGNvbnN0IGNvaW5ZID0gdGhpcy5ncm91bmRUb3BZICsgMjggKyBzdGVwICogdGhpcy50aWxlU2l6ZTtcbiAgICAgICAgICAgIHRoaXMuc3Bhd25Db2luKHRoaXMudGlsZVRvWCh0eCksIGNvaW5ZKTtcbiAgICAgICAgfVxuXG4gICAgICAgIHRoaXMuZmxhZ1ggPSB0aGlzLnRpbGVUb1goMTU4KTtcbiAgICAgICAgdGhpcy5jYW1lcmFNYXhYID0gdGhpcy50aWxlVG9YKHRoaXMuc3RhZ2VUaWxlTGVuZ3RoIC0gOSk7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBkaXNhYmxlTGVnYWN5R2VvbWV0cnkoKSB7XG4gICAgICAgIGNvbnN0IGZsb29yID0gY2MuZmluZChcIkNhbnZhcy9HYW1lL2Zsb29yXCIpO1xuICAgICAgICBpZiAoZmxvb3IpIHtcbiAgICAgICAgICAgIGZsb29yLmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICAgICAgY29uc3QgZmxvb3JDb2wgPSBmbG9vci5nZXRDb21wb25lbnQoY2MuUGh5c2ljc0JveENvbGxpZGVyKTtcbiAgICAgICAgICAgIGlmIChmbG9vckNvbCkge1xuICAgICAgICAgICAgICAgIGZsb29yQ29sLmVuYWJsZWQgPSBmYWxzZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IHdhbGxOb2RlID0gY2MuZmluZChcIkNhbnZhcy9HYW1lL3dhbGxcIik7XG4gICAgICAgIGlmICh3YWxsTm9kZSkge1xuICAgICAgICAgICAgY29uc3Qgd2FsbENvbHMgPSB3YWxsTm9kZS5nZXRDb21wb25lbnRzKGNjLlBoeXNpY3NCb3hDb2xsaWRlcik7XG4gICAgICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHdhbGxDb2xzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgICAgICAgd2FsbENvbHNbaV0uZW5hYmxlZCA9IGZhbHNlO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBzcGF3bkdyb3VuZFNlZ21lbnQoc3RhcnRUaWxlOiBudW1iZXIsIGVuZFRpbGU6IG51bWJlcikge1xuICAgICAgICBjb25zdCB0aWxlQ291bnQgPSBlbmRUaWxlIC0gc3RhcnRUaWxlICsgMTtcbiAgICAgICAgY29uc3Qgd2lkdGggPSB0aWxlQ291bnQgKiB0aGlzLnRpbGVTaXplO1xuICAgICAgICBjb25zdCBjZW50ZXJYID0gdGhpcy50aWxlVG9YKHN0YXJ0VGlsZSkgKyB3aWR0aCAvIDIgLSB0aGlzLnRpbGVTaXplIC8gMjtcbiAgICAgICAgY29uc3QgY2VudGVyWSA9IHRoaXMuZ3JvdW5kVG9wWSAtIHRoaXMudGlsZVNpemUgLyAyO1xuXG4gICAgICAgIGNvbnN0IG5vZGUgPSBuZXcgY2MuTm9kZShcIkdyb3VuZFNlZ21lbnRcIik7XG4gICAgICAgIG5vZGUucGFyZW50ID0gdGhpcy5wbGF0Zm9ybXM7XG4gICAgICAgIG5vZGUucG9zaXRpb24gPSBjYy52MihjZW50ZXJYLCBjZW50ZXJZKTtcblxuICAgICAgICBjb25zdCByYiA9IG5vZGUuYWRkQ29tcG9uZW50KGNjLlJpZ2lkQm9keSk7XG4gICAgICAgIHJiLnR5cGUgPSBjYy5SaWdpZEJvZHlUeXBlLlN0YXRpYztcblxuICAgICAgICBjb25zdCBjb2xsaWRlciA9IG5vZGUuYWRkQ29tcG9uZW50KGNjLlBoeXNpY3NCb3hDb2xsaWRlcik7XG4gICAgICAgIGNvbGxpZGVyLnNpemUgPSBjYy5zaXplKHdpZHRoLCB0aGlzLnRpbGVTaXplKTtcbiAgICAgICAgY29sbGlkZXIuYXBwbHkoKTtcblxuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRpbGVDb3VudDsgaSsrKSB7XG4gICAgICAgICAgICB0aGlzLmRyYXdUaWxlKG5vZGUsIChpIC0gKHRpbGVDb3VudCAtIDEpIC8gMikgKiB0aGlzLnRpbGVTaXplLCAwLCBuZXcgY2MuQ29sb3IoMjE4LCAxNjAsIDk0LCAyNTUpLCBuZXcgY2MuQ29sb3IoMTIwLCA3MiwgMjgsIDI1NSkpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBzcGF3blBpcGUodGlsZVg6IG51bWJlciwgaGVpZ2h0VGlsZXM6IG51bWJlcikge1xuICAgICAgICBjb25zdCB3aWR0aFRpbGVzID0gMjtcbiAgICAgICAgY29uc3Qgd2lkdGggPSB3aWR0aFRpbGVzICogdGhpcy50aWxlU2l6ZTtcbiAgICAgICAgY29uc3QgaGVpZ2h0ID0gaGVpZ2h0VGlsZXMgKiB0aGlzLnRpbGVTaXplO1xuICAgICAgICBjb25zdCBjZW50ZXJYID0gdGhpcy50aWxlVG9YKHRpbGVYKSArIHdpZHRoIC8gMiAtIHRoaXMudGlsZVNpemUgLyAyO1xuICAgICAgICBjb25zdCBjZW50ZXJZID0gdGhpcy5ncm91bmRUb3BZICsgaGVpZ2h0IC8gMjtcblxuICAgICAgICBjb25zdCBwaXBlID0gbmV3IGNjLk5vZGUoXCJQaXBlXCIpO1xuICAgICAgICBwaXBlLnBhcmVudCA9IHRoaXMucGxhdGZvcm1zO1xuICAgICAgICBwaXBlLnBvc2l0aW9uID0gY2MudjIoY2VudGVyWCwgY2VudGVyWSk7XG5cbiAgICAgICAgY29uc3QgcmIgPSBwaXBlLmFkZENvbXBvbmVudChjYy5SaWdpZEJvZHkpO1xuICAgICAgICByYi50eXBlID0gY2MuUmlnaWRCb2R5VHlwZS5TdGF0aWM7XG5cbiAgICAgICAgY29uc3QgY29sbGlkZXIgPSBwaXBlLmFkZENvbXBvbmVudChjYy5QaHlzaWNzQm94Q29sbGlkZXIpO1xuICAgICAgICBjb2xsaWRlci5zaXplID0gY2Muc2l6ZSh3aWR0aCwgaGVpZ2h0KTtcbiAgICAgICAgY29sbGlkZXIuYXBwbHkoKTtcblxuICAgICAgICBmb3IgKGxldCB4ID0gMDsgeCA8IHdpZHRoVGlsZXM7IHgrKykge1xuICAgICAgICAgICAgZm9yIChsZXQgeSA9IDA7IHkgPCBoZWlnaHRUaWxlczsgeSsrKSB7XG4gICAgICAgICAgICAgICAgdGhpcy5kcmF3VGlsZShcbiAgICAgICAgICAgICAgICAgICAgcGlwZSxcbiAgICAgICAgICAgICAgICAgICAgKHggLSAod2lkdGhUaWxlcyAtIDEpIC8gMikgKiB0aGlzLnRpbGVTaXplLFxuICAgICAgICAgICAgICAgICAgICAoeSAtIChoZWlnaHRUaWxlcyAtIDEpIC8gMikgKiB0aGlzLnRpbGVTaXplLFxuICAgICAgICAgICAgICAgICAgICBuZXcgY2MuQ29sb3IoNzYsIDE4MCwgNzYsIDI1NSksXG4gICAgICAgICAgICAgICAgICAgIG5ldyBjYy5Db2xvcigyMiwgOTAsIDIyLCAyNTUpLFxuICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwcml2YXRlIHNwYXduQmxvY2tQbGF0Zm9ybSh4OiBudW1iZXIsIHk6IG51bWJlciwgYmxvY2tDb3VudDogbnVtYmVyKTogY2MuVmVjMiB7XG4gICAgICAgIGNvbnN0IG5vZGUgPSBuZXcgY2MuTm9kZShcIkJsb2NrUGxhdGZvcm1cIik7XG4gICAgICAgIG5vZGUucGFyZW50ID0gdGhpcy5wbGF0Zm9ybXM7XG4gICAgICAgIG5vZGUucG9zaXRpb24gPSBjYy52Mih4LCB5KTtcblxuICAgICAgICBjb25zdCByYiA9IG5vZGUuYWRkQ29tcG9uZW50KGNjLlJpZ2lkQm9keSk7XG4gICAgICAgIHJiLnR5cGUgPSBjYy5SaWdpZEJvZHlUeXBlLlN0YXRpYztcblxuICAgICAgICBjb25zdCBjb2xsaWRlciA9IG5vZGUuYWRkQ29tcG9uZW50KGNjLlBoeXNpY3NCb3hDb2xsaWRlcik7XG4gICAgICAgIGNvbGxpZGVyLnNpemUgPSBjYy5zaXplKHRoaXMudGlsZVNpemUgKiBibG9ja0NvdW50LCB0aGlzLnRpbGVTaXplKTtcbiAgICAgICAgY29sbGlkZXIuYXBwbHkoKTtcblxuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGJsb2NrQ291bnQ7IGkrKykge1xuICAgICAgICAgICAgdGhpcy5kcmF3VGlsZShub2RlLCAoaSAtIChibG9ja0NvdW50IC0gMSkgLyAyKSAqIHRoaXMudGlsZVNpemUsIDAsIG5ldyBjYy5Db2xvcigyMzgsIDE4MCwgOTYsIDI1NSksIG5ldyBjYy5Db2xvcigxMjAsIDcyLCAyOCwgMjU1KSk7XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gbm9kZS5wb3NpdGlvbjtcbiAgICB9XG5cbiAgICBwcml2YXRlIHNwYXduQnJpY2tCbG9jayh4OiBudW1iZXIsIHk6IG51bWJlcikge1xuICAgICAgICBjb25zdCBub2RlID0gbmV3IGNjLk5vZGUoXCJCcmlja0Jsb2NrXCIpO1xuICAgICAgICBub2RlLnBhcmVudCA9IHRoaXMucGxhdGZvcm1zO1xuICAgICAgICBub2RlLnBvc2l0aW9uID0gY2MudjIoeCwgeSk7XG5cbiAgICAgICAgY29uc3QgcmIgPSBub2RlLmFkZENvbXBvbmVudChjYy5SaWdpZEJvZHkpO1xuICAgICAgICByYi50eXBlID0gY2MuUmlnaWRCb2R5VHlwZS5TdGF0aWM7XG5cbiAgICAgICAgcmIuZW5hYmxlZENvbnRhY3RMaXN0ZW5lciA9IHRydWU7XG5cbiAgICAgICAgY29uc3QgY29sbGlkZXIgPSBub2RlLmFkZENvbXBvbmVudChjYy5QaHlzaWNzQm94Q29sbGlkZXIpO1xuICAgICAgICBjb2xsaWRlci5zaXplID0gY2Muc2l6ZSh0aGlzLnRpbGVTaXplLCB0aGlzLnRpbGVTaXplKTtcbiAgICAgICAgY29sbGlkZXIuYXBwbHkoKTtcblxuICAgICAgICB0aGlzLmRyYXdUaWxlKG5vZGUsIDAsIDAsIG5ldyBjYy5Db2xvcigxODYsIDk2LCA0NiwgMjU1KSwgbmV3IGNjLkNvbG9yKDkyLCA0NiwgMTYsIDI1NSkpO1xuICAgICAgICBub2RlLmFkZENvbXBvbmVudChcIkJyaWNrQmxvY2tcIik7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSByZXNldFdvcmxkT2JqZWN0cygpIHtcbiAgICAgICAgY29uc3QgcGFyZW50ID0gdGhpcy53b3JsZE9iamVjdHMgfHwgdGhpcy5wbGF0Zm9ybXM7XG4gICAgICAgIC8vIFJlbW92ZSBwcmV2aW91c2x5IHNwYXduZWQgZHluYW1pYyB3b3JsZCBvYmplY3RzXG4gICAgICAgIGlmICh0aGlzLndvcmxkT2JqZWN0cykge1xuICAgICAgICAgICAgdGhpcy53b3JsZE9iamVjdHMucmVtb3ZlQWxsQ2hpbGRyZW4oKTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIEVuZW1pZXNcbiAgICAgICAgdGhpcy5zcGF3bkVuZW15KHRoaXMudGlsZVRvWCgyMiksICB0aGlzLmdyb3VuZFRvcFkgKyAxMSk7XG4gICAgICAgIHRoaXMuc3Bhd25FbmVteSh0aGlzLnRpbGVUb1goNTApLCAgdGhpcy5ncm91bmRUb3BZICsgMTEpO1xuICAgICAgICB0aGlzLnNwYXduRW5lbXkodGhpcy50aWxlVG9YKDUzKSwgIHRoaXMuZ3JvdW5kVG9wWSArIDExKTtcbiAgICAgICAgdGhpcy5zcGF3bkVuZW15KHRoaXMudGlsZVRvWCgxMTEpLCB0aGlzLmdyb3VuZFRvcFkgKyAxMSk7XG4gICAgICAgIHRoaXMuc3Bhd25FbmVteSh0aGlzLnRpbGVUb1goMTI1KSwgdGhpcy5ncm91bmRUb3BZICsgMTEpO1xuICAgICAgICB0aGlzLnNwYXduRW5lbXkodGhpcy50aWxlVG9YKDE0MCksIHRoaXMuZ3JvdW5kVG9wWSArIDExKTtcblxuICAgICAgICAvLyBGbG93ZXJzIG9uIHBpcGVzXG4gICAgICAgIHRoaXMuc3Bhd25GbG93ZXIodGhpcy50aWxlVG9YKDQ2KSArIHRoaXMudGlsZVNpemUgLyAyLCB0aGlzLmdyb3VuZFRvcFkgKyAzICogdGhpcy50aWxlU2l6ZSArIDgpO1xuICAgICAgICB0aGlzLnNwYXduRmxvd2VyKHRoaXMudGlsZVRvWCg1NikgKyB0aGlzLnRpbGVTaXplIC8gMiwgdGhpcy5ncm91bmRUb3BZICsgNCAqIHRoaXMudGlsZVNpemUgKyA4KTtcbiAgICAgICAgdGhpcy5zcGF3bkZsb3dlcih0aGlzLnRpbGVUb1goNjYpICsgdGhpcy50aWxlU2l6ZSAvIDIsIHRoaXMuZ3JvdW5kVG9wWSArIDQgKiB0aGlzLnRpbGVTaXplICsgOCk7XG5cbiAgICAgICAgLy8gUXVlc3Rpb24gYmxvY2tzXG4gICAgICAgIHRoaXMuc3Bhd25RdWVzdGlvbkJsb2NrKHRoaXMudGlsZVRvWCgxNyksICB0aGlzLmdyb3VuZFRvcFkgKyA1Mik7XG4gICAgICAgIHRoaXMuc3Bhd25RdWVzdGlvbkJsb2NrKHRoaXMudGlsZVRvWCgxOSksICB0aGlzLmdyb3VuZFRvcFkgKyA1Mik7XG4gICAgICAgIHRoaXMuc3Bhd25RdWVzdGlvbkJsb2NrKHRoaXMudGlsZVRvWCgyNCksICB0aGlzLmdyb3VuZFRvcFkgKyA4NCk7XG4gICAgICAgIHRoaXMuc3Bhd25RdWVzdGlvbkJsb2NrKHRoaXMudGlsZVRvWCg3OCksICB0aGlzLmdyb3VuZFRvcFkgKyA4NCk7XG4gICAgICAgIHRoaXMuc3Bhd25RdWVzdGlvbkJsb2NrKHRoaXMudGlsZVRvWCgxMDUpLCB0aGlzLmdyb3VuZFRvcFkgKyA5Mik7XG4gICAgICAgIHRoaXMuc3Bhd25RdWVzdGlvbkJsb2NrKHRoaXMudGlsZVRvWCgxMDcpLCB0aGlzLmdyb3VuZFRvcFkgKyA5Mik7XG4gICAgICAgIHRoaXMuc3Bhd25RdWVzdGlvbkJsb2NrKHRoaXMudGlsZVRvWCgxMjMpLCB0aGlzLmdyb3VuZFRvcFkgKyA4NCk7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBzcGF3bkVuZW15KHg6IG51bWJlciwgeTogbnVtYmVyKSB7XG4gICAgICAgIGNvbnN0IHBhcmVudCA9IHRoaXMud29ybGRPYmplY3RzIHx8IHRoaXMucGxhdGZvcm1zO1xuICAgICAgICBjb25zdCBlbmVteU5vZGUgPSBuZXcgY2MuTm9kZSgnRW5lbXknKTtcbiAgICAgICAgZW5lbXlOb2RlLnBhcmVudCA9IHBhcmVudDtcbiAgICAgICAgZW5lbXlOb2RlLnBvc2l0aW9uID0gY2MudjIoeCwgeSk7XG5cbiAgICAgICAgY29uc3QgcmIgPSBlbmVteU5vZGUuYWRkQ29tcG9uZW50KGNjLlJpZ2lkQm9keSk7XG4gICAgICAgIHJiLnR5cGUgPSBjYy5SaWdpZEJvZHlUeXBlLkR5bmFtaWM7XG4gICAgICAgIHJiLmdyYXZpdHlTY2FsZSA9IDE7XG4gICAgICAgIHJiLmZpeGVkUm90YXRpb24gPSB0cnVlO1xuICAgICAgICByYi5lbmFibGVkQ29udGFjdExpc3RlbmVyID0gdHJ1ZTtcblxuICAgICAgICBjb25zdCBjb2xsaWRlciA9IGVuZW15Tm9kZS5hZGRDb21wb25lbnQoY2MuUGh5c2ljc0JveENvbGxpZGVyKTtcbiAgICAgICAgY29sbGlkZXIuc2l6ZSA9IGNjLnNpemUoMTQsIDE0KTtcbiAgICAgICAgY29sbGlkZXIuYXBwbHkoKTtcblxuICAgICAgICBlbmVteU5vZGUuYWRkQ29tcG9uZW50KFwiRW5lbXlcIik7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBzcGF3bkZsb3dlcih4OiBudW1iZXIsIHk6IG51bWJlcikge1xuICAgICAgICBjb25zdCBwYXJlbnQgPSB0aGlzLndvcmxkT2JqZWN0cyB8fCB0aGlzLnBsYXRmb3JtcztcbiAgICAgICAgY29uc3QgZmxvd2VyTm9kZSA9IG5ldyBjYy5Ob2RlKCdGbG93ZXJFbmVteScpO1xuICAgICAgICBmbG93ZXJOb2RlLnBhcmVudCA9IHBhcmVudDtcbiAgICAgICAgZmxvd2VyTm9kZS5wb3NpdGlvbiA9IGNjLnYyKHgsIHkpO1xuICAgICAgICBmbG93ZXJOb2RlLndpZHRoID0gMTY7XG4gICAgICAgIGZsb3dlck5vZGUuaGVpZ2h0ID0gMTY7XG5cbiAgICAgICAgY29uc3QgcmIgPSBmbG93ZXJOb2RlLmFkZENvbXBvbmVudChjYy5SaWdpZEJvZHkpO1xuICAgICAgICByYi50eXBlID0gY2MuUmlnaWRCb2R5VHlwZS5TdGF0aWM7XG4gICAgICAgIHJiLmVuYWJsZWRDb250YWN0TGlzdGVuZXIgPSB0cnVlO1xuXG4gICAgICAgIGNvbnN0IGNvbGxpZGVyID0gZmxvd2VyTm9kZS5hZGRDb21wb25lbnQoY2MuUGh5c2ljc0JveENvbGxpZGVyKTtcbiAgICAgICAgY29sbGlkZXIuc2Vuc29yID0gdHJ1ZTtcbiAgICAgICAgY29sbGlkZXIuc2l6ZSA9IGNjLnNpemUoMTQsIDE0KTtcbiAgICAgICAgY29sbGlkZXIuYXBwbHkoKTtcblxuICAgICAgICBmbG93ZXJOb2RlLmFkZENvbXBvbmVudChjYy5TcHJpdGUpO1xuICAgICAgICBjb25zdCBmbG93ZXI6IGFueSA9IGZsb3dlck5vZGUuYWRkQ29tcG9uZW50KCdGbG93ZXJFbmVteScpO1xuICAgICAgICBpZiAoZmxvd2VyKSB7XG4gICAgICAgICAgICBmbG93ZXIudG91Y2hTb3VuZCA9IHRoaXMuZmxvd2VyVG91Y2hTb3VuZDtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHByaXZhdGUgc3Bhd25RdWVzdGlvbkJsb2NrKHg6IG51bWJlciwgeTogbnVtYmVyKSB7XG4gICAgICAgIGNvbnN0IHBhcmVudCA9IHRoaXMud29ybGRPYmplY3RzIHx8IHRoaXMucGxhdGZvcm1zO1xuICAgICAgICBjb25zdCBibG9ja05vZGUgPSBuZXcgY2MuTm9kZSgnUXVlc3Rpb25CbG9jaycpO1xuICAgICAgICBibG9ja05vZGUucGFyZW50ID0gcGFyZW50O1xuICAgICAgICBibG9ja05vZGUucG9zaXRpb24gPSBjYy52Mih4LCB5KTtcblxuICAgICAgICBjb25zdCByYiA9IGJsb2NrTm9kZS5hZGRDb21wb25lbnQoY2MuUmlnaWRCb2R5KTtcbiAgICAgICAgcmIudHlwZSA9IGNjLlJpZ2lkQm9keVR5cGUuU3RhdGljO1xuICAgICAgICByYi5lbmFibGVkQ29udGFjdExpc3RlbmVyID0gdHJ1ZTtcblxuICAgICAgICBjb25zdCBjb2xsaWRlciA9IGJsb2NrTm9kZS5hZGRDb21wb25lbnQoY2MuUGh5c2ljc0JveENvbGxpZGVyKTtcbiAgICAgICAgY29sbGlkZXIuc2l6ZSA9IGNjLnNpemUodGhpcy50aWxlU2l6ZSwgdGhpcy50aWxlU2l6ZSk7XG4gICAgICAgIGNvbGxpZGVyLmFwcGx5KCk7XG5cbiAgICAgICAgYmxvY2tOb2RlLmFkZENvbXBvbmVudChjYy5TcHJpdGUpO1xuICAgICAgICBjb25zdCBxdWVzdGlvbkJsb2NrOiBhbnkgPSBibG9ja05vZGUuYWRkQ29tcG9uZW50KFwiUXVlc3Rpb25CbG9ja1wiKTtcbiAgICAgICAgaWYgKHF1ZXN0aW9uQmxvY2spIHtcbiAgICAgICAgICAgIHF1ZXN0aW9uQmxvY2suaGl0U291bmQgPSB0aGlzLnF1ZXN0aW9uQmxvY2tTb3VuZDtcbiAgICAgICAgICAgIHF1ZXN0aW9uQmxvY2subXVzaHJvb21Tb3VuZCA9IHRoaXMubXVzaHJvb21Tb3VuZDtcbiAgICAgICAgICAgIHF1ZXN0aW9uQmxvY2suc3RhclNvdW5kID0gdGhpcy5zdGFyU291bmQ7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwcml2YXRlIHNwYXduRmxhZ3BvbGUodGlsZVg6IG51bWJlcikge1xuICAgICAgICBjb25zdCB4ID0gdGhpcy50aWxlVG9YKHRpbGVYKTtcbiAgICAgICAgY29uc3QgcG9sZUhlaWdodCA9IDkgKiB0aGlzLnRpbGVTaXplO1xuICAgICAgICBjb25zdCBjZW50ZXJZID0gdGhpcy5ncm91bmRUb3BZICsgcG9sZUhlaWdodCAvIDI7XG5cbiAgICAgICAgY29uc3QgcG9sZSA9IG5ldyBjYy5Ob2RlKFwiRmxhZ1BvbGVcIik7XG4gICAgICAgIHBvbGUucGFyZW50ID0gdGhpcy5wbGF0Zm9ybXM7XG4gICAgICAgIHBvbGUucG9zaXRpb24gPSBjYy52Mih4LCBjZW50ZXJZKTtcblxuICAgICAgICBjb25zdCByYiA9IHBvbGUuYWRkQ29tcG9uZW50KGNjLlJpZ2lkQm9keSk7XG4gICAgICAgIHJiLnR5cGUgPSBjYy5SaWdpZEJvZHlUeXBlLlN0YXRpYztcblxuICAgICAgICBjb25zdCBjb2xsaWRlciA9IHBvbGUuYWRkQ29tcG9uZW50KGNjLlBoeXNpY3NCb3hDb2xsaWRlcik7XG4gICAgICAgIGNvbGxpZGVyLnNlbnNvciA9IHRydWU7XG4gICAgICAgIGNvbGxpZGVyLnNpemUgPSBjYy5zaXplKDEyLCBwb2xlSGVpZ2h0KTtcbiAgICAgICAgY29sbGlkZXIuYXBwbHkoKTtcblxuICAgICAgICBjb25zdCBnID0gcG9sZS5hZGRDb21wb25lbnQoY2MuR3JhcGhpY3MpO1xuICAgICAgICBnLnN0cm9rZUNvbG9yID0gbmV3IGNjLkNvbG9yKDI0MCwgMjQwLCAyNDAsIDI1NSk7XG4gICAgICAgIGcubGluZVdpZHRoID0gMztcbiAgICAgICAgZy5tb3ZlVG8oMCwgLXBvbGVIZWlnaHQgLyAyKTtcbiAgICAgICAgZy5saW5lVG8oMCwgcG9sZUhlaWdodCAvIDIpO1xuICAgICAgICBnLnN0cm9rZSgpO1xuXG4gICAgICAgIGNvbnN0IGZsYWcgPSBuZXcgY2MuTm9kZShcIkZsYWdcIik7XG4gICAgICAgIGZsYWcucGFyZW50ID0gcG9sZTtcbiAgICAgICAgZmxhZy5wb3NpdGlvbiA9IGNjLnYyKDEwLCBwb2xlSGVpZ2h0IC8gMiAtIDI0KTtcbiAgICAgICAgY29uc3QgZmcgPSBmbGFnLmFkZENvbXBvbmVudChjYy5HcmFwaGljcyk7XG4gICAgICAgIGZnLmZpbGxDb2xvciA9IG5ldyBjYy5Db2xvcig5NiwgMjIwLCA5NiwgMjU1KTtcbiAgICAgICAgZmcubW92ZVRvKDAsIDEwKTtcbiAgICAgICAgZmcubGluZVRvKDI0LCA0KTtcbiAgICAgICAgZmcubGluZVRvKDAsIC0yKTtcbiAgICAgICAgZmcuY2xvc2UoKTtcbiAgICAgICAgZmcuZmlsbCgpO1xuICAgIH1cblxuICAgIHByaXZhdGUgZHJhd1RpbGUocGFyZW50OiBjYy5Ob2RlLCB4OiBudW1iZXIsIHk6IG51bWJlciwgZmlsbDogY2MuQ29sb3IsIHN0cm9rZTogY2MuQ29sb3IpIHtcbiAgICAgICAgY29uc3QgdGlsZSA9IG5ldyBjYy5Ob2RlKFwiVGlsZVwiKTtcbiAgICAgICAgdGlsZS5wYXJlbnQgPSBwYXJlbnQ7XG4gICAgICAgIHRpbGUucG9zaXRpb24gPSBjYy52Mih4LCB5KTtcblxuICAgICAgICBjb25zdCBnID0gdGlsZS5hZGRDb21wb25lbnQoY2MuR3JhcGhpY3MpO1xuICAgICAgICBnLmZpbGxDb2xvciA9IGZpbGw7XG4gICAgICAgIGcucmVjdCgtdGhpcy50aWxlU2l6ZSAvIDIsIC10aGlzLnRpbGVTaXplIC8gMiwgdGhpcy50aWxlU2l6ZSAtIDEsIHRoaXMudGlsZVNpemUgLSAxKTtcbiAgICAgICAgZy5maWxsKCk7XG4gICAgICAgIGcuc3Ryb2tlQ29sb3IgPSBzdHJva2U7XG4gICAgICAgIGcubGluZVdpZHRoID0gMS41O1xuICAgICAgICBnLnJlY3QoLXRoaXMudGlsZVNpemUgLyAyLCAtdGhpcy50aWxlU2l6ZSAvIDIsIHRoaXMudGlsZVNpemUgLSAxLCB0aGlzLnRpbGVTaXplIC0gMSk7XG4gICAgICAgIGcuc3Ryb2tlKCk7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBzcGF3bkNvaW4oeDogbnVtYmVyLCB5OiBudW1iZXIpIHtcbiAgICAgICAgY29uc3Qgbm9kZSA9IG5ldyBjYy5Ob2RlKCdDb2luJyk7XG4gICAgICAgIG5vZGUucGFyZW50ID0gdGhpcy5wbGF0Zm9ybXM7XG4gICAgICAgIG5vZGUucG9zaXRpb24gPSBjYy52Mih4LCB5KTtcblxuICAgICAgICBjb25zdCByYiA9IG5vZGUuYWRkQ29tcG9uZW50KGNjLlJpZ2lkQm9keSk7XG4gICAgICAgIHJiLnR5cGUgPSBjYy5SaWdpZEJvZHlUeXBlLlN0YXRpYztcbiAgICAgICAgcmIuZW5hYmxlZENvbnRhY3RMaXN0ZW5lciA9IHRydWU7XG5cbiAgICAgICAgY29uc3QgY29sbGlkZXIgPSBub2RlLmFkZENvbXBvbmVudChjYy5QaHlzaWNzQm94Q29sbGlkZXIpO1xuICAgICAgICBjb2xsaWRlci5zZW5zb3IgPSB0cnVlO1xuICAgICAgICBjb2xsaWRlci5zaXplID0gY2Muc2l6ZSgxMCwgMTYpO1xuICAgICAgICBjb2xsaWRlci5hcHBseSgpO1xuXG4gICAgICAgIGNvbnN0IGNvaW46IGFueSA9IG5vZGUuYWRkQ29tcG9uZW50KFwiQ29pblwiKTtcbiAgICAgICAgaWYgKGNvaW4pIHtcbiAgICAgICAgICAgIGNvaW4uY29sbGVjdFNvdW5kID0gdGhpcy5jb2luU291bmQ7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwcml2YXRlIG9uUmVhY2hGbGFncG9sZSgpIHtcbiAgICAgICAgdGhpcy5sZXZlbENsZWFyZWQgPSB0cnVlO1xuICAgICAgICB0aGlzLmluR2FtZSA9IGZhbHNlO1xuICAgICAgICBpZiAodGhpcy5zdGFydEljb24pIHsgdGhpcy5zdGFydEljb24uYWN0aXZlID0gZmFsc2U7IH1cbiAgICAgICAgY2MuYXVkaW9FbmdpbmUuc3RvcE11c2ljKCk7XG4gICAgICAgIEdhbWVNZ3Iuc2F2ZVNjb3JlKHRoaXMucGxheWVyTmFtZSwgdGhpcy5jb2luc0NvbGxlY3RlZCk7XG4gICAgICAgIGNjLnN5cy5sb2NhbFN0b3JhZ2Uuc2V0SXRlbSgnc21fbGFzdF9zY29yZScsIFN0cmluZyh0aGlzLmNvaW5zQ29sbGVjdGVkKSk7XG4gICAgICAgIHRoaXMuZ29Ub1Jlc3VsdFNjZW5lKHRoaXMudmljdG9yeVNjZW5lTmFtZSwgJ1ZJQ1RPUlknKTtcbiAgICB9XG5cbiAgICBwcml2YXRlIGdvVG9SZXN1bHRTY2VuZShzY2VuZU5hbWU6IHN0cmluZywgcmVzdWx0VGV4dDogc3RyaW5nKSB7XG4gICAgICAgIGNjLnN5cy5sb2NhbFN0b3JhZ2Uuc2V0SXRlbSgnc21fbGFzdF9yZXN1bHQnLCByZXN1bHRUZXh0IHx8ICdSRVNVTFQnKTtcbiAgICAgICAgY2Muc3lzLmxvY2FsU3RvcmFnZS5zZXRJdGVtKCdzbV9sYXN0X3BsYXllcicsIHRoaXMucGxheWVyTmFtZSB8fCAnUExBWUVSJyk7XG5cbiAgICAgICAgaWYgKHNjZW5lTmFtZSAmJiBzY2VuZU5hbWUudHJpbSgpLmxlbmd0aCA+IDApIHtcbiAgICAgICAgICAgIGNjLmRpcmVjdG9yLmxvYWRTY2VuZShzY2VuZU5hbWUudHJpbSgpKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIGNjLmRpcmVjdG9yLmxvYWRTY2VuZSgnc3RhcnQnKTtcbiAgICB9XG5cbiAgICBwcml2YXRlIGVuc3VyZUJnbVBsYXlpbmcoKSB7XG4gICAgICAgIGlmICghdGhpcy5iZ20gfHwgIXRoaXMuaW5HYW1lKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGNjLmF1ZGlvRW5naW5lLmlzTXVzaWNQbGF5aW5nICYmIGNjLmF1ZGlvRW5naW5lLmlzTXVzaWNQbGF5aW5nKCkpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBjYy5hdWRpb0VuZ2luZS5zdG9wTXVzaWMoKTtcbiAgICAgICAgY2MuYXVkaW9FbmdpbmUucGxheU11c2ljKHRoaXMuYmdtLCB0cnVlKTtcbiAgICAgICAgY2MuYXVkaW9FbmdpbmUuc2V0TXVzaWNWb2x1bWUoMSk7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBmaW5kTm9kZUJ5TmFtZShyb290OiBjYy5Ob2RlLCBuYW1lOiBzdHJpbmcpOiBjYy5Ob2RlIHtcbiAgICAgICAgaWYgKCFyb290KSB7XG4gICAgICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgICAgfVxuICAgICAgICBpZiAocm9vdC5uYW1lID09PSBuYW1lKSB7XG4gICAgICAgICAgICByZXR1cm4gcm9vdDtcbiAgICAgICAgfVxuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHJvb3QuY2hpbGRyZW5Db3VudDsgaSsrKSB7XG4gICAgICAgICAgICBjb25zdCBmb3VuZCA9IHRoaXMuZmluZE5vZGVCeU5hbWUocm9vdC5jaGlsZHJlbltpXSwgbmFtZSk7XG4gICAgICAgICAgICBpZiAoZm91bmQpIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gZm91bmQ7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxufVxuIl19