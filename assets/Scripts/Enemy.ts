import GameMgr from "./GameMgr";
import Player from "./Player";

const { ccclass, property } = cc._decorator;

@ccclass
export default class Enemy extends cc.Component {
    @property()
    speed: number = 55;

    @property()
    debugLogs: boolean = true;

    private dir: number = 1;

    private rb: cc.RigidBody = null;

    private dead: boolean = false;

    private spriteComp: cc.Sprite = null;
    private walkFrames: cc.SpriteFrame[] = [];
    private deadFrame: cc.SpriteFrame = null;
    private walkIdx: number = 0;

    start() {
        this.rb = this.getComponent(cc.RigidBody);
        this.dir = Math.random() > 0.5 ? 1 : -1;

        // Add sprite component for Goomba texture
        this.spriteComp = this.node.addComponent(cc.Sprite);
        this.spriteComp.sizeMode = cc.Sprite.SizeMode.RAW;

        cc.loader.loadRes('Goomba', cc.SpriteAtlas, (err: Error, atlas: cc.SpriteAtlas) => {
            if (err || !atlas) { cc.warn('[Enemy] Goomba atlas not loaded:', err); return; }
            this.walkFrames = [
                atlas.getSpriteFrame('Goomba_0'),
                atlas.getSpriteFrame('Goomba_1'),
            ];
            this.deadFrame = atlas.getSpriteFrame('Goomba_2');
            if (this.walkFrames[0]) this.spriteComp.spriteFrame = this.walkFrames[0];
            this.schedule(this.advanceWalkFrame, 0.25);
        });
    }

    update() {
        if (this.dead || !this.rb) return;
        this.rb.linearVelocity = cc.v2(this.speed * this.dir, this.rb.linearVelocity.y);
    }

    die() {
        if (this.dead) return;
        this.dead = true;
        this.rb.linearVelocity = cc.v2();
        this.unschedule(this.advanceWalkFrame);
        if (this.spriteComp && this.deadFrame) {
            this.spriteComp.spriteFrame = this.deadFrame;
        }
        this.node.runAction(
            cc.sequence(
                cc.delayTime(0.3),
                cc.callFunc(() => this.node.destroy()),
            ),
        );
    }

    private advanceWalkFrame() {
        this.walkIdx = (this.walkIdx + 1) % 2;
        if (this.spriteComp && this.walkFrames[this.walkIdx]) {
            this.spriteComp.spriteFrame = this.walkFrames[this.walkIdx];
        }
    }

    onBeginContact(contact: cc.PhysicsContact, selfCollider: cc.PhysicsCollider, otherCollider: cc.PhysicsCollider) {
        if (this.dead) return;

        if (this.debugLogs) {
            cc.log(`[Enemy] contact self=${selfCollider.node.name} other=${otherCollider.node.name}`);
        }

        const player = this.getPlayerFromCollider(otherCollider);
        if (!player) {
            const normal = contact.getWorldManifold().normal;
            if (this.debugLogs) {
                cc.log(`[Enemy] non-player collision normal=(${normal.x.toFixed(2)}, ${normal.y.toFixed(2)})`);
            }
            if (Math.abs(normal.x) > 0.5) {
                this.dir *= -1;
                if (this.debugLogs) {
                    cc.log(`[Enemy] turned around, new dir=${this.dir}`);
                }
            }
            return;
        }

        const mgr = cc.find("Canvas/Main Camera/GameMgr").getComponent("GameMgr") as GameMgr;
        if (!player || !mgr) return;

        const playerRb = player.getComponent(cc.RigidBody) || otherCollider.getComponent(cc.RigidBody);
        const normal = contact.getWorldManifold().normal;
        const playerAbove = player.node.y > this.node.y + 6;
        const fallingFast = !!playerRb && playerRb.linearVelocity.y <= -20;
        const topContact = normal.y > 0.35 || playerAbove;
        const stomp = fallingFast && playerAbove && topContact;

        if (this.debugLogs) {
            const vy = playerRb ? playerRb.linearVelocity.y.toFixed(1) : "n/a";
            cc.log(`[Enemy] player collision normal=(${normal.x.toFixed(2)}, ${normal.y.toFixed(2)}) playerAbove=${playerAbove} fallingFast=${fallingFast} playerVy=${vy} stomp=${stomp}`);
        }

        if (stomp) {
            this.die();
            if (playerRb) {
                playerRb.linearVelocity = cc.v2(playerRb.linearVelocity.x, 260);
            }
            if (this.debugLogs) {
                cc.log("[Enemy] stomp confirmed -> enemy dies and player bounces");
            }
            mgr.onEnemyKilled();
            return;
        }

        const shouldLoseLife = player.takeHit();
        if (this.debugLogs) {
            cc.log(`[Enemy] side/bad contact -> player.takeHit()=${shouldLoseLife}`);
        }
        if (shouldLoseLife) {
            mgr.onPlayerDamaged();
        }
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
