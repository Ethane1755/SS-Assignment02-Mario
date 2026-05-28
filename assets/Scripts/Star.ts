// @ts-nocheck
const { ccclass, property } = cc._decorator;

const STAR_FRAMES = ['items_49', 'items_50', 'items_51', 'items_58'];

@ccclass
export default class Star extends cc.Component {
    @property()
    moveSpeed: number = 55;

    @property({ type: cc.AudioClip })
    pickupSound: cc.AudioClip = null;

    private dir: number = 1;
    private rb: cc.RigidBody = null;
    private spriteComp: cc.Sprite = null;
    private atlas: cc.SpriteAtlas = null;
    private frameIdx: number = 0;

    start() {
        this.rb = this.getComponent(cc.RigidBody);
        this.dir = Math.random() > 0.5 ? 1 : -1;
        this.spriteComp = this.getComponent(cc.Sprite) || this.node.addComponent(cc.Sprite);
        this.spriteComp.sizeMode = cc.Sprite.SizeMode.RAW;

        cc.loader.loadRes('items', cc.SpriteAtlas, (err: Error, atlas: cc.SpriteAtlas) => {
            if (err || !atlas || !cc.isValid(this.node)) {
                return;
            }
            this.atlas = atlas;
            this.applyFrame();
            this.schedule(this.advanceFrame, 0.12);
        });

        this.node.runAction(
            cc.repeatForever(
                cc.sequence(
                    cc.scaleTo(0.12, 1.15, 0.9),
                    cc.scaleTo(0.12, 0.92, 1.12),
                    cc.scaleTo(0.12, 1, 1),
                ),
            ),
        );

        this.scheduleOnce(() => {
            if (cc.isValid(this.node)) this.node.destroy();
        }, 12);
    }

    update() {
        if (!this.rb) return;
        this.rb.linearVelocity = cc.v2(this.moveSpeed * this.dir, this.rb.linearVelocity.y);
    }

    private advanceFrame() {
        this.frameIdx = (this.frameIdx + 1) % STAR_FRAMES.length;
        this.applyFrame();
    }

    private applyFrame() {
        if (!this.atlas || !this.spriteComp) return;
        const frame = this.atlas.getSpriteFrame(STAR_FRAMES[this.frameIdx]);
        if (frame) {
            this.spriteComp.spriteFrame = frame;
            this.node.width = 16;
            this.node.height = 16;
        }
    }

    onBeginContact(contact: cc.PhysicsContact, _self: cc.PhysicsCollider, otherCollider: cc.PhysicsCollider) {
        const playerComp: any = otherCollider.getComponent('Player')
            || (otherCollider.node.parent && otherCollider.node.parent.getComponent('Player'));
        if (playerComp) {
            if (this.pickupSound) {
                cc.audioEngine.playEffect(this.pickupSound, false);
            }
            if (typeof playerComp.grantStarPower === 'function') {
                playerComp.grantStarPower(3);
            } else if (typeof playerComp.grantInvincible === 'function') {
                playerComp.grantInvincible(3);
            }
            const mgrNode = cc.find('Canvas/Main Camera/GameMgr');
            const mgr: any = mgrNode && mgrNode.getComponent('GameMgr');
            if (mgr && typeof mgr.onStarCollected === 'function') {
                mgr.onStarCollected();
            }
            this.node.destroy();
            return;
        }

        const normal = contact.getWorldManifold().normal;
        if (Math.abs(normal.x) > 0.5) {
            this.dir *= -1;
        }
    }
}