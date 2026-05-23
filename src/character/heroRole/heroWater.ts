// HeroEarth.ts
import { Hero } from "../hero";
import type { Skill } from "../../skills/skill";

export class HeroWater extends Hero {
    constructor() {
        const skills: Skill[] = [
            {
                name: "Aqua Surge",
                mpCost: 40,
                damage: 150,
                mpPlus: 15,
                hpPlus: 20,
                defensePlus: 5,
                description: "Semburan air bertekanan tinggi yang menghantam musuh dengan daya ledak besar."
            },
            {
                name: "Tidal Obliteration",
                mpCost: 75,
                damage: 230,
                mpPlus: 25,
                hpPlus: 40,
                defensePlus: 8,
                description: "Gelombang raksasa menerjang area luas, memberikan damage besar ke semua musuh."
            },
            {
                name: "Frostcurrent Bind",
                mpCost: 50,
                damage: 110,
                mpPlus: 20,
                hpPlus: 25,
                defensePlus: 10,
                description: "Arus air dingin membekukan musuh, memperlambat mereka selama 2 turn."
            },
            {
                name: "Oceanic Rupture",
                mpCost: 90,
                damage: 280,
                mpPlus: 30,
                hpPlus: 30,
                defensePlus: 12,
                description: "Retakan tekanan air dari bawah tanah meledak ke atas, memberikan damage masif."
            },
            {
                name: "Abyssal Pressure",
                mpCost: 65,
                damage: 180,
                mpPlus: 18,
                hpPlus: 35,
                defensePlus: 6,
                description: "Tekanan air dari kedalaman menghancurkan musuh dengan peluang stun 30%."
            }
        ];

        super("Seerin", 450, 150, 50, 20, skills, 2);
    }
}