import Player from "./Player";

const { ccclass, property } = cc._decorator;

@ccclass
export default class Mushroom extends cc.Component {
    @property()
    moveSpeed: number = 45;

    private dir: number = 1;

    private rb: cc.RigidBody = null;

    start() {
        this.rb = this.getComponent(cc.RigidBody);
        this.dir = Math.random() > 0.5 ? 1 : -1;

        this.scheduleOnce(() => {
            if (cc.isValid(this.node)) this.node.destroy();
        }, 12);
    }

    update() {
        if (!this.rb) return;
        this.rb.linearVelocity = cc.v2(this.moveSpeed * this.dir, this.rb.linearVelocity.y);
    }

    onBeginContact(contact: cc.PhysicsContact, selfCollider: cc.PhysicsCollider, otherCollider: cc.PhysicsCollider) {
        if (otherCollider.node.name === "wall") {
            this.dir *= -1;
            return;
        }

        if (otherCollider.node.name !== "player") return;

        const player = otherCollider.getComponent(Player);
        if (player) {
            player.applyMushroomBuff();
        }
        this.node.destroy();
    }
}
