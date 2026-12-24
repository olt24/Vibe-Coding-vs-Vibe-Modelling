/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * Carries suggested run parameters from the view of a run to the simulation page, which takes them
 * over once (OPT-5). The values travel, not the suggestion: that is discarded with its request when
 * the view is left.
 * @class
 */
export class SuggestionPrefill {
    /**
     * The entries in the order of the simulation page, or empty if there is nothing to take over.
     */
    static values: Array<string>; public static values_$LI$(): Array<string> { if (SuggestionPrefill.values == null) { SuggestionPrefill.values = <any>([]); }  return SuggestionPrefill.values; }

    /**
     * @param {string[]} entries simulationDays, simulationHours, simulationMinutes, speedMultiplier,
     * packageGenerationInterval and the six multipliers in process order
     */
    public static offer(entries: Array<string>) {
        SuggestionPrefill.values = entries;
    }

    public static isOffered(): boolean {
        return /* size */(<number>SuggestionPrefill.values_$LI$().length) > 0;
    }

    /**
     * The offered entries, which are then forgotten.
     * @return {string[]}
     */
    public static take(): Array<string> {
        const taken: Array<string> = SuggestionPrefill.values_$LI$();
        SuggestionPrefill.values = <any>([]);
        return taken;
    }
}
SuggestionPrefill["__class"] = "gui.SuggestionPrefill";



