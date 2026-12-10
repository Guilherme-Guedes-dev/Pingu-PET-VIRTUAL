class ShrimpStrategy extends FeedStrategy {
    get label() { return "Camarão (+felicidade)"; }
    apply(penguin) { penguin.changeStats({ hunger: 8, happiness: 25, health: -3 }); }
}
