/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { SimpleResult } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { Request } from '@umlp/commonj2ts';

export class SimMachineResult_get extends Request<SimMachineResult> {
    /*private*/ gemId: number;

    public constructor(gemId: number) {
        super("dtps.commands.SimMachineResult_get");
        if (this.gemId === undefined) { this.gemId = 0; }
        this.gemId = gemId;
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimMachineResultAccessPolicy = new SimMachineResultAccessPolicy();
        return ap.checkReadPermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async doAction(): Promise<SimpleResult<SimMachineResult>> {
        const simMachineResult: (SimMachineResult | null) = await DtpsManager.simMachineResultOpt(this.gemId);
        if ((simMachineResult != null)){
            return <any>(new SimpleResult().createFromObject(this.getId(), ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simMachineResult), "dtps.SimMachineResult"));
        } else {
            return <any>(new SimpleResult().createFromLoadingState(this.getId(), LoadingState.EMPTY, "dtps.SimMachineResult"));
        }
    }

    public getNewlySubscribedGemIds(): Array<number> {
        return /* singleton */[this.gemId];
    }

    public getGemId(): number {
        return this.gemId;
    }
}
SimMachineResult_get["__class"] = "dtps.commands.SimMachineResult_get";




import { SimMachineResultAccessPolicy } from 'dtps/SimMachineResultAccessPolicy';


import { SimMachineResult } from 'dtps/SimMachineResult';


import { DtpsManager } from 'dtps/DtpsManager';

