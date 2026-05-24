// HeroFire.ts
import { Hero } from "../hero";
import type { Skill } from "../../skills/skill";
import { Element } from "../../types/Element";

export class HeroFire extends Hero {
    constructor() {
        const skills: Skill[] = [
            {
                name: "Flame Slash",
                mpCost: 25,
                damage: 110,
                mpPlus: 0,
                hpPlus: 0,
                defensePlus: 0,
                description: "Tebasan pedang berlapis api yang memberikan serangan dasar elemen api."
            },
            {
                name: "Blazing Cyclone",
                mpCost: 40,
                damage: 130,
                mpPlus: 0,
                hpPlus: 0,
                defensePlus: 5,
                description: "Ksatria memutar tubuhnya cepat sambil membentuk pusaran api yang membakar musuh di sekitar."
            },
            {
                name: "Inferno Burst",
                mpCost: 55,
                damage: 180,
                mpPlus: 0,
                hpPlus: 20,
                defensePlus: 0,
                description: "Gabungan dari Flame Slash dan Blazing Cyclone; serangan beruntun yang diakhiri ledakan api besar."
            },
            {
                name: "Hellfire Execution",
                mpCost: 80,
                damage: 250,
                mpPlus: 0,
                hpPlus: 50,
                defensePlus: 10,
                description: "Pedang dilumuri api pekat, lalu digunakan untuk tebasan ultimatum yang membakar target secara brutal."
            }
        ];

        super("Vulcanis", 650, 120, 120, 25, skills, Element.Fire);
    }
}