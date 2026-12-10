class FishStrategy extends FeedStrategy {
    get label() { return "Peixe fresco (+fome)"; }
    apply(penguin) { penguin.changeStats({ hunger: 25, happiness: 3 }); }
}
