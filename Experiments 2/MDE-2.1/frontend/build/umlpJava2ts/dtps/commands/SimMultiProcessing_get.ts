/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { SimpleResult } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { Request } from '@umlp/commonj2ts';

export class SimMultiProcessing_get extends Request<SimMultiProcessing> {
    /*private*/ gemId: number;

    public constructor(gemId: number) {
        super("dtps.commands.SimMultiProcessing_get");
        if (this.gemId === undefined) { this.gemId = 0; }
        this.gemId = gemId;
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimMultiProcessingAccessPolicy = new SimMultiProcessingAccessPolicy();
        return ap.checkReadPermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async doAction(): Promise<SimpleResult<SimMultiProcessing>> {
        const simMultiProcessing: (SimMultiProcessing | null) = await DtpsManager.simMultiProcessingOpt(this.gemId);
        if ((simMultiProcessing != null)){
            return <any>(new SimpleResult().createFromObject(this.getId(), ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simMultiProcessing), "dtps.SimMultiProcessing"));
        } else {
            return <any>(new SimpleResult().createFromLoadingState(this.getId(), LoadingState.EMPTY, "dtps.SimMultiProcessing"));
        }
    }

    public getNewlySubscribedGemIds(): Array<number> {
        return /* singleton */[this.gemId];
    }

    public getGemId(): number {
        return this.gemId;
    }
}
SimMultiProcessing_get["__class"] = "dtps.commands.SimMultiProcessing_get";




import { SimMultiProcessingAccessPolicy } from 'dtps/SimMultiProcessingAccessPolicy';


import { SimMultiProcessing } from 'dtps/SimMultiProcessing';


import { DtpsManager } from 'dtps/DtpsManager';

