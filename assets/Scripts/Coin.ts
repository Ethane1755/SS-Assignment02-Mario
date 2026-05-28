// @ts-nocheck
const { ccclass, property } = cc._decorator;

@ccclass
export default class Coin extends cc.Component {
    @property({ type: cc.AudioClip })
    collectSound: cc.AudioClip = null;

    start() {
        const rb = this.getComponent(cc.RigidBody);
        if (rb) {
            rb.enabledContactListener = true;
        }

        cc.loader.loadRes('items', cc.SpriteAtlas, (err: Error, atlas: cc.SpriteAtlas) => {
            if (err || !atlas) {
                cc.warn('[Coin] items atlas not loaded:', err);
                return;
            }
            const sp = this.node.getComponent(cc.Sprite) || this.node.addComponent(cc.Sprite);
            sp.sizeMode = cc.Sprite.SizeMode.RAW;
            const frame = atlas.getSpriteFrame('items_1');
            if (frame) {
                sp.spriteFrame = frame;
            }
        });
    }

    onBeginContact(
        _contact: cc.PhysicsContact,
        _self: cc.PhysicsCollider,
        other: cc.PhysicsCollider,
    ) {
        if (!other.node.getComponent('Player')) {
            return;
        }
        if (this.collectSound) {
            cc.audioEngine.playEffect(this.collectSound, false);
        }
        const mgrNode = cc.find('Canvas/Main Camera/GameMgr');
        if (mgrNode) {
            (mgrNode.getComponent('GameMgr') as any).onCoinCollected();
        }
        this.node.destroy();
    }
}
