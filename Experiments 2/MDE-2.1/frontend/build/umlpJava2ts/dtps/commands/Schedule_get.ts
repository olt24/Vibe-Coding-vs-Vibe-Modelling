/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { SimpleResult } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { Request } from '@umlp/commonj2ts';

export class Schedule_get extends Request<Schedule> {
    /*private*/ gemId: number;

    public constructor(gemId: number) {
        super("dtps.commands.Schedule_get");
        if (this.gemId === undefined) { this.gemId = 0; }
        this.gemId = gemId;
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: ScheduleAccessPolicy = new ScheduleAccessPolicy();
        return ap.checkReadPermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async doAction(): Promise<SimpleResult<Schedule>> {
        const schedule: (Schedule | null) = await DtpsManager.scheduleOpt(this.gemId);
        if ((schedule != null)){
            return <any>(new SimpleResult().createFromObject(this.getId(), ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(schedule), "dtps.Schedule"));
        } else {
            return <any>(new SimpleResult().createFromLoadingState(this.getId(), LoadingState.EMPTY, "dtps.Schedule"));
        }
    }

    public getNewlySubscribedGemIds(): Array<number> {
        return /* singleton */[this.gemId];
    }

    public getGemId(): number {
        return this.gemId;
    }
}
Schedule_get["__class"] = "dtps.commands.Schedule_get";




import { ScheduleAccessPolicy } from 'dtps/ScheduleAccessPolicy';


import { Schedule } from 'dtps/Schedule';


import { DtpsManager } from 'dtps/DtpsManager';

