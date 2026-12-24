/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { SimpleResult } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { Request } from '@umlp/commonj2ts';

export class SimMachine_get extends Request<SimMachine> {
    /*private*/ gemId: number;

    public constructor(gemId: number) {
        super("dtps.commands.SimMachine_get");
        if (this.gemId === undefined) { this.gemId = 0; }
        this.gemId = gemId;
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimMachineAccessPolicy = new SimMachineAccessPolicy();
        return ap.checkReadPermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async doAction(): Promise<SimpleResult<SimMachine>> {
        const simMachine: (SimMachine | null) = await DtpsManager.simMachineOpt(this.gemId);
        if ((simMachine != null)){
            return <any>(new SimpleResult().createFromObject(this.getId(), ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simMachine), "dtps.SimMachine"));
        } else {
            return <any>(new SimpleResult().createFromLoadingState(this.getId(), LoadingState.EMPTY, "dtps.SimMachine"));
        }
    }

    public getNewlySubscribedGemIds(): Array<number> {
        return /* singleton */[this.gemId];
    }

    public getGemId(): number {
        return this.gemId;
    }
}
SimMachine_get["__class"] = "dtps.commands.SimMachine_get";




import { SimMachineAccessPolicy } from 'dtps/SimMachineAccessPolicy';


import { SimMachine } from 'dtps/SimMachine';


import { DtpsManager } from 'dtps/DtpsManager';

