class SickState extends PenguinState {
    get name() { return "Doente"; }
    mood(penguin) { return "poisoned"; }
    allows(action) { return ["feed", "heal", "sleep"].includes(action); }
    tick(penguin) {
        super.tick(penguin);
        penguin.changeStats({ health: -2 });
    }
}
