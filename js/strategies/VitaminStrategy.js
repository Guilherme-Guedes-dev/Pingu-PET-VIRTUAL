class VitaminStrategy extends FeedStrategy {
    get label() { return "Vitamina (+saúde)"; }
    apply(penguin) { penguin.changeStats({ hunger: 5, health: 25 }); }
}
