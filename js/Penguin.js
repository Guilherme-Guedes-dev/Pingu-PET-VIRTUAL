class Penguin {
    static #instance = null;

    static getInstance(dependencies) {
        if (!Penguin.#instance) {
            Penguin.#instance = new Penguin(dependencies);
            dependencies.logger.log("Singleton", "Pinguim criado (única instância)");
        } else {
            Penguin.#instance.logger.log("Singleton", "Já existe um pinguim, devolvendo o mesmo");
        }
        return Penguin.#instance;
    }

    constructor({ name, stats, events, initialState, logger }) {
        if (Penguin.#instance) throw new Error("Use Penguin.getInstance()");
        this.name = name;
        this.stats = { ...stats };
        this.events = events;
        this.state = initialState;
        this.logger = logger;
        logger.log("Injeção de Dependência", "Penguin recebeu: name, stats, events, initialState, logger");
    }

    status() {
        return { ...this.stats, name: this.name, stateName: this.state.name, mood: this.state.mood(this) };
    }
    clamp() {
        for (const k in this.stats) this.stats[k] = Math.max(0, Math.min(100, this.stats[k]));
    }
    changeStats(delta) {
        for (const k in delta) this.stats[k] += delta[k];
        this.clamp();
    }
    setStats(values) {
        Object.assign(this.stats, values);
        this.clamp();
    }
    can(action) {
        return this.state.allows(action);
    }
    setState(state) {
        if (state.constructor === this.state.constructor) return;
        const from = this.state.name;
        this.state = state;
        this.events.stateChanged.raise({ from, to: state.name, key: state.constructor.name, status: this.status() });
    }
    evaluate() {
        this.clamp();
        this.setState(this.state.evaluate(this));
        this.events.statsChanged.raise(this.status());
    }
    tick() {
        this.state.tick(this);
        this.evaluate();
    }
    notifyAction(sound) {
        this.events.actionPerformed.raise({ sound });
    }
    snapshot() {
        return { stats: { ...this.stats }, state: this.state };
    }
    restore(snapshot) {
        const from = this.state.name;
        this.stats = { ...snapshot.stats };
        this.state = snapshot.state;
        this.events.stateChanged.raise({ from, to: this.state.name, key: this.state.constructor.name, status: this.status() });
        this.events.statsChanged.raise(this.status());
    }
}
