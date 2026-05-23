import { Character } from "../character";
import { Enemy } from "../enemy";
import type { Skill } from "../../skills/skill";

export class EnemyWater extends Enemy {
    constructor() {

        const skills: Skill[] = [
            {
                name: "Deepwater Crush",
                mpCost: 35,
                damage: 160,
                mpPlus: 10,
                hpPlus: 30,
                defensePlus: 5,
                description: "Tekanan air dari kedalaman menghantam target dengan gaya hancur besar."
            },
            {
                name: "Torrential Maw",
                mpCost: 50,
                damage: 200,
                mpPlus: 15,
                hpPlus: 40,
                defensePlus: 8,
                description: "Maw air raksasa muncul dari bawah dan menggigit musuh, menenggelamkan mereka dalam pusaran air."
            },
            {
                name: "Abyssal Vortex",
                mpCost: 65,
                damage: 250,
                mpPlus: 20,
                hpPlus: 45,
                defensePlus: 10,
                description: "Pusaran air besar terbentuk, menyeret musuh ke dalam dan memutar mereka hingga hancur."
            },
            {
                name: "Leviacore Barrier",
                mpCost: 40,
                damage: 0,
                mpPlus: 25,
                hpPlus: 60,
                defensePlus: 18,
                description: "Air padat membentuk perisai besar, mengurangi damage yang diterima selama 2 turn."
            },
            {
                name: "Pressure Implosion",
                mpCost: 80,
                damage: 300,
                mpPlus: 30,
                hpPlus: 50,
                defensePlus: 12,
                description: "Tekanan air ekstrim memampatkan area kecil dan meledakkannya, memberikan damage masif."
            }
        ];
        super("Abyssal Leviacore", 2500, 1000, 100, 60, skills, 3)
    }
}