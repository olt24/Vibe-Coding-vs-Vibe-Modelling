/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { SimpleResult } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { Request } from '@umlp/commonj2ts';

export class ActivitySample_get extends Request<ActivitySample> {
    /*private*/ gemId: number;

    public constructor(gemId: number) {
        super("ftdt.commands.ActivitySample_get");
        if (this.gemId === undefined) { this.gemId = 0; }
        this.gemId = gemId;
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: ActivitySampleAccessPolicy = new ActivitySampleAccessPolicy();
        return ap.checkReadPermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async doAction(): Promise<SimpleResult<ActivitySample>> {
        const activitySample: (ActivitySample | null) = await FtdtManager.activitySampleOpt(this.gemId);
        if ((activitySample != null)){
            return <any>(new SimpleResult().createFromObject(this.getId(), ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(activitySample), "ftdt.ActivitySample"));
        } else {
            return <any>(new SimpleResult().createFromLoadingState(this.getId(), LoadingState.EMPTY, "ftdt.ActivitySample"));
        }
    }

    public getNewlySubscribedGemIds(): Array<number> {
        return /* singleton */[this.gemId];
    }

    public getGemId(): number {
        return this.gemId;
    }
}
ActivitySample_get["__class"] = "ftdt.commands.ActivitySample_get";




import { FtdtManager } from 'ftdt/FtdtManager';


import { ActivitySampleAccessPolicy } from 'ftdt/ActivitySampleAccessPolicy';


import { ActivitySample } from 'ftdt/ActivitySample';

