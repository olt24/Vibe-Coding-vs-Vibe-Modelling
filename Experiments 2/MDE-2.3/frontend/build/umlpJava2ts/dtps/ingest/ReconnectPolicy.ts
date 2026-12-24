/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
/**
 * Counts consecutive reconnect attempts (REL-2, interpretation I-12).
 * @class
 */
export class ReconnectPolicy {
    /*private*/ maxAttempts: number;

    /*private*/ attempts: number;

    constructor(maxAttempts: number) {
        if (this.maxAttempts === undefined) { this.maxAttempts = 0; }
        if (this.attempts === undefined) { this.attempts = 0; }
        this.maxAttempts = maxAttempts;
    }

    /**
     * The number of the attempt to make after a failed or lost connection, empty if none is left.
     * @return {OptionalInt}
     */
    nextAttempt(): OptionalInt {
        if (this.attempts >= this.maxAttempts){
            return OptionalInt.empty();
        }
        return OptionalInt.of(++this.attempts);
    }

    /**
     * A successful connection starts the count again.
     */
    connected() {
        this.attempts = 0;
    }
}
ReconnectPolicy["__class"] = "dtps.ingest.ReconnectPolicy";



