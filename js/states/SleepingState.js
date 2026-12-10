class SleepingState extends PenguinState {
    get name() { return "Dormindo"; }
    mood(penguin) { return "sleeping"; }
    allows(action) { return action === "sleep"; }
    tick(penguin) {
        penguin.changeStats({ energy: 10, hunger: -1 });
    }
    evaluate(penguin) {
        if (penguin.stats.health <= 0) return new DeadState();
        if (penguin.stats.energy >= 100) return super.evaluate(penguin); // acorda sozinho
        return this;
    }
}
