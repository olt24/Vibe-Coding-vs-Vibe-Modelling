/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { SimpleResult } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { Request } from '@umlp/commonj2ts';

export class SchedulingService_get extends Request<SchedulingService> {
    /*private*/ gemId: number;

    /*private*/ actualGemId: number;

    public constructor(gemId: number) {
        super("dtps.commands.SchedulingService_get");
        if (this.gemId === undefined) { this.gemId = 0; }
        this.actualGemId = -1;
        this.gemId = gemId;
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SchedulingServiceAccessPolicy = new SchedulingServiceAccessPolicy();
        return ap.checkReadPermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async doAction(): Promise<SimpleResult<SchedulingService>> {
        const schedulingService: (SchedulingService | null) = await DtpsManager.schedulingServiceOpt(this.gemId);
        if ((schedulingService != null)){
            this.actualGemId = ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(schedulingService).getGemId();
            return <any>(new SimpleResult().createFromObject(this.getId(), ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(schedulingService), "dtps.SchedulingService"));
        } else {
            return <any>(new SimpleResult().createFromLoadingState(this.getId(), LoadingState.EMPTY, "dtps.SchedulingService"));
        }
    }

    public getNewlySubscribedGemIds(): Array<number> {
        return /* singleton */[this.actualGemId];
    }

    public getGemId(): number {
        return this.gemId;
    }
}
SchedulingService_get["__class"] = "dtps.commands.SchedulingService_get";




import { SchedulingServiceAccessPolicy } from 'dtps/SchedulingServiceAccessPolicy';


import { SchedulingService } from 'dtps/SchedulingService';


import { DtpsManager } from 'dtps/DtpsManager';

