class PlayCommand extends Command {
    get action() { return "play"; }
    get sound() { return "happy"; }
    perform() { this.penguin.changeStats({ happiness: 22, energy: -12, hunger: -8 }); }
}
