/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * Remembers, for as long as the application is open, the run it saw active until the user has
 * answered the offer to open its results (SIM-10). Pages come and go; this stays.
 * @class
 */
export class ResultsOffer {
    static watchedRunId: number = 0;

    public static watch(runId: number) {
        ResultsOffer.watchedRunId = runId;
    }

    public static isWatched(runId: number): boolean {
        return runId > 0 && ResultsOffer.watchedRunId === runId;
    }

    /**
     * The offer was answered, or there is nothing to offer any more.
     */
    public static forget() {
        ResultsOffer.watchedRunId = 0;
    }
}
ResultsOffer["__class"] = "gui.ResultsOffer";



