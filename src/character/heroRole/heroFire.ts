// HeroEarth.ts
import { Hero } from "../hero";
import type { Skill } from "../../skills/skill";

export class HeroFire extends Hero {
    constructor() {
        const skills: Skill[] = [
            {
                name: "Terra Break",
                mpCost: 35,
                damage: 120,
                mpPlus: 0,
                hpPlus: 150,
                defensePlus: 5,
                description: "Menghentakkan tanah dan menciptakan gelombang retakan yang merusak musuh di area kecil."
            },
            {
                name: "Stonefang Pillars",
                mpCost: 50,
                damage: 100,
                mpPlus: 0,
                hpPlus: 100,
                defensePlus: 10,
                description: "Pilar-pilar batu muncul dari tanah dan menusuk musuh dari berbagai arah."
            },
            {
                name: "Gaia Armor",
                mpCost: 30,
                damage: 0,
                mpPlus: 0,
                hpPlus: 250,
                defensePlus: 55,
                description: "Energi bumi melapisi tubuh dengan mineral padat, meningkatkan DEF dan ketahanan selama 3 turn."
            },
            {
                name: "Landslide Crash",
                mpCost: 60,
                damage: 170,
                mpPlus: 0,
                hpPlus: 120,
                defensePlus: 8,
                description: "Longsoran batu besar menghantam semua musuh dengan daya rusak masif."
            },
            {
                name: "Earthbind Root",
                mpCost: 25,
                damage: 70,
                mpPlus: 10,
                hpPlus: 80,
                defensePlus: 12,
                description: "Akar tanah melilit musuh, memberikan damage serta meningkatkan stabilitas tubuh pengguna."
            }
        ];
        super("Obsidayn", 1000, 200, 15, 80, skills, 0);
    }
}