/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { SimpleResult } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { Request } from '@umlp/commonj2ts';

export class SimulationService_get extends Request<SimulationService> {
    /*private*/ gemId: number;

    /*private*/ actualGemId: number;

    public constructor(gemId: number) {
        super("dtps.commands.SimulationService_get");
        if (this.gemId === undefined) { this.gemId = 0; }
        this.actualGemId = -1;
        this.gemId = gemId;
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimulationServiceAccessPolicy = new SimulationServiceAccessPolicy();
        return ap.checkReadPermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async doAction(): Promise<SimpleResult<SimulationService>> {
        const simulationService: (SimulationService | null) = await DtpsManager.simulationServiceOpt(this.gemId);
        if ((simulationService != null)){
            this.actualGemId = ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simulationService).getGemId();
            return <any>(new SimpleResult().createFromObject(this.getId(), ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simulationService), "dtps.SimulationService"));
        } else {
            return <any>(new SimpleResult().createFromLoadingState(this.getId(), LoadingState.EMPTY, "dtps.SimulationService"));
        }
    }

    public getNewlySubscribedGemIds(): Array<number> {
        return /* singleton */[this.actualGemId];
    }

    public getGemId(): number {
        return this.gemId;
    }
}
SimulationService_get["__class"] = "dtps.commands.SimulationService_get";




import { SimulationServiceAccessPolicy } from 'dtps/SimulationServiceAccessPolicy';


import { SimulationService } from 'dtps/SimulationService';


import { DtpsManager } from 'dtps/DtpsManager';

