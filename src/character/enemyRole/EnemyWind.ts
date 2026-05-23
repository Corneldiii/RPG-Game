
import { Enemy } from "../enemy";
import type { Skill } from "../../skills/skill";

export class EnemyEarth extends Enemy {
    constructor() {

        const skills: Skill[] = [
            {
                name: "Aero Slash",
                mpCost: 30,
                damage: 160,
                mpPlus: 8,
                hpPlus: 20,
                defensePlus: 4,
                description: "Tebasan angin super cepat yang mengiris target dari kejauhan."
            },
            {
                name: "Cyclone Dive",
                mpCost: 50,
                damage: 210,
                mpPlus: 12,
                hpPlus: 30,
                defensePlus: 6,
                description: "Wyvern terjun dengan kecepatan tinggi sambil membentuk pusaran angin destruktif."
            },
            {
                name: "Tempest Shatter",
                mpCost: 65,
                damage: 250,
                mpPlus: 18,
                hpPlus: 35,
                defensePlus: 9,
                description: "Ledakan angin tajam menghantam area luas dengan tekanan dahsyat."
            },
            {
                name: "Windscale Guard",
                mpCost: 40,
                damage: 0,
                mpPlus: 22,
                hpPlus: 55,
                defensePlus: 14,
                description: "Angin pekat mengeras di sekitar tubuhnya, meningkatkan pertahanan dan evasion selama 2 turn."
            },
            {
                name: "Skyfall Catastrophe",
                mpCost: 80,
                damage: 300,
                mpPlus: 28,
                hpPlus: 45,
                defensePlus: 10,
                description: "Wyvern menjatuhkan badai angin dari langit yang menghancurkan semua musuh di area."
            }
        ];
        super("Skyrend Wyvern", 2500, 1000, 100, 20, skills, 3)
    }
}