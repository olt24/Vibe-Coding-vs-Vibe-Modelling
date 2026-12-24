/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
/**
 * What the commands of {@code SchedulingService} ask of the backend. Like {@link RunActions} a class that a
 * browser can compile, because command classes also end up there; the backend installs the implementation.
 * @class
 */
export abstract class ScheduleActions {
    static __installed: ScheduleActions = null;

    /**
     * Makes these the actions of the commands.
     * @param {ScheduleActions} actions
     */
    public static install(actions: ScheduleActions) {
        ScheduleActions.__installed = actions;
    }

    public static installed(): ScheduleActions {
        return ScheduleActions.__installed;
    }

    /**
     * @return {boolean} whether a schedule was created from the arguments of the command
     * @param {CreateSchedule} arguments
     */
    public abstract createSchedule(__arguments: CreateSchedule): Promise<boolean>;

    /**
     * @return {boolean} whether the schedule the command names exists and was saved with its arguments
     * @param {SaveSchedule} arguments
     */
    public abstract saveSchedule(__arguments: SaveSchedule): Promise<boolean>;

    /**
     * @return {boolean} whether the schedule with this identifier existed and was deleted
     * @param {number} scheduleGemId
     */
    public abstract deleteSchedule(scheduleGemId: number): Promise<boolean>;
}
ScheduleActions["__class"] = "dtps.ScheduleActions";




import { SaveSchedule } from 'dtps/commands/SaveSchedule';


import { CreateSchedule } from 'dtps/commands/CreateSchedule';

