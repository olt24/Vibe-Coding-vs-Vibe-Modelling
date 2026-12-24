/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * Calls something again and again in the browser; on the JVM nothing happens.
 * @class
 */
export class Ticker {
    public static every(millis: number, tick: (p1: void) => void): any {
        const call: any = tick; return setInterval(() => (typeof call === 'function' ? call(null) : call.accept(null)), millis);
    }

    public static stop(handle: any) {
        clearInterval(handle);
    }
}
Ticker["__class"] = "gui.logic.Ticker";



