// HeroWater.ts
import { Hero } from "../hero";
import type { Skill } from "../../skills/skill";

export class HeroWater extends Hero {
    constructor() {
        const skills: Skill[] = [
            {
                name: "Hydro Pierce",
                mpCost: 20,
                damage: 100,
                mpPlus: 5,
                hpPlus: 10,
                defensePlus: 0,
                description: "Tebasan pedang air yang berubah menjadi tusukan cepat dan tajam ke satu target."
            },
            {
                name: "Twin Tide Thrust",
                mpCost: 30,
                damage: 160,
                mpPlus: 8,
                hpPlus: 15,
                defensePlus: 2,
                description: "Dua kali tusukan pedang air berkecepatan tinggi yang menghantam musuh secara beruntun."
            },
            {
                name: "Aqua Rift Breaker",
                mpCost: 45,
                damage: 210,
                mpPlus: 10,
                hpPlus: 20,
                defensePlus: 3,
                description: "Gabungan Hydro Pierce dan Twin Tide Thrust, diakhiri dengan semburan air dari tanah yang menghantam target."
            },
            {
                name: "Leviathan Needle Rain",
                mpCost: 80,
                damage: 270,
                mpPlus: 15,
                hpPlus: 25,
                defensePlus: 5,
                description: "Air tanah dipanggil ke permukaan lalu dibentuk menjadi ribuan jarum air yang menghujani area musuh."
            },
            {
                name: "Ocean Blessing",
                mpCost: 25,
                damage: 0,
                mpPlus: 35,
                hpPlus: 80,
                defensePlus: 5,
                description: "Energi penyembuhan air menyembuhkan HP dan MP pengguna atau sekutu terdekat."
            }
        ];

        super("Seerin", 450, 150, 50, 20, skills, 2);
    }
}