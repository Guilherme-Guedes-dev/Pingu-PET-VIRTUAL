class FeedCommand extends Command {
    constructor(penguin, strategy) {
        super(penguin);
        this.strategy = strategy; // STRATEGY injetada
    }
    get action() { return "feed"; }
    get sound() { return "eat"; }
    perform() { this.strategy.apply(this.penguin); }
}
