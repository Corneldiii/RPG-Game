import Phaser from "phaser";
import { EnemyEarth } from "../character/enemyRole/EnemyEarth";
import { EnemyFire } from "../character/enemyRole/EnemyFire";
import { EnemyWater } from "../character/enemyRole/EnemyWater";
import { EnemyWind } from "../character/enemyRole/EnemyWind";
import { HeroWind } from "../character/heroRole/heroWind";
import { HeroFire } from "../character/heroRole/heroFire";
import { HeroEarth } from "../character/heroRole/heroEarth";
import { HeroWater } from "../character/heroRole/heroWater";
import { Hero } from "../character/hero";
import { Enemy } from "../character/enemy";

// ─────────────────────────────────────────────────────────────
//  DESIGN CONSTANTS
// ─────────────────────────────────────────────────────────────
const C = {
    gold: 0xc9a84c, goldDim: 0x7a5c1e,
    dark: 0x08060f, darkHUD: 0x0a0812,
    red: 0xcc3322, redBrt: 0xff5544,
    green: 0x22aa55, greenBrt: 0x44ff88,
    blue: 0x2244cc, blueBrt: 0x4488ff,
    white: 0xffffff, black: 0x000000,
};
const HERO_COLOR_HEX = ['#ff6644', '#88cc44', '#44aaff', '#ccaaff'];
const HERO_COLOR_INT = [0xff6644, 0x88cc44, 0x44aaff, 0xccaaff];
const ELEM_LABEL = ['FIRE', 'EARTH', 'WATER', 'WIND'];
const ELEM_EMOJI = ['🔥', '🌿', '💧', '🌪'];

// ─────────────────────────────────────────────────────────────
export class BattleScene extends Phaser.Scene {

    // ── sprites ──────────────────────────────────────────────
    private heroSprites!: Phaser.GameObjects.Sprite[];
    private monsterSprite!: Phaser.GameObjects.Sprite;

    // ── data ─────────────────────────────────────────────────
    private heroes!: Hero[];
    private enemy!: Enemy;
    private activeIdx: number = 0;

    // ── monster queue ─────────────────────────────────────────
    // Urutan: Earth(0) → Wind(1) → Water(2) → Fire(3)
    private monsterQueueIdx: number = 0;
    private monsterQueue!: Enemy[];

    // ── state ─────────────────────────────────────────────────
    private playerTurn: boolean = true;
    private busy: boolean = false;

    // ── positions ─────────────────────────────────────────────
    private activeHeroPos = { x: 0, y: 0 };
    private monsterStartX = 0;

    // ── animation maps ────────────────────────────────────────
    private skillAnimMaps!: Record<number, string>[];
    private idleAnims = ["fire_idle", "earth_idle", "water_idle", "wind_idle"];
    private runAnims = ["fire_run", "earth_run", "water_run", "wind_run"];
    private hurtAnims = ["fire_hurt", "earth_hurt", "water_hurt", "wind_hurt"];
    private dieAnims = ["fire_die", "earth_die", "water_die", "wind_die"];

    // Monster anim per queue index (Earth, Wind, Water, Fire)
    private mIdleAnims = ["monster_idle", "monsterWind_idle", "monsterWater_idle", "monsterFire_idle"];
    private mWalkAnims = ["monster_idle", "monsterWind_walk", "monsterWater_walk", "monsterFire_walk"];
    private mAttackAnims = ["monster_attack", "monsterWind_attack", "monsterWater_attack", "monsterFire_attack"];
    private mHurtAnims = ["monster_hurt", "monsterWind_hurt", "monsterWater_hurt", "monsterFire_hurt"];
    private mDieAnims = ["monster_die", "monsterWind_die", "monsterWater_die", "monsterFire_die"];

    // Monster first frame keys buat setTexture
    private mFirstFrames = [
        null,               // earth pakai spritesheet — handle khusus
        "monsterWind_idle_1",
        "monsterWater_idle_1",
        "monsterFire_idle_1",
    ];

    // ── HUD objects ───────────────────────────────────────────
    private heroCardBg: Phaser.GameObjects.Rectangle[] = [];
    private heroCardBorder: Phaser.GameObjects.Rectangle[] = [];
    private heroPortraitBg: Phaser.GameObjects.Rectangle[] = [];
    private heroPortraitTxt: Phaser.GameObjects.Text[] = [];
    private heroNameTxt: Phaser.GameObjects.Text[] = [];
    private heroElemTxt: Phaser.GameObjects.Text[] = [];
    private heroHpBg: Phaser.GameObjects.Rectangle[] = [];
    private heroHpFill: Phaser.GameObjects.Rectangle[] = [];
    private heroHpTxt: Phaser.GameObjects.Text[] = [];
    private heroMpBg: Phaser.GameObjects.Rectangle[] = [];
    private heroMpFill: Phaser.GameObjects.Rectangle[] = [];
    private heroMpTxt: Phaser.GameObjects.Text[] = [];
    private enemyHpFill!: Phaser.GameObjects.Rectangle;
    private enemyHpTxt!: Phaser.GameObjects.Text;
    private enemyNameTxt!: Phaser.GameObjects.Text;
    private logTxt!: Phaser.GameObjects.Text;
    private turnTxt!: Phaser.GameObjects.Text;
    private skillBtns: Phaser.GameObjects.Container[] = [];
    private healBtns: Phaser.GameObjects.Container[] = [];

    constructor() { super({ key: "BattleScene" }); }

    // ══════════════════════════════════════════════════════════
    preload() {
        // wind hero
        for (let i = 1; i <= 8; i++)  this.load.image(`wind_idle_${i}`, `/assets/wind/idle/idle_${i}.png`);
        for (let i = 1; i <= 8; i++)  this.load.image(`wind_run_${i}`, `/assets/wind/run/run_${i}.png`);
        for (let i = 1; i <= 8; i++)  this.load.image(`wind_attack_${i}`, `/assets/wind/1_atk/1_atk_${i}.png`);
        for (let i = 1; i <= 18; i++) this.load.image(`wind_attack_2_${i}`, `/assets/wind/2_atk/2_atk_${i}.png`);
        for (let i = 1; i <= 26; i++) this.load.image(`wind_attack_3_${i}`, `/assets/wind/3_atk/3_atk_${i}.png`);
        for (let i = 1; i <= 6; i++)  this.load.image(`wind_hurt_${i}`, `/assets/wind/take_hit/take_hit_${i}.png`);
        for (let i = 1; i <= 19; i++) this.load.image(`wind_death_${i}`, `/assets/wind/death/death_${i}.png`);
        for (let i = 1; i <= 30; i++) this.load.image(`wind_ult_${i}`, `/assets/wind/sp_atk/sp_atk_${i}.png`);

        // fire hero
        for (let i = 1; i <= 8; i++)  this.load.image(`fire_idle_${i}`, `/assets/fire/01_idle/idle_${i}.png`);
        for (let i = 1; i <= 8; i++)  this.load.image(`fire_run_${i}`, `/assets/fire/02_run/run_${i}.png`);
        for (let i = 1; i <= 11; i++) this.load.image(`fire_attack_${i}`, `/assets/fire/05_1_atk/1_atk_${i}.png`);
        for (let i = 1; i <= 19; i++) this.load.image(`fire_attack_2_${i}`, `/assets/fire/06_2_atk/2_atk_${i}.png`);
        for (let i = 1; i <= 28; i++) this.load.image(`fire_attack_3_${i}`, `/assets/fire/07_3_atk/3_atk_${i}.png`);
        for (let i = 1; i <= 18; i++) this.load.image(`fire_ult_${i}`, `/assets/fire/08_sp_atk/sp_atk_${i}.png`);
        for (let i = 1; i <= 6; i++)  this.load.image(`fire_hurt_${i}`, `/assets/fire/10_take_hit/take_hit_${i}.png`);
        for (let i = 1; i <= 13; i++) this.load.image(`fire_death_${i}`, `/assets/fire/11_death/death_${i}.png`);

        // earth hero
        for (let i = 1; i <= 6; i++)  this.load.image(`earth_idle_${i}`, `/assets/earth/idle/idle_${i}.png`);
        for (let i = 1; i <= 8; i++)  this.load.image(`earth_run_${i}`, `/assets/earth/run/run_${i}.png`);
        for (let i = 1; i <= 6; i++)  this.load.image(`earth_attack_${i}`, `/assets/earth/1_atk/1_atk_${i}.png`);
        for (let i = 1; i <= 12; i++) this.load.image(`earth_attack_2_${i}`, `/assets/earth/2_atk/2_atk_${i}.png`);
        for (let i = 1; i <= 23; i++) this.load.image(`earth_attack_3_${i}`, `/assets/earth/3_atk/3_atk_${i}.png`);
        for (let i = 1; i <= 25; i++) this.load.image(`earth_ult_${i}`, `/assets/earth/sp_atk/sp_atk_${i}.png`);
        for (let i = 1; i <= 6; i++)  this.load.image(`earth_hurt_${i}`, `/assets/earth/take_hit/take_hit_${i}.png`);
        for (let i = 1; i <= 18; i++) this.load.image(`earth_death_${i}`, `/assets/earth/death/death_${i}.png`);
        for (let i = 1; i <= 16; i++) this.load.image(`earth_meditate_${i}`, `/assets/earth/meditate/meditate_${i}.png`);

        // water hero
        for (let i = 1; i <= 8; i++)  this.load.image(`water_idle_${i}`, `/assets/water/01_idle/idle_${i}.png`);
        for (let i = 1; i <= 10; i++) this.load.image(`water_run_${i}`, `/assets/water/02_walk/walk_${i}.png`);
        for (let i = 1; i <= 7; i++)  this.load.image(`water_attack_${i}`, `/assets/water/07_1_atk/1_atk_${i}.png`);
        for (let i = 1; i <= 21; i++) this.load.image(`water_attack_2_${i}`, `/assets/water/08_2_atk/2_atk_${i}.png`);
        for (let i = 1; i <= 27; i++) this.load.image(`water_attack_3_${i}`, `/assets/water/09_3_atk/3_atk_${i}.png`);
        for (let i = 1; i <= 32; i++) this.load.image(`water_ult_${i}`, `/assets/water/10_sp_atk/sp_atk_${i}.png`);
        for (let i = 1; i <= 7; i++)  this.load.image(`water_hurt_${i}`, `/assets/water/13_take_hit/take_hit_${i}.png`);
        for (let i = 1; i <= 16; i++) this.load.image(`water_death_${i}`, `/assets/water/14_death/death_${i}.png`);
        for (let i = 1; i <= 12; i++) this.load.image(`water_heal_${i}`, `/assets/water/11_heal/heal_${i}.png`);

        // monster earth (spritesheet)
        this.load.spritesheet("monster_idle", "/assets/monsterEarth/Golem_1_idle.png", { frameWidth: 90, frameHeight: 64 });
        this.load.spritesheet("monster_hurt", "/assets/monsterEarth/Golem_1_hurt.png", { frameWidth: 90, frameHeight: 64 });
        this.load.spritesheet("monster_attack", "/assets/monsterEarth/Golem_1_attack.png", { frameWidth: 90, frameHeight: 64 });
        this.load.spritesheet("monster_die", "/assets/monsterEarth/Golem_1_die.png", { frameWidth: 90, frameHeight: 64 });

        // monster fire (per frame)
        for (let i = 1; i <= 6; i++)  this.load.image(`monsterFire_idle_${i}`, `/assets/monsterFire/01_demon_idle/demon_idle_${i}.png`);
        for (let i = 1; i <= 12; i++) this.load.image(`monsterFire_walk_${i}`, `/assets/monsterFire/02_demon_walk/demon_walk_${i}.png`);
        for (let i = 1; i <= 15; i++) this.load.image(`monsterFire_attack_${i}`, `/assets/monsterFire/03_demon_cleave/demon_cleave_${i}.png`);
        for (let i = 1; i <= 5; i++)  this.load.image(`monsterFire_hurt_${i}`, `/assets/monsterFire/04_demon_take_hit/demon_take_hit_${i}.png`);
        for (let i = 1; i <= 22; i++) this.load.image(`monsterFire_die_${i}`, `/assets/monsterFire/05_demon_death/demon_death_${i}.png`);

        // monster water (per frame)
        for (let i = 1; i <= 15; i++) this.load.image(`monsterWater_idle_${i}`, `/assets/monsterWater/idle/idle_${i}.png`);
        for (let i = 1; i <= 12; i++) this.load.image(`monsterWater_walk_${i}`, `/assets/monsterWater/walk/walk_${i}.png`);
        for (let i = 1; i <= 9; i++)  this.load.image(`monsterWater_attack_${i}`, `/assets/monsterWater/2atk/2atk_${i}.png`);
        for (let i = 1; i <= 5; i++)  this.load.image(`monsterWater_hurt_${i}`, `/assets/monsterWater/hurt/hurt_${i}.png`);
        for (let i = 1; i <= 11; i++) this.load.image(`monsterWater_die_${i}`, `/assets/monsterWater/death/death_${i}.png`);

        // monster wind (per frame)
        for (let i = 1; i <= 16; i++) this.load.image(`monsterWind_idle_${i}`, `/assets/monsterWind/idle/idle_${i}.png`);
        for (let i = 1; i <= 12; i++) this.load.image(`monsterWind_walk_${i}`, `/assets/monsterWind/walk/walk_${i}.png`);
        for (let i = 1; i <= 16; i++) this.load.image(`monsterWind_attack_${i}`, `/assets/monsterWind/atk_1/atk_1_${i}.png`);
        for (let i = 1; i <= 16; i++) this.load.image(`monsterWind_hurt_${i}`, `/assets/monsterWind/take_hit/take_hit_${i}.png`);
        // monsterWind ga ada die asset — fade out aja

        this.load.image("bg_cave", "/assets/bg-rg.png");
    }

    // ══════════════════════════════════════════════════════════
    create() {
        const W = this.scale.width;
        const H = this.scale.height;

        // OOP objects
        this.heroes = [new HeroFire(), new HeroEarth(), new HeroWater(), new HeroWind()];

        // Monster queue: Earth → Wind → Water → Fire
        this.monsterQueue = [
            new EnemyEarth(),
            new EnemyWind(),
            new EnemyWater(),
            new EnemyFire(),
        ];
        this.monsterQueueIdx = 0;
        this.enemy = this.monsterQueue[0];

        this.skillAnimMaps = [
            { 0: "fire_attack", 1: "fire_attack_2", 2: "fire_attack_3", 3: "fire_ult" },
            { 0: "earth_attack", 1: "earth_attack_2", 2: "earth_attack_3", 3: "earth_ult", 4: "earth_meditate" },
            { 0: "water_attack", 1: "water_attack_2", 2: "water_attack_3", 3: "water_ult", 4: "water_heal" },
            { 0: "wind_attack", 1: "wind_attack_2", 2: "wind_attack_3", 3: "wind_ult" },
        ];

        this.activeHeroPos = { x: W * 0.28, y: H * 0.45 };
        this.monsterStartX = W * 0.78;

        // Background
        const bg = this.add.image(W / 2, H / 2, "bg_cave");
        bg.setScale(Math.max(W / bg.width, H / bg.height));

        this.createAnims();

        // Hero sprites
        const firstKeys = ["fire_idle_1", "earth_idle_1", "water_idle_1", "wind_idle_1"];
        this.heroSprites = this.heroes.map((_, i) =>
            this.add.sprite(0, 0, firstKeys[i]).setScale(2.5).play(this.idleAnims[i])
        );

        // Monster sprite — mulai dari Earth (spritesheet)
        this.monsterSprite = this.add
            .sprite(this.monsterStartX, H * 0.50, "monster_idle")
            .setScale(14).setFlipX(true)
            .play("monster_idle");

        // Build HUD
        this.buildHeroHUD(W, H);
        this.buildEnemyHUD(W, H);
        this.buildBottomBar(W, H);
        this.renderUI();
    }

    // ══════════════════════════════════════════════════════════
    // HUD
    // ══════════════════════════════════════════════════════════
    private buildHeroHUD(W: number, H: number) {
        const CARD_W = 230, CARD_H = 72, MARGIN = 8, BAR_W = 130, BAR_H = 7;

        this.heroes.forEach((hero, i) => {
            const x = MARGIN;
            const y = MARGIN + i * (CARD_H + 4);
            const cx = x + CARD_W / 2;
            const cy = y + CARD_H / 2;

            const container = this.add.container(0, 0);

            const bg = this.add.rectangle(cx, cy, CARD_W, CARD_H, C.dark, 0.78)
                .setStrokeStyle(1, C.goldDim, 0.9);
            this.heroCardBg.push(bg);
            container.add(bg);

            const border = this.add.rectangle(cx, cy, CARD_W, CARD_H, C.dark, 0)
                .setStrokeStyle(2, HERO_COLOR_INT[i], 0);
            this.heroCardBorder.push(border);
            container.add(border);

            this.addCornerTicks(cx, cy, CARD_W, CARD_H, C.goldDim, 0.6);

            // Portrait
            const pbg = this.add.rectangle(x + 32, y + 32, 44, 44, 0x000000, 0.6)
                .setStrokeStyle(1, C.goldDim);
            this.heroPortraitBg.push(pbg);
            container.add(pbg);

            const ptxt = this.add.text(x + 32, y + 32, ELEM_EMOJI[i], { fontSize: "22px" }).setOrigin(0.5);
            this.heroPortraitTxt.push(ptxt);
            container.add(ptxt);

            const tx = x + 62;
            const nameT = this.add.text(tx, y + 10, hero.name.toUpperCase(), {
                fontSize: "11px", color: HERO_COLOR_HEX[i], fontStyle: "bold",
                fontFamily: "serif",
                shadow: { offsetX: 1, offsetY: 1, color: "#000", blur: 0, fill: true },
            });
            this.heroNameTxt.push(nameT);
            container.add(nameT);

            const elemT = this.add.text(tx + 90, y + 11, ELEM_LABEL[i], {
                fontSize: "9px", color: "#888866", fontFamily: "monospace",
            });
            this.heroElemTxt.push(elemT);
            container.add(elemT);

            // HP bar
            this.add.text(tx, y + 28, "HP", { fontSize: "9px", color: "#556655", fontFamily: "monospace" });
            this.add.rectangle(tx + 20, y + 32, BAR_W, BAR_H, 0x111811).setOrigin(0, 0.5);
            const hpFill = this.add.rectangle(tx + 20, y + 32, BAR_W, BAR_H, C.green).setOrigin(0, 0.5);
            this.heroHpFill.push(hpFill);
            const hpT = this.add.text(tx + 20, y + 40, `${hero.hp}/${hero.maxHp}`, {
                fontSize: "8px", color: "#33cc66", fontFamily: "monospace",
            });
            this.heroHpTxt.push(hpT);
            container.add([hpFill, hpT]);

            // MP bar
            this.add.text(tx, y + 50, "MP", { fontSize: "9px", color: "#225566", fontFamily: "monospace" });
            this.add.rectangle(tx + 20, y + 54, BAR_W, BAR_H, 0x111122).setOrigin(0, 0.5);
            const mpFill = this.add.rectangle(tx + 20, y + 54, BAR_W, BAR_H, C.blue).setOrigin(0, 0.5);
            this.heroMpFill.push(mpFill);
            const mpT = this.add.text(tx + 20, y + 62, `${hero.mp}/${hero.maxMp}`, {
                fontSize: "8px", color: "#3377ff", fontFamily: "monospace",
            });
            this.heroMpTxt.push(mpT);
            container.add([mpFill, mpT]);

            // Interaktif untuk switch
            container.setInteractive(
                new Phaser.Geom.Rectangle(cx - CARD_W / 2, cy - CARD_H / 2, CARD_W, CARD_H),
                Phaser.Geom.Rectangle.Contains
            );
            container.on("pointerover", () => { if (i !== this.activeIdx && hero.isAlive) bg.setFillStyle(0x1a1840, 0.85); });
            container.on("pointerout", () => bg.setFillStyle(C.dark, 0.78));
            container.on("pointerdown", () => { if (i !== this.activeIdx && hero.isAlive) this.switchHero(i); });
        });
    }

    private buildEnemyHUD(W: number, H: number) {
        const CARD_W = 240, CARD_H = 78;
        const x = W - CARD_W - 8, y = 8;

        this.add.rectangle(x + CARD_W / 2, y + CARD_H / 2, CARD_W, CARD_H, C.dark, 0.80)
            .setStrokeStyle(1, 0x551111, 0.9);
        this.addCornerTicks(x + CARD_W / 2, y + CARD_H / 2, CARD_W, CARD_H, 0x771111, 0.7);

        this.enemyNameTxt = this.add.text(x + 10, y + 8, this.enemy.name.toUpperCase(), {
            fontSize: "11px", color: "#ff5544", fontStyle: "bold",
            fontFamily: "serif",
            shadow: { offsetX: 1, offsetY: 1, color: "#000", blur: 0, fill: true },
        });

        this.add.text(x + 10, y + 24, "HP", { fontSize: "9px", color: "#663333", fontFamily: "monospace" });
        this.add.rectangle(x + 30, y + 30, CARD_W - 40, 8, 0x220808).setOrigin(0, 0.5)
            .setStrokeStyle(1, 0x330a0a);
        this.enemyHpFill = this.add.rectangle(x + 30, y + 30, CARD_W - 40, 8, C.red).setOrigin(0, 0.5);
        this.enemyHpTxt = this.add.text(x + 30, y + 38, `${this.enemy.hp}/${this.enemy.maxHp}`, {
            fontSize: "9px", color: "#ff6655", fontFamily: "monospace",
        });

        this.add.rectangle(x + CARD_W / 2, y + 52, CARD_W - 20, 1, C.goldDim, 0.4);
        this.add.text(x + 10, y + 58, "⚠  Monster 1 / 4", {
            fontSize: "9px", color: "#554422", fontFamily: "monospace",
        });
    }

    private buildBottomBar(W: number, H: number) {
        this.turnTxt = this.add.text(W / 2, 25, "", {
            fontSize: "14px", color: "#c9a84c", fontStyle: "bold",
            fontFamily: "serif",
            shadow: { offsetX: 1, offsetY: 1, color: "#000", blur: 3, fill: true },
        }).setOrigin(0.5, 0);

        this.logTxt = this.add.text(W / 2, 50, "Pertarungan dimulai!", {
            fontSize: "11px", color: "#aa9966", fontFamily: "serif", fontStyle: "italic",
            shadow: { offsetX: 1, offsetY: 1, color: "#000", blur: 1, fill: true },
        }).setOrigin(0.5, 0);
    }

    private addCornerTicks(cx: number, cy: number, w: number, h: number, color: number, alpha: number) {
        const hw = w / 2, hh = h / 2, L = 8;
        [
            { x: cx - hw, y: cy - hh, dx: L, dy: 0, ex: 0, ey: L },
            { x: cx + hw, y: cy - hh, dx: -L, dy: 0, ex: 0, ey: L },
            { x: cx - hw, y: cy + hh, dx: L, dy: 0, ex: 0, ey: -L },
            { x: cx + hw, y: cy + hh, dx: -L, dy: 0, ex: 0, ey: -L },
        ].forEach(({ x, y, dx, dy, ex, ey }) => {
            const g = this.add.graphics();
            g.lineStyle(1, color, alpha);
            g.beginPath(); g.moveTo(x, y); g.lineTo(x + dx, y + dy); g.strokePath();
            g.beginPath(); g.moveTo(x, y); g.lineTo(x + ex, y + ey); g.strokePath();
        });
    }

    // ══════════════════════════════════════════════════════════
    // SKILL BUTTON FACTORY
    // ══════════════════════════════════════════════════════════
    private makeSkillBtn(
        x: number, y: number,
        label: string, subLabel: string,
        colorHex: string, colorInt: number,
        canAfford: boolean,
        onClick: () => void
    ): Phaser.GameObjects.Container {
        const BW = 135, BH = 44;
        const bg = this.add.rectangle(0, 0, BW, BH, C.dark, canAfford ? 0.85 : 0.4)
            .setStrokeStyle(1, canAfford ? colorInt : 0x222230, canAfford ? 0.8 : 0.3);

        const nameTxt = this.add.text(0, -8, label, {
            fontSize: "11px", color: canAfford ? colorHex : "#2a2a40",
            fontStyle: "bold", fontFamily: "serif", align: "center",
            shadow: { offsetX: 1, offsetY: 1, color: "#000", blur: 0, fill: true },
        }).setOrigin(0.5);

        const subTxt = this.add.text(0, 8, subLabel, {
            fontSize: "9px", color: canAfford ? "#aa9966" : "#333344",
            fontFamily: "monospace", align: "center",
        }).setOrigin(0.5);

        const c = this.add.container(x, y, [bg, nameTxt, subTxt]);
        c.setSize(BW, BH);

        if (canAfford) {
            c.setInteractive({ useHandCursor: true });
            c.on("pointerover", () => bg.setFillStyle(0x1a1840, 0.95));
            c.on("pointerout", () => bg.setFillStyle(C.dark, 0.85));
            c.on("pointerdown", () => {
                this.tweens.add({
                    targets: c, scaleY: 0.92, duration: 60,
                    onComplete: () => this.tweens.add({ targets: c, scaleY: 1, duration: 80 })
                });
                onClick();
            });
        }
        return c;
    }

    // ══════════════════════════════════════════════════════════
    // RENDER UI
    // ══════════════════════════════════════════════════════════
    renderUI() {
        this.renderSkillButtons();
        this.updateTurnText();
        this.updateHeroHighlight();
    }

    updateTurnText() {
        const hero = this.heroes[this.activeIdx];
        this.turnTxt.setText(`[ ${hero.name.toUpperCase()} ] — PILIH AKSI`);
        this.turnTxt.setStyle({ color: HERO_COLOR_HEX[this.activeIdx] });
    }

    updateHeroHighlight() {
        const W = this.scale.width;
        const H = this.scale.height;

        const standbySlots = [
            { x: W * 0.04, y: H * 0.68 },
            { x: W * 0.09, y: H * 0.68 },
            { x: W * 0.14, y: H * 0.68 },
        ];

        let slotIdx = 0;
        this.heroSprites.forEach((s, i) => {
            if (i === this.activeIdx) {
                s.setPosition(this.activeHeroPos.x, this.activeHeroPos.y)
                    .setScale(8).setAlpha(1).setDepth(10);
            } else {
                const slot = standbySlots[slotIdx++];
                s.setPosition(slot.x, slot.y)
                    .setScale(4)
                    .setAlpha(this.heroes[i].isAlive ? 0.85 : 0.15)
                    .setDepth(slotIdx);
            }
        });

        this.heroCardBorder.forEach((b, i) =>
            b.setStrokeStyle(2, HERO_COLOR_INT[i], i === this.activeIdx ? 0.9 : 0)
        );
        this.heroNameTxt.forEach((t, i) =>
            t.setStyle({
                color: i === this.activeIdx ? HERO_COLOR_HEX[i] : "#666677",
                fontStyle: i === this.activeIdx ? "bold" : "normal",
            })
        );
        this.heroPortraitBg.forEach((p, i) =>
            p.setStrokeStyle(1,
                i === this.activeIdx ? HERO_COLOR_INT[i] : C.goldDim,
                i === this.activeIdx ? 0.9 : 0.5
            )
        );
    }

    renderSkillButtons() {
        this.skillBtns.forEach(b => b.destroy());
        this.skillBtns = [];

        const W = this.scale.width;
        const H = this.scale.height;
        const hero = this.heroes[this.activeIdx];
        const BW = 135, BH = 44, GAP = 8;
        const totalW = hero.skills.length * (BW + GAP) - GAP;
        const sx = (W - totalW) / 2;
        const sy = H - BH / 2 - 10;

        hero.skills.forEach((skill, i) => {
            const canAfford = hero.mp >= skill.mpCost;
            const dmgPart = skill.damage > 0 ? `${skill.damage} DMG`
                : skill.hpPlus > 0 ? `${skill.hpPlus} HEAL` : "BUFF";
            const btn = this.makeSkillBtn(
                sx + i * (BW + GAP) + BW / 2, sy,
                `✦ ${skill.name}`, `${skill.mpCost} MP · ${dmgPart}`,
                HERO_COLOR_HEX[this.activeIdx], HERO_COLOR_INT[this.activeIdx],
                canAfford, () => this.useSkill(i)
            );
            this.skillBtns.push(btn);
        });
    }

    // ══════════════════════════════════════════════════════════
    // GAME LOGIC
    // ══════════════════════════════════════════════════════════
    switchHero(toIdx: number) {
        if (!this.playerTurn || this.busy) return;
        if (!this.heroes[toIdx].isAlive || toIdx === this.activeIdx) return;
        this.activeIdx = toIdx;
        this.logTxt.setText(`Switch ke ${this.heroes[toIdx].name}! Giliran monster...`);
        this.updateHeroHighlight();
        this.playerTurn = false;
        this.busy = true;
        this.time.delayedCall(600, () => this.enemyTurn());
    }

    useSkill(skillIndex: number) {
        if (!this.playerTurn || this.busy) return;
        const hero = this.heroes[this.activeIdx];
        const skill = hero.skills[skillIndex];
        if (!hero.useMp(skill.mpCost)) { this.logTxt.setText("MP tidak cukup!"); return; }

        const isHeal = this.activeIdx === 2 && skill.damage === 0 && skill.hpPlus > 0;
        if (isHeal) { this.showHealTargetButtons(skill); return; }

        this.busy = true;
        this.playerTurn = false;
        this.executeAttack(skillIndex);
    }

    showHealTargetButtons(skill: any) {
        this.healBtns.forEach(b => b.destroy());
        this.healBtns = [];
        this.skillBtns.forEach(b => b.setAlpha(0.3).disableInteractive());
        this.logTxt.setText("Pilih target heal:");

        const W = this.scale.width, H = this.scale.height;
        const alive = this.heroes.map((h, i) => ({ h, i })).filter(({ h }) => h.isAlive);
        const BW = 130, BH = 44, GAP = 8;
        const totalW = alive.length * (BW + GAP) - GAP;
        const sx = (W - totalW) / 2;
        const sy = H - BH / 2 - 10;

        alive.forEach(({ h, i }, pos) => {
            const btn = this.makeSkillBtn(
                sx + pos * (BW + GAP) + BW / 2, sy,
                `💧 ${h.name}`, `${h.hp}/${h.maxHp} HP`,
                "#44ffaa", 0x44ffaa, true,
                () => this.executeHeal(h, skill)
            );
            this.healBtns.push(btn);
        });
    }

    executeHeal(targetHero: Hero, skill: any) {
        this.healBtns.forEach(b => b.destroy());
        this.healBtns = [];
        this.busy = true;
        this.playerTurn = false;

        const sprite = this.heroSprites[this.activeIdx];
        sprite.play("water_heal");
        sprite.once("animationcomplete", () => {
            sprite.play("water_idle");
            const healed = targetHero.heal(skill.hpPlus);
            const mpRegen = targetHero.regenMp(skill.mpPlus);
            this.logTxt.setText(`${this.heroes[this.activeIdx].name} menyembuhkan ${targetHero.name}! +${healed} HP, +${mpRegen} MP`);
            this.updateStatBars();
            this.time.delayedCall(700, () => this.enemyTurn());
        });
    }

    executeAttack(skillIndex: number) {
        const hero = this.heroes[this.activeIdx];
        const skill = hero.skills[skillIndex];
        const sprite = this.heroSprites[this.activeIdx];
        const animKey = this.skillAnimMaps[this.activeIdx][skillIndex] ?? this.idleAnims[this.activeIdx];
        const startX = this.activeHeroPos.x;
        const runAnim = this.runAnims[this.activeIdx];
        const mIdx = this.monsterQueueIdx;

        // Run maju
        sprite.play(runAnim);
        this.tweens.add({
            targets: sprite, x: startX + this.scale.width * 0.25, duration: 130,
            onComplete: () => {
                sprite.play(animKey);
                sprite.once("animationcomplete", () => {
                    // Run mundur
                    sprite.play(runAnim);
                    this.tweens.add({
                        targets: sprite, x: startX, duration: 170,
                        onComplete: () => sprite.play(this.idleAnims[this.activeIdx])
                    });

                    // Monster kena hit
                    this.monsterSprite.play(this.mHurtAnims[mIdx]);
                    this.monsterSprite.once("animationcomplete", () =>
                        this.monsterSprite.play(this.mIdleAnims[mIdx])
                    );

                    const dmg = this.enemy.takeDamage(skill.damage);
                    const mpRegen = hero.regenMp(skill.mpPlus);
                    this.logTxt.setText(
                        `${hero.name} pakai ${skill.name}! ${this.enemy.name} -${dmg} HP!` +
                        (mpRegen > 0 ? `  +${mpRegen} MP` : "")
                    );
                    this.updateStatBars();

                    if (!this.enemy.isAlive) {
                        // Monster mati
                        if (mIdx === 3) {
                            // monsterWind ga ada die asset — fade out
                            this.tweens.add({
                                targets: this.monsterSprite, alpha: 0, duration: 500,
                                onComplete: () => this.spawnNextMonster()
                            });
                        } else {
                            this.monsterSprite.play(this.mDieAnims[mIdx]);
                            this.monsterSprite.once("animationcomplete", () => this.spawnNextMonster());
                        }
                        return;
                    }

                    this.time.delayedCall(700, () => this.enemyTurn());
                });
            }
        });
    }

    // ── Spawn monster berikutnya ──
    spawnNextMonster() {
        this.monsterQueueIdx++;

        if (this.monsterQueueIdx >= this.monsterQueue.length) {
            this.logTxt.setText("⚔ Semua monster kalah! Kamu menang!");
            this.skillBtns.forEach(b => b.setAlpha(0.35).disableInteractive());
            return;
        }

        this.enemy = this.monsterQueue[this.monsterQueueIdx];
        const mIdx = this.monsterQueueIdx;

        this.logTxt.setText(`Monster baru muncul: ${this.enemy.name}!`);
        this.enemyNameTxt.setText(this.enemy.name.toUpperCase());

        // Ganti texture ke monster baru
        const firstFrame = this.mFirstFrames[mIdx]!;
        this.monsterSprite.setTexture(firstFrame);
        if (mIdx === 1) {
            this.monsterSprite
                .setPosition(this.monsterStartX, this.scale.height * 0.50)
                .setAlpha(0).setScale(7).setFlipX(false);

        } else if(mIdx === 2) {
            this.monsterSprite
                .setPosition(this.monsterStartX, this.scale.height * 0.55)
                .setAlpha(0).setScale(10).setFlipX(true);
        } else if(mIdx === 3){
            this.monsterSprite
                .setPosition(this.monsterStartX, this.scale.height * 0.35)
                .setAlpha(0).setScale(8).setFlipX(false);
        }

        this.tweens.add({
            targets: this.monsterSprite, alpha: 1, duration: 500,
            onComplete: () => {
                this.monsterSprite.play(this.mIdleAnims[mIdx]);
                this.updateStatBars();
                this.playerTurn = true;
                this.busy = false;
                this.renderUI();
            }
        });
    }

    enemyTurn() {
        const mIdx = this.monsterQueueIdx;
        const skill = this.enemy.skills[Phaser.Math.Between(0, this.enemy.skills.length - 1)];
        const startX = this.monsterStartX;
        const target = this.heroes[this.activeIdx];
        const tSprite = this.heroSprites[this.activeIdx];

        // Walk maju
        this.monsterSprite.play(this.mWalkAnims[mIdx]);
        this.tweens.add({
            targets: this.monsterSprite, x: startX - this.scale.width * 0.25, duration: 130,
            onComplete: () => {
                this.monsterSprite.play(this.mAttackAnims[mIdx]);
                this.monsterSprite.once("animationcomplete", () => {
                    // Walk mundur
                    this.monsterSprite.play(this.mWalkAnims[mIdx]);
                    this.tweens.add({
                        targets: this.monsterSprite, x: startX, duration: 170,
                        onComplete: () => this.monsterSprite.play(this.mIdleAnims[mIdx])
                    });

                    const dmg = target.takeDamage(skill.damage);
                    this.logTxt.setText(`${this.enemy.name} pakai ${skill.name}! ${target.name} -${dmg} HP!`);
                    this.updateStatBars();

                    tSprite.play(this.hurtAnims[this.activeIdx]);
                    tSprite.once("animationcomplete", () => {
                        if (!target.isAlive) {
                            tSprite.play(this.dieAnims[this.activeIdx]);
                            tSprite.once("animationcomplete", () => {
                                tSprite.setAlpha(0.15).setScale(3);

                                // Cek semua mati
                                if (!this.heroes.some(h => h.isAlive)) {
                                    this.logTxt.setText("💀 Semua hero gugur! Game Over!");
                                    this.skillBtns.forEach(b => b.setAlpha(0.35).disableInteractive());
                                    return;
                                }

                                // ── FIX: Auto switch ke hero hidup berikutnya ──
                                const nextAlive = this.heroes.findIndex(h => h.isAlive);
                                this.activeIdx = nextAlive;
                                this.logTxt.setText(`${target.name} gugur! ${this.heroes[nextAlive].name} maju ke arena!`);
                                this.updateHeroHighlight();
                                this.playerTurn = true;
                                this.busy = false;
                                this.renderUI();
                            });
                        } else {
                            tSprite.play(this.idleAnims[this.activeIdx]);
                            this.playerTurn = true;
                            this.busy = false;
                            this.renderUI();
                        }
                    });
                });
            }
        });
    }

    // ══════════════════════════════════════════════════════════
    // UPDATE STAT BARS
    // ══════════════════════════════════════════════════════════
    updateStatBars() {
        this.heroes.forEach((hero, i) => {
            const hpR = Math.max(0, hero.hp / hero.maxHp);
            const mpR = Math.max(0, hero.mp / hero.maxMp);
            this.heroHpFill[i].setScale(hpR, 1);
            this.heroHpFill[i].setFillStyle(hpR > 0.5 ? C.green : hpR > 0.25 ? 0xcc9922 : C.red);
            this.heroMpFill[i].setScale(mpR, 1);
            this.heroHpTxt[i].setText(`${hero.hp}/${hero.maxHp}`);
            this.heroMpTxt[i].setText(`${hero.mp}/${hero.maxMp}`);
        });
        const eR = Math.max(0, this.enemy.hp / this.enemy.maxHp);
        this.enemyHpFill.setScale(eR, 1);
        this.enemyHpTxt.setText(`${this.enemy.hp}/${this.enemy.maxHp}`);
    }

    // ══════════════════════════════════════════════════════════
    // CREATE ANIMATIONS
    // ══════════════════════════════════════════════════════════
    createAnims() {
        const make = (key: string, prefix: string, count: number, repeat: number) =>
            this.anims.create({
                key, repeat,
                frames: Array.from({ length: count }, (_, i) => ({ key: `${prefix}${i + 1}` })),
                frameRate: 8,
            });

        // Hero anims
        make("fire_idle", "fire_idle_", 8, -1);
        make("fire_run", "fire_run_", 8, -1);
        make("fire_attack", "fire_attack_", 11, 0);
        make("fire_attack_2", "fire_attack_2_", 19, 0);
        make("fire_attack_3", "fire_attack_3_", 28, 0);
        make("fire_ult", "fire_ult_", 18, 0);
        make("fire_hurt", "fire_hurt_", 6, 0);
        make("fire_die", "fire_death_", 13, 0);

        make("earth_idle", "earth_idle_", 6, -1);
        make("earth_run", "earth_run_", 8, -1);
        make("earth_attack", "earth_attack_", 6, 0);
        make("earth_attack_2", "earth_attack_2_", 12, 0);
        make("earth_attack_3", "earth_attack_3_", 23, 0);
        make("earth_ult", "earth_ult_", 25, 0);
        make("earth_hurt", "earth_hurt_", 6, 0);
        make("earth_die", "earth_death_", 18, 0);
        make("earth_meditate", "earth_meditate_", 16, 0);

        make("water_idle", "water_idle_", 8, -1);
        make("water_run", "water_run_", 10, -1);
        make("water_attack", "water_attack_", 7, 0);
        make("water_attack_2", "water_attack_2_", 21, 0);
        make("water_attack_3", "water_attack_3_", 27, 0);
        make("water_ult", "water_ult_", 32, 0);
        make("water_hurt", "water_hurt_", 7, 0);
        make("water_die", "water_death_", 16, 0);
        make("water_heal", "water_heal_", 12, 0);

        make("wind_idle", "wind_idle_", 8, -1);
        make("wind_run", "wind_run_", 8, -1);
        make("wind_attack", "wind_attack_", 8, 0);
        make("wind_attack_2", "wind_attack_2_", 18, 0);
        make("wind_attack_3", "wind_attack_3_", 26, 0);
        make("wind_ult", "wind_ult_", 30, 0);
        make("wind_hurt", "wind_hurt_", 6, 0);
        make("wind_die", "wind_death_", 19, 0);

        // Monster Earth (spritesheet)
        this.anims.create({ key: "monster_idle", frames: this.anims.generateFrameNumbers("monster_idle", { start: 0, end: 7 }), frameRate: 8, repeat: -1 });
        this.anims.create({ key: "monster_hurt", frames: this.anims.generateFrameNumbers("monster_hurt", { start: 0, end: 3 }), frameRate: 8, repeat: 0 });
        this.anims.create({ key: "monster_attack", frames: this.anims.generateFrameNumbers("monster_attack", { start: 0, end: 10 }), frameRate: 8, repeat: 0 });
        this.anims.create({ key: "monster_die", frames: this.anims.generateFrameNumbers("monster_die", { start: 0, end: 11 }), frameRate: 8, repeat: 0 });

        // Monster Fire
        make("monsterFire_idle", "monsterFire_idle_", 6, -1);
        make("monsterFire_walk", "monsterFire_walk_", 12, -1);
        make("monsterFire_attack", "monsterFire_attack_", 15, 0);
        make("monsterFire_hurt", "monsterFire_hurt_", 5, 0);
        make("monsterFire_die", "monsterFire_die_", 22, 0);

        // Monster Water
        make("monsterWater_idle", "monsterWater_idle_", 15, -1);
        make("monsterWater_walk", "monsterWater_walk_", 12, -1);
        make("monsterWater_attack", "monsterWater_attack_", 9, 0);
        make("monsterWater_hurt", "monsterWater_hurt_", 5, 0);
        make("monsterWater_die", "monsterWater_die_", 11, 0);

        // Monster Wind
        make("monsterWind_idle", "monsterWind_idle_", 16, -1);
        make("monsterWind_walk", "monsterWind_walk_", 12, -1);
        make("monsterWind_attack", "monsterWind_attack_", 16, 0);
        make("monsterWind_hurt", "monsterWind_hurt_", 16, 0);
        // monsterWind die — fade out, ga ada asset
    }

    update() { }
}