/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * Which views of runs were asked for. The components navigate themselves, as the router belongs to
 * them; the router of the JVM tests does nothing that a test could look at.
 * @class
 */
export class RunNavigation {
    public static lastOpened: number = 0;

    /**
     * Whether the comparison of the latest runs was asked for.
     */
    public static comparisonOpened: boolean = false;
}
RunNavigation["__class"] = "gui.RunNavigation";



