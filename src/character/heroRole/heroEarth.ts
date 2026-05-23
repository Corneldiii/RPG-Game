// HeroEarth.ts
import { Hero } from "../hero";
import type { Skill } from "../../skills/skill";

export class HeroEarth extends Hero {
    constructor() {
        const skills: Skill[] = [
            {
                name: "Flame Burst",
                mpCost: 30,
                damage: 120,
                mpPlus: 5,
                hpPlus: 20,
                defensePlus: 0,
                description: "Ledakan api cepat yang menghantam satu target dengan panas intens."
            },
            {
                name: "Inferno Spiral",
                mpCost: 55,
                damage: 180,
                mpPlus: 10,
                hpPlus: 30,
                defensePlus: 2,
                description: "Pusaran api besar yang membakar musuh di area dan meninggalkan efek burn."
            },
            {
                name: "Blazing Armor",
                mpCost: 40,
                damage: 50,
                mpPlus: 15,
                hpPlus: 40,
                defensePlus: 10,
                description: "Armor api yang meningkatkan ATK dan membakar musuh yang menyerang selama 3 turn."
            },
            {
                name: "Meteor Flare",
                mpCost: 70,
                damage: 220,
                mpPlus: 0,
                hpPlus: 25,
                defensePlus: 3,
                description: "Meteor api jatuh dari langit dan menghantam musuh dengan daya hancur besar."
            },
            {
                name: "Crimson Lash",
                mpCost: 25,
                damage: 95,
                mpPlus: 8,
                hpPlus: 15,
                defensePlus: 1,
                description: "Cambukan api cepat yang menyerang target beberapa kali."
            }
        ];
        
        super("Vulcanis", 650, 120, 80, 25, skills, 1);
    }
}