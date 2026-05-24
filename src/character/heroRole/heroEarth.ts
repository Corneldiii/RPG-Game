// HeroEarth.ts
import { Hero } from "../hero";
import type { Skill } from "../../skills/skill";

export class HeroEarth extends Hero {
    constructor() {
        const skills: Skill[] = [
            {
                name: "Stone Punch",
                mpCost: 10,
                damage: 90,
                mpPlus: 0,
                hpPlus: 10,
                defensePlus: 0,
                description: "Pukulan dasar yang diperkuat energi tanah, memberi serangan fisik kuat ke satu target."
            },
            {
                name: "Gaia Fist Barrage",
                mpCost: 20,
                damage: 140,
                mpPlus: 0,
                hpPlus: 20,
                defensePlus: 2,
                description: "Tinju bertubi-tubi cepat dengan tenaga bumi, menghajar musuh tanpa memberi celah."
            },
            {
                name: "Rumble Breaker",
                mpCost: 35,
                damage: 200,
                mpPlus: 0,
                hpPlus: 25,
                defensePlus: 5,
                description: "Gabungan Stone Punch dan Gaia Fist Barrage yang diakhiri dengan batu besar muncul dari tanah untuk menghantam target."
            },
            {
                name: "Earth Titan Grasp",
                mpCost: 60,
                damage: 260,
                mpPlus: 0,
                hpPlus: 40,
                defensePlus: 8,
                description: "Tanah membentuk tangan raksasa yang menggenggam musuh, mengangkatnya, lalu membantingnya ke tanah dengan kekuatan luar biasa."
            },
            {
                name: "Monk Meditation",
                mpCost: 0,
                damage: 0,
                mpPlus: 40,
                hpPlus: 80,
                defensePlus: 5,
                description: "Sesi meditasi mendalam yang memulihkan HP dan MP sambil menstabilkan energi bumi dalam tubuh."
            }
        ];

        super("Terramonk", 900, 130, 65, 60, skills, 1);
    }
}