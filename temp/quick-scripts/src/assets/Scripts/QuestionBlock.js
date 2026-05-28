"use strict";
cc._RF.push(module, '7fbc2tq+ZJMuqBAAduPY1P3', 'QuestionBlock');
// Scripts/QuestionBlock.ts

Object.defineProperty(exports, "__esModule", { value: true });
// @ts-nocheck
var Mushroom_1 = require("./Mushroom");
var Star_1 = require("./Star");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var QBLOCK_ANIM_FRAMES = ['items_10', 'items_11', 'items_12', 'items_13'];
var QBLOCK_USED_FRAME = 'items_14';
var QuestionBlock = /** @class */ (function (_super) {
    __extends(QuestionBlock, _super);
    function QuestionBlock() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.bumpHeight = 8;
        _this.hitSound = null;
        _this.mushroomSound = null;
        _this.starSound = null;
        _this.debugLogs = true;
        _this.used = false;
        _this.animFrameIdx = 0;
        _this.atlas = null;
        _this.spriteComp = null;
        return _this;
    }
    QuestionBlock.prototype.start = function () {
        var _this = this;
        this.spriteComp = this.getComponent(cc.Sprite) || this.node.addComponent(cc.Sprite);
        this.spriteComp.sizeMode = cc.Sprite.SizeMode.RAW;
        this.node.width = 16;
        this.node.height = 16;
        cc.loader.loadRes('items', cc.SpriteAtlas, function (err, atlas) {
            if (err || !cc.isValid(_this.node))
                return;
            _this.atlas = atlas;
            _this.setFrame(QBLOCK_ANIM_FRAMES[0]);
            if (!_this.used) {
                _this.schedule(_this.advanceFrame, 0.25);
            }
        });
    };
    QuestionBlock.prototype.setFrame = function (frameName) {
        if (!this.atlas || !this.spriteComp)
            return;
        var frame = this.atlas.getSpriteFrame(frameName);
        if (frame) {
            this.spriteComp.spriteFrame = frame;
        }
    };
    QuestionBlock.prototype.advanceFrame = function () {
        this.animFrameIdx = (this.animFrameIdx + 1) % QBLOCK_ANIM_FRAMES.length;
        this.setFrame(QBLOCK_ANIM_FRAMES[this.animFrameIdx]);
    };
    QuestionBlock.prototype.onBeginContact = function (contact, selfCollider, otherCollider) {
        var _this = this;
        if (this.debugLogs) {
            cc.log("[QuestionBlock] contact with=" + otherCollider.node.name + " used=" + this.used);
        }
        if (this.used)
            return;
        var player = this.getPlayerFromCollider(otherCollider);
        if (!player) {
            if (this.debugLogs) {
                cc.log("[QuestionBlock] ignored: collider is not player (or parent has no Player component)");
            }
            return;
        }
        var normal = contact.getWorldManifold().normal;
        var hitFromBelow = normal.y < -0.45;
        if (this.debugLogs) {
            cc.log("[QuestionBlock] normal=(" + normal.x.toFixed(2) + ", " + normal.y.toFixed(2) + ") hitFromBelow=" + hitFromBelow);
        }
        if (!hitFromBelow) {
            if (this.debugLogs) {
                cc.log("[QuestionBlock] ignored: not hit from below");
            }
            return;
        }
        this.used = true;
        this.unschedule(this.advanceFrame);
        if (this.atlas) {
            this.setFrame(QBLOCK_USED_FRAME);
        }
        if (this.hitSound) {
            cc.audioEngine.playEffect(this.hitSound, false);
        }
        var mgrNode = cc.find('Canvas/Main Camera/GameMgr');
        var mgr = mgrNode && mgrNode.getComponent('GameMgr');
        if (mgr && typeof mgr.onQuestionBlockTriggered === 'function') {
            mgr.onQuestionBlockTriggered();
        }
        selfCollider.enabled = false;
        if (this.debugLogs) {
            cc.log("[QuestionBlock] triggered: spawning reward and breaking block");
        }
        this.spawnReward();
        this.node.runAction(cc.sequence(cc.moveBy(0.06, cc.v2(0, this.bumpHeight)), cc.moveBy(0.08, cc.v2(0, -this.bumpHeight)), cc.callFunc(function () { _this.node.active = false; })));
    };
    QuestionBlock.prototype.resetState = function () {
        if (!cc.isValid(this.node))
            return;
        this.node.stopAllActions();
        this.used = false;
        this.node.active = true;
        var col = this.getComponent(cc.PhysicsBoxCollider);
        if (col) {
            col.enabled = true;
        }
        this.animFrameIdx = 0;
        this.unschedule(this.advanceFrame);
        if (this.atlas && this.spriteComp) {
            this.setFrame(QBLOCK_ANIM_FRAMES[0]);
            this.schedule(this.advanceFrame, 0.25);
        }
    };
    QuestionBlock.prototype.spawnReward = function () {
        var rollStar = Math.random() < 0.35;
        var node = new cc.Node(rollStar ? 'Star' : 'Mushroom');
        node.parent = this.node.parent;
        node.setPosition(this.node.x, this.node.y + 20);
        node.width = 16;
        node.height = 16;
        var rb = node.addComponent(cc.RigidBody);
        rb.type = cc.RigidBodyType.Dynamic;
        rb.gravityScale = 1;
        rb.fixedRotation = true;
        rb.enabledContactListener = true;
        var col = node.addComponent(cc.PhysicsBoxCollider);
        col.size = cc.size(14, 14);
        col.apply();
        node.addComponent(cc.Sprite);
        if (rollStar) {
            var star = node.addComponent(Star_1.default);
            if (star) {
                star.pickupSound = this.starSound;
            }
        }
        else {
            var mushroom = node.addComponent(Mushroom_1.default);
            if (mushroom) {
                mushroom.pickupSound = this.mushroomSound;
            }
        }
        // Pop the reward upward on spawn
        this.scheduleOnce(function () {
            if (cc.isValid(node)) {
                var rewardRb = node.getComponent(cc.RigidBody);
                if (rewardRb) {
                    rewardRb.linearVelocity = cc.v2(0, 90);
                }
            }
        }, 0.05);
    };
    QuestionBlock.prototype.getPlayerFromCollider = function (collider) {
        var direct = collider.getComponent('Player');
        if (direct) {
            return direct;
        }
        if (collider.node.parent) {
            return collider.node.parent.getComponent('Player');
        }
        return null;
    };
    __decorate([
        property()
    ], QuestionBlock.prototype, "bumpHeight", void 0);
    __decorate([
        property({ type: cc.AudioClip })
    ], QuestionBlock.prototype, "hitSound", void 0);
    __decorate([
        property({ type: cc.AudioClip })
    ], QuestionBlock.prototype, "mushroomSound", void 0);
    __decorate([
        property({ type: cc.AudioClip })
    ], QuestionBlock.prototype, "starSound", void 0);
    __decorate([
        property()
    ], QuestionBlock.prototype, "debugLogs", void 0);
    QuestionBlock = __decorate([
        ccclass
    ], QuestionBlock);
    return QuestionBlock;
}(cc.Component));
exports.default = QuestionBlock;

cc._RF.pop();