import { Character } from "../character";
import { Enemy } from "../enemy";
import type { Skill } from "../../skills/skill";

export class EnemyEarth extends Enemy {
    constructor() {

        const skills: Skill[] = [
            {
                name: "Seismic Pound",
                mpCost: 30,
                damage: 150,
                mpPlus: 8,
                hpPlus: 35,
                defensePlus: 10,
                description: "Colossus menghantam tanah dengan kekuatan besar, menciptakan getaran yang merusak musuh di area kecil."
            },
            {
                name: "Boulder Smash",
                mpCost: 45,
                damage: 200,
                mpPlus: 12,
                hpPlus: 40,
                defensePlus: 15,
                description: "Mengayunkan bongkahan batu besar ke arah target, menghancurkan apa pun di jalurnya."
            },
            {
                name: "Titanic Uplift",
                mpCost: 60,
                damage: 240,
                mpPlus: 18,
                hpPlus: 50,
                defensePlus: 20,
                description: "Tanah terangkat secara tiba-tiba, melempar musuh ke udara lalu membanting mereka."
            },
            {
                name: "Earthen Aegis",
                mpCost: 40,
                damage: 0,
                mpPlus: 20,
                hpPlus: 250,
                defensePlus: 30,
                description: "Lapisan mineral tebal menyelimuti tubuhnya, meningkatkan pertahanan besar selama 2 turn."
            },
            {
                name: "Cragfall Ruin",
                mpCost: 75,
                damage: 290,
                mpPlus: 25,
                hpPlus: 60,
                defensePlus: 18,
                description: "Runtuhan bebatuan raksasa jatuh menimpa area luas, menghancurkan musuh dengan kekuatan brutal."
            }
        ];
        super("Gravetail Colossus", 1000, 1000, 90, 120, skills, 0)
    }
}