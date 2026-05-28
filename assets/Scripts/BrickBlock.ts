// @ts-nocheck
import Player from "./Player";

const { ccclass } = cc._decorator;

@ccclass
export default class BrickBlock extends cc.Component {
    private broken: boolean = false;

    onBeginContact(contact: cc.PhysicsContact, selfCollider: cc.PhysicsCollider, otherCollider: cc.PhysicsCollider) {
        if (this.broken || otherCollider.node.name !== "player") {
            return;
        }

        const normal = contact.getWorldManifold().normal;
        const hitFromBelow = normal.y < -0.5;
        if (!hitFromBelow) {
            return;
        }

        const player = otherCollider.getComponent(Player);
        if (player && player.canBreakBrick()) {
            this.broken = true;
            this.node.destroy();
            return;
        }

        this.node.runAction(
            cc.sequence(
                cc.moveBy(0.05, cc.v2(0, 4)),
                cc.moveBy(0.05, cc.v2(0, -4)),
            ),
        );
    }
}
