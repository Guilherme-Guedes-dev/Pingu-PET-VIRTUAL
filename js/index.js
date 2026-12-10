const logger = new LogManager();

const events = {
    statsChanged: new PenguinEvent(PenguinEvent.StatsChanged),
    stateChanged: new PenguinEvent(PenguinEvent.StateChanged),
    actionPerformed: new PenguinEvent(PenguinEvent.ActionPerformed)
};

const interfaceManager = new InterfaceManager(new PenguinAppearance());
const soundManager = new SoundManager({ soundFactory: new SoundFactory({ logger }), logger });


events.statsChanged.addObserver(interfaceManager);
events.stateChanged.addObserver(interfaceManager);
events.stateChanged.addObserver(soundManager);
events.stateChanged.addObserver(logger);
events.actionPerformed.addObserver(soundManager);

const penguin = Penguin.getInstance({
    name: "Pingu",
    stats: { hunger: 70, happiness: 70, energy: 80, health: 100 },
    events,
    initialState: new HappyState(),
    logger
});

const facade = new PenguinFacade({
    penguin,
    history: new CommandHistory({ logger }),
    strategies: {
        fish: new FishStrategy(),
        shrimp: new ShrimpStrategy(),
        vitamin: new VitaminStrategy()
    },
    decorators: {
        hat: HatDecorator,
        glasses: GlassesDecorator,
        scarf: ScarfDecorator
    },
    interfaceManager,
    logger
});

const foodSelect = document.getElementById("foodSelect");
for (const option of facade.foodOptions()) {
    foodSelect.insertAdjacentHTML("beforeend", '<option value="' + option.key + '">' + option.label + "</option>");
}
document.getElementById("feedButton").onclick = () => facade.feed(foodSelect.value);
document.getElementById("playButton").onclick = () => facade.play();
document.getElementById("sleepButton").onclick = () => facade.sleep();
document.getElementById("healButton").onclick = () => facade.heal();
document.getElementById("undoButton").onclick = () => facade.undo();
document.getElementById("hatButton").onclick = () => facade.toggleAccessory("hat");
document.getElementById("glassesButton").onclick = () => facade.toggleAccessory("glasses");
document.getElementById("scarfButton").onclick = () => facade.toggleAccessory("scarf");
document.getElementById("sickButton").onclick = () => facade.makeSick();
document.getElementById("killButton").onclick = () => facade.kill();

facade.start();
setInterval(() => facade.tick(), 3000);
