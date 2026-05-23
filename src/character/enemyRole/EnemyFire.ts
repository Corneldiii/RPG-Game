
import { Enemy } from "../enemy";
import type { Skill } from "../../skills/skill";

export class EnemyEarth extends Enemy {
    constructor() {

        const skills: Skill[] = [
            {
                name: "Blazing Rend",
                mpCost: 35,
                damage: 170,
                mpPlus: 10,
                hpPlus: 25,
                defensePlus: 5,
                description: "Cakar api membelah udara dan meninggalkan jejak panas yang membakar target."
            },
            {
                name: "Inferno Burst",
                mpCost: 55,
                damage: 220,
                mpPlus: 15,
                hpPlus: 35,
                defensePlus: 8,
                description: "Ledakan api besar meletus dari dalam tubuh Hellbeast dan menghantam semua musuh di sekitar."
            },
            {
                name: "Flare Devour",
                mpCost: 70,
                damage: 260,
                mpPlus: 20,
                hpPlus: 40,
                defensePlus: 10,
                description: "Api berputar menyelimuti musuh dan menghanguskan mereka dengan panas ekstrem."
            },
            {
                name: "Hellcoat Armor",
                mpCost: 45,
                damage: 0,
                mpPlus: 25,
                hpPlus: 60,
                defensePlus: 15,
                description: "Tubuhnya dilapisi api padat, meningkatkan pertahanan dan membakar penyerang selama 2 turn."
            },
            {
                name: "Cataclysm Roar",
                mpCost: 85,
                damage: 310,
                mpPlus: 30,
                hpPlus: 50,
                defensePlus: 12,
                description: "Auman berapi yang menimbulkan gelombang kehancuran api besar, membakar area luas."
            }

        ];
        super("Pyreclaw Hellbeast", 2500, 1200, 130, 50, skills, 1)
    }
}