const isDevelopment = () => ["dev", "development", "staging"].includes(process.env.ENV);

class ConsoleManager {
    // Details that help while developing. Kept out of production logs.
    log(...args) {
        if (isDevelopment()) console.log("[LOG]:", ...args);
    }

    // Always logged, or a failure on the live site would leave no trace.
    warn(...args) {
        console.warn("[WARN]:", ...args);
    }

    error(...args) {
        console.error("[ERROR]:", ...args);
    }
}

module.exports = new ConsoleManager();
