class PenguinState {
    get name() { throw new Error("implemente name"); }
    mood(penguin) { throw new Error("implemente mood"); }
    allows(action) { return true; }

    tick(penguin) {
        penguin.changeStats({ hunger: -4, happiness: -3, energy: -2 });
        if (penguin.stats.hunger < 15) penguin.changeStats({ health: -5 });
    }

    evaluate(penguin) {
        const s = penguin.stats;
        if (s.health <= 0) return new DeadState();
        if (s.health < 40) return new SickState();
        if (s.happiness < 35 || s.hunger < 25) return new SadState();
        return new HappyState();
    }
}
