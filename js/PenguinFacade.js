class PenguinFacade {
    constructor({ penguin, history, strategies, decorators, interfaceManager, logger }) {
        this.penguin = penguin;
        this.history = history;
        this.strategies = strategies;
        this.decorators = decorators;
        this.ui = interfaceManager;
        this.logger = logger;
        this.activeAccessories = new Set();
        logger.log("Injeção de Dependência", "PenguinFacade recebeu: penguin, history, strategies, decorators, interfaceManager, logger");
    }

    foodOptions() {
        return Object.entries(this.strategies).map(([key, strategy]) => ({ key, label: strategy.label }));
    }
    start() {
        this.penguin.evaluate();
    }
    feed(foodKey) {
        this.logger.log("Facade", "feed(" + foodKey + ")");
        const strategy = this.strategies[foodKey];
        this.logger.log("Strategy", "Usando " + strategy.constructor.name);
        this.history.run(new FeedCommand(this.penguin, strategy));
    }
    play() {
        this.logger.log("Facade", "play()");
        this.history.run(new PlayCommand(this.penguin));
    }
    sleep() {
        this.logger.log("Facade", "sleep()");
        this.history.run(new SleepCommand(this.penguin));
    }
    heal() {
        this.logger.log("Facade", "heal()");
        this.history.run(new HealCommand(this.penguin));
    }
    undo() {
        this.logger.log("Facade", "undo()");
        this.history.undo();
    }
    toggleAccessory(key) {
        this.logger.log("Facade", "toggleAccessory(" + key + ")");
        if (this.activeAccessories.has(key)) this.activeAccessories.delete(key);
        else this.activeAccessories.add(key);

        let appearance = new PenguinAppearance();
        for (const k of this.activeAccessories) appearance = new this.decorators[k](appearance);
        this.ui.setAppearance(appearance);
        this.ui.render(this.penguin.status());
        this.logger.log("Decorator", "Aparência = rosto + " + ([...this.activeAccessories].join(" + ") || "nada"));
    }
    makeSick() {
        this.logger.log("Facade", "makeSick()");
        this.penguin.setStats({ health: 30 });
        this.penguin.evaluate();
    }
    kill() {
        this.logger.log("Facade", "kill()");
        this.penguin.setStats({ health: 0 });
        this.penguin.evaluate();
    }
    tick() {
        this.penguin.tick();
    }
}
