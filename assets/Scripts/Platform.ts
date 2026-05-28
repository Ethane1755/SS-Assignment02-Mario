import Player from "./Player";

const { ccclass, property } = cc._decorator;

@ccclass
export default class Platform extends cc.Component {

    protected isTouched: boolean = false;

    private anim: cc.Animation = null;

    private moveSpeed: number = 50;

    private camera: cc.Node = null;

    start() {
        this.anim = this.getComponent(cc.Animation);

        this.camera = cc.find('Canvas/Main Camera');

        if (this.node.name == "Conveyor") {
            const sx = Math.abs(this.node.scaleX || 1);
            this.node.scaleX = (Math.random() >= 0.5) ? sx : -sx;
            this.moveSpeed *= this.node.scaleX;
        }
        else if(this.node.name == "Normal")
        {
            let canMove = (Math.random() > 0.8) ? true : false;
            if(canMove)
            {
                let moveDir = (Math.random() > 0.5) ? "v" : "h";
                let delayTime = Math.random() * 2;
                this.platformMove(moveDir, delayTime);
            }
        }
    }

    update(dt)
    {   
        if(this.camera.x - this.node.x >= 300)
            this.platformDestroy();
    }

    playAnim() {
        if(this.anim)
            this.anim.play();
    }

    platformDestroy()
    {
        this.node.destroy();
    }

    platformMove(moveDir: string, delayTime: number)
    {
        let easeRate: number = 2;
        const delta = (moveDir === "v") ? cc.v2(0, 50) : cc.v2(50, 0);

        const move1 = cc.moveBy(2, delta).easing(cc.easeInOut(easeRate));
        const move2 = cc.moveBy(2, delta.neg()).easing(cc.easeInOut(easeRate));

        const action = cc.repeatForever(cc.sequence(move1, move2));

        this.scheduleOnce(() => {
            if (cc.isValid(this.node)) {
                this.node.runAction(action);
            }
        }, delayTime);
    }

  onBeginContact(contact: cc.PhysicsContact, selfCollider: cc.PhysicsCollider, otherCollider: cc.PhysicsCollider) {
    if (otherCollider.node.name !== "player") return;
    this.isTouched = true;
}

onEndContact(contact: cc.PhysicsContact, selfCollider: cc.PhysicsCollider, otherCollider: cc.PhysicsCollider) {
    if (otherCollider.node.name !== "player") return;
    this.isTouched = false;

    if (this.node.name === "Conveyor") {
        const player = otherCollider.getComponent(Player);
        if (player) player.setConveyorFactor(1);

        const rb = otherCollider.getComponent(cc.RigidBody);
        if (rb) rb.linearVelocity = cc.v2(0, rb.linearVelocity.y);
    }
}

onPreSolve(contact: cc.PhysicsContact, selfCollider: cc.PhysicsCollider, otherCollider: cc.PhysicsCollider) {
    if (otherCollider.node.name !== "player") return;

    if (this.node.name === "Conveyor") {
        const player = otherCollider.getComponent(Player);
        if (player) player.setConveyorFactor(this.moveSpeed > 0 ? 1.35 : 0.65);

        const rb = otherCollider.getComponent(cc.RigidBody);
        if (rb) rb.linearVelocity = cc.v2(0, rb.linearVelocity.y);
    }
}

}
