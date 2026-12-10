class HealCommand extends Command {
    get action() { return "heal"; }
    get sound() { return "heal"; }
    perform() { this.penguin.changeStats({ health: 30 }); }
}
