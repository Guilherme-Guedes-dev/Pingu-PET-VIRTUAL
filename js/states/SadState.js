class SadState extends PenguinState {
    get name() { return "Triste"; }
    mood(penguin) { return penguin.stats.hunger < 15 ? "angry" : "sad"; }
}
