class AppearanceDecorator {
    constructor(inner) {
        this.inner = inner;
    }
    accessory() { throw new Error("implemente accessory"); }
    layers(mood) {
        return [...this.inner.layers(mood), this.accessory()];
    }
}
