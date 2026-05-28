// @ts-nocheck
const { ccclass, property } = cc._decorator;

@ccclass
export default class FlowerEnemy extends cc.Component {
    @property({ type: cc.AudioClip })
    touchSound: cc.AudioClip = null;

    @property()
    debugLogs: boolean = true;

    private dead: boolean = false;

    start() {
        const sprite = this.getComponent(cc.Sprite) || this.node.addComponent(cc.Sprite);
        sprite.sizeMode = cc.Sprite.SizeMode.RAW;
        this.node.runAction(
            cc.repeatForever(
                cc.sequence(
                    cc.moveBy(0.45, cc.v2(0, 4)),
                    cc.moveBy(0.45, cc.v2(0, -4)),
                ),
            ),
        );
        cc.loader.loadRes('items', cc.SpriteAtlas, (err: Error, atlas: cc.SpriteAtlas) => {
            if (err || !atlas || !cc.isValid(this.node)) {
                return;
            }
            const frame = atlas.getSpriteFrame('items_48');
            if (frame) {
                sprite.spriteFrame = frame;
                this.node.width = 16;
                this.node.height = 16;
            }
        });
    }

    onBeginContact(_contact: cc.PhysicsContact, _self: cc.PhysicsCollider, other: cc.PhysicsCollider) {
        if (this.dead) {
            return;
        }
        const player: any = other.getComponent('Player')
            || (other.node.parent && other.node.parent.getComponent('Player'));
        if (!player) {
            return;
        }

        const mgrNode = cc.find('Canvas/Main Camera/GameMgr');
        const mgr: any = mgrNode && mgrNode.getComponent('GameMgr');
        if (!mgr) {
            return;
        }

        const playerRb = player.getComponent(cc.RigidBody) || other.getComponent(cc.RigidBody);
        const getWorldY = (n: cc.Node): number => {
            if (n.parent) {
                const wp = n.parent.convertToWorldSpaceAR(cc.v2(n.x, n.y));
                return wp.y;
            }
            return n.y;
        };
        const stomp = getWorldY(player.node) > getWorldY(this.node) + 4;
        const pushDir = player.node.x >= this.node.x ? 1 : -1;
        if (stomp) {
            this.dead = true;
            this.node.stopAllActions();
            if (playerRb) {
                playerRb.linearVelocity = cc.v2(playerRb.linearVelocity.x, 260);
            }
            this.node.runAction(
                cc.sequence(
                    cc.scaleTo(0.08, 1.1, 0.5),
                    cc.delayTime(0.18),
                    cc.callFunc(() => { this.node.active = false; }),
                ),
            );
            mgr.onEnemyKilled();
            return;
        }

        const shouldLoseLife = typeof player.takeHit === 'function' ? player.takeHit() : true;
        if (playerRb) {
            playerRb.linearVelocity = cc.v2(170 * pushDir, 140);
        }
        if (this.debugLogs) {
            cc.log(`[FlowerEnemy] player touched flower -> player.takeHit()=${shouldLoseLife}`);
        }
        if (shouldLoseLife) {
            if (this.touchSound) {
                cc.audioEngine.playEffect(this.touchSound, false);
            }
            this.scheduleOnce(() => { mgr.onPlayerDamaged(); }, 0);
        }
    }
}
