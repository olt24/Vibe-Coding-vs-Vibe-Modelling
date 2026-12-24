/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { SimpleResult } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { Request } from '@umlp/commonj2ts';

export class SimHighBay_get extends Request<SimHighBay> {
    /*private*/ gemId: number;

    public constructor(gemId: number) {
        super("dtps.commands.SimHighBay_get");
        if (this.gemId === undefined) { this.gemId = 0; }
        this.gemId = gemId;
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimHighBayAccessPolicy = new SimHighBayAccessPolicy();
        return ap.checkReadPermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async doAction(): Promise<SimpleResult<SimHighBay>> {
        const simHighBay: (SimHighBay | null) = await DtpsManager.simHighBayOpt(this.gemId);
        if ((simHighBay != null)){
            return <any>(new SimpleResult().createFromObject(this.getId(), ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simHighBay), "dtps.SimHighBay"));
        } else {
            return <any>(new SimpleResult().createFromLoadingState(this.getId(), LoadingState.EMPTY, "dtps.SimHighBay"));
        }
    }

    public getNewlySubscribedGemIds(): Array<number> {
        return /* singleton */[this.gemId];
    }

    public getGemId(): number {
        return this.gemId;
    }
}
SimHighBay_get["__class"] = "dtps.commands.SimHighBay_get";




import { SimHighBayAccessPolicy } from 'dtps/SimHighBayAccessPolicy';


import { SimHighBay } from 'dtps/SimHighBay';


import { DtpsManager } from 'dtps/DtpsManager';

