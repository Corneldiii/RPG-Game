import { Element } from "../types/Element";

export class Character {
    name: string;
    hp: number;
    maxHp: number;
    mp: number;
    maxMp: number;
    attack: number;
    defense: number;
    element : Element
    isAlive: boolean;

    constructor(
        name: string,
        maxHp: number,
        maxMp: number,
        attack: number,
        defense: number,
        element: Element
    ) {
        this.name = name;
        this.maxHp = maxHp;
        this.hp = maxHp;
        this.maxMp = maxMp;
        this.mp = maxMp;
        this.attack = attack;
        this.defense = defense;
        this.element = element;
        this.isAlive = true;
    }


    takeDamage(amount: number): number {
        const dmg = Math.max(1, amount - this.defense);
        this.hp = Math.max(0, this.hp - dmg);
        if (this.hp <= 0) this.isAlive = false;
        return dmg;
    }

    heal(amount: number): number {
        const before = this.hp;
        this.hp = Math.min(this.maxHp, this.hp + amount);
        return this.hp - before;
    }

    regenMp(amount : number) : number{
        const before = this.mp;
        this.mp = Math.min(this.maxMp, this.mp + amount)
        return this.mp - before;
    }

    useMp(amount: number): boolean {
        if (this.mp < amount) return false;
        this.mp -= amount;
        return true;
    }

    showStats(): void {
        console.log(`${this.name} | HP: ${this.hp}/${this.maxHp} | MP: ${this.mp}/${this.maxMp}`);
    }
}