"use strict";
cc._RF.push(module, 'a3e6dBne/JI4rscTjPZ8hyF', 'Platform');
// Scripts/Platform.ts

Object.defineProperty(exports, "__esModule", { value: true });
var Player_1 = require("./Player");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var Platform = /** @class */ (function (_super) {
    __extends(Platform, _super);
    function Platform() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.isTouched = false;
        _this.anim = null;
        _this.moveSpeed = 50;
        _this.camera = null;
        return _this;
    }
    Platform.prototype.start = function () {
        this.anim = this.getComponent(cc.Animation);
        this.camera = cc.find('Canvas/Main Camera');
        if (this.node.name == "Conveyor") {
            var sx = Math.abs(this.node.scaleX || 1);
            this.node.scaleX = (Math.random() >= 0.5) ? sx : -sx;
            this.moveSpeed *= this.node.scaleX;
        }
        else if (this.node.name == "Normal") {
            var canMove = (Math.random() > 0.8) ? true : false;
            if (canMove) {
                var moveDir = (Math.random() > 0.5) ? "v" : "h";
                var delayTime = Math.random() * 2;
                this.platformMove(moveDir, delayTime);
            }
        }
    };
    Platform.prototype.update = function (dt) {
        if (this.camera.x - this.node.x >= 300)
            this.platformDestroy();
    };
    Platform.prototype.playAnim = function () {
        if (this.anim)
            this.anim.play();
    };
    Platform.prototype.platformDestroy = function () {
        this.node.destroy();
    };
    Platform.prototype.platformMove = function (moveDir, delayTime) {
        var _this = this;
        var easeRate = 2;
        var delta = (moveDir === "v") ? cc.v2(0, 50) : cc.v2(50, 0);
        var move1 = cc.moveBy(2, delta).easing(cc.easeInOut(easeRate));
        var move2 = cc.moveBy(2, delta.neg()).easing(cc.easeInOut(easeRate));
        var action = cc.repeatForever(cc.sequence(move1, move2));
        this.scheduleOnce(function () {
            if (cc.isValid(_this.node)) {
                _this.node.runAction(action);
            }
        }, delayTime);
    };
    Platform.prototype.onBeginContact = function (contact, selfCollider, otherCollider) {
        if (otherCollider.node.name !== "player")
            return;
        this.isTouched = true;
    };
    Platform.prototype.onEndContact = function (contact, selfCollider, otherCollider) {
        if (otherCollider.node.name !== "player")
            return;
        this.isTouched = false;
        if (this.node.name === "Conveyor") {
            var player = otherCollider.getComponent(Player_1.default);
            if (player)
                player.setConveyorFactor(1);
            var rb = otherCollider.getComponent(cc.RigidBody);
            if (rb)
                rb.linearVelocity = cc.v2(0, rb.linearVelocity.y);
        }
    };
    Platform.prototype.onPreSolve = function (contact, selfCollider, otherCollider) {
        if (otherCollider.node.name !== "player")
            return;
        if (this.node.name === "Conveyor") {
            var player = otherCollider.getComponent(Player_1.default);
            if (player)
                player.setConveyorFactor(this.moveSpeed > 0 ? 1.35 : 0.65);
            var rb = otherCollider.getComponent(cc.RigidBody);
            if (rb)
                rb.linearVelocity = cc.v2(0, rb.linearVelocity.y);
        }
    };
    Platform = __decorate([
        ccclass
    ], Platform);
    return Platform;
}(cc.Component));
exports.default = Platform;

cc._RF.pop();