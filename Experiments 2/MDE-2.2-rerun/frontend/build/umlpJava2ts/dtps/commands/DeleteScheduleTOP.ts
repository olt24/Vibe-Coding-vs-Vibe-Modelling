/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';
import { GeneralErrorCollector } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { Request } from '@umlp/commonj2ts';
import { LogUtil } from '@umlp/commonj2ts';

export abstract class DeleteScheduleTOP extends Request<void> {
    scheduleId: number;

    public constructor(scheduleId: number) {
        super("dtps.commands.DeleteSchedule");
        if (this.scheduleId === undefined) { this.scheduleId = 0; }
        this.scheduleId = scheduleId;
    }

    public getScheduleId(): number {
        return this.scheduleId;
    }

    public abstract doAction(): Promise<StatusResult>;

    replySuccess(): StatusResult {
        return StatusResult.ok(this.getId());
    }

    replyFail(): StatusResult {
        return StatusResult.error(this.getId());
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        return true;
    }
}
DeleteScheduleTOP["__class"] = "dtps.commands.DeleteScheduleTOP";



