/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { TimeUnit } from 'java/util/concurrent/TimeUnit';

/**
 * A monotonic clock, replaceable in tests.
 * @class
 */
export interface ReplayClock {
    nanoTime(): number;

    /**
     * Returns once {@link #nanoTime()} has reached the given value; immediately if it already has.
     * @param {number} nanoTime
     */
    sleepUntil(nanoTime: number);
}

export namespace ReplayClock {

    export function system(): ReplayClock {
        return new ReplayClock.ReplayClock$0();
    }
}


export namespace ReplayClock {

    export class ReplayClock$0 implements ReplayClock {
        /**
         * 
         * @return {number}
         */
        public nanoTime(): number {
            return /* nanoTime */(Date.now() * 1000000);
        }

        /**
         * 
         * @param {number} nanoTime
         */
        public sleepUntil(nanoTime: number) {
            let remaining: number = nanoTime - /* nanoTime */(Date.now() * 1000000);
            while((remaining > 0)) {{
                TimeUnit["_$wrappers"][TimeUnit.NANOSECONDS].sleep(remaining);
                remaining = nanoTime - /* nanoTime */(Date.now() * 1000000);
            }};
        }

        constructor() {
        }
    }
    ReplayClock$0["__interfaces"] = ["ftdt.replay.ReplayClock"];


}



