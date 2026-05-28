// @ts-nocheck
import Mushroom from "./Mushroom";
import Star from "./Star";

const { ccclass, property } = cc._decorator;

const QBLOCK_ANIM_FRAMES = ['items_10', 'items_11', 'items_12', 'items_13'];
const QBLOCK_USED_FRAME = 'items_14';

@ccclass
export default class QuestionBlock extends cc.Component {
    @property()
    bumpHeight: number = 8;

    @property({ type: cc.AudioClip })
    hitSound: cc.AudioClip = null as any;

    @property({ type: cc.AudioClip })
    mushroomSound: cc.AudioClip = null as any;

    @property({ type: cc.AudioClip })
    starSound: cc.AudioClip = null as any;

    @property()
    debugLogs: boolean = true;

    private used: boolean = false;
    private animFrameIdx: number = 0;
    private atlas: cc.SpriteAtlas = null as any;
    private spriteComp: cc.Sprite = null as any;

    start() {
        this.spriteComp = this.getComponent(cc.Sprite) || this.node.addComponent(cc.Sprite);
        this.spriteComp.sizeMode = cc.Sprite.SizeMode.RAW;
        this.node.width = 16;
        this.node.height = 16;

        cc.loader.loadRes('items', cc.SpriteAtlas, (err: Error, atlas: cc.SpriteAtlas) => {
            if (err || !cc.isValid(this.node)) return;
            this.atlas = atlas;
            this.setFrame(QBLOCK_ANIM_FRAMES[0]);
            if (!this.used) {
                this.schedule(this.advanceFrame, 0.25);
            }
        });
    }

    private setFrame(frameName: string) {
        if (!this.atlas || !this.spriteComp) return;
        const frame = this.atlas.getSpriteFrame(frameName);
        if (frame) { this.spriteComp.spriteFrame = frame; }
    }

    private advanceFrame() {
        this.animFrameIdx = (this.animFrameIdx + 1) % QBLOCK_ANIM_FRAMES.length;
        this.setFrame(QBLOCK_ANIM_FRAMES[this.animFrameIdx]);
    }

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
        this.unschedule(this.advanceFrame);
        if (this.atlas) { this.setFrame(QBLOCK_USED_FRAME); }
        if (this.hitSound) {
            cc.audioEngine.playEffect(this.hitSound, false);
        }
        const mgrNode = cc.find('Canvas/Main Camera/GameMgr');
        const mgr: any = mgrNode && mgrNode.getComponent('GameMgr');
        if (mgr && typeof mgr.onQuestionBlockTriggered === 'function') {
            mgr.onQuestionBlockTriggered();
        }
        selfCollider.enabled = false;
        if (this.debugLogs) {
            cc.log("[QuestionBlock] triggered: spawning reward and breaking block");
        }
        this.spawnReward();

        this.node.runAction(
            cc.sequence(
                cc.moveBy(0.06, cc.v2(0, this.bumpHeight)),
                cc.moveBy(0.08, cc.v2(0, -this.bumpHeight)),
                cc.callFunc(() => { this.node.active = false; }),
            ),
        );
    }

    public resetState() {
        if (!cc.isValid(this.node)) return;
        this.node.stopAllActions();
        this.used = false;
        this.node.active = true;
        const col = this.getComponent(cc.PhysicsBoxCollider);
        if (col) { col.enabled = true; }
        this.animFrameIdx = 0;
        this.unschedule(this.advanceFrame);
        if (this.atlas && this.spriteComp) {
            this.setFrame(QBLOCK_ANIM_FRAMES[0]);
            this.schedule(this.advanceFrame, 0.25);
        }
    }

    private spawnReward() {
        const rollStar = Math.random() < 0.35;
        const node = new cc.Node(rollStar ? 'Star' : 'Mushroom');
        node.parent = this.node.parent;
        node.setPosition(this.node.x, this.node.y + 20);
        node.width = 16;
        node.height = 16;

        const rb = node.addComponent(cc.RigidBody);
        rb.type = cc.RigidBodyType.Dynamic;
        rb.gravityScale = 1;
        rb.fixedRotation = true;
        rb.enabledContactListener = true;

        const col = node.addComponent(cc.PhysicsBoxCollider);
        col.size = cc.size(14, 14);
        col.apply();

        node.addComponent(cc.Sprite);
        if (rollStar) {
            const star: any = node.addComponent(Star);
            if (star) {
                star.pickupSound = this.starSound;
            }
        } else {
            const mushroom: any = node.addComponent(Mushroom);
            if (mushroom) {
                mushroom.pickupSound = this.mushroomSound;
            }
        }

        // Pop the reward upward on spawn
        this.scheduleOnce(() => {
            if (cc.isValid(node)) {
                const rewardRb = node.getComponent(cc.RigidBody);
                if (rewardRb) { rewardRb.linearVelocity = cc.v2(0, 90); }
            }
        }, 0.05);
    }

    private getPlayerFromCollider(collider: cc.PhysicsCollider): any {
        const direct = collider.getComponent('Player');
        if (direct) { return direct; }
        if (collider.node.parent) { return collider.node.parent.getComponent('Player'); }
        return null;
    }
}
