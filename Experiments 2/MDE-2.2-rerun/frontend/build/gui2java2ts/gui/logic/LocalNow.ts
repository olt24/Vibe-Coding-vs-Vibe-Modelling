/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * Now in the local time of the browser (I-7). JSweet-safe.
 * @class
 */
export class LocalNow {
    /**
     * {@code yyyy-MM-ddTHH:mm:ss}
     * @return {string}
     */
    public static text(): string {
        const now: Date = ((() => { 
  const now = new Date(); 
  return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate(), now.getHours(), now.getMinutes(), now.getSeconds(), now.getMilliseconds())); 
})())
;
        return CalendarDates.date(/* getYear */new Date(now)
.getUTCFullYear()
, /* getMonthValue */(
new Date(now)
.getUTCMonth() + 1)
, /* getDayOfMonth */new Date(now)
.getUTCDate()
) + "T" + LocalNow.two(/* getHour */new Date(now)
.getUTCHours()
) + ":" + LocalNow.two(/* getMinute */new Date(now)
.getUTCMinutes()
) + ":" + LocalNow.two(/* getSecond */new Date(now)
.getUTCSeconds()
);
    }

    /*private*/ static two(value: number): string {
        return value < 10 ? "0" + value : "" + value;
    }
}
LocalNow["__class"] = "gui.logic.LocalNow";




import { CalendarDates } from './CalendarDates';

