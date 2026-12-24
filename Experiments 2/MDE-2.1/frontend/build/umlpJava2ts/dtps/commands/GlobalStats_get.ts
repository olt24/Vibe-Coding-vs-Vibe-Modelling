/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { SimpleResult } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { Request } from '@umlp/commonj2ts';

export class GlobalStats_get extends Request<GlobalStats> {
    /*private*/ gemId: number;

    public constructor(gemId: number) {
        super("dtps.commands.GlobalStats_get");
        if (this.gemId === undefined) { this.gemId = 0; }
        this.gemId = gemId;
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: GlobalStatsAccessPolicy = new GlobalStatsAccessPolicy();
        return ap.checkReadPermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async doAction(): Promise<SimpleResult<GlobalStats>> {
        const globalStats: (GlobalStats | null) = await DtpsManager.globalStatsOpt(this.gemId);
        if ((globalStats != null)){
            return <any>(new SimpleResult().createFromObject(this.getId(), ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(globalStats), "dtps.GlobalStats"));
        } else {
            return <any>(new SimpleResult().createFromLoadingState(this.getId(), LoadingState.EMPTY, "dtps.GlobalStats"));
        }
    }

    public getNewlySubscribedGemIds(): Array<number> {
        return /* singleton */[this.gemId];
    }

    public getGemId(): number {
        return this.gemId;
    }
}
GlobalStats_get["__class"] = "dtps.commands.GlobalStats_get";




import { GlobalStatsAccessPolicy } from 'dtps/GlobalStatsAccessPolicy';


import { GlobalStats } from 'dtps/GlobalStats';


import { DtpsManager } from 'dtps/DtpsManager';

