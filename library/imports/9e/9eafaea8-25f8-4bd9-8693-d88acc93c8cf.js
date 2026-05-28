"use strict";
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