class DeadState extends PenguinState {
    get name() { return "Morto"; }
    mood(penguin) { return "dead"; }
    allows(action) { return action === "heal"; }
    tick(penguin) { /* morto não muda */ }
    evaluate(penguin) {
        return penguin.stats.health > 0 ? super.evaluate(penguin) : this; // só reanima com cura
    }
}
