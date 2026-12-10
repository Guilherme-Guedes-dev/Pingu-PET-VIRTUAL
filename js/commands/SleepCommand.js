class SleepCommand extends Command {
    get action() { return "sleep"; }
    get sound() { return "sleep"; }
    perform() {
        if (this.penguin.state instanceof SleepingState) this.penguin.setState(new HappyState()); // acorda
        else this.penguin.setState(new SleepingState());
    }
}
