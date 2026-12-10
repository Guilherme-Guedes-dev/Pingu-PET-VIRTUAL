class HappyState extends PenguinState {
    get name() { return "Feliz"; }
    mood(penguin) { return penguin.stats.happiness > 90 ? "in_love" : "happy"; }
}
