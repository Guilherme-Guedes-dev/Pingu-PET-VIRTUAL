class LogManager {
    static PATTERNS = ["Singleton", "Facade", "Observer", "Command", "Factory", "Strategy", "Decorator", "State", "Injeção de Dependência"];

    constructor() {
        this.logEl = document.getElementById("log");
        const chips = document.getElementById("chips");
        for (const p of LogManager.PATTERNS) {
            const chip = document.createElement("span");
            chip.className = "chip";
            chip.id = "chip-" + p;
            chip.textContent = p;
            chips.appendChild(chip);
        }
    }
    log(pattern, message) {
        this.logEl.insertAdjacentHTML("afterbegin", "<div><b>[" + pattern + "]</b> " + message + "</div>");
        const chip = document.getElementById("chip-" + pattern);
        if (chip) {
            chip.classList.add("on");
            setTimeout(() => chip.classList.remove("on"), 900);
        }
    }
    receiveEvent(event) {
        if (event.type === PenguinEvent.StateChanged) {
            this.log("State", event.data.from + " → " + event.data.to);
            this.log("Observer", "StateChanged notificou tela, som e log");
        }
    }
}
