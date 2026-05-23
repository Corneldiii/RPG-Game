import Phaser from "phaser";
import { Hero } from "../character/hero";
import { EnemyEarth } from "../character/enemyRole/EnemyEarth";
import { Element } from "../types/Element";
import type { Skill } from "../skills/skill";
import { HeroWind } from "../character/heroRole/heroWind";


export class BattleScene extends Phaser.Scene {
    private windHero!: Phaser.GameObjects.Sprite;
    private monsterEarth!: Phaser.GameObjects.Sprite;
    private hero!: Hero;
    private enemy!: EnemyEarth;
    private heroHpBar!: Phaser.GameObjects.Rectangle;
    private heroMpBar!: Phaser.GameObjects.Rectangle;
    private enemyHpBar!: Phaser.GameObjects.Rectangle;
    private heroHpText!: Phaser.GameObjects.Text;
    private heroMpText!: Phaser.GameObjects.Text;
    private enemyHpText!: Phaser.GameObjects.Text;
    private logText!: Phaser.GameObjects.Text;
    private skillButtons: Phaser.GameObjects.Text[] = [];
    private playerTurn: boolean = true;
    private busy: boolean = false;

    constructor() {
        super({ key: "BattleScene" });
    }

    preload() {
        // ============================================================
        // WIND HERO FRAMES
        // Idle  : ganti angka 6 jika jumlah frame idle berubah
        // Attack: ganti angka 12 jika jumlah frame attack berubah
        // Kalau nambah animasi HIT wind hero:
        //   1. Taruh file di /assets/wind/Warrior_Hit_1.png dst
        //   2. Tambah loop load di bawah ini
        //   3. Tambah anims.create key "wind_hit" di create()
        // ============================================================
        for (let i = 1; i <= 8; i++) {
            this.load.image(`wind_idle_${i}`, `/assets/wind/idle/idle_${i}.png`);
        }
        for (let i = 1; i <= 8; i++) {
            this.load.image(`wind_attack_${i}`, `/assets/wind/1_atk/1_atk_${i}.png`);
        }
        for (let i = 1; i <= 18; i++) {
            this.load.image(`wind_attack_2_${i}`, `/assets/wind/2_atk/2_atk_${i}.png`);
        }
        for (let i = 1; i <= 26; i++) {
            this.load.image(`wind_attack_3_${i}`, `/assets/wind/3_atk/3_atk_${i}.png`);
        }
        for (let i = 1; i <= 6; i++) {
            this.load.image(`wind_hurt_${i}`, `/assets/wind/take_hit/take_hit_${i}.png`);
        }
        for (let i = 1; i <= 19; i++) {
            this.load.image(`wind_death_${i}`, `/assets/wind/death/death_${i}.png`);
        }
        for (let i = 1; i <= 30; i++) {
            this.load.image(`wind_ult_${i}`, `/assets/wind/sp_atk/sp_atk_${i}.png`);
        }
        // TAMBAH DI SINI kalau wind hero punya animasi hit:
        // for (let i = 1; i <= JUMLAH_FRAME_HIT; i++) {
        //   this.load.image(`wind_hit_${i}`, `/assets/wind/Warrior_Hit_${i}.png`);
        // }

        // ============================================================
        // EARTH GOLEM SPRITE SHEET
        // frameWidth : lebar satu frame (720 total / 8 frame = 90)
        // frameHeight: tinggi frame
        // Kalau nambah animasi HIT golem:
        //   1. Taruh file sheet di /assets/monsterEarth/Golem_1_hit.png
        //   2. Tambah load.spritesheet di bawah ini
        //   3. Tambah anims.create key "monster_hit" di create()
        // ============================================================
        this.load.spritesheet("monster_idle", "/assets/monsterEarth/Golem_1_idle.png", {
            frameWidth: 90,
            frameHeight: 64,
        });
        this.load.spritesheet("monster_hurt", "/assets/monsterEarth/Golem_1_hurt.png", {
            frameWidth: 90,
            frameHeight: 64,
        });
        this.load.spritesheet("monster_attack", "/assets/monsterEarth/Golem_1_attack.png", {
            frameWidth: 90,
            frameHeight: 64,
        });
        this.load.spritesheet("monster_die", "/assets/monsterEarth/Golem_1_die.png", {
            frameWidth: 90,
            frameHeight: 64,
        });
        // TAMBAH DI SINI kalau golem punya animasi hit:
        // this.load.spritesheet("monster_hit", "/assets/monsterEarth/Golem_1_hit.png", {
        //   frameWidth: 90,   // sesuaikan
        //   frameHeight: 64,  // sesuaikan
        // });
    }

    create() {
        const W = this.scale.width;
        const H = this.scale.height;


        this.hero = new HeroWind()
        this.enemy = new EnemyEarth();

        // === BACKGROUND GOA ===
        this.add.rectangle(W / 2, H / 2, W, H, 0x0d0d1a);
        this.add.rectangle(W / 2, H * 0.72, W, H * 0.56, 0x111128);

        const stalaCount = Math.floor(W / 80);
        for (let i = 0; i < stalaCount; i++) {
            const x = (W / stalaCount) * i + 40;
            const h = Phaser.Math.Between(40, 100);
            this.add.triangle(x, 0, -20, 0, 20, 0, 0, h, 0x1a1a3a);
            this.add.triangle(x, 0, -14, 0, 14, 0, 0, h - 10, 0x22224a);
        }

        for (let i = 0; i < 10; i++) {
            const x = (W / 10) * i + 40;
            this.add.ellipse(x, H * 0.62, Phaser.Math.Between(60, 110), 18, 0x1a1a35);
        }

        this.add.ellipse(W * 0.25, H * 0.3, 200, 100, 0x1a3a5a, 0.2);
        this.add.ellipse(W * 0.75, H * 0.3, 200, 100, 0x3a1a1a, 0.2);

        [[W * 0.04, H * 0.4], [W * 0.06, H * 0.5], [W * 0.08, H * 0.35]].forEach(([cx, cy]) => {
            this.add.triangle(cx, cy, -8, 0, 8, 0, 0, -28, 0x4466ff);
            this.add.triangle(cx + 14, cy + 15, -6, 0, 6, 0, 0, -20, 0x6644ff);
        });

        [[W * 0.94, H * 0.4], [W * 0.96, H * 0.5], [W * 0.92, H * 0.35]].forEach(([cx, cy]) => {
            this.add.triangle(cx, cy, -8, 0, 8, 0, 0, -28, 0x44aaff);
            this.add.triangle(cx - 14, cy + 15, -6, 0, 6, 0, 0, -20, 0x4466ff);
        });

        // === ANIMASI WIND HERO ===
        this.anims.create({
            key: "wind_idle",
            frames: Array.from({ length: 8 }, (_, i) => ({ key: `wind_idle_${i + 1}` })),
            frameRate: 8,
            repeat: -1,
        });
        this.anims.create({
            key: "wind_attack",
            frames: Array.from({ length: 8 }, (_, i) => ({ key: `wind_attack_${i + 1}` })),
            frameRate: 8,
            repeat: 0,
        });
        this.anims.create({
            key: "wind_attack_2",
            frames: Array.from({ length: 18 }, (_, i) => ({ key: `wind_attack_2_${i + 1}` })),
            frameRate: 8,
            repeat: 0,
        });
        this.anims.create({
            key: "wind_attack_3",
            frames: Array.from({ length: 26 }, (_, i) => ({ key: `wind_attack_3_${i + 1}` })),
            frameRate: 8,
            repeat: 0,
        });
        this.anims.create({
            key: "wind_hurt",
            frames: Array.from({ length: 6 }, (_, i) => ({ key: `wind_hurt_${i + 1}` })),
            frameRate: 8,
            repeat: 0,
        });
        this.anims.create({
            key: "wind_die",
            frames: Array.from({ length: 19 }, (_, i) => ({ key: `wind_death_${i + 1}` })),
            frameRate: 8,
            repeat: 0,
        });
        this.anims.create({
            key: "wind_ult",
            frames: Array.from({ length: 30 }, (_, i) => ({ key: `wind_ult_${i + 1}` })),
            frameRate: 8,
            repeat: 0,
        });
        // TAMBAH DI SINI kalau wind hero punya animasi hit:
        // this.anims.create({
        //   key: "wind_hit",
        //   frames: Array.from({ length: JUMLAH_FRAME_HIT }, (_, i) => ({ key: `wind_hit_${i + 1}` })),
        //   frameRate: 10,
        //   repeat: 0,
        // });

        // === ANIMASI EARTH GOLEM ===
        this.anims.create({
            key: "monster_idle",
            frames: this.anims.generateFrameNumbers("monster_idle", { start: 0, end: 7 }),
            frameRate: 8,
            repeat: -1,
        });
        this.anims.create({
            key: "monster_hurt",
            frames: this.anims.generateFrameNumbers("monster_hurt", { start: 0, end: 3 }),
            frameRate: 8,
            repeat: 0,
        });
        this.anims.create({
            key: "monster_attack",
            frames: this.anims.generateFrameNumbers("monster_attack", { start: 0, end: 10 }),
            frameRate: 8,
            repeat: 0,
        });
        this.anims.create({
            key: "monster_die",
            frames: this.anims.generateFrameNumbers("monster_die", { start: 0, end: 11 }),
            frameRate: 8,
            repeat: 0,
        });
        // TAMBAH DI SINI kalau golem punya animasi hit:
        // this.anims.create({
        //   key: "monster_hit",
        //   frames: this.anims.generateFrameNumbers("monster_hit", { start: 0, end: JUMLAH_FRAME - 1 }),
        //   frameRate: 10,
        //   repeat: 0,
        // });

        // === SPRITES ===
        this.windHero = this.add.sprite(W * 0.18, H * 0.35, "wind_idle_1").setScale(5);
        this.windHero.play("wind_idle");

        this.monsterEarth = this.add.sprite(W * 0.72, H * 0.45, "monster_idle").setScale(6).setFlipX(true);
        this.monsterEarth.play("monster_idle");

        // === UI PANEL BAWAH ===
        const panelH = H * 0.22;
        const panelY = H - panelH / 2;
        this.add.rectangle(W / 2, panelY, W, panelH, 0x000000, 0.9);
        this.add.rectangle(W / 2, H - panelH, W, 3, 0x3333aa);

        // === HERO STATS (kiri atas) ===
        const barW = W * 0.22;
        const statsPad = 24;
        const statsX = statsPad;

        this.add.rectangle(statsX + barW / 2, 18 + 70, barW + 154, 120, 0x000000, 0.7).setOrigin(0.5);

        this.add.text(statsX, 20, this.hero.name.toUpperCase(), {
            fontSize: "20px",
            color: "#aaaaff",
            fontStyle: "bold",
        });

        // HP bar
        this.add.text(statsX, 50, "HP", { fontSize: "13px", color: "#888888" });
        this.add.rectangle(statsX + 30, 60, barW, 16, 0x222222).setOrigin(0, 0.5);
        this.heroHpBar = this.add.rectangle(statsX + 30, 60, barW, 16, 0x00cc66).setOrigin(0, 0.5);
        this.heroHpText = this.add.text(statsX + 30, 68, `${this.hero.hp} / ${this.hero.maxHp}`, {
            fontSize: "12px", color: "#00ff88",
        });

        // MP bar
        this.add.text(statsX, 90, "MP", { fontSize: "13px", color: "#888888" });
        this.add.rectangle(statsX + 30, 100, barW, 16, 0x222222).setOrigin(0, 0.5);
        this.heroMpBar = this.add.rectangle(statsX + 30, 100, barW, 16, 0x2255cc).setOrigin(0, 0.5);
        this.heroMpText = this.add.text(statsX + 30, 108, `${this.hero.mp} / ${this.hero.maxMp}`, {
            fontSize: "12px", color: "#4499ff",
        });

        // === ENEMY STATS (kanan atas) ===
        const ex = W - statsX - barW - 30;
        this.add.rectangle(ex + barW / 2 + 15, 18 + 70, barW + 124, 110, 0x000000, 0.7).setOrigin(0.5);

        this.add.text(ex, 20, this.enemy.name.toUpperCase(), {
            fontSize: "20px",
            color: "#ff6666",
            fontStyle: "bold",
        });

        this.add.text(ex, 50, "HP", { fontSize: "13px", color: "#888888" });
        this.add.rectangle(ex + 30, 60, barW, 16, 0x222222).setOrigin(0, 0.5);
        this.enemyHpBar = this.add.rectangle(ex + 30, 60, barW, 16, 0xcc2222).setOrigin(0, 0.5);
        this.enemyHpText = this.add.text(ex + 30, 68, `${this.enemy.hp} / ${this.enemy.maxHp}`, {
            fontSize: "12px", color: "#ff8888",
        });

        // === LOG TEXT ===
        this.logText = this.add.text(W / 2, H - panelH + 14, "Pilih skill untuk menyerang!", {
            fontSize: "16px",
            color: "#ffff88",
        }).setOrigin(0.5, 0);

        // === SKILL BUTTONS ===
        const btnW = W * 0.18;
        const btnGap = W * 0;
        const totalBtnW = this.hero.skills.length * btnW + (this.hero.skills.length - 1) * btnGap;
        const startX = W / 2 - totalBtnW / 2;

        this.hero.skills.forEach((skill, i) => {
            const bx = startX + i * (btnW + btnGap);
            const btn = this.add.text(bx, H - panelH + 46, `✦ ${skill.name}\n${skill.mpCost} MP  |  ${skill.damage} DMG`, {
                fontSize: "15px",
                color: "#ccccff",
                backgroundColor: "#1a1a44",
                padding: { x: 18, y: 14 },
                align: "center",
            })
                .setInteractive({ useHandCursor: true })
                .on("pointerover", () => btn.setStyle({ backgroundColor: "#333388", color: "#ffffff" }))
                .on("pointerout", () => btn.setStyle({ backgroundColor: "#1a1a44", color: "#ccccff" }))
                .on("pointerdown", () => this.useSkill(i));

            this.skillButtons.push(btn);
        });
    }

    useSkill(index: number) {
        if (!this.playerTurn || this.busy) return;
        const skill = this.hero.skills[index];
        if (!this.hero.useMp(skill.mpCost)) {
            this.logText.setText("MP tidak cukup!");
            return;
        }
        this.busy = true;
        this.playerTurn = false;

        // ============================================================
        // MAPPING SKILL INDEX KE ANIMASI
        // Tambah animasi baru di sini kalau nambah skill
        // key = index skill, value = key animasi yang dipake
        // ============================================================
        const skillAnimMap: Record<number, string> = {
            0: "wind_attack",   // Slash
            1: "wind_attack_2",  // Tornado — ganti ke animasi berbeda kalau udah ada assetnya
            2: "wind_attack_3",  // Gale Strike — sama
            3: "wind_ult",  // Gale Strike — sama
        };

        const animKey = skillAnimMap[index] ?? "wind_attack"; // fallback ke wind_attack

        const startX = this.windHero.x;

        this.tweens.add({
            targets: this.windHero,
            x: startX + 950,
            duration: 150,
            onComplete: () => {
                this.windHero.play(animKey);
                this.windHero.once("animationcomplete", () => {
                    this.tweens.add({
                        targets: this.windHero,
                        x: startX,
                        duration: 200
                    })

                    this.windHero.play("wind_idle");

                    this.monsterEarth.play("monster_hurt");
                    this.monsterEarth.once("animationcomplete", () => {
                        this.monsterEarth.play("monster_idle");
                    });

                    const dmg = this.enemy.takeDamage(skill.damage);
                    this.logText.setText(`${this.hero.name} pakai ${skill.name}! ${this.enemy.name} kena ${dmg} DMG!`);
                    this.updateUI();
                    
                    const heal = this.hero.heal(skill.hpPlus);
                    this.logText.setText(`${this.hero.name} pakai ${skill.name}! heall ${heal}`);
                    this.updateUI();

                    const regenMp = this.hero.regenMp(skill.mpPlus);
                    this.logText.setText(`${this.hero.name} pakai ${skill.name}! meminum potion dan menambahkan ${regenMp} MP!`);
                    this.updateUI();

                    if (!this.enemy.isAlive) {
                        this.monsterEarth.play("monster_die")
                        this.monsterEarth.once("animationcomplete", () => {
                            this.logText.setText(`⚔ ${this.enemy.name} kalah! Kamu menang!`);
                            this.setButtonsActive(false);
                        })
                        return;
                    }
                    this.time.delayedCall(1000, () => this.enemyTurn());

                });
            }
        })
    }

    enemyTurn() {
        const skill = this.enemy.skills[Phaser.Math.Between(0, this.enemy.skills.length - 1)];
        const startX = this.monsterEarth.x
        this.tweens.add({
            targets: this.monsterEarth,
            x: startX - 850,
            duration: 150,

            onComplete: () => {
                this.monsterEarth.play("monster_attack")
                this.monsterEarth.once("animationcomplete", () => {
                    this.tweens.add({
                        targets: this.monsterEarth,
                        x: startX,
                        duration: 200
                    })
                    this.monsterEarth.play("monster_idle")

                    this.windHero.play("wind_hurt");
                    this.windHero.once("animationcomplete", () => {
                        if (!this.hero.isAlive) {
                            this.windHero.play("wind_die")
                            this.windHero.once("animationcomplete", () => {

                                this.logText.setText(`💀 ${this.hero.name} kalah! Game Over!`);
                                this.setButtonsActive(false);
                            })
                            return;
                        }
                        this.windHero.play("wind_idle");
                    });
                })

                const dmg = this.hero.takeDamage(skill.damage);
                this.logText.setText(`${this.enemy.name} pakai ${skill.name}! ${this.hero.name} kena ${dmg} DMG!`);
                this.updateUI();

                this.busy = false;
                this.playerTurn = true;
            }
        })

    }

    updateUI() {
        const heroHpPct = this.hero.hp / this.hero.maxHp;
        const heroMpPct = this.hero.mp / this.hero.maxMp;
        const enemyHpPct = this.enemy.hp / this.enemy.maxHp;

        this.heroHpBar.setScale(Math.max(0, heroHpPct), 1);
        this.heroMpBar.setScale(Math.max(0, heroMpPct), 1);
        this.enemyHpBar.setScale(Math.max(0, enemyHpPct), 1);

        this.heroHpText.setText(`${this.hero.hp} / ${this.hero.maxHp}`);
        this.heroMpText.setText(`${this.hero.mp} / ${this.hero.maxMp}`);
        this.enemyHpText.setText(`${this.enemy.hp} / ${this.enemy.maxHp}`);
    }

    setButtonsActive(active: boolean) {
        this.skillButtons.forEach(btn => {
            btn.setAlpha(active ? 1 : 0.4);
            if (active) btn.setInteractive();
            else btn.disableInteractive();
        });
    }

    update() { }
}