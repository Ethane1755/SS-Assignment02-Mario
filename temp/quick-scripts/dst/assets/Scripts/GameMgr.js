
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
var Player_1 = require("./Player");
var Enemy_1 = require("./Enemy");
var QuestionBlock_1 = require("./QuestionBlock");
var BrickBlock_1 = require("./BrickBlock");
var Coin_1 = require("./Coin");
var StartupMgr_1 = require("./StartupMgr");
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
        _this.debugCollider = null;
        _this.physicManager = null;
        _this.score = 0;
        _this.highestScore = 0;
        _this.pause = false;
        _this.inGame = false;
        _this.scoreInterval = 200;
        _this.nextTarget = 0;
        _this.maxLives = 3;
        _this.lives = 3;
        _this.totalTime = 120;
        _this.remainTime = 120;
        _this.selectedLevel = 1;
        _this.levelEnemyRate = 0.08;
        _this.scoreTimer = 0;
        _this.coins = 0;
        _this.hudScoreLabel = null;
        _this.hudCoinLabel = null;
        _this.hudTimeLabel = null;
        _this.hudHeartsLabel = null;
        _this.startupMgrComp = null;
        _this.playerName = 'PLAYER';
        _this.cameraBaseY = -62;
        _this.cameraLeadX = 52;
        _this.tileSize = 16;
        _this.stageTileLength = 206;
        _this.stageStartX = -152;
        _this.groundTopY = -168;
        _this.flagX = 0;
        _this.cameraMaxX = 0;
        _this.levelCleared = false;
        return _this;
    }
    GameMgr.prototype.onLoad = function () {
        this.physicManager = cc.director.getPhysicsManager();
        this.physicManager.enabled = true;
        this.physicManager.gravity = cc.v2(0, -200);
        cc.systemEvent.on(cc.SystemEvent.EventType.KEY_DOWN, this.onKeyDown, this);
    };
    GameMgr.prototype.start = function () {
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
        // Hide player until the user clicks Start
        if (this.player) {
            this.player.node.active = false;
        }
        // Create startup page overlay (parented to this.node = GameMgr screen space)
        var startupNode = new cc.Node('StartupMgr');
        startupNode.parent = this.node;
        startupNode.zIndex = 50;
        this.startupMgrComp = startupNode.addComponent(StartupMgr_1.default);
        this.startupMgrComp.init();
        this.startupMgrComp.show();
    };
    GameMgr.prototype.onDestroy = function () {
        cc.systemEvent.off(cc.SystemEvent.EventType.KEY_DOWN, this.onKeyDown, this);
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
        this.scoreTimer += dt;
        if (this.player.node.x >= this.nextTarget) {
            this.updateScore(this.score + 1);
            this.nextTarget += this.scoreInterval;
        }
        if (this.scoreTimer >= 1) {
            this.scoreTimer = 0;
            this.updateScore(this.score + 1);
        }
        if (this.debugCollider) {
            this.debugCollider.y = 22;
        }
    };
    GameMgr.prototype.gameStart = function () {
        this.startIcon.active = false;
        this.inGame = true;
        this.levelCleared = false;
        this.buildWorld11();
        if (this.score > this.highestScore) {
            this.updateHighestScore(this.score);
        }
        this.updateScore(0);
        this.coins = 0;
        this.lives = this.maxLives;
        this.remainTime = this.totalTime;
        this.scoreTimer = 0;
        this.updateLifeLabel();
        this.updateTimerLabel();
        this.updateCoinLabel();
        this.player.node.active = true;
        this.player.setRebornPosition(cc.v2(this.tileToX(2), this.groundTopY + 1));
        this.player.setHorizontalBounds(this.tileToX(0) - 8, this.tileToX(this.stageTileLength));
        this.player.reborn();
        this.camera.position = cc.v2(this.tileToX(8), this.cameraBaseY);
        this.nextTarget = this.player.node.x + this.scoreInterval;
        cc.audioEngine.playMusic(this.bgm, true);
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
        StartupMgr_1.default.saveScore(this.playerName, this.score);
        if (this.startupMgrComp) {
            this.startupMgrComp.show(this.score);
        }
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
        this.updateScore(this.score + 10);
    };
    GameMgr.prototype.onPlayerDamaged = function () {
        if (!this.inGame) {
            return;
        }
        this.loseLife();
    };
    GameMgr.prototype.gameEnd = function () {
        cc.game.end();
    };
    GameMgr.prototype.setPlayerName = function (name) {
        this.playerName = (name || 'PLAYER').trim() || 'PLAYER';
    };
    GameMgr.prototype.applyLevelConfig = function (level) {
        this.selectedLevel = level;
        if (level === 2) {
            this.totalTime = 95;
            this.levelEnemyRate = 0.12;
        }
        else {
            this.totalTime = 120;
            this.levelEnemyRate = 0.08;
        }
        this.remainTime = this.totalTime;
    };
    GameMgr.prototype.onKeyDown = function (event) {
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
        this.updateScore(this.score + 200);
        this.updateCoinLabel();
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
        this.highestScoreNode.getComponent(cc.Label).string = (Array(4).join("0") + this.highestScore.toString()).slice(-4);
    };
    GameMgr.prototype.updateScore = function (score) {
        this.score = score;
        var padded = ('000000' + this.score).slice(-6);
        if (this.scoreNode) {
            this.scoreNode.getComponent(cc.Label).string = padded.slice(-4);
        }
        if (this.hudScoreLabel) {
            this.hudScoreLabel.string = padded;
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
            [136, 167],
            [170, 205],
        ];
        for (var i = 0; i < groundSegments.length; i++) {
            this.spawnGroundSegment(groundSegments[i][0], groundSegments[i][1]);
        }
        this.spawnEnemy(this.tileToX(22), this.groundTopY + 11);
        this.spawnBrickBlock(this.tileToX(16), this.groundTopY + 52);
        this.spawnQuestionBlock(this.tileToX(17), this.groundTopY + 52);
        this.spawnBrickBlock(this.tileToX(18), this.groundTopY + 52);
        this.spawnQuestionBlock(this.tileToX(19), this.groundTopY + 52);
        this.spawnBrickBlock(this.tileToX(20), this.groundTopY + 52);
        this.spawnQuestionBlock(this.tileToX(24), this.groundTopY + 84);
        this.spawnPipe(38, 2);
        this.spawnPipe(46, 3);
        this.spawnPipe(56, 4);
        this.spawnPipe(66, 4);
        this.spawnEnemy(this.tileToX(50), this.groundTopY + 11);
        this.spawnEnemy(this.tileToX(53), this.groundTopY + 11);
        this.spawnBlockPlatform(this.tileToX(92), this.groundTopY + 44, 2);
        this.spawnBlockPlatform(this.tileToX(98), this.groundTopY + 76, 2);
        this.spawnBlockPlatform(this.tileToX(103), this.groundTopY + 60, 3);
        this.spawnEnemy(this.tileToX(111), this.groundTopY + 11);
        for (var step = 0; step < 8; step++) {
            var tx = 182 + step;
            for (var h = 0; h <= step; h++) {
                this.spawnBrickBlock(this.tileToX(tx), this.groundTopY + 8 + h * this.tileSize);
            }
        }
        this.spawnFlagpole(200);
        // Coins: row above ground near start
        for (var t = 1; t <= 11; t++) {
            this.spawnCoin(this.tileToX(t), this.groundTopY + 28);
        }
        // Coins: small cluster after first pipe section
        for (var t = 112; t <= 118; t++) {
            this.spawnCoin(this.tileToX(t), this.groundTopY + 28);
        }
        // Coins: above the step pyramid approach
        for (var t = 156; t <= 162; t++) {
            this.spawnCoin(this.tileToX(t), this.groundTopY + 28);
        }
        this.flagX = this.tileToX(200);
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
        node.addComponent(BrickBlock_1.default);
    };
    GameMgr.prototype.spawnQuestionBlock = function (x, y) {
        var blockNode = new cc.Node("QuestionBlock");
        blockNode.parent = this.platforms;
        blockNode.position = cc.v2(x, y);
        var rb = blockNode.addComponent(cc.RigidBody);
        rb.type = cc.RigidBodyType.Static;
        rb.enabledContactListener = true;
        var collider = blockNode.addComponent(cc.PhysicsBoxCollider);
        collider.size = cc.size(this.tileSize, this.tileSize);
        collider.apply();
        this.drawTile(blockNode, 0, 0, new cc.Color(245, 178, 39, 255), new cc.Color(124, 78, 28, 255));
        var labelNode = new cc.Node("Mark");
        labelNode.parent = blockNode;
        var label = labelNode.addComponent(cc.Label);
        label.string = "?";
        label.fontSize = 14;
        label.lineHeight = 16;
        blockNode.addComponent(QuestionBlock_1.default);
    };
    GameMgr.prototype.spawnEnemy = function (x, y) {
        var enemyNode = new cc.Node("Enemy");
        enemyNode.parent = this.platforms;
        enemyNode.position = cc.v2(x, y);
        var rb = enemyNode.addComponent(cc.RigidBody);
        rb.type = cc.RigidBodyType.Dynamic;
        rb.gravityScale = 1;
        rb.fixedRotation = true;
        rb.enabledContactListener = true;
        var collider = enemyNode.addComponent(cc.PhysicsBoxCollider);
        collider.size = cc.size(14, 14);
        collider.apply();
        enemyNode.addComponent(Enemy_1.default);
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
        node.addComponent(Coin_1.default);
    };
    GameMgr.prototype.onReachFlagpole = function () {
        this.levelCleared = true;
        this.inGame = false;
        this.updateScore(this.score + 50);
        if (this.startIcon) {
            this.startIcon.active = false;
        }
        cc.audioEngine.stopMusic();
        StartupMgr_1.default.saveScore(this.playerName, this.score);
        if (this.startupMgrComp) {
            this.startupMgrComp.show(this.score);
        }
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
    GameMgr = __decorate([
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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QUFDLEVBQUUsQ0FBQyxFQUFFLElBQUksQ0FBQyxVQUFVLEdBQUcsRUFBRSxDQUFDLENBQUM7UUFDaEUsSUFBSSxDQUFDLGVBQWUsQ0FBQyxJQUFJLENBQUMsT0FBTyxDQUFDLEVBQUUsQ0FBQyxFQUFFLElBQUksQ0FBQyxVQUFVLEdBQUcsRUFBRSxDQUFDLENBQUM7UUFDN0QsSUFBSSxDQUFDLGtCQUFrQixDQUFDLElBQUksQ0FBQyxPQUFPLENBQUMsRUFBRSxDQUFDLEVBQUUsSUFBSSxDQUFDLFVBQVUsR0FBRyxFQUFFLENBQUMsQ0FBQztRQUVoRSxJQUFJLENBQUMsU0FBUyxDQUFDLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQztRQUN0QixJQUFJLENBQUMsU0FBUyxDQUFDLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQztRQUN0QixJQUFJLENBQUMsU0FBUyxDQUFDLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQztRQUN0QixJQUFJLENBQUMsU0FBUyxDQUFDLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQztRQUN0QixJQUFJLENBQUMsVUFBVSxDQUFDLElBQUksQ0FBQyxPQUFPLENBQUMsRUFBRSxDQUFDLEVBQUUsSUFBSSxDQUFDLFVBQVUsR0FBRyxFQUFFLENBQUMsQ0FBQztRQUN4RCxJQUFJLENBQUMsVUFBVSxDQUFDLElBQUksQ0FBQyxPQUFPLENBQUMsRUFBRSxDQUFDLEVBQUUsSUFBSSxDQUFDLFVBQVUsR0FBRyxFQUFFLENBQUMsQ0FBQztRQUV4RCxJQUFJLENBQUMsa0JBQWtCLENBQUMsSUFBSSxDQUFDLE9BQU8sQ0FBQyxFQUFFLENBQUMsRUFBRSxJQUFJLENBQUMsVUFBVSxHQUFHLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQztRQUNuRSxJQUFJLENBQUMsa0JBQWtCLENBQUMsSUFBSSxDQUFDLE9BQU8sQ0FBQyxFQUFFLENBQUMsRUFBRSxJQUFJLENBQUMsVUFBVSxHQUFHLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQztRQUNuRSxJQUFJLENBQUMsa0JBQWtCLENBQUMsSUFBSSxDQUFDLE9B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bGF5ZXIgZnJvbSBcIi4vUGxheWVyXCI7XG5pbXBvcnQgRW5lbXkgZnJvbSBcIi4vRW5lbXlcIjtcbmltcG9ydCBRdWVzdGlvbkJsb2NrIGZyb20gXCIuL1F1ZXN0aW9uQmxvY2tcIjtcbmltcG9ydCBCcmlja0Jsb2NrIGZyb20gXCIuL0JyaWNrQmxvY2tcIjtcbmltcG9ydCBDb2luIGZyb20gXCIuL0NvaW5cIjtcbmltcG9ydCBTdGFydHVwTWdyIGZyb20gXCIuL1N0YXJ0dXBNZ3JcIjtcblxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEdhbWVNZ3IgZXh0ZW5kcyBjYy5Db21wb25lbnQge1xuICAgIEBwcm9wZXJ0eSgpXG4gICAgbm9EaWVNb2RlOiBib29sZWFuID0gZmFsc2U7XG5cbiAgICBAcHJvcGVydHkoY2MuTm9kZSlcbiAgICBiYWNrZ3JvdW5kOiBjYy5Ob2RlID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eShjYy5Ob2RlKVxuICAgIHdhbGw6IGNjLk5vZGUgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KFBsYXllcilcbiAgICBwbGF5ZXI6IFBsYXllciA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoY2MuTm9kZSlcbiAgICBwbGF0Zm9ybXM6IGNjLk5vZGUgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KFtjYy5QcmVmYWJdKVxuICAgIHBsYXRmb3JtUHJlZmFiczogY2MuUHJlZmFiW10gPSBbXTtcblxuICAgIEBwcm9wZXJ0eShjYy5Ob2RlKVxuICAgIHN0YXJ0SWNvbjogY2MuTm9kZSA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoY2MuTm9kZSlcbiAgICBwYXVzZUljb246IGNjLk5vZGUgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KGNjLk5vZGUpXG4gICAgc2NvcmVOb2RlOiBjYy5Ob2RlID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eShjYy5Ob2RlKVxuICAgIGhpZ2hlc3RTY29yZU5vZGU6IGNjLk5vZGUgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KGNjLk5vZGUpXG4gICAgY2FtZXJhOiBjYy5Ob2RlID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eShjYy5MYWJlbClcbiAgICBsaWZlTGFiZWw6IGNjLkxhYmVsID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eShjYy5MYWJlbClcbiAgICB0aW1lckxhYmVsOiBjYy5MYWJlbCA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoY2MuTGFiZWwpXG4gICAgbGV2ZWxIaW50TGFiZWw6IGNjLkxhYmVsID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IGNjLkF1ZGlvQ2xpcCB9KVxuICAgIGJnbTogY2MuQXVkaW9DbGlwID0gbnVsbDtcblxuICAgIGRlYnVnQ29sbGlkZXI6IGNjLk5vZGUgPSBudWxsO1xuXG4gICAgcHJpdmF0ZSBwaHlzaWNNYW5hZ2VyOiBjYy5QaHlzaWNzTWFuYWdlciA9IG51bGw7XG4gICAgcHJpdmF0ZSBzY29yZTogbnVtYmVyID0gMDtcbiAgICBwcml2YXRlIGhpZ2hlc3RTY29yZTogbnVtYmVyID0gMDtcbiAgICBwcml2YXRlIHBhdXNlOiBib29sZWFuID0gZmFsc2U7XG4gICAgcHJpdmF0ZSBpbkdhbWU6IGJvb2xlYW4gPSBmYWxzZTtcbiAgICBwcml2YXRlIHNjb3JlSW50ZXJ2YWw6IG51bWJlciA9IDIwMDtcbiAgICBwcml2YXRlIG5leHRUYXJnZXQ6IG51bWJlciA9IDA7XG4gICAgcHJpdmF0ZSBtYXhMaXZlczogbnVtYmVyID0gMztcbiAgICBwcml2YXRlIGxpdmVzOiBudW1iZXIgPSAzO1xuICAgIHByaXZhdGUgdG90YWxUaW1lOiBudW1iZXIgPSAxMjA7XG4gICAgcHJpdmF0ZSByZW1haW5UaW1lOiBudW1iZXIgPSAxMjA7XG4gICAgcHJpdmF0ZSBzZWxlY3RlZExldmVsOiBudW1iZXIgPSAxO1xuICAgIHByaXZhdGUgbGV2ZWxFbmVteVJhdGU6IG51bWJlciA9IDAuMDg7XG4gICAgcHJpdmF0ZSBzY29yZVRpbWVyID0gMDtcbiAgICBwcml2YXRlIGNvaW5zOiBudW1iZXIgPSAwO1xuICAgIHByaXZhdGUgaHVkU2NvcmVMYWJlbDogY2MuTGFiZWwgPSBudWxsO1xuICAgIHByaXZhdGUgaHVkQ29pbkxhYmVsOiBjYy5MYWJlbCA9IG51bGw7XG4gICAgcHJpdmF0ZSBodWRUaW1lTGFiZWw6IGNjLkxhYmVsID0gbnVsbDtcbiAgICBwcml2YXRlIGh1ZEhlYXJ0c0xhYmVsOiBjYy5MYWJlbCA9IG51bGw7XG4gICAgcHJpdmF0ZSBzdGFydHVwTWdyQ29tcDogU3RhcnR1cE1nciA9IG51bGw7XG4gICAgcHJpdmF0ZSBwbGF5ZXJOYW1lOiBzdHJpbmcgPSAnUExBWUVSJztcbiAgICBwcml2YXRlIGNhbWVyYUJhc2VZOiBudW1iZXIgPSAtNjI7XG4gICAgcHJpdmF0ZSBjYW1lcmFMZWFkWDogbnVtYmVyID0gNTI7XG4gICAgcHJpdmF0ZSB0aWxlU2l6ZTogbnVtYmVyID0gMTY7XG4gICAgcHJpdmF0ZSBzdGFnZVRpbGVMZW5ndGg6IG51bWJlciA9IDIwNjtcbiAgICBwcml2YXRlIHN0YWdlU3RhcnRYOiBudW1iZXIgPSAtMTUyO1xuICAgIHByaXZhdGUgZ3JvdW5kVG9wWTogbnVtYmVyID0gLTE2ODtcbiAgICBwcml2YXRlIGZsYWdYOiBudW1iZXIgPSAwO1xuICAgIHByaXZhdGUgY2FtZXJhTWF4WDogbnVtYmVyID0gMDtcbiAgICBwcml2YXRlIGxldmVsQ2xlYXJlZDogYm9vbGVhbiA9IGZhbHNlO1xuXG4gICAgb25Mb2FkKCkge1xuICAgICAgICB0aGlzLnBoeXNpY01hbmFnZXIgPSBjYy5kaXJlY3Rvci5nZXRQaHlzaWNzTWFuYWdlcigpO1xuICAgICAgICB0aGlzLnBoeXNpY01hbmFnZXIuZW5hYmxlZCA9IHRydWU7XG4gICAgICAgIHRoaXMucGh5c2ljTWFuYWdlci5ncmF2aXR5ID0gY2MudjIoMCwgLTIwMCk7XG4gICAgICAgIGNjLnN5c3RlbUV2ZW50Lm9uKGNjLlN5c3RlbUV2ZW50LkV2ZW50VHlwZS5LRVlfRE9XTiwgdGhpcy5vbktleURvd24sIHRoaXMpO1xuICAgIH1cblxuICAgIHN0YXJ0KCkge1xuICAgICAgICB0aGlzLmRlYnVnQ29sbGlkZXIgPSB0aGlzLm5vZGUuZ2V0Q2hpbGRCeU5hbWUoXCJEZWJ1Z0NvbGxpZGVyXCIpO1xuICAgICAgICBpZiAodGhpcy5kZWJ1Z0NvbGxpZGVyKSB7XG4gICAgICAgICAgICB0aGlzLmRlYnVnQ29sbGlkZXIuYWN0aXZlID0gdGhpcy5ub0RpZU1vZGU7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgbGVnYWN5QmFyID0gdGhpcy5maW5kTm9kZUJ5TmFtZShjYy5maW5kKFwiQ2FudmFzXCIpLCBcImJhclwiKTtcbiAgICAgICAgaWYgKGxlZ2FjeUJhcikge1xuICAgICAgICAgICAgbGVnYWN5QmFyLmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICB9XG4gICAgICAgIGlmICh0aGlzLnN0YXJ0SWNvbikgeyB0aGlzLnN0YXJ0SWNvbi5hY3RpdmUgPSBmYWxzZTsgfVxuXG4gICAgICAgIHRoaXMudXBkYXRlSGlnaGVzdFNjb3JlKDApO1xuICAgICAgICB0aGlzLmNvaW5zID0gMDtcbiAgICAgICAgdGhpcy5lbnN1cmVIdWQoKTtcbiAgICAgICAgdGhpcy5hcHBseUxldmVsQ29uZmlnKHRoaXMuc2VsZWN0ZWRMZXZlbCk7XG4gICAgICAgIHRoaXMudXBkYXRlTGlmZUxhYmVsKCk7XG4gICAgICAgIHRoaXMudXBkYXRlVGltZXJMYWJlbCgpO1xuICAgICAgICB0aGlzLnVwZGF0ZUxldmVsSGludCgpO1xuICAgICAgICB0aGlzLmJ1aWxkV29ybGQxMSgpO1xuXG4gICAgICAgIC8vIEhpZGUgcGxheWVyIHVudGlsIHRoZSB1c2VyIGNsaWNrcyBTdGFydFxuICAgICAgICBpZiAodGhpcy5wbGF5ZXIpIHsgdGhpcy5wbGF5ZXIubm9kZS5hY3RpdmUgPSBmYWxzZTsgfVxuXG4gICAgICAgIC8vIENyZWF0ZSBzdGFydHVwIHBhZ2Ugb3ZlcmxheSAocGFyZW50ZWQgdG8gdGhpcy5ub2RlID0gR2FtZU1nciBzY3JlZW4gc3BhY2UpXG4gICAgICAgIGNvbnN0IHN0YXJ0dXBOb2RlID0gbmV3IGNjLk5vZGUoJ1N0YXJ0dXBNZ3InKTtcbiAgICAgICAgc3RhcnR1cE5vZGUucGFyZW50ID0gdGhpcy5ub2RlO1xuICAgICAgICBzdGFydHVwTm9kZS56SW5kZXggPSA1MDtcbiAgICAgICAgdGhpcy5zdGFydHVwTWdyQ29tcCA9IHN0YXJ0dXBOb2RlLmFkZENvbXBvbmVudChTdGFydHVwTWdyKTtcbiAgICAgICAgdGhpcy5zdGFydHVwTWdyQ29tcC5pbml0KCk7XG4gICAgICAgIHRoaXMuc3RhcnR1cE1nckNvbXAuc2hvdygpO1xuICAgIH1cblxuICAgIG9uRGVzdHJveSgpIHtcbiAgICAgICAgY2Muc3lzdGVtRXZlbnQub2ZmKGNjLlN5c3RlbUV2ZW50LkV2ZW50VHlwZS5LRVlfRE9XTiwgdGhpcy5vbktleURvd24sIHRoaXMpO1xuICAgIH1cblxuICAgIHVwZGF0ZShkdDogbnVtYmVyKSB7XG4gICAgICAgIGlmICghdGhpcy5pbkdhbWUpIHtcbiAgICAgICAgICAgIHRoaXMuY2FtZXJhLnBvc2l0aW9uID0gY2MudjIodGhpcy50aWxlVG9YKDgpLCB0aGlzLmNhbWVyYUJhc2VZKTtcbiAgICAgICAgICAgIHRoaXMuYmFja2dyb3VuZC54ID0gMDtcbiAgICAgICAgICAgIHRoaXMudXBkYXRlTGV2ZWxIaW50KCk7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICB0aGlzLnJlbWFpblRpbWUgPSBNYXRoLm1heCgwLCB0aGlzLnJlbWFpblRpbWUgLSBkdCk7XG4gICAgICAgIHRoaXMudXBkYXRlVGltZXJMYWJlbCgpO1xuXG4gICAgICAgIGlmICh0aGlzLnJlbWFpblRpbWUgPD0gMCkge1xuICAgICAgICAgICAgdGhpcy5sb3NlTGlmZSgpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgdGFyZ2V0WCA9IE1hdGgubWluKHRoaXMuY2FtZXJhTWF4WCwgdGhpcy5wbGF5ZXIubm9kZS54IC0gdGhpcy5jYW1lcmFMZWFkWCk7XG4gICAgICAgIGlmICh0YXJnZXRYID4gdGhpcy5jYW1lcmEueCkge1xuICAgICAgICAgICAgdGhpcy5jYW1lcmEueCA9IHRhcmdldFg7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5jYW1lcmEueSA9IHRoaXMuY2FtZXJhQmFzZVk7XG4gICAgICAgIHRoaXMuYmFja2dyb3VuZC54ID0gdGhpcy5jYW1lcmEueCAqIDAuMzU7XG5cbiAgICAgICAgaWYgKHRoaXMucGxheWVyLm5vZGUueSA8PSAtMjUwKSB7XG4gICAgICAgICAgICB0aGlzLmxvc2VMaWZlKCk7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoIXRoaXMubGV2ZWxDbGVhcmVkICYmIHRoaXMucGxheWVyLm5vZGUueCA+PSB0aGlzLmZsYWdYKSB7XG4gICAgICAgICAgICB0aGlzLm9uUmVhY2hGbGFncG9sZSgpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgdGhpcy5zY29yZVRpbWVyICs9IGR0O1xuICAgICAgICBpZiAodGhpcy5wbGF5ZXIubm9kZS54ID49IHRoaXMubmV4dFRhcmdldCkge1xuICAgICAgICAgICAgdGhpcy51cGRhdGVTY29yZSh0aGlzLnNjb3JlICsgMSk7XG4gICAgICAgICAgICB0aGlzLm5leHRUYXJnZXQgKz0gdGhpcy5zY29yZUludGVydmFsO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHRoaXMuc2NvcmVUaW1lciA+PSAxKSB7XG4gICAgICAgICAgICB0aGlzLnNjb3JlVGltZXIgPSAwO1xuICAgICAgICAgICAgdGhpcy51cGRhdGVTY29yZSh0aGlzLnNjb3JlICsgMSk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAodGhpcy5kZWJ1Z0NvbGxpZGVyKSB7XG4gICAgICAgICAgICB0aGlzLmRlYnVnQ29sbGlkZXIueSA9IDIyO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgZ2FtZVN0YXJ0KCkge1xuICAgICAgICB0aGlzLnN0YXJ0SWNvbi5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5pbkdhbWUgPSB0cnVlO1xuICAgICAgICB0aGlzLmxldmVsQ2xlYXJlZCA9IGZhbHNlO1xuICAgICAgICB0aGlzLmJ1aWxkV29ybGQxMSgpO1xuXG4gICAgICAgIGlmICh0aGlzLnNjb3JlID4gdGhpcy5oaWdoZXN0U2NvcmUpIHtcbiAgICAgICAgICAgIHRoaXMudXBkYXRlSGlnaGVzdFNjb3JlKHRoaXMuc2NvcmUpO1xuICAgICAgICB9XG5cbiAgICAgICAgdGhpcy51cGRhdGVTY29yZSgwKTtcbiAgICAgICAgdGhpcy5jb2lucyA9IDA7XG4gICAgICAgIHRoaXMubGl2ZXMgPSB0aGlzLm1heExpdmVzO1xuICAgICAgICB0aGlzLnJlbWFpblRpbWUgPSB0aGlzLnRvdGFsVGltZTtcbiAgICAgICAgdGhpcy5zY29yZVRpbWVyID0gMDtcbiAgICAgICAgdGhpcy51cGRhdGVMaWZlTGFiZWwoKTtcbiAgICAgICAgdGhpcy51cGRhdGVUaW1lckxhYmVsKCk7XG4gICAgICAgIHRoaXMudXBkYXRlQ29pbkxhYmVsKCk7XG5cbiAgICAgICAgdGhpcy5wbGF5ZXIubm9kZS5hY3RpdmUgPSB0cnVlO1xuICAgICAgICB0aGlzLnBsYXllci5zZXRSZWJvcm5Qb3NpdGlvbihjYy52Mih0aGlzLnRpbGVUb1goMiksIHRoaXMuZ3JvdW5kVG9wWSArIDEpKTtcbiAgICAgICAgdGhpcy5wbGF5ZXIuc2V0SG9yaXpvbnRhbEJvdW5kcyh0aGlzLnRpbGVUb1goMCkgLSA4LCB0aGlzLnRpbGVUb1godGhpcy5zdGFnZVRpbGVMZW5ndGgpKTtcbiAgICAgICAgdGhpcy5wbGF5ZXIucmVib3JuKCk7XG5cbiAgICAgICAgdGhpcy5jYW1lcmEucG9zaXRpb24gPSBjYy52Mih0aGlzLnRpbGVUb1goOCksIHRoaXMuY2FtZXJhQmFzZVkpO1xuICAgICAgICB0aGlzLm5leHRUYXJnZXQgPSB0aGlzLnBsYXllci5ub2RlLnggKyB0aGlzLnNjb3JlSW50ZXJ2YWw7XG5cbiAgICAgICAgY2MuYXVkaW9FbmdpbmUucGxheU11c2ljKHRoaXMuYmdtLCB0cnVlKTtcbiAgICB9XG5cbiAgICBnYW1lUGF1c2UoKSB7XG4gICAgICAgIHRoaXMucGF1c2UgPSAhdGhpcy5wYXVzZTtcbiAgICAgICAgaWYgKHRoaXMucGF1c2UpIHtcbiAgICAgICAgICAgIHRoaXMucGF1c2VJY29uLmFjdGl2ZSA9IHRydWU7XG4gICAgICAgICAgICB0aGlzLnNjaGVkdWxlT25jZSgoKSA9PiBjYy5nYW1lLnBhdXNlKCksIDAuMSk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0aGlzLnBhdXNlSWNvbi5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgICAgIGNjLmdhbWUucmVzdW1lKCk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBnYW1lT3ZlcigpIHtcbiAgICAgICAgaWYgKHRoaXMuc3RhcnRJY29uKSB7IHRoaXMuc3RhcnRJY29uLmFjdGl2ZSA9IGZhbHNlOyB9XG4gICAgICAgIHRoaXMucGxheWVyLm5vZGUuYWN0aXZlID0gZmFsc2U7XG4gICAgICAgIHRoaXMuaW5HYW1lID0gZmFsc2U7XG4gICAgICAgIGNjLmF1ZGlvRW5naW5lLnN0b3BNdXNpYygpO1xuICAgICAgICBTdGFydHVwTWdyLnNhdmVTY29yZSh0aGlzLnBsYXllck5hbWUsIHRoaXMuc2NvcmUpO1xuICAgICAgICBpZiAodGhpcy5zdGFydHVwTWdyQ29tcCkgeyB0aGlzLnN0YXJ0dXBNZ3JDb21wLnNob3codGhpcy5zY29yZSk7IH1cbiAgICB9XG5cbiAgICBsb3NlTGlmZSgpIHtcbiAgICAgICAgaWYgKCF0aGlzLmluR2FtZSkge1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgdGhpcy5saXZlcyAtPSAxO1xuICAgICAgICB0aGlzLnVwZGF0ZUxpZmVMYWJlbCgpO1xuICAgICAgICB0aGlzLnBsYXllci5wbGF5ZXJEaWUoKTtcblxuICAgICAgICBpZiAodGhpcy5saXZlcyA8PSAwKSB7XG4gICAgICAgICAgICB0aGlzLmdhbWVPdmVyKCk7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICB0aGlzLnBsYXllci5yZWJvcm4oKTtcbiAgICAgICAgdGhpcy5jYW1lcmEucG9zaXRpb24gPSBjYy52Mih0aGlzLnRpbGVUb1goOCksIHRoaXMuY2FtZXJhQmFzZVkpO1xuICAgIH1cblxuICAgIG9uRW5lbXlLaWxsZWQoKSB7XG4gICAgICAgIHRoaXMudXBkYXRlU2NvcmUodGhpcy5zY29yZSArIDEwKTtcbiAgICB9XG5cbiAgICBvblBsYXllckRhbWFnZWQoKSB7XG4gICAgICAgIGlmICghdGhpcy5pbkdhbWUpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLmxvc2VMaWZlKCk7XG4gICAgfVxuXG4gICAgZ2FtZUVuZCgpIHtcbiAgICAgICAgY2MuZ2FtZS5lbmQoKTtcbiAgICB9XG5cbiAgICBzZXRQbGF5ZXJOYW1lKG5hbWU6IHN0cmluZykge1xuICAgICAgICB0aGlzLnBsYXllck5hbWUgPSAobmFtZSB8fCAnUExBWUVSJykudHJpbSgpIHx8ICdQTEFZRVInO1xuICAgIH1cblxuICAgIHByaXZhdGUgYXBwbHlMZXZlbENvbmZpZyhsZXZlbDogbnVtYmVyKSB7XG4gICAgICAgIHRoaXMuc2VsZWN0ZWRMZXZlbCA9IGxldmVsO1xuICAgICAgICBpZiAobGV2ZWwgPT09IDIpIHtcbiAgICAgICAgICAgIHRoaXMudG90YWxUaW1lID0gOTU7XG4gICAgICAgICAgICB0aGlzLmxldmVsRW5lbXlSYXRlID0gMC4xMjtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRoaXMudG90YWxUaW1lID0gMTIwO1xuICAgICAgICAgICAgdGhpcy5sZXZlbEVuZW15UmF0ZSA9IDAuMDg7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5yZW1haW5UaW1lID0gdGhpcy50b3RhbFRpbWU7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBvbktleURvd24oZXZlbnQ6IGNjLkV2ZW50LkV2ZW50S2V5Ym9hcmQpIHtcbiAgICAgICAgaWYgKHRoaXMuaW5HYW1lKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoZXZlbnQua2V5Q29kZSA9PT0gY2MubWFjcm8uS0VZW1wiMVwiXSkge1xuICAgICAgICAgICAgdGhpcy5hcHBseUxldmVsQ29uZmlnKDEpO1xuICAgICAgICB9IGVsc2UgaWYgKGV2ZW50LmtleUNvZGUgPT09IGNjLm1hY3JvLktFWVtcIjJcIl0pIHtcbiAgICAgICAgICAgIHRoaXMuYXBwbHlMZXZlbENvbmZpZygyKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHByaXZhdGUgZW5zdXJlSHVkKCkge1xuICAgICAgICAvLyBIaWRlIGxlZ2FjeSBzY2VuZSBzY29yZS90aW1lciBub2RlcyBzbyBvbmx5IHRoZSBIVUQgc3RyaXAgaXMgdmlzaWJsZVxuICAgICAgICBpZiAodGhpcy5zY29yZU5vZGUpIHsgdGhpcy5zY29yZU5vZGUuYWN0aXZlID0gZmFsc2U7IH1cbiAgICAgICAgaWYgKHRoaXMuaGlnaGVzdFNjb3JlTm9kZSkgeyB0aGlzLmhpZ2hlc3RTY29yZU5vZGUuYWN0aXZlID0gZmFsc2U7IH1cbiAgICAgICAgaWYgKHRoaXMudGltZXJMYWJlbCkgeyB0aGlzLnRpbWVyTGFiZWwubm9kZS5hY3RpdmUgPSBmYWxzZTsgfVxuXG4gICAgICAgIGlmICghdGhpcy5saWZlTGFiZWwpIHtcbiAgICAgICAgICAgIHRoaXMubGlmZUxhYmVsID0gdGhpcy5jcmVhdGVIdWRMYWJlbChcIkxpZmVMYWJlbFwiLCBjYy52MigtMzkwLCAyMjApLCAyMCk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKCF0aGlzLmxldmVsSGludExhYmVsKSB7XG4gICAgICAgICAgICB0aGlzLmxldmVsSGludExhYmVsID0gdGhpcy5jcmVhdGVIdWRMYWJlbChcIkxldmVsSGludFwiLCBjYy52MigwLCAtMjAwKSwgMTYpO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gUmVtb3ZlIHN0YWxlIEhVRCBzdHJpcCBhbmQgaGVhcnRzIHJvdyBmcm9tIHByZXZpb3VzIGdhbWUgc2Vzc2lvblxuICAgICAgICBjb25zdCBzdGFsZSA9IHRoaXMubm9kZS5nZXRDaGlsZEJ5TmFtZShcIkhVRFN0cmlwXCIpO1xuICAgICAgICBpZiAoc3RhbGUpIHsgc3RhbGUuZGVzdHJveSgpOyB9XG4gICAgICAgIGNvbnN0IHN0YWxlSGVhcnRzID0gdGhpcy5ub2RlLmdldENoaWxkQnlOYW1lKFwiSGVhcnRzUm93XCIpO1xuICAgICAgICBpZiAoc3RhbGVIZWFydHMpIHsgc3RhbGVIZWFydHMuZGVzdHJveSgpOyB9XG5cbiAgICAgICAgY29uc3Qgc3RyaXAgPSBuZXcgY2MuTm9kZShcIkhVRFN0cmlwXCIpO1xuICAgICAgICBzdHJpcC5wYXJlbnQgPSB0aGlzLm5vZGU7XG4gICAgICAgIHRoaXMuYnVpbGRIdWRTdHJpcChzdHJpcCk7XG5cbiAgICAgICAgLy8gSGVhcnRzIHJvdyDigJMgb3V0c2lkZSB0aGUgc3RyaXAgc28gYml0bWFwIGZvbnQgaXMgTk9UIGFwcGxpZWQgdG8gaXRcbiAgICAgICAgY29uc3QgaGVhcnRzTm9kZSA9IG5ldyBjYy5Ob2RlKFwiSGVhcnRzUm93XCIpO1xuICAgICAgICBoZWFydHNOb2RlLnBhcmVudCA9IHRoaXMubm9kZTtcbiAgICAgICAgaGVhcnRzTm9kZS5wb3NpdGlvbiA9IGNjLnYyKC0zODUsIDI1Mik7XG4gICAgICAgIGhlYXJ0c05vZGUuY29sb3IgPSBuZXcgY2MuQ29sb3IoMjU1LCA4MCwgODAsIDI1NSk7XG4gICAgICAgIGNvbnN0IGhlYXJ0c0xibCA9IGhlYXJ0c05vZGUuYWRkQ29tcG9uZW50KGNjLkxhYmVsKTtcbiAgICAgICAgaGVhcnRzTGJsLnN0cmluZyA9ICdcXHUyNjY1IFxcdTI2NjUgXFx1MjY2NSc7XG4gICAgICAgIGhlYXJ0c0xibC5mb250U2l6ZSA9IDE4O1xuICAgICAgICBoZWFydHNMYmwubGluZUhlaWdodCA9IDIwO1xuICAgICAgICBoZWFydHNMYmwuaG9yaXpvbnRhbEFsaWduID0gY2MuTGFiZWwuSG9yaXpvbnRhbEFsaWduLkxFRlQ7XG4gICAgICAgIHRoaXMuaHVkSGVhcnRzTGFiZWwgPSBoZWFydHNMYmw7XG5cbiAgICAgICAgY2MubG9hZGVyLmxvYWRSZXMoJ3doaXRlX2ZvbnQnLCBjYy5CaXRtYXBGb250LCAoZXJyOiBFcnJvciwgZm9udDogY2MuQml0bWFwRm9udCkgPT4ge1xuICAgICAgICAgICAgaWYgKGVyciB8fCAhZm9udCkgeyBjYy53YXJuKCdbSFVEXSB3aGl0ZV9mb250IG5vdCBsb2FkZWQ6JywgZXJyKTsgcmV0dXJuOyB9XG4gICAgICAgICAgICBjb25zdCBsYWJlbHMgPSBzdHJpcC5nZXRDb21wb25lbnRzSW5DaGlsZHJlbihjYy5MYWJlbCk7XG4gICAgICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGxhYmVscy5sZW5ndGg7IGkrKykge1xuICAgICAgICAgICAgICAgIGxhYmVsc1tpXS5mb250ID0gZm9udDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgLyoqIEJ1aWxkcyB0aGUgdG9wIE1hcmlvLXN0eWxlIEhVRCBzdHJpcCAoTUFSSU8vc2NvcmUsIGNvaW7Dl2NvdW50LCBXT1JMRCwgVElNRSkuICovXG4gICAgcHJpdmF0ZSBidWlsZEh1ZFN0cmlwKHN0cmlwOiBjYy5Ob2RlKSB7XG4gICAgICAgIGNvbnN0IFNDQUxFID0gMjtcbiAgICAgICAgY29uc3QgVE9QID0gMzAwO1xuICAgICAgICBjb25zdCBWQUxfWSA9IFRPUCAtIDI0O1xuXG4gICAgICAgIC8vIC0tLSBNQVJJTyArIHNjb3JlIChsZWZ0KSAtLS1cbiAgICAgICAgdGhpcy5odWRNYWtlTGFiZWwoc3RyaXAsICdNQVJJTycsIGNjLnYyKC0zNjUsIFRPUCksIFNDQUxFKTtcbiAgICAgICAgY29uc3Qgc2NvcmVOb2RlID0gdGhpcy5odWRNYWtlTGFiZWwoc3RyaXAsICcwMDAwMDAnLCBjYy52MigtMzY1LCBWQUxfWSksIFNDQUxFKTtcbiAgICAgICAgdGhpcy5odWRTY29yZUxhYmVsID0gc2NvcmVOb2RlLmdldENvbXBvbmVudChjYy5MYWJlbCk7XG5cbiAgICAgICAgLy8gLS0tIENvaW4gaWNvbiAtLS1cbiAgICAgICAgY29uc3QgY29pbkljb25Ob2RlID0gbmV3IGNjLk5vZGUoJ0NvaW5JY29uJyk7XG4gICAgICAgIGNvaW5JY29uTm9kZS5wYXJlbnQgPSBzdHJpcDtcbiAgICAgICAgY29pbkljb25Ob2RlLnBvc2l0aW9uID0gY2MudjIoLTE0OCwgVE9QIC0gMTIpO1xuICAgICAgICBjb2luSWNvbk5vZGUuc2NhbGUgPSBTQ0FMRTtcbiAgICAgICAgY2MubG9hZGVyLmxvYWRSZXMoJ2l0ZW1zJywgY2MuU3ByaXRlQXRsYXMsIChlcnI6IEVycm9yLCBhdGxhczogY2MuU3ByaXRlQXRsYXMpID0+IHtcbiAgICAgICAgICAgIGlmIChlcnIgfHwgIWF0bGFzKSB7IHJldHVybjsgfVxuICAgICAgICAgICAgY29uc3Qgc3AgPSBjb2luSWNvbk5vZGUuYWRkQ29tcG9uZW50KGNjLlNwcml0ZSk7XG4gICAgICAgICAgICBzcC5zaXplTW9kZSA9IGNjLlNwcml0ZS5TaXplTW9kZS5SQVc7XG4gICAgICAgICAgICBjb25zdCBmcmFtZSA9IGF0bGFzLmdldFNwcml0ZUZyYW1lKCdpdGVtc18xJyk7XG4gICAgICAgICAgICBpZiAoZnJhbWUpIHsgc3Auc3ByaXRlRnJhbWUgPSBmcmFtZTsgfVxuICAgICAgICB9KTtcblxuICAgICAgICAvLyAtLS0gQ29pbiBjb3VudCAoWCArIDItZGlnaXQgbnVtYmVyKSAtLS1cbiAgICAgICAgY29uc3QgY29pbk5vZGUgPSB0aGlzLmh1ZE1ha2VMYWJlbChzdHJpcCwgJ1gwMCcsIGNjLnYyKC0xMTgsIFRPUCAtIDEyKSwgU0NBTEUpO1xuICAgICAgICB0aGlzLmh1ZENvaW5MYWJlbCA9IGNvaW5Ob2RlLmdldENvbXBvbmVudChjYy5MYWJlbCk7XG5cbiAgICAgICAgLy8gLS0tIFdPUkxEICsgd29ybGQgSUQgKGNlbnRlcikgLS0tXG4gICAgICAgIHRoaXMuaHVkTWFrZUxhYmVsKHN0cmlwLCAnV09STEQnLCBjYy52MigzNSwgVE9QKSwgU0NBTEUpO1xuICAgICAgICAvLyBcIjEtMVwiIHVzZXMgYSBwbGFpbiB3aGl0ZSBzeXN0ZW0gbGFiZWwgc2luY2UgYml0bWFwIGZvbnQgbGFja3MgdGhlIGRhc2hcbiAgICAgICAgY29uc3Qgd29ybGRWYWxOb2RlID0gbmV3IGNjLk5vZGUoJ1dvcmxkVmFsJyk7XG4gICAgICAgIHdvcmxkVmFsTm9kZS5wYXJlbnQgPSBzdHJpcDtcbiAgICAgICAgd29ybGRWYWxOb2RlLnBvc2l0aW9uID0gY2MudjIoNjAsIFZBTF9ZKTtcbiAgICAgICAgd29ybGRWYWxOb2RlLmNvbG9yID0gY2MuQ29sb3IuV0hJVEU7XG4gICAgICAgIGNvbnN0IHdvcmxkTGJsID0gd29ybGRWYWxOb2RlLmFkZENvbXBvbmVudChjYy5MYWJlbCk7XG4gICAgICAgIHdvcmxkTGJsLnN0cmluZyA9ICcxLTEnO1xuICAgICAgICB3b3JsZExibC5mb250U2l6ZSA9IDE2O1xuICAgICAgICB3b3JsZExibC5saW5lSGVpZ2h0ID0gMTg7XG5cbiAgICAgICAgLy8gLS0tIFRJTUUgKyBjb3VudGRvd24gKHJpZ2h0LCBwdXNoZWQgdG8gdGhlIGZhci1yaWdodCBzZWN0aW9uKSAtLS1cbiAgICAgICAgdGhpcy5odWRNYWtlTGFiZWwoc3RyaXAsICdUSU1FJywgY2MudjIoMzAwLCBUT1ApLCBTQ0FMRSk7XG4gICAgICAgIGNvbnN0IHRpbWVOb2RlID0gdGhpcy5odWRNYWtlTGFiZWwoc3RyaXAsICc0MDAnLCBjYy52MigzMTYsIFZBTF9ZKSwgU0NBTEUpO1xuICAgICAgICB0aGlzLmh1ZFRpbWVMYWJlbCA9IHRpbWVOb2RlLmdldENvbXBvbmVudChjYy5MYWJlbCk7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBodWRNYWtlTGFiZWwocGFyZW50OiBjYy5Ob2RlLCB0ZXh0OiBzdHJpbmcsIHBvczogY2MuVmVjMiwgc2NhbGU6IG51bWJlcik6IGNjLk5vZGUge1xuICAgICAgICBjb25zdCBub2RlID0gbmV3IGNjLk5vZGUoKTtcbiAgICAgICAgbm9kZS5wYXJlbnQgPSBwYXJlbnQ7XG4gICAgICAgIG5vZGUucG9zaXRpb24gPSBwb3M7XG4gICAgICAgIG5vZGUuc2NhbGUgPSBzY2FsZTtcbiAgICAgICAgbm9kZS5jb2xvciA9IGNjLkNvbG9yLldISVRFO1xuICAgICAgICBjb25zdCBsYmwgPSBub2RlLmFkZENvbXBvbmVudChjYy5MYWJlbCk7XG4gICAgICAgIGxibC5zdHJpbmcgPSB0ZXh0O1xuICAgICAgICBsYmwuaG9yaXpvbnRhbEFsaWduID0gY2MuTGFiZWwuSG9yaXpvbnRhbEFsaWduLkxFRlQ7XG4gICAgICAgIHJldHVybiBub2RlO1xuICAgIH1cblxuICAgIHByaXZhdGUgY3JlYXRlSHVkTGFiZWwobmFtZTogc3RyaW5nLCBwb3M6IGNjLlZlYzIsIGZvbnRTaXplOiBudW1iZXIpOiBjYy5MYWJlbCB7XG4gICAgICAgIGNvbnN0IG5vZGUgPSBuZXcgY2MuTm9kZShuYW1lKTtcbiAgICAgICAgbm9kZS5wYXJlbnQgPSB0aGlzLm5vZGU7XG4gICAgICAgIG5vZGUucG9zaXRpb24gPSBwb3M7XG4gICAgICAgIGNvbnN0IGxhYmVsID0gbm9kZS5hZGRDb21wb25lbnQoY2MuTGFiZWwpO1xuICAgICAgICBsYWJlbC5mb250U2l6ZSA9IGZvbnRTaXplO1xuICAgICAgICBsYWJlbC5saW5lSGVpZ2h0ID0gZm9udFNpemUgKyA2O1xuICAgICAgICByZXR1cm4gbGFiZWw7XG4gICAgfVxuXG4gICAgb25Db2luQ29sbGVjdGVkKCkge1xuICAgICAgICB0aGlzLmNvaW5zICs9IDE7XG4gICAgICAgIHRoaXMudXBkYXRlU2NvcmUodGhpcy5zY29yZSArIDIwMCk7XG4gICAgICAgIHRoaXMudXBkYXRlQ29pbkxhYmVsKCk7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSB1cGRhdGVMaWZlTGFiZWwoKSB7XG4gICAgICAgIGlmICh0aGlzLmxpZmVMYWJlbCkge1xuICAgICAgICAgICAgdGhpcy5saWZlTGFiZWwuc3RyaW5nID0gYExJRkU6ICR7dGhpcy5saXZlc31gO1xuICAgICAgICB9XG4gICAgICAgIGlmICh0aGlzLmh1ZEhlYXJ0c0xhYmVsKSB7XG4gICAgICAgICAgICBsZXQgcyA9ICcnO1xuICAgICAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLm1heExpdmVzOyBpKyspIHtcbiAgICAgICAgICAgICAgICBpZiAoaSA+IDApIHsgcyArPSAnICc7IH1cbiAgICAgICAgICAgICAgICBzICs9IGkgPCB0aGlzLmxpdmVzID8gJ1xcdTI2NjUnIDogJ1xcdTI2NjEnO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgdGhpcy5odWRIZWFydHNMYWJlbC5zdHJpbmcgPSBzO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgcHJpdmF0ZSB1cGRhdGVDb2luTGFiZWwoKSB7XG4gICAgICAgIGlmICh0aGlzLmh1ZENvaW5MYWJlbCkge1xuICAgICAgICAgICAgY29uc3QgbiA9IHRoaXMuY29pbnMgPCAxMDAgPyB0aGlzLmNvaW5zIDogOTk7XG4gICAgICAgICAgICB0aGlzLmh1ZENvaW5MYWJlbC5zdHJpbmcgPSAnWCcgKyAobiA8IDEwID8gJzAnICsgbiA6ICcnICsgbik7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwcml2YXRlIHVwZGF0ZVRpbWVyTGFiZWwoKSB7XG4gICAgICAgIGlmICh0aGlzLnRpbWVyTGFiZWwpIHtcbiAgICAgICAgICAgIHRoaXMudGltZXJMYWJlbC5zdHJpbmcgPSBgVElNRTogJHtNYXRoLmNlaWwodGhpcy5yZW1haW5UaW1lKX1gO1xuICAgICAgICB9XG4gICAgICAgIGlmICh0aGlzLmh1ZFRpbWVMYWJlbCkge1xuICAgICAgICAgICAgdGhpcy5odWRUaW1lTGFiZWwuc3RyaW5nID0gTWF0aC5jZWlsKHRoaXMucmVtYWluVGltZSkudG9TdHJpbmcoKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHByaXZhdGUgdXBkYXRlTGV2ZWxIaW50KCkge1xuICAgICAgICBpZiAoIXRoaXMubGV2ZWxIaW50TGFiZWwpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICh0aGlzLmxldmVsQ2xlYXJlZCkge1xuICAgICAgICAgICAgdGhpcy5sZXZlbEhpbnRMYWJlbC5zdHJpbmcgPSBcIldPUkxEIDEtMSBDTEVBUlwiO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgdGhpcy5sZXZlbEhpbnRMYWJlbC5zdHJpbmcgPSBgV29ybGQgMS0xIChwcmVzcyAxLzIpLCBjbGljayBzdGFydCB0byBwbGF5YDtcbiAgICB9XG5cbiAgICBwcml2YXRlIHVwZGF0ZUhpZ2hlc3RTY29yZShzY29yZTogbnVtYmVyKSB7XG4gICAgICAgIHRoaXMuaGlnaGVzdFNjb3JlID0gc2NvcmU7XG4gICAgICAgIHRoaXMuaGlnaGVzdFNjb3JlTm9kZS5nZXRDb21wb25lbnQoY2MuTGFiZWwpLnN0cmluZyA9IChBcnJheSg0KS5qb2luKFwiMFwiKSArIHRoaXMuaGlnaGVzdFNjb3JlLnRvU3RyaW5nKCkpLnNsaWNlKC00KTtcbiAgICB9XG5cbiAgICBwcml2YXRlIHVwZGF0ZVNjb3JlKHNjb3JlOiBudW1iZXIpIHtcbiAgICAgICAgdGhpcy5zY29yZSA9IHNjb3JlO1xuICAgICAgICBjb25zdCBwYWRkZWQgPSAoJzAwMDAwMCcgKyB0aGlzLnNjb3JlKS5zbGljZSgtNik7XG4gICAgICAgIGlmICh0aGlzLnNjb3JlTm9kZSkge1xuICAgICAgICAgICAgdGhpcy5zY29yZU5vZGUuZ2V0Q29tcG9uZW50KGNjLkxhYmVsKS5zdHJpbmcgPSBwYWRkZWQuc2xpY2UoLTQpO1xuICAgICAgICB9XG4gICAgICAgIGlmICh0aGlzLmh1ZFNjb3JlTGFiZWwpIHtcbiAgICAgICAgICAgIHRoaXMuaHVkU2NvcmVMYWJlbC5zdHJpbmcgPSBwYWRkZWQ7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwcml2YXRlIHRpbGVUb1godGlsZUluZGV4OiBudW1iZXIpOiBudW1iZXIge1xuICAgICAgICByZXR1cm4gdGhpcy5zdGFnZVN0YXJ0WCArIHRpbGVJbmRleCAqIHRoaXMudGlsZVNpemU7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBidWlsZFdvcmxkMTEoKSB7XG4gICAgICAgIHRoaXMucGxhdGZvcm1zLnJlbW92ZUFsbENoaWxkcmVuKCk7XG4gICAgICAgIHRoaXMuZGlzYWJsZUxlZ2FjeUdlb21ldHJ5KCk7XG5cbiAgICAgICAgY29uc3QgZ3JvdW5kU2VnbWVudHMgPSBbXG4gICAgICAgICAgICBbMCwgODJdLFxuICAgICAgICAgICAgWzg1LCAxMzJdLFxuICAgICAgICAgICAgWzEzNiwgMTY3XSxcbiAgICAgICAgICAgIFsxNzAsIDIwNV0sXG4gICAgICAgIF07XG5cbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBncm91bmRTZWdtZW50cy5sZW5ndGg7IGkrKykge1xuICAgICAgICAgICAgdGhpcy5zcGF3bkdyb3VuZFNlZ21lbnQoZ3JvdW5kU2VnbWVudHNbaV1bMF0sIGdyb3VuZFNlZ21lbnRzW2ldWzFdKTtcbiAgICAgICAgfVxuXG4gICAgICAgIHRoaXMuc3Bhd25FbmVteSh0aGlzLnRpbGVUb1goMjIpLCB0aGlzLmdyb3VuZFRvcFkgKyAxMSk7XG5cbiAgICAgICAgdGhpcy5zcGF3bkJyaWNrQmxvY2sodGhpcy50aWxlVG9YKDE2KSwgdGhpcy5ncm91bmRUb3BZICsgNTIpO1xuICAgICAgICB0aGlzLnNwYXduUXVlc3Rpb25CbG9jayh0aGlzLnRpbGVUb1goMTcpLCB0aGlzLmdyb3VuZFRvcFkgKyA1Mik7XG4gICAgICAgIHRoaXMuc3Bhd25Ccmlja0Jsb2NrKHRoaXMudGlsZVRvWCgxOCksIHRoaXMuZ3JvdW5kVG9wWSArIDUyKTtcbiAgICAgICAgdGhpcy5zcGF3blF1ZXN0aW9uQmxvY2sodGhpcy50aWxlVG9YKDE5KSwgdGhpcy5ncm91bmRUb3BZICsgNTIpO1xuICAgICAgICB0aGlzLnNwYXduQnJpY2tCbG9jayh0aGlzLnRpbGVUb1goMjApLCB0aGlzLmdyb3VuZFRvcFkgKyA1Mik7XG4gICAgICAgIHRoaXMuc3Bhd25RdWVzdGlvbkJsb2NrKHRoaXMudGlsZVRvWCgyNCksIHRoaXMuZ3JvdW5kVG9wWSArIDg0KTtcblxuICAgICAgICB0aGlzLnNwYXduUGlwZSgzOCwgMik7XG4gICAgICAgIHRoaXMuc3Bhd25QaXBlKDQ2LCAzKTtcbiAgICAgICAgdGhpcy5zcGF3blBpcGUoNTYsIDQpO1xuICAgICAgICB0aGlzLnNwYXduUGlwZSg2NiwgNCk7XG4gICAgICAgIHRoaXMuc3Bhd25FbmVteSh0aGlzLnRpbGVUb1goNTApLCB0aGlzLmdyb3VuZFRvcFkgKyAxMSk7XG4gICAgICAgIHRoaXMuc3Bhd25FbmVteSh0aGlzLnRpbGVUb1goNTMpLCB0aGlzLmdyb3VuZFRvcFkgKyAxMSk7XG5cbiAgICAgICAgdGhpcy5zcGF3bkJsb2NrUGxhdGZvcm0odGhpcy50aWxlVG9YKDkyKSwgdGhpcy5ncm91bmRUb3BZICsgNDQsIDIpO1xuICAgICAgICB0aGlzLnNwYXduQmxvY2tQbGF0Zm9ybSh0aGlzLnRpbGVUb1goOTgpLCB0aGlzLmdyb3VuZFRvcFkgKyA3NiwgMik7XG4gICAgICAgIHRoaXMuc3Bhd25CbG9ja1BsYXRmb3JtKHRoaXMudGlsZVRvWCgxMDMpLCB0aGlzLmdyb3VuZFRvcFkgKyA2MCwgMyk7XG4gICAgICAgIHRoaXMuc3Bhd25FbmVteSh0aGlzLnRpbGVUb1goMTExKSwgdGhpcy5ncm91bmRUb3BZICsgMTEpO1xuXG4gICAgICAgIGZvciAobGV0IHN0ZXAgPSAwOyBzdGVwIDwgODsgc3RlcCsrKSB7XG4gICAgICAgICAgICBjb25zdCB0eCA9IDE4MiArIHN0ZXA7XG4gICAgICAgICAgICBmb3IgKGxldCBoID0gMDsgaCA8PSBzdGVwOyBoKyspIHtcbiAgICAgICAgICAgICAgICB0aGlzLnNwYXduQnJpY2tCbG9jayh0aGlzLnRpbGVUb1godHgpLCB0aGlzLmdyb3VuZFRvcFkgKyA4ICsgaCAqIHRoaXMudGlsZVNpemUpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgdGhpcy5zcGF3bkZsYWdwb2xlKDIwMCk7XG5cbiAgICAgICAgLy8gQ29pbnM6IHJvdyBhYm92ZSBncm91bmQgbmVhciBzdGFydFxuICAgICAgICBmb3IgKGxldCB0ID0gMTsgdCA8PSAxMTsgdCsrKSB7XG4gICAgICAgICAgICB0aGlzLnNwYXduQ29pbih0aGlzLnRpbGVUb1godCksIHRoaXMuZ3JvdW5kVG9wWSArIDI4KTtcbiAgICAgICAgfVxuICAgICAgICAvLyBDb2luczogc21hbGwgY2x1c3RlciBhZnRlciBmaXJzdCBwaXBlIHNlY3Rpb25cbiAgICAgICAgZm9yIChsZXQgdCA9IDExMjsgdCA8PSAxMTg7IHQrKykge1xuICAgICAgICAgICAgdGhpcy5zcGF3bkNvaW4odGhpcy50aWxlVG9YKHQpLCB0aGlzLmdyb3VuZFRvcFkgKyAyOCk7XG4gICAgICAgIH1cbiAgICAgICAgLy8gQ29pbnM6IGFib3ZlIHRoZSBzdGVwIHB5cmFtaWQgYXBwcm9hY2hcbiAgICAgICAgZm9yIChsZXQgdCA9IDE1NjsgdCA8PSAxNjI7IHQrKykge1xuICAgICAgICAgICAgdGhpcy5zcGF3bkNvaW4odGhpcy50aWxlVG9YKHQpLCB0aGlzLmdyb3VuZFRvcFkgKyAyOCk7XG4gICAgICAgIH1cblxuICAgICAgICB0aGlzLmZsYWdYID0gdGhpcy50aWxlVG9YKDIwMCk7XG4gICAgICAgIHRoaXMuY2FtZXJhTWF4WCA9IHRoaXMudGlsZVRvWCh0aGlzLnN0YWdlVGlsZUxlbmd0aCAtIDkpO1xuICAgIH1cblxuICAgIHByaXZhdGUgZGlzYWJsZUxlZ2FjeUdlb21ldHJ5KCkge1xuICAgICAgICBjb25zdCBmbG9vciA9IGNjLmZpbmQoXCJDYW52YXMvR2FtZS9mbG9vclwiKTtcbiAgICAgICAgaWYgKGZsb29yKSB7XG4gICAgICAgICAgICBmbG9vci5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgICAgIGNvbnN0IGZsb29yQ29sID0gZmxvb3IuZ2V0Q29tcG9uZW50KGNjLlBoeXNpY3NCb3hDb2xsaWRlcik7XG4gICAgICAgICAgICBpZiAoZmxvb3JDb2wpIHtcbiAgICAgICAgICAgICAgICBmbG9vckNvbC5lbmFibGVkID0gZmFsc2U7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCB3YWxsTm9kZSA9IGNjLmZpbmQoXCJDYW52YXMvR2FtZS93YWxsXCIpO1xuICAgICAgICBpZiAod2FsbE5vZGUpIHtcbiAgICAgICAgICAgIGNvbnN0IHdhbGxDb2xzID0gd2FsbE5vZGUuZ2V0Q29tcG9uZW50cyhjYy5QaHlzaWNzQm94Q29sbGlkZXIpO1xuICAgICAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCB3YWxsQ29scy5sZW5ndGg7IGkrKykge1xuICAgICAgICAgICAgICAgIHdhbGxDb2xzW2ldLmVuYWJsZWQgPSBmYWxzZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cblxuICAgIHByaXZhdGUgc3Bhd25Hcm91bmRTZWdtZW50KHN0YXJ0VGlsZTogbnVtYmVyLCBlbmRUaWxlOiBudW1iZXIpIHtcbiAgICAgICAgY29uc3QgdGlsZUNvdW50ID0gZW5kVGlsZSAtIHN0YXJ0VGlsZSArIDE7XG4gICAgICAgIGNvbnN0IHdpZHRoID0gdGlsZUNvdW50ICogdGhpcy50aWxlU2l6ZTtcbiAgICAgICAgY29uc3QgY2VudGVyWCA9IHRoaXMudGlsZVRvWChzdGFydFRpbGUpICsgd2lkdGggLyAyIC0gdGhpcy50aWxlU2l6ZSAvIDI7XG4gICAgICAgIGNvbnN0IGNlbnRlclkgPSB0aGlzLmdyb3VuZFRvcFkgLSB0aGlzLnRpbGVTaXplIC8gMjtcblxuICAgICAgICBjb25zdCBub2RlID0gbmV3IGNjLk5vZGUoXCJHcm91bmRTZWdtZW50XCIpO1xuICAgICAgICBub2RlLnBhcmVudCA9IHRoaXMucGxhdGZvcm1zO1xuICAgICAgICBub2RlLnBvc2l0aW9uID0gY2MudjIoY2VudGVyWCwgY2VudGVyWSk7XG5cbiAgICAgICAgY29uc3QgcmIgPSBub2RlLmFkZENvbXBvbmVudChjYy5SaWdpZEJvZHkpO1xuICAgICAgICByYi50eXBlID0gY2MuUmlnaWRCb2R5VHlwZS5TdGF0aWM7XG5cbiAgICAgICAgY29uc3QgY29sbGlkZXIgPSBub2RlLmFkZENvbXBvbmVudChjYy5QaHlzaWNzQm94Q29sbGlkZXIpO1xuICAgICAgICBjb2xsaWRlci5zaXplID0gY2Muc2l6ZSh3aWR0aCwgdGhpcy50aWxlU2l6ZSk7XG4gICAgICAgIGNvbGxpZGVyLmFwcGx5KCk7XG5cbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aWxlQ291bnQ7IGkrKykge1xuICAgICAgICAgICAgdGhpcy5kcmF3VGlsZShub2RlLCAoaSAtICh0aWxlQ291bnQgLSAxKSAvIDIpICogdGhpcy50aWxlU2l6ZSwgMCwgbmV3IGNjLkNvbG9yKDIxOCwgMTYwLCA5NCwgMjU1KSwgbmV3IGNjLkNvbG9yKDEyMCwgNzIsIDI4LCAyNTUpKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHByaXZhdGUgc3Bhd25QaXBlKHRpbGVYOiBudW1iZXIsIGhlaWdodFRpbGVzOiBudW1iZXIpIHtcbiAgICAgICAgY29uc3Qgd2lkdGhUaWxlcyA9IDI7XG4gICAgICAgIGNvbnN0IHdpZHRoID0gd2lkdGhUaWxlcyAqIHRoaXMudGlsZVNpemU7XG4gICAgICAgIGNvbnN0IGhlaWdodCA9IGhlaWdodFRpbGVzICogdGhpcy50aWxlU2l6ZTtcbiAgICAgICAgY29uc3QgY2VudGVyWCA9IHRoaXMudGlsZVRvWCh0aWxlWCkgKyB3aWR0aCAvIDIgLSB0aGlzLnRpbGVTaXplIC8gMjtcbiAgICAgICAgY29uc3QgY2VudGVyWSA9IHRoaXMuZ3JvdW5kVG9wWSArIGhlaWdodCAvIDI7XG5cbiAgICAgICAgY29uc3QgcGlwZSA9IG5ldyBjYy5Ob2RlKFwiUGlwZVwiKTtcbiAgICAgICAgcGlwZS5wYXJlbnQgPSB0aGlzLnBsYXRmb3JtcztcbiAgICAgICAgcGlwZS5wb3NpdGlvbiA9IGNjLnYyKGNlbnRlclgsIGNlbnRlclkpO1xuXG4gICAgICAgIGNvbnN0IHJiID0gcGlwZS5hZGRDb21wb25lbnQoY2MuUmlnaWRCb2R5KTtcbiAgICAgICAgcmIudHlwZSA9IGNjLlJpZ2lkQm9keVR5cGUuU3RhdGljO1xuXG4gICAgICAgIGNvbnN0IGNvbGxpZGVyID0gcGlwZS5hZGRDb21wb25lbnQoY2MuUGh5c2ljc0JveENvbGxpZGVyKTtcbiAgICAgICAgY29sbGlkZXIuc2l6ZSA9IGNjLnNpemUod2lkdGgsIGhlaWdodCk7XG4gICAgICAgIGNvbGxpZGVyLmFwcGx5KCk7XG5cbiAgICAgICAgZm9yIChsZXQgeCA9IDA7IHggPCB3aWR0aFRpbGVzOyB4KyspIHtcbiAgICAgICAgICAgIGZvciAobGV0IHkgPSAwOyB5IDwgaGVpZ2h0VGlsZXM7IHkrKykge1xuICAgICAgICAgICAgICAgIHRoaXMuZHJhd1RpbGUoXG4gICAgICAgICAgICAgICAgICAgIHBpcGUsXG4gICAgICAgICAgICAgICAgICAgICh4IC0gKHdpZHRoVGlsZXMgLSAxKSAvIDIpICogdGhpcy50aWxlU2l6ZSxcbiAgICAgICAgICAgICAgICAgICAgKHkgLSAoaGVpZ2h0VGlsZXMgLSAxKSAvIDIpICogdGhpcy50aWxlU2l6ZSxcbiAgICAgICAgICAgICAgICAgICAgbmV3IGNjLkNvbG9yKDc2LCAxODAsIDc2LCAyNTUpLFxuICAgICAgICAgICAgICAgICAgICBuZXcgY2MuQ29sb3IoMjIsIDkwLCAyMiwgMjU1KSxcbiAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBzcGF3bkJsb2NrUGxhdGZvcm0oeDogbnVtYmVyLCB5OiBudW1iZXIsIGJsb2NrQ291bnQ6IG51bWJlcik6IGNjLlZlYzIge1xuICAgICAgICBjb25zdCBub2RlID0gbmV3IGNjLk5vZGUoXCJCbG9ja1BsYXRmb3JtXCIpO1xuICAgICAgICBub2RlLnBhcmVudCA9IHRoaXMucGxhdGZvcm1zO1xuICAgICAgICBub2RlLnBvc2l0aW9uID0gY2MudjIoeCwgeSk7XG5cbiAgICAgICAgY29uc3QgcmIgPSBub2RlLmFkZENvbXBvbmVudChjYy5SaWdpZEJvZHkpO1xuICAgICAgICByYi50eXBlID0gY2MuUmlnaWRCb2R5VHlwZS5TdGF0aWM7XG5cbiAgICAgICAgY29uc3QgY29sbGlkZXIgPSBub2RlLmFkZENvbXBvbmVudChjYy5QaHlzaWNzQm94Q29sbGlkZXIpO1xuICAgICAgICBjb2xsaWRlci5zaXplID0gY2Muc2l6ZSh0aGlzLnRpbGVTaXplICogYmxvY2tDb3VudCwgdGhpcy50aWxlU2l6ZSk7XG4gICAgICAgIGNvbGxpZGVyLmFwcGx5KCk7XG5cbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBibG9ja0NvdW50OyBpKyspIHtcbiAgICAgICAgICAgIHRoaXMuZHJhd1RpbGUobm9kZSwgKGkgLSAoYmxvY2tDb3VudCAtIDEpIC8gMikgKiB0aGlzLnRpbGVTaXplLCAwLCBuZXcgY2MuQ29sb3IoMjM4LCAxODAsIDk2LCAyNTUpLCBuZXcgY2MuQ29sb3IoMTIwLCA3MiwgMjgsIDI1NSkpO1xuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIG5vZGUucG9zaXRpb247XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBzcGF3bkJyaWNrQmxvY2soeDogbnVtYmVyLCB5OiBudW1iZXIpIHtcbiAgICAgICAgY29uc3Qgbm9kZSA9IG5ldyBjYy5Ob2RlKFwiQnJpY2tCbG9ja1wiKTtcbiAgICAgICAgbm9kZS5wYXJlbnQgPSB0aGlzLnBsYXRmb3JtcztcbiAgICAgICAgbm9kZS5wb3NpdGlvbiA9IGNjLnYyKHgsIHkpO1xuXG4gICAgICAgIGNvbnN0IHJiID0gbm9kZS5hZGRDb21wb25lbnQoY2MuUmlnaWRCb2R5KTtcbiAgICAgICAgcmIudHlwZSA9IGNjLlJpZ2lkQm9keVR5cGUuU3RhdGljO1xuXG4gICAgICAgIHJiLmVuYWJsZWRDb250YWN0TGlzdGVuZXIgPSB0cnVlO1xuXG4gICAgICAgIGNvbnN0IGNvbGxpZGVyID0gbm9kZS5hZGRDb21wb25lbnQoY2MuUGh5c2ljc0JveENvbGxpZGVyKTtcbiAgICAgICAgY29sbGlkZXIuc2l6ZSA9IGNjLnNpemUodGhpcy50aWxlU2l6ZSwgdGhpcy50aWxlU2l6ZSk7XG4gICAgICAgIGNvbGxpZGVyLmFwcGx5KCk7XG5cbiAgICAgICAgdGhpcy5kcmF3VGlsZShub2RlLCAwLCAwLCBuZXcgY2MuQ29sb3IoMTg2LCA5NiwgNDYsIDI1NSksIG5ldyBjYy5Db2xvcig5MiwgNDYsIDE2LCAyNTUpKTtcbiAgICAgICAgbm9kZS5hZGRDb21wb25lbnQoQnJpY2tCbG9jayk7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBzcGF3blF1ZXN0aW9uQmxvY2soeDogbnVtYmVyLCB5OiBudW1iZXIpIHtcbiAgICAgICAgY29uc3QgYmxvY2tOb2RlID0gbmV3IGNjLk5vZGUoXCJRdWVzdGlvbkJsb2NrXCIpO1xuICAgICAgICBibG9ja05vZGUucGFyZW50ID0gdGhpcy5wbGF0Zm9ybXM7XG4gICAgICAgIGJsb2NrTm9kZS5wb3NpdGlvbiA9IGNjLnYyKHgsIHkpO1xuXG4gICAgICAgIGNvbnN0IHJiID0gYmxvY2tOb2RlLmFkZENvbXBvbmVudChjYy5SaWdpZEJvZHkpO1xuICAgICAgICByYi50eXBlID0gY2MuUmlnaWRCb2R5VHlwZS5TdGF0aWM7XG5cbiAgICAgICAgcmIuZW5hYmxlZENvbnRhY3RMaXN0ZW5lciA9IHRydWU7XG5cbiAgICAgICAgY29uc3QgY29sbGlkZXIgPSBibG9ja05vZGUuYWRkQ29tcG9uZW50KGNjLlBoeXNpY3NCb3hDb2xsaWRlcik7XG4gICAgICAgIGNvbGxpZGVyLnNpemUgPSBjYy5zaXplKHRoaXMudGlsZVNpemUsIHRoaXMudGlsZVNpemUpO1xuICAgICAgICBjb2xsaWRlci5hcHBseSgpO1xuXG4gICAgICAgIHRoaXMuZHJhd1RpbGUoYmxvY2tOb2RlLCAwLCAwLCBuZXcgY2MuQ29sb3IoMjQ1LCAxNzgsIDM5LCAyNTUpLCBuZXcgY2MuQ29sb3IoMTI0LCA3OCwgMjgsIDI1NSkpO1xuXG4gICAgICAgIGNvbnN0IGxhYmVsTm9kZSA9IG5ldyBjYy5Ob2RlKFwiTWFya1wiKTtcbiAgICAgICAgbGFiZWxOb2RlLnBhcmVudCA9IGJsb2NrTm9kZTtcbiAgICAgICAgY29uc3QgbGFiZWwgPSBsYWJlbE5vZGUuYWRkQ29tcG9uZW50KGNjLkxhYmVsKTtcbiAgICAgICAgbGFiZWwuc3RyaW5nID0gXCI/XCI7XG4gICAgICAgIGxhYmVsLmZvbnRTaXplID0gMTQ7XG4gICAgICAgIGxhYmVsLmxpbmVIZWlnaHQgPSAxNjtcblxuICAgICAgICBibG9ja05vZGUuYWRkQ29tcG9uZW50KFF1ZXN0aW9uQmxvY2spO1xuICAgIH1cblxuICAgIHByaXZhdGUgc3Bhd25FbmVteSh4OiBudW1iZXIsIHk6IG51bWJlcikge1xuICAgICAgICBjb25zdCBlbmVteU5vZGUgPSBuZXcgY2MuTm9kZShcIkVuZW15XCIpO1xuICAgICAgICBlbmVteU5vZGUucGFyZW50ID0gdGhpcy5wbGF0Zm9ybXM7XG4gICAgICAgIGVuZW15Tm9kZS5wb3NpdGlvbiA9IGNjLnYyKHgsIHkpO1xuXG4gICAgICAgIGNvbnN0IHJiID0gZW5lbXlOb2RlLmFkZENvbXBvbmVudChjYy5SaWdpZEJvZHkpO1xuICAgICAgICByYi50eXBlID0gY2MuUmlnaWRCb2R5VHlwZS5EeW5hbWljO1xuICAgICAgICByYi5ncmF2aXR5U2NhbGUgPSAxO1xuICAgICAgICByYi5maXhlZFJvdGF0aW9uID0gdHJ1ZTtcblxuICAgICAgICByYi5lbmFibGVkQ29udGFjdExpc3RlbmVyID0gdHJ1ZTtcblxuICAgICAgICBjb25zdCBjb2xsaWRlciA9IGVuZW15Tm9kZS5hZGRDb21wb25lbnQoY2MuUGh5c2ljc0JveENvbGxpZGVyKTtcbiAgICAgICAgY29sbGlkZXIuc2l6ZSA9IGNjLnNpemUoMTQsIDE0KTtcbiAgICAgICAgY29sbGlkZXIuYXBwbHkoKTtcblxuICAgICAgICBlbmVteU5vZGUuYWRkQ29tcG9uZW50KEVuZW15KTtcbiAgICB9XG5cbiAgICBwcml2YXRlIHNwYXduRmxhZ3BvbGUodGlsZVg6IG51bWJlcikge1xuICAgICAgICBjb25zdCB4ID0gdGhpcy50aWxlVG9YKHRpbGVYKTtcbiAgICAgICAgY29uc3QgcG9sZUhlaWdodCA9IDkgKiB0aGlzLnRpbGVTaXplO1xuICAgICAgICBjb25zdCBjZW50ZXJZID0gdGhpcy5ncm91bmRUb3BZICsgcG9sZUhlaWdodCAvIDI7XG5cbiAgICAgICAgY29uc3QgcG9sZSA9IG5ldyBjYy5Ob2RlKFwiRmxhZ1BvbGVcIik7XG4gICAgICAgIHBvbGUucGFyZW50ID0gdGhpcy5wbGF0Zm9ybXM7XG4gICAgICAgIHBvbGUucG9zaXRpb24gPSBjYy52Mih4LCBjZW50ZXJZKTtcblxuICAgICAgICBjb25zdCByYiA9IHBvbGUuYWRkQ29tcG9uZW50KGNjLlJpZ2lkQm9keSk7XG4gICAgICAgIHJiLnR5cGUgPSBjYy5SaWdpZEJvZHlUeXBlLlN0YXRpYztcblxuICAgICAgICBjb25zdCBjb2xsaWRlciA9IHBvbGUuYWRkQ29tcG9uZW50KGNjLlBoeXNpY3NCb3hDb2xsaWRlcik7XG4gICAgICAgIGNvbGxpZGVyLnNlbnNvciA9IHRydWU7XG4gICAgICAgIGNvbGxpZGVyLnNpemUgPSBjYy5zaXplKDEyLCBwb2xlSGVpZ2h0KTtcbiAgICAgICAgY29sbGlkZXIuYXBwbHkoKTtcblxuICAgICAgICBjb25zdCBnID0gcG9sZS5hZGRDb21wb25lbnQoY2MuR3JhcGhpY3MpO1xuICAgICAgICBnLnN0cm9rZUNvbG9yID0gbmV3IGNjLkNvbG9yKDI0MCwgMjQwLCAyNDAsIDI1NSk7XG4gICAgICAgIGcubGluZVdpZHRoID0gMztcbiAgICAgICAgZy5tb3ZlVG8oMCwgLXBvbGVIZWlnaHQgLyAyKTtcbiAgICAgICAgZy5saW5lVG8oMCwgcG9sZUhlaWdodCAvIDIpO1xuICAgICAgICBnLnN0cm9rZSgpO1xuXG4gICAgICAgIGNvbnN0IGZsYWcgPSBuZXcgY2MuTm9kZShcIkZsYWdcIik7XG4gICAgICAgIGZsYWcucGFyZW50ID0gcG9sZTtcbiAgICAgICAgZmxhZy5wb3NpdGlvbiA9IGNjLnYyKDEwLCBwb2xlSGVpZ2h0IC8gMiAtIDI0KTtcbiAgICAgICAgY29uc3QgZmcgPSBmbGFnLmFkZENvbXBvbmVudChjYy5HcmFwaGljcyk7XG4gICAgICAgIGZnLmZpbGxDb2xvciA9IG5ldyBjYy5Db2xvcig5NiwgMjIwLCA5NiwgMjU1KTtcbiAgICAgICAgZmcubW92ZVRvKDAsIDEwKTtcbiAgICAgICAgZmcubGluZVRvKDI0LCA0KTtcbiAgICAgICAgZmcubGluZVRvKDAsIC0yKTtcbiAgICAgICAgZmcuY2xvc2UoKTtcbiAgICAgICAgZmcuZmlsbCgpO1xuICAgIH1cblxuICAgIHByaXZhdGUgZHJhd1RpbGUocGFyZW50OiBjYy5Ob2RlLCB4OiBudW1iZXIsIHk6IG51bWJlciwgZmlsbDogY2MuQ29sb3IsIHN0cm9rZTogY2MuQ29sb3IpIHtcbiAgICAgICAgY29uc3QgdGlsZSA9IG5ldyBjYy5Ob2RlKFwiVGlsZVwiKTtcbiAgICAgICAgdGlsZS5wYXJlbnQgPSBwYXJlbnQ7XG4gICAgICAgIHRpbGUucG9zaXRpb24gPSBjYy52Mih4LCB5KTtcblxuICAgICAgICBjb25zdCBnID0gdGlsZS5hZGRDb21wb25lbnQoY2MuR3JhcGhpY3MpO1xuICAgICAgICBnLmZpbGxDb2xvciA9IGZpbGw7XG4gICAgICAgIGcucmVjdCgtdGhpcy50aWxlU2l6ZSAvIDIsIC10aGlzLnRpbGVTaXplIC8gMiwgdGhpcy50aWxlU2l6ZSAtIDEsIHRoaXMudGlsZVNpemUgLSAxKTtcbiAgICAgICAgZy5maWxsKCk7XG4gICAgICAgIGcuc3Ryb2tlQ29sb3IgPSBzdHJva2U7XG4gICAgICAgIGcubGluZVdpZHRoID0gMS41O1xuICAgICAgICBnLnJlY3QoLXRoaXMudGlsZVNpemUgLyAyLCAtdGhpcy50aWxlU2l6ZSAvIDIsIHRoaXMudGlsZVNpemUgLSAxLCB0aGlzLnRpbGVTaXplIC0gMSk7XG4gICAgICAgIGcuc3Ryb2tlKCk7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBzcGF3bkNvaW4oeDogbnVtYmVyLCB5OiBudW1iZXIpIHtcbiAgICAgICAgY29uc3Qgbm9kZSA9IG5ldyBjYy5Ob2RlKCdDb2luJyk7XG4gICAgICAgIG5vZGUucGFyZW50ID0gdGhpcy5wbGF0Zm9ybXM7XG4gICAgICAgIG5vZGUucG9zaXRpb24gPSBjYy52Mih4LCB5KTtcblxuICAgICAgICBjb25zdCByYiA9IG5vZGUuYWRkQ29tcG9uZW50KGNjLlJpZ2lkQm9keSk7XG4gICAgICAgIHJiLnR5cGUgPSBjYy5SaWdpZEJvZHlUeXBlLlN0YXRpYztcbiAgICAgICAgcmIuZW5hYmxlZENvbnRhY3RMaXN0ZW5lciA9IHRydWU7XG5cbiAgICAgICAgY29uc3QgY29sbGlkZXIgPSBub2RlLmFkZENvbXBvbmVudChjYy5QaHlzaWNzQm94Q29sbGlkZXIpO1xuICAgICAgICBjb2xsaWRlci5zZW5zb3IgPSB0cnVlO1xuICAgICAgICBjb2xsaWRlci5zaXplID0gY2Muc2l6ZSgxMCwgMTYpO1xuICAgICAgICBjb2xsaWRlci5hcHBseSgpO1xuXG4gICAgICAgIG5vZGUuYWRkQ29tcG9uZW50KENvaW4pO1xuICAgIH1cblxuICAgIHByaXZhdGUgb25SZWFjaEZsYWdwb2xlKCkge1xuICAgICAgICB0aGlzLmxldmVsQ2xlYXJlZCA9IHRydWU7XG4gICAgICAgIHRoaXMuaW5HYW1lID0gZmFsc2U7XG4gICAgICAgIHRoaXMudXBkYXRlU2NvcmUodGhpcy5zY29yZSArIDUwKTtcbiAgICAgICAgaWYgKHRoaXMuc3RhcnRJY29uKSB7IHRoaXMuc3RhcnRJY29uLmFjdGl2ZSA9IGZhbHNlOyB9XG4gICAgICAgIGNjLmF1ZGlvRW5naW5lLnN0b3BNdXNpYygpO1xuICAgICAgICBTdGFydHVwTWdyLnNhdmVTY29yZSh0aGlzLnBsYXllck5hbWUsIHRoaXMuc2NvcmUpO1xuICAgICAgICBpZiAodGhpcy5zdGFydHVwTWdyQ29tcCkgeyB0aGlzLnN0YXJ0dXBNZ3JDb21wLnNob3codGhpcy5zY29yZSk7IH1cbiAgICB9XG5cbiAgICBwcml2YXRlIGZpbmROb2RlQnlOYW1lKHJvb3Q6IGNjLk5vZGUsIG5hbWU6IHN0cmluZyk6IGNjLk5vZGUge1xuICAgICAgICBpZiAoIXJvb3QpIHtcbiAgICAgICAgICAgIHJldHVybiBudWxsO1xuICAgICAgICB9XG4gICAgICAgIGlmIChyb290Lm5hbWUgPT09IG5hbWUpIHtcbiAgICAgICAgICAgIHJldHVybiByb290O1xuICAgICAgICB9XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgcm9vdC5jaGlsZHJlbkNvdW50OyBpKyspIHtcbiAgICAgICAgICAgIGNvbnN0IGZvdW5kID0gdGhpcy5maW5kTm9kZUJ5TmFtZShyb290LmNoaWxkcmVuW2ldLCBuYW1lKTtcbiAgICAgICAgICAgIGlmIChmb3VuZCkge1xuICAgICAgICAgICAgICAgIHJldHVybiBmb3VuZDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG59XG4iXX0=