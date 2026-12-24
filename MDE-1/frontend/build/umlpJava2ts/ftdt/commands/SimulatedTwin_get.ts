/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { SimpleResult } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { Request } from '@umlp/commonj2ts';

export class SimulatedTwin_get extends Request<SimulatedTwin> {
    /*private*/ gemId: number;

    public constructor(gemId: number) {
        super("ftdt.commands.SimulatedTwin_get");
        if (this.gemId === undefined) { this.gemId = 0; }
        this.gemId = gemId;
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimulatedTwinAccessPolicy = new SimulatedTwinAccessPolicy();
        return ap.checkReadPermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async doAction(): Promise<SimpleResult<SimulatedTwin>> {
        const simulatedTwin: (SimulatedTwin | null) = await FtdtManager.simulatedTwinOpt(this.gemId);
        if ((simulatedTwin != null)){
            return <any>(new SimpleResult().createFromObject(this.getId(), ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simulatedTwin), "ftdt.SimulatedTwin"));
        } else {
            return <any>(new SimpleResult().createFromLoadingState(this.getId(), LoadingState.EMPTY, "ftdt.SimulatedTwin"));
        }
    }

    public getNewlySubscribedGemIds(): Array<number> {
        return /* singleton */[this.gemId];
    }

    public getGemId(): number {
        return this.gemId;
    }
}
SimulatedTwin_get["__class"] = "ftdt.commands.SimulatedTwin_get";




import { SimulatedTwinAccessPolicy } from 'ftdt/SimulatedTwinAccessPolicy';


import { SimulatedTwin } from 'ftdt/SimulatedTwin';


import { FtdtManager } from 'ftdt/FtdtManager';

