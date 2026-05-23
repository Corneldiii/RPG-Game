import { Character } from "./character"
import type { Skill } from "../skills/skill";
import { Element } from "../types/Element";

export class Enemy extends Character {
    skills: Skill[];
    constructor(name: string, hp: number, mp: number, attack: number, defense: number, skillsHero: Skill[], element: Element) {
        super(name, hp, mp, attack, defense, element)
        this.skills = skillsHero
    }
}