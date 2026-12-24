/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { SimpleResult } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { Request } from '@umlp/commonj2ts';

export class SimulatedSample_get extends Request<SimulatedSample> {
    /*private*/ gemId: number;

    public constructor(gemId: number) {
        super("ftdt.commands.SimulatedSample_get");
        if (this.gemId === undefined) { this.gemId = 0; }
        this.gemId = gemId;
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimulatedSampleAccessPolicy = new SimulatedSampleAccessPolicy();
        return ap.checkReadPermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async doAction(): Promise<SimpleResult<SimulatedSample>> {
        const simulatedSample: (SimulatedSample | null) = await FtdtManager.simulatedSampleOpt(this.gemId);
        if ((simulatedSample != null)){
            return <any>(new SimpleResult().createFromObject(this.getId(), ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simulatedSample), "ftdt.SimulatedSample"));
        } else {
            return <any>(new SimpleResult().createFromLoadingState(this.getId(), LoadingState.EMPTY, "ftdt.SimulatedSample"));
        }
    }

    public getNewlySubscribedGemIds(): Array<number> {
        return /* singleton */[this.gemId];
    }

    public getGemId(): number {
        return this.gemId;
    }
}
SimulatedSample_get["__class"] = "ftdt.commands.SimulatedSample_get";




import { SimulatedSampleAccessPolicy } from 'ftdt/SimulatedSampleAccessPolicy';


import { SimulatedSample } from 'ftdt/SimulatedSample';


import { FtdtManager } from 'ftdt/FtdtManager';

