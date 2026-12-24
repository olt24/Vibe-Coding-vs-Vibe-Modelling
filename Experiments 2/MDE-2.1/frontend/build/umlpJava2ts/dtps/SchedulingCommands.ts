/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';

/**
 * The way from the generated scheduling commands to the backend. The commands are translated for
 * the browser, so they may name only classes that exist there: this one and its handler interface
 * use scalars only. The backend installs a handler; in the browser there is none.
 * @class
 */
export class SchedulingCommands {
    static __handler: SchedulingCommands.Handler = null;

    public static install(newHandler: SchedulingCommands.Handler) {
        SchedulingCommands.__handler = newHandler;
    }

    public static handler(): SchedulingCommands.Handler {
        return SchedulingCommands.__handler;
    }
}
SchedulingCommands["__class"] = "dtps.SchedulingCommands";


export namespace SchedulingCommands {

    /**
     * What the commands ask for; each answers whether it did what was asked.
     * @class
     */
    export interface Handler {
        createSchedule(description: string, machine: string, startDate: string, duration: number, durationUnit: string, repeatEvery: number, repeatUnit: string): Promise<boolean>;

        saveSchedule(scheduleGemId: number, description: string, machine: string, startDate: string, startTimeOfDay: string, duration: number, durationUnit: string, repeatEvery: number, repeatUnit: string, applyToMonitoring: boolean, timePicked: boolean): Promise<boolean>;

        deleteSchedule(scheduleGemId: number): Promise<boolean>;
    }
}



