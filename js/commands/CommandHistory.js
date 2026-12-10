class CommandHistory {
    constructor({ logger }) {
        this.logger = logger;
        this.stack = [];
    }
    run(command) {
        if (command.execute()) {
            this.stack.push(command);
            this.logger.log("Command", command.constructor.name + " executado (" + this.stack.length + " no histórico)");
        } else {
            this.logger.log("State", command.constructor.name + " bloqueado no estado " + command.penguin.state.name);
        }
    }
    undo() {
        const command = this.stack.pop();
        if (!command) return this.logger.log("Command", "Nada para desfazer");
        command.undo();
        this.logger.log("Command", "Desfeito: " + command.constructor.name);
    }
}
