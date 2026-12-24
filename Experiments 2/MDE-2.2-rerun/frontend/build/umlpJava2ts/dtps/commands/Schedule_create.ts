/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';
import { ValidationResult } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { ValidationMessage } from '@umlp/commonj2ts';
import { ValidationStatus } from '@umlp/commonj2ts';

export class Schedule_create extends Command<void> {
    schedule: Schedule;

    public constructor(schedule: Schedule) {
        super("dtps.commands.Schedule_create");
        if (this.schedule === undefined) { this.schedule = null; }
        this.schedule = schedule;
    }

    public async doAction(): Promise<StatusResult> {
        await DtpsManager.addWithScopeSchedule(this.schedule, NotificationScope.LOCAL);
        return StatusResult.ok(this.getId());
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: ScheduleAccessPolicy = new ScheduleAccessPolicy();
        return ap.checkCreatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.schedule.getGemId()];
    }

    public getSchedule(): Schedule {
        return this.schedule;
    }
}
Schedule_create["__class"] = "dtps.commands.Schedule_create";




import { ScheduleAccessPolicy } from 'dtps/ScheduleAccessPolicy';


import { Schedule } from 'dtps/Schedule';


import { DtpsManager } from 'dtps/DtpsManager';

