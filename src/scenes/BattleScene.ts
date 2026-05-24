import Phaser from "phaser";
import { EnemyEarth } from "../character/enemyRole/EnemyEarth";
import { HeroWind } from "../character/heroRole/heroWind";
import { HeroFire } from "../character/heroRole/heroFire";
import { HeroEarth } from "../character/heroRole/heroEarth";
import { HeroWater } from "../character/heroRole/heroWater";
import { Hero } from "../character/hero";

// ─────────────────────────────────────────────────────────────
//  DESIGN CONSTANTS
// ─────────────────────────────────────────────────────────────
const C = {
    gold: 0xc9a84c,
    goldDim: 0x7a5c1e,
    dark: 0x08060f,
    darkHUD: 0x0a0812,
    red: 0xcc3322,
    redBrt: 0xff5544,
    green: 0x22aa55,
    greenBrt: 0x44ff88,
    blue: 0x2244cc,
    blueBrt: 0x4488ff,
    white: 0xffffff,
    black: 0x000000,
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
    private enemy!: EnemyEarth;
    private activeIdx: number = 0;

    // ── state ─────────────────────────────────────────────────
    private playerTurn: boolean = true;
    private busy: boolean = false;

    // ── positions ─────────────────────────────────────────────
    private activeHeroPos = { x: 0, y: 0 };
    private monsterStartX = 0;

    // ── animation maps ────────────────────────────────────────
    private skillAnimMaps!: Record<number, string>[];
    private idleAnims = ["fire_idle", "earth_idle", "water_idle", "wind_idle"];
    private hurtAnims = ["fire_hurt", "earth_hurt", "water_hurt", "wind_hurt"];
    private dieAnims = ["fire_die", "earth_die", "water_die", "wind_die"];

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

    // enemy HUD
    private enemyHpFill!: Phaser.GameObjects.Rectangle;
    private enemyHpTxt!: Phaser.GameObjects.Text;

    // HUD texts
    private logTxt!: Phaser.GameObjects.Text;
    private turnTxt!: Phaser.GameObjects.Text;
    private skillBtns: Phaser.GameObjects.Container[] = [];
    private healBtns: Phaser.GameObjects.Container[] = [];

    // ─────────────────────────────────────────────────────────
    constructor() { super({ key: "BattleScene" }); }

    // ══════════════════════════════════════════════════════════
    preload() {
        // wind
        for (let i = 1; i <= 8; i++) this.load.image(`wind_idle_${i}`, `/assets/wind/idle/idle_${i}.png`);
        for (let i = 1; i <= 8; i++) this.load.image(`wind_attack_${i}`, `/assets/wind/1_atk/1_atk_${i}.png`);
        for (let i = 1; i <= 18; i++) this.load.image(`wind_attack_2_${i}`, `/assets/wind/2_atk/2_atk_${i}.png`);
        for (let i = 1; i <= 26; i++) this.load.image(`wind_attack_3_${i}`, `/assets/wind/3_atk/3_atk_${i}.png`);
        for (let i = 1; i <= 6; i++) this.load.image(`wind_hurt_${i}`, `/assets/wind/take_hit/take_hit_${i}.png`);
        for (let i = 1; i <= 19; i++) this.load.image(`wind_death_${i}`, `/assets/wind/death/death_${i}.png`);
        for (let i = 1; i <= 30; i++) this.load.image(`wind_ult_${i}`, `/assets/wind/sp_atk/sp_atk_${i}.png`);
        // fire
        for (let i = 1; i <= 8; i++) this.load.image(`fire_idle_${i}`, `/assets/fire/01_idle/idle_${i}.png`);
        for (let i = 1; i <= 11; i++) this.load.image(`fire_attack_${i}`, `/assets/fire/05_1_atk/1_atk_${i}.png`);
        for (let i = 1; i <= 19; i++) this.load.image(`fire_attack_2_${i}`, `/assets/fire/06_2_atk/2_atk_${i}.png`);
        for (let i = 1; i <= 28; i++) this.load.image(`fire_attack_3_${i}`, `/assets/fire/07_3_atk/3_atk_${i}.png`);
        for (let i = 1; i <= 18; i++) this.load.image(`fire_ult_${i}`, `/assets/fire/08_sp_atk/sp_atk_${i}.png`);
        for (let i = 1; i <= 6; i++) this.load.image(`fire_hurt_${i}`, `/assets/fire/10_take_hit/take_hit_${i}.png`);
        for (let i = 1; i <= 13; i++) this.load.image(`fire_death_${i}`, `/assets/fire/11_death/death_${i}.png`);
        // earth
        for (let i = 1; i <= 6; i++) this.load.image(`earth_idle_${i}`, `/assets/earth/idle/idle_${i}.png`);
        for (let i = 1; i <= 6; i++) this.load.image(`earth_attack_${i}`, `/assets/earth/1_atk/1_atk_${i}.png`);
        for (let i = 1; i <= 12; i++) this.load.image(`earth_attack_2_${i}`, `/assets/earth/2_atk/2_atk_${i}.png`);
        for (let i = 1; i <= 23; i++) this.load.image(`earth_attack_3_${i}`, `/assets/earth/3_atk/3_atk_${i}.png`);
        for (let i = 1; i <= 25; i++) this.load.image(`earth_ult_${i}`, `/assets/earth/sp_atk/sp_atk_${i}.png`);
        for (let i = 1; i <= 6; i++) this.load.image(`earth_hurt_${i}`, `/assets/earth/take_hit/take_hit_${i}.png`);
        for (let i = 1; i <= 18; i++) this.load.image(`earth_death_${i}`, `/assets/earth/death/death_${i}.png`);
        for (let i = 1; i <= 16; i++) this.load.image(`earth_meditate_${i}`, `/assets/earth/meditate/meditate_${i}.png`);
        // water
        for (let i = 1; i <= 8; i++) this.load.image(`water_idle_${i}`, `/assets/water/01_idle/idle_${i}.png`);
        for (let i = 1; i <= 7; i++) this.load.image(`water_attack_${i}`, `/assets/water/07_1_atk/1_atk_${i}.png`);
        for (let i = 1; i <= 21; i++) this.load.image(`water_attack_2_${i}`, `/assets/water/08_2_atk/2_atk_${i}.png`);
        for (let i = 1; i <= 27; i++) this.load.image(`water_attack_3_${i}`, `/assets/water/09_3_atk/3_atk_${i}.png`);
        for (let i = 1; i <= 32; i++) this.load.image(`water_ult_${i}`, `/assets/water/10_sp_atk/sp_atk_${i}.png`);
        for (let i = 1; i <= 7; i++) this.load.image(`water_hurt_${i}`, `/assets/water/13_take_hit/take_hit_${i}.png`);
        for (let i = 1; i <= 16; i++) this.load.image(`water_death_${i}`, `/assets/water/14_death/death_${i}.png`);
        for (let i = 1; i <= 12; i++) this.load.image(`water_heal_${i}`, `/assets/water/11_heal/heal_${i}.png`);
        // monster
        this.load.spritesheet("monster_idle", "/assets/monsterEarth/Golem_1_idle.png", { frameWidth: 90, frameHeight: 64 });
        this.load.spritesheet("monster_hurt", "/assets/monsterEarth/Golem_1_hurt.png", { frameWidth: 90, frameHeight: 64 });
        this.load.spritesheet("monster_attack", "/assets/monsterEarth/Golem_1_attack.png", { frameWidth: 90, frameHeight: 64 });
        this.load.spritesheet("monster_die", "/assets/monsterEarth/Golem_1_die.png", { frameWidth: 90, frameHeight: 64 });
        this.load.image("bg_cave", "/assets/bg-rg.png");
    }

    // ══════════════════════════════════════════════════════════
    create() {
        const W = this.scale.width;
        const H = this.scale.height;

        this.heroes = [new HeroFire(), new HeroEarth(), new HeroWater(), new HeroWind()];
        this.enemy = new EnemyEarth();

        this.skillAnimMaps = [
            { 0: "fire_attack", 1: "fire_attack_2", 2: "fire_attack_3", 3: "fire_ult" },
            { 0: "earth_attack", 1: "earth_attack_2", 2: "earth_attack_3", 3: "earth_ult", 4: "earth_meditate" },
            { 0: "water_attack", 1: "water_attack_2", 2: "water_attack_3", 3: "water_ult", 4: "water_heal" },
            { 0: "wind_attack", 1: "wind_attack_2", 2: "wind_attack_3", 3: "wind_ult" },
        ];

        // Posisi pertarungan menapak tanah di area bawah background
        this.activeHeroPos = { x: W * 0.28, y: H * 0.45 };
        this.monsterStartX = W * 0.78;

        // Background full screen
        const bg = this.add.image(W / 2, H / 2, "bg_cave");
        const sc = Math.max(W / bg.width, H / bg.height);
        bg.setScale(sc);

        this.createAnims();

        // Init hero sprites (Formasi awal ditentukan di updateHeroHighlight)
        const firstKeys = ["fire_idle_1", "earth_idle_1", "water_idle_1", "wind_idle_1"];
        this.heroSprites = this.heroes.map((_, i) =>
            this.add.sprite(0, 0, firstKeys[i]).setScale(2.5).play(this.idleAnims[i])
        );

        // Monster sprite
        this.monsterSprite = this.add
            .sprite(this.monsterStartX, H * 0.50, "monster_idle")
            .setScale(14).setFlipX(true)
            .play("monster_idle");

        // HUD layer
        this.buildHeroHUD(W, H);
        this.buildEnemyHUD(W, H);
        this.buildBottomBar(W, H);
        this.renderUI();
    }

    // ══════════════════════════════════════════════════════════
    // HUD: 4 hero cards di pojok kiri atas (Bisa diklik untuk ganti)
    // ══════════════════════════════════════════════════════════
    private buildHeroHUD(W: number, H: number) {
        const CARD_W = 230;
        const CARD_H = 72;
        const MARGIN = 8;
        const BAR_W = 130;
        const BAR_H = 7;
        const START_Y = MARGIN;

        this.heroes.forEach((hero, i) => {
            const x = MARGIN;
            const y = START_Y + i * (CARD_H + 4);
            const cx = x + CARD_W / 2;
            const cy = y + CARD_H / 2;

            const cardContainer = this.add.container(0, 0);

            // Card bg
            const bg = this.add.rectangle(cx, cy, CARD_W, CARD_H, C.dark, 0.78)
                .setStrokeStyle(1, C.goldDim, 0.9);
            this.heroCardBg.push(bg);
            cardContainer.add(bg);

            // Border highlight saat hero aktif
            const border = this.add.rectangle(cx, cy, CARD_W, CARD_H, C.dark, 0)
                .setStrokeStyle(2, HERO_COLOR_INT[i], 0);
            this.heroCardBorder.push(border);
            cardContainer.add(border);

            this.addCornerTicks(cx, cy, CARD_W, CARD_H, C.goldDim, 0.6);

            // Portrait
            const portX = x + 10;
            const portY = y + 10;
            const pbg = this.add.rectangle(portX + 22, portY + 22, 44, 44, 0x000000, 0.6)
                .setStrokeStyle(1, C.goldDim);
            this.heroPortraitBg.push(pbg);
            cardContainer.add(pbg);

            const ptxt = this.add.text(portX + 22, portY + 22, ELEM_EMOJI[i], {
                fontSize: "22px"
            }).setOrigin(0.5);
            this.heroPortraitTxt.push(ptxt);
            cardContainer.add(ptxt);

            // Teks Nama & Elemen
            const tx = portX + 52;
            const nameT = this.add.text(tx, y + 10, hero.name.toUpperCase(), {
                fontSize: "11px",
                color: HERO_COLOR_HEX[i],
                fontStyle: "bold",
                fontFamily: "serif",
                shadow: { offsetX: 1, offsetY: 1, color: "#000", blur: 0, fill: true },
            });
            this.heroNameTxt.push(nameT);
            cardContainer.add(nameT);

            const elemT = this.add.text(tx + 90, y + 11, ELEM_LABEL[i], {
                fontSize: "9px",
                color: "#888866",
                fontFamily: "monospace",
            });
            this.heroElemTxt.push(elemT);
            cardContainer.add(elemT);

            // HP bar komponen
            const hpLabel = this.add.text(tx, y + 28, "HP", { fontSize: "9px", color: "#556655", fontFamily: "monospace" });
            const hpBg = this.add.rectangle(tx + 20, y + 32, BAR_W, BAR_H, 0x111811).setOrigin(0, 0.5);
            this.heroHpBg.push(hpBg);
            const hpFill = this.add.rectangle(tx + 20, y + 32, BAR_W, BAR_H, C.green).setOrigin(0, 0.5);
            this.heroHpFill.push(hpFill);
            const hpT = this.add.text(tx + 20, y + 40, `${hero.hp}/${hero.maxHp}`, {
                fontSize: "8px", color: "#33cc66", fontFamily: "monospace",
            });
            this.heroHpTxt.push(hpT);
            cardContainer.add([hpLabel, hpBg, hpFill, hpT]);

            // MP bar komponen
            const mpLabel = this.add.text(tx, y + 50, "MP", { fontSize: "9px", color: "#225566", fontFamily: "monospace" });
            const mpBg = this.add.rectangle(tx + 20, y + 54, BAR_W, BAR_H, 0x111122).setOrigin(0, 0.5);
            this.heroMpBg.push(mpBg);
            const mpFill = this.add.rectangle(tx + 20, y + 54, BAR_W, BAR_H, C.blue).setOrigin(0, 0.5);
            this.heroMpFill.push(mpFill);
            const mpT = this.add.text(tx + 20, y + 62, `${hero.mp}/${hero.maxMp}`, {
                fontSize: "8px", color: "#3377ff", fontFamily: "monospace",
            });
            this.heroMpTxt.push(mpT);
            cardContainer.add([mpLabel, mpBg, mpFill, mpT]);

            // Jadikan status kiri interaktif untuk switch character sesuai nama
            cardContainer.setInteractive(new Phaser.Geom.Rectangle(cx - CARD_W / 2, cy - CARD_H / 2, CARD_W, CARD_H), Phaser.Geom.Rectangle.Contains);
            cardContainer.on("pointerover", () => { if (i !== this.activeIdx && hero.isAlive) bg.setFillStyle(0x1a1840, 0.85); });
            cardContainer.on("pointerout", () => bg.setFillStyle(C.dark, 0.78));
            cardContainer.on("pointerdown", () => {
                if (i !== this.activeIdx && hero.isAlive) {
                    this.switchHero(i);
                }
            });
        });
    }

    // ══════════════════════════════════════════════════════════
    // HUD: Enemy — Pojok kanan atas
    // ══════════════════════════════════════════════════════════
    private buildEnemyHUD(W: number, H: number) {
        const CARD_W = 240;
        const CARD_H = 78;
        const x = W - CARD_W - 8;
        const y = 8;

        this.add.rectangle(x + CARD_W / 2, y + CARD_H / 2, CARD_W, CARD_H, C.dark, 0.80)
            .setStrokeStyle(1, 0x551111, 0.9);
        this.addCornerTicks(x + CARD_W / 2, y + CARD_H / 2, CARD_W, CARD_H, 0x771111, 0.7);

        this.add.text(x + 10, y + 8, this.enemy.name.toUpperCase(), {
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
        this.add.text(x + 10, y + 58, "⚠  Weak: WIND  ·  Immune: EARTH", {
            fontSize: "9px", color: "#554422", fontFamily: "monospace",
        });
    }

    // ══════════════════════════════════════════════════════════
    // HUD: Teks Status Tengah Bawah (Tanpa Background Hitam Tebal)
    // ══════════════════════════════════════════════════════════
    private buildBottomBar(W: number, H: number) {
        // 1. Ubah koordinat Y agar teks naik ke area atas layar (misal: 25px dari atas)
        const yTextAtas = 25;
        const yTextAtas2 = 50;

        // Turn text — Sekarang diposisikan di tengah atas screen
        this.turnTxt = this.add.text(W / 2, yTextAtas, "", {
            fontSize: "14px",          // Sedikit diperbesar agar kontras di atas
            color: "#c9a84c",
            fontStyle: "bold",
            fontFamily: "serif",
            shadow: { offsetX: 1, offsetY: 1, color: "#000", blur: 3, fill: true },
        }).setOrigin(0.5, 0); // Origin tetap di tengah (0.5) agar center-aligned

        // Log text info pertarungan — Biarkan tetap di bawah atau sesuaikan
        
        this.logTxt = this.add.text(W / 2, yTextAtas2, "Pertarungan dimulai!", {
            fontSize: "11px",
            color: "#aa9966",
            fontFamily: "serif",
            fontStyle: "italic",
            shadow: { offsetX: 1, offsetY: 1, color: "#000", blur: 1, fill: true },
        }).setOrigin(0.5, 0);
    }

    private addCornerTicks(cx: number, cy: number, w: number, h: number, color: number, alpha: number) {
        const hw = w / 2;
        const hh = h / 2;
        const L = 8;
        const positions = [
            { x: cx - hw, y: cy - hh, dx: L, dy: 0, ex: 0, ey: L },
            { x: cx + hw, y: cy - hh, dx: -L, dy: 0, ex: 0, ey: L },
            { x: cx - hw, y: cy + hh, dx: L, dy: 0, ex: 0, ey: -L },
            { x: cx + hw, y: cy + hh, dx: -L, dy: 0, ex: 0, ey: -L },
        ];
        positions.forEach(({ x, y, dx, dy, ex, ey }) => {
            const g = this.add.graphics();
            g.lineStyle(1, color, alpha);
            g.beginPath();
            g.moveTo(x, y);
            g.lineTo(x + dx, y + dy);
            g.strokePath();
            g.beginPath();
            g.moveTo(x, y);
            g.lineTo(x + ex, y + ey);
            g.strokePath();
        });
    }

    // ══════════════════════════════════════════════════════════
    // Skill Button Factory Component
    // ══════════════════════════════════════════════════════════
    private makeSkillBtn(
        x: number, y: number,
        label: string, subLabel: string,
        colorHex: string, colorInt: number,
        canAfford: boolean,
        onClick: () => void
    ): Phaser.GameObjects.Container {

        const BW = 135, BH = 44;
        const finalColor = canAfford ? colorInt : 0x222230;
        const finalColorHex = canAfford ? colorHex : "#2a2a40";
        const finalAlpha = canAfford ? 0.85 : 0.4;

        const bg = this.add.rectangle(0, 0, BW, BH, C.dark, finalAlpha)
            .setStrokeStyle(1, finalColor, canAfford ? 0.8 : 0.3);

        const nameTxt = this.add.text(0, -8, label, {
            fontSize: "11px",
            color: finalColorHex,
            fontStyle: "bold",
            fontFamily: "serif",
            align: "center",
            shadow: { offsetX: 1, offsetY: 1, color: "#000", blur: 0, fill: true },
        }).setOrigin(0.5);

        const subTxt = this.add.text(0, 8, subLabel, {
            fontSize: "9px",
            color: canAfford ? "#aa9966" : "#333344",
            fontFamily: "monospace",
            align: "center",
        }).setOrigin(0.5);

        const container = this.add.container(x, y, [bg, nameTxt, subTxt]);
        container.setSize(BW, BH);

        if (canAfford) {
            container.setInteractive({ useHandCursor: true });
            container.on("pointerover", () => bg.setFillStyle(0x1a1840, 0.95));
            container.on("pointerout", () => bg.setFillStyle(C.dark, finalAlpha));
            container.on("pointerdown", () => {
                this.tweens.add({
                    targets: container, scaleY: 0.92, duration: 60,
                    onComplete: () => this.tweens.add({ targets: container, scaleY: 1, duration: 80 })
                });
                onClick();
            });
        }
        return container;
    }

    // ══════════════════════════════════════════════════════════
    // renderUI — Refresh elemen tombol aksi dan formasi sprite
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

    // ── Atur Formasi Hero Sejajar Di Atas Tanah (Tidak Ngambang) ──
    updateHeroHighlight() {
        const W = this.scale.width;
        const H = this.scale.height;

        // Formasi baris berjejer rapi dari kiri ke kanan menapak tanah (H * 0.70)
        const partyPositions = [
            { x: W * 0.0, y: H * 0.63 },
            { x: W * 0.05, y: H * 0.63 },
            { x: W * 0.10, y: H * 0.63 },
            { x: W * 0.15, y: H * 0.63 },
        ];

        this.heroSprites.forEach((s, i) => {
            if (!this.heroes[i].isAlive) { s.setAlpha(0.15).setScale(1.5); return; }

            if (i === this.activeIdx) {
                // Hero aktif maju sedikit ke depan dengan ukuran besar
                s.setPosition(this.activeHeroPos.x, this.activeHeroPos.y).setScale(8).setAlpha(1).setDepth(10);
            } else {
                // Karakter standby berbaris teratur di samping kiri, warna agak redup
                s.setPosition(partyPositions[i].x, partyPositions[i].y).setScale(5).setAlpha(0.9).setDepth(i);
            }
        });

        // Perbarui visual border penanda di status HUD kiri
        this.heroCardBorder.forEach((b, i) => {
            b.setStrokeStyle(2, HERO_COLOR_INT[i], i === this.activeIdx ? 0.9 : 0);
        });
        this.heroNameTxt.forEach((t, i) => {
            t.setStyle({
                color: i === this.activeIdx ? HERO_COLOR_HEX[i] : "#666677",
                fontStyle: i === this.activeIdx ? "bold" : "normal",
            });
        });
        this.heroPortraitBg.forEach((p, i) => {
            p.setStrokeStyle(1, i === this.activeIdx ? HERO_COLOR_INT[i] : C.goldDim, i === this.activeIdx ? 0.9 : 0.5);
        });
    }

    // ── Render Tombol Aksi Menempel Sempurna Di Tengah Bawah Layar ──
    renderSkillButtons() {
        this.skillBtns.forEach(b => b.destroy());
        this.skillBtns = [];

        const W = this.scale.width;
        const H = this.scale.height;
        const hero = this.heroes[this.activeIdx];

        const BW = 135;
        const BH = 44;
        const GAP = 8;

        // Cari lebar total seluruh tombol untuk kalkulasi perataan tengah
        const totalWidth = (hero.skills.length * BW) + ((hero.skills.length - 1) * GAP);

        // Titik X awal pembagian baris tombol
        const sx = (W - totalWidth) / 2;
        // Koordinat Y presisi menempel di bawah layar (+ padding 10px aman)
        const sy = H - (BH / 2) - 10;

        hero.skills.forEach((skill, i) => {
            const canAfford = hero.mp >= skill.mpCost;
            const dmgPart = skill.damage > 0
                ? `${skill.damage} DMG`
                : skill.hpPlus > 0
                    ? `${skill.hpPlus} HEAL`
                    : "BUFF";
            const sub = `${skill.mpCost} MP · ${dmgPart}`;

            const btnX = sx + (i * (BW + GAP)) + (BW / 2);

            const btn = this.makeSkillBtn(
                btnX, sy,
                `✦ ${skill.name}`, sub,
                HERO_COLOR_HEX[this.activeIdx], HERO_COLOR_INT[this.activeIdx],
                canAfford,
                () => this.useSkill(i)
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

        const W = this.scale.width;
        const H = this.scale.height;
        const alive = this.heroes.map((h, i) => ({ h, i })).filter(({ h }) => h.isAlive);

        const BW = 130;
        const BH = 44;
        const GAP = 8;
        const totalWidth = (alive.length * BW) + ((alive.length - 1) * GAP);

        const sx = (W - totalWidth) / 2;
        const sy = H - (BH / 2) - 10;

        alive.forEach(({ h, i }, pos) => {
            const btnX = sx + (pos * (BW + GAP)) + (BW / 2);

            const btn = this.makeSkillBtn(
                btnX, sy,
                `💧 ${h.name}`,
                `${h.hp}/${h.maxHp} HP`,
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

        this.tweens.add({
            targets: sprite, x: startX + this.scale.width * 0.25, duration: 130,
            onComplete: () => {
                sprite.play(animKey);
                sprite.once("animationcomplete", () => {
                    this.tweens.add({ targets: sprite, x: startX, duration: 170 });
                    sprite.play(this.idleAnims[this.activeIdx]);

                    this.monsterSprite.play("monster_hurt");
                    this.monsterSprite.once("animationcomplete", () => this.monsterSprite.play("monster_idle"));

                    const dmg = this.enemy.takeDamage(skill.damage);
                    const mpRegen = hero.regenMp(skill.mpPlus);
                    this.logTxt.setText(
                        `${hero.name} pakai ${skill.name}! Monster -${dmg} HP!` +
                        (mpRegen > 0 ? `  +${mpRegen} MP` : "")
                    );
                    this.updateStatBars();

                    if (!this.enemy.isAlive) {
                        this.monsterSprite.play("monster_die");
                        this.monsterSprite.once("animationcomplete", () => {
                            this.logTxt.setText(`⚔ ${this.enemy.name} kalah! Kamu menang!`);
                            this.setButtonsActive(false);
                        });
                        return;
                    }
                    this.time.delayedCall(700, () => this.enemyTurn());
                });
            }
        });
    }

    enemyTurn() {
        const skill = this.enemy.skills[Phaser.Math.Between(0, this.enemy.skills.length - 1)];
        const startX = this.monsterStartX;
        const target = this.heroes[this.activeIdx];
        const targetSprite = this.heroSprites[this.activeIdx];

        this.tweens.add({
            targets: this.monsterSprite, x: startX - this.scale.width * 0.25, duration: 130,
            onComplete: () => {
                this.monsterSprite.play("monster_attack");
                this.monsterSprite.once("animationcomplete", () => {
                    this.tweens.add({ targets: this.monsterSprite, x: startX, duration: 170 });
                    this.monsterSprite.play("monster_idle");

                    const dmg = target.takeDamage(skill.damage);
                    this.logTxt.setText(`${this.enemy.name} pakai ${skill.name}! ${target.name} -${dmg} HP!`);
                    this.updateStatBars();

                    targetSprite.play(this.hurtAnims[this.activeIdx]);
                    targetSprite.once("animationcomplete", () => {
                        if (!target.isAlive) {
                            targetSprite.play(this.dieAnims[this.activeIdx]);
                            targetSprite.once("animationcomplete", () => {
                                targetSprite.setAlpha(0.15).setScale(1.5);
                                if (!this.heroes.some(h => h.isAlive)) {
                                    this.logTxt.setText("💀 Semua hero gugur! Game Over!");
                                    this.setButtonsActive(false);
                                    return;
                                }
                                this.logTxt.setText(`${target.name} gugur! Pilih hero berikutnya lewat status di kiri...`);
                            });
                        } else {
                            targetSprite.play(this.idleAnims[this.activeIdx]);
                            this.playerTurn = true;
                            this.busy = false;
                            this.renderUI();
                        }
                    });
                });
            }
        });
    }

    updateStatBars() {
        this.heroes.forEach((hero, i) => {
            const hpRatio = Math.max(0, hero.hp / hero.maxHp);
            const mpRatio = Math.max(0, hero.mp / hero.maxMp);
            this.heroHpFill[i].setScale(hpRatio, 1);
            this.heroHpFill[i].setFillStyle(hpRatio > 0.5 ? C.green : hpRatio > 0.25 ? 0xcc9922 : C.red);
            this.heroMpFill[i].setScale(mpRatio, 1);
            this.heroHpTxt[i].setText(`${hero.hp}/${hero.maxHp}`);
            this.heroMpTxt[i].setText(`${hero.mp}/${hero.maxMp}`);
        });
        const eRatio = Math.max(0, this.enemy.hp / this.enemy.maxHp);
        this.enemyHpFill.setScale(eRatio, 1);
        this.enemyHpTxt.setText(`${this.enemy.hp}/${this.enemy.maxHp}`);
    }

    setButtonsActive(active: boolean) {
        this.skillBtns.forEach(btn => {
            btn.setAlpha(active ? 1 : 0.35);
            if (active) btn.setInteractive(); else btn.disableInteractive();
        });
    }

    createAnims() {
        const make = (key: string, prefix: string, count: number, repeat: number) =>
            this.anims.create({
                key, repeat,
                frames: Array.from({ length: count }, (_, i) => ({ key: `${prefix}${i + 1}` })),
                frameRate: 8,
            });

        make("fire_idle", "fire_idle_", 8, -1);
        make("fire_attack", "fire_attack_", 11, 0);
        make("fire_attack_2", "fire_attack_2_", 19, 0);
        make("fire_attack_3", "fire_attack_3_", 28, 0);
        make("fire_ult", "fire_ult_", 18, 0);
        make("fire_hurt", "fire_hurt_", 6, 0);
        make("fire_die", "fire_death_", 13, 0);

        make("earth_idle", "earth_idle_", 6, -1);
        make("earth_attack", "earth_attack_", 6, 0);
        make("earth_attack_2", "earth_attack_2_", 12, 0);
        make("earth_attack_3", "earth_attack_3_", 23, 0);
        make("earth_ult", "earth_ult_", 25, 0);
        make("earth_hurt", "earth_hurt_", 6, 0);
        make("earth_die", "earth_death_", 18, 0);
        make("earth_meditate", "earth_meditate_", 16, 0);

        make("water_idle", "water_idle_", 8, -1);
        make("water_attack", "water_attack_", 7, 0);
        make("water_attack_2", "water_attack_2_", 21, 0);
        make("water_attack_3", "water_attack_3_", 27, 0);
        make("water_ult", "water_ult_", 32, 0);
        make("water_hurt", "water_hurt_", 7, 0);
        make("water_die", "water_death_", 16, 0);
        make("water_heal", "water_heal_", 12, 0);

        make("wind_idle", "wind_idle_", 8, -1);
        make("wind_attack", "wind_attack_", 8, 0);
        make("wind_attack_2", "wind_attack_2_", 18, 0);
        make("wind_attack_3", "wind_attack_3_", 26, 0);
        make("wind_ult", "wind_ult_", 30, 0);
        make("wind_hurt", "wind_hurt_", 6, 0);
        make("wind_die", "wind_death_", 19, 0);

        this.anims.create({
            key: "monster_idle",
            frames: this.anims.generateFrameNumbers("monster_idle", { start: 0, end: 7 }), frameRate: 8, repeat: -1
        });
        this.anims.create({
            key: "monster_hurt",
            frames: this.anims.generateFrameNumbers("monster_hurt", { start: 0, end: 3 }), frameRate: 8, repeat: 0
        });
        this.anims.create({
            key: "monster_attack",
            frames: this.anims.generateFrameNumbers("monster_attack", { start: 0, end: 10 }), frameRate: 8, repeat: 0
        });
        this.anims.create({
            key: "monster_die",
            frames: this.anims.generateFrameNumbers("monster_die", { start: 0, end: 11 }), frameRate: 8, repeat: 0
        });
    }

    update() { }
}