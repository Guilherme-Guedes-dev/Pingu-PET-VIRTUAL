class Command {
    constructor(penguin) {
        this.penguin = penguin;
        this.snapshot = null;
    }
    get action() { throw new Error("implemente action"); }
    get sound() { throw new Error("implemente sound"); }
    perform() { throw new Error("implemente perform"); }

    execute() {
        if (!this.penguin.can(this.action)) return false; // o STATE pode bloquear
        this.snapshot = this.penguin.snapshot();
        this.perform();
        this.penguin.evaluate();
        this.penguin.notifyAction(this.sound);
        return true;
    }
    undo() {
        this.penguin.restore(this.snapshot);
    }
}
