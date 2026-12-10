class PenguinEvent {
    static StatsChanged = "StatsChanged";
    static StateChanged = "StateChanged";
    static ActionPerformed = "ActionPerformed";

    constructor(type) {
        this.type = type;
        this.data = null;
        this.observers = [];
    }
    addObserver(observer) {
        this.observers.push(observer);
    }
    raise(data) {
        this.data = data;
        for (const observer of this.observers) {
            observer.receiveEvent(this);
        }
    }
}
