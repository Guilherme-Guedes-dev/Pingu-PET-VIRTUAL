class SoundFactory {
    static FILES = {
        eat: "audios/penguin-eat.wav",
        happy: "audios/penguin-happy.wav",
        cry: "audios/penguin-cry.wav",
        sleep: "audios/penguin-sleep.wav",
        heal: "audios/penguin-heal.wav",
        faint: "audios/penguin-faint.wav"
    };
    constructor({ logger }) {
        this.logger = logger;
    }
    create(type) {
        this.logger.log("Factory", "SoundFactory criou o som \"" + type + "\"");
        return new Sound(Assets.url(SoundFactory.FILES[type]));
    }
}
