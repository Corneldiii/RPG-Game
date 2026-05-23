// HeroEarth.ts
import { Hero } from "../hero";
import type { Skill } from "../../skills/skill";
import { Element } from "../../types/Element";

export class HeroWind extends Hero {
    constructor() {
        const skills: Skill[] = [
            {
                name: "Gale Cutter",
                mpCost: 1,
                damage: 140,
                mpPlus: 10,
                hpPlus: 0,
                defensePlus: 3,
                description: "Tebasan angin yang sangat cepat hingga memotong target dalam sekejap."
            },
            {
                name: "Storm Howl",
                mpCost: 55,
                damage: 170,
                mpPlus: 15,
                hpPlus: 25,
                defensePlus: 5,
                description: "Auman badai yang meledak dan menghantam musuh di area dengan tekanan angin ekstrem."
            },
            {
                name: "Tempest Spiral",
                mpCost: 70,
                damage: 220,
                mpPlus: 25,
                hpPlus: 30,
                defensePlus: 8,
                description: "Pusaran angin besar terbentuk dan menyeret musuh ke dalam lalu melempar mereka keluar."
            },
            {
                name: "Winds Execute",
                mpCost: 150,
                damage: 800,
                mpPlus: 25,
                hpPlus: 30,
                defensePlus: 8,
                description: "Pusaran angin besar terbentuk dan menyeret musuh ke dalam lalu melempar mereka keluar."
            }
        ];

        super("Glauda", 550, 250, 60, 25, skills, Element.Wind);
    }
}