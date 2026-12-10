class SoundManager {
    constructor({ soundFactory, logger }) {
        this.soundFactory = soundFactory; // DI
        this.logger = logger;
    }
    play(type) {
        this.soundFactory.create(type).play();
    }
    receiveEvent(event) {
        if (event.type === PenguinEvent.ActionPerformed) {
            this.play(event.data.sound);
        }
        if (event.type === PenguinEvent.StateChanged) {
            if (event.data.key === "SickState") {
                this.logger.log("Observer", "Pinguim ficou doente → SoundManager toca o choro");
                this.play("cry");
            }
            if (event.data.key === "DeadState") {
                this.logger.log("Observer", "Pinguim morreu → SoundManager toca o som de desmaio");
                this.play("faint");
            }
        }
    }
}
