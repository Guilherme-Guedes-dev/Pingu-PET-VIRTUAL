class Sound {
    constructor(src) {
        this.audio = new Audio(src);
    }
    play() {
        this.audio.currentTime = 0;
        const p = this.audio.play();
        if (p && p.catch) p.catch(() => {}); // navegador pode bloquear antes do primeiro clique
    }
}
