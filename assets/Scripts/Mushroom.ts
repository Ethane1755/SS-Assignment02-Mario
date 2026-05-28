// @ts-nocheck
const { ccclass, property } = cc._decorator;

@ccclass
export default class Mushroom extends cc.Component {
    @property()
    moveSpeed: number = 45;

    @property({ type: cc.AudioClip })
    pickupSound: cc.AudioClip = null;

    private dir: number = 1;
    private rb: cc.RigidBody = null;

    start() {
        this.rb = this.getComponent(cc.RigidBody);
        this.dir = Math.random() > 0.5 ? 1 : -1;

        // Load items atlas and set mushroom sprite frame
        cc.loader.loadRes('items', cc.SpriteAtlas, (err: Error, atlas: cc.SpriteAtlas) => {
            if (err || !cc.isValid(this.node)) return;
            const spriteComp = this.getComponent(cc.Sprite) || this.node.addComponent(cc.Sprite);
            spriteComp.sizeMode = cc.Sprite.SizeMode.RAW;
            const frame = atlas.getSpriteFrame('items_46');
            if (frame) {
                spriteComp.spriteFrame = frame;
                this.node.width = 16;
                this.node.height = 16;
            }
        });

        this.scheduleOnce(() => {
            if (cc.isValid(this.node)) this.node.destroy();
        }, 12);
    }

    update() {
        if (!this.rb) return;
        this.rb.linearVelocity = cc.v2(this.moveSpeed * this.dir, this.rb.linearVelocity.y);
    }

    onBeginContact(contact: cc.PhysicsContact, selfCollider: cc.PhysicsCollider, otherCollider: cc.PhysicsCollider) {
        // Use string-based lookup to avoid a circular import chain
        const playerComp: any = otherCollider.getComponent('Player')
            || (otherCollider.node.parent && otherCollider.node.parent.getComponent('Player'));
        if (playerComp) {
            if (this.pickupSound) {
                cc.audioEngine.playEffect(this.pickupSound, false);
            }
            const mgrNode = cc.find('Canvas/Main Camera/GameMgr');
            const mgr: any = mgrNode && mgrNode.getComponent('GameMgr');
            if (mgr && typeof mgr.onMushroomCollected === 'function') {
                mgr.onMushroomCollected();
            }
            if (typeof playerComp.applyMushroomBuff === 'function') {
                playerComp.applyMushroomBuff();
            } else if (typeof playerComp.applyTempSizeBuff === 'function') {
                playerComp.applyTempSizeBuff(1.5, 5);
            }
            this.node.destroy();
            return;
        }

        // Bounce off any horizontal wall/solid
        const normal = contact.getWorldManifold().normal;
        if (Math.abs(normal.x) > 0.5) {
            this.dir *= -1;
        }
    }
}
