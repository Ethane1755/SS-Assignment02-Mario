import Player from "./Player";

const { ccclass, property } = cc._decorator;

@ccclass
export default class QuestionBlock extends cc.Component {
    @property()
    bumpHeight: number = 8;

    @property()
    debugLogs: boolean = true;

    private used: boolean = false;

    onBeginContact(contact: cc.PhysicsContact, selfCollider: cc.PhysicsCollider, otherCollider: cc.PhysicsCollider) {
        if (this.debugLogs) {
            cc.log(`[QuestionBlock] contact with=${otherCollider.node.name} used=${this.used}`);
        }

        if (this.used) return;

        const player = this.getPlayerFromCollider(otherCollider);
        if (!player) {
            if (this.debugLogs) {
                cc.log("[QuestionBlock] ignored: collider is not player (or parent has no Player component)");
            }
            return;
        }

        const normal = contact.getWorldManifold().normal;
        const hitFromBelow = normal.y < -0.45;
        if (this.debugLogs) {
            cc.log(`[QuestionBlock] normal=(${normal.x.toFixed(2)}, ${normal.y.toFixed(2)}) hitFromBelow=${hitFromBelow}`);
        }
        if (!hitFromBelow) {
            if (this.debugLogs) {
                cc.log("[QuestionBlock] ignored: not hit from below");
            }
            return;
        }

        this.used = true;
        selfCollider.enabled = false;
        if (this.debugLogs) {
            cc.log("[QuestionBlock] triggered: applying mushroom buff and breaking block");
        }
        player.applyMushroomBuff();

        this.node.runAction(
            cc.sequence(
                cc.moveBy(0.06, cc.v2(0, this.bumpHeight)),
                cc.moveBy(0.08, cc.v2(0, -this.bumpHeight)),
                cc.callFunc(() => this.node.destroy()),
            ),
        );
    }

    private getPlayerFromCollider(collider: cc.PhysicsCollider): Player | null {
        const direct = collider.getComponent("Player") as Player;
        if (direct) {
            return direct;
        }

        if (collider.node.parent) {
            return collider.node.parent.getComponent("Player") as Player;
        }

        return null;
    }
}
