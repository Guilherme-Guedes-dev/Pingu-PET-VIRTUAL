class InterfaceManager {
    constructor(appearance) {
        this.appearance = appearance; // DECORATOR atual
        this.stage = document.getElementById("penguinStage");
        this.bars = document.getElementById("bars");
        this.badge = document.getElementById("stateBadge");
    }
    setAppearance(appearance) {
        this.appearance = appearance;
    }
    render(status) {
        const layers = this.appearance.layers(status.mood);
        this.stage.innerHTML = layers.map(src => '<img class="layer" src="' + Assets.url(src) + '" alt=""/>').join("");
        this.badge.textContent = status.stateName;
        const rows = [["Fome (saciedade)", "hunger"], ["Felicidade", "happiness"], ["Energia", "energy"], ["Saúde", "health"]];
        this.bars.innerHTML = rows.map(([label, key]) =>
            '<div class="bar">' + label + " – " + Math.round(status[key]) +
            '<div class="lifeBarStyle"><i style="width:' + status[key] + '%"></i></div></div>').join("");
    }
    receiveEvent(event) {
        if (event.type === PenguinEvent.StatsChanged) this.render(event.data);
        if (event.type === PenguinEvent.StateChanged) this.render(event.data.status);
    }
}
