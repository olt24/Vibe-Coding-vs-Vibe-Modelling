/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { SimpleResult } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { Request } from '@umlp/commonj2ts';

export class SimConveyorBelt_get extends Request<SimConveyorBelt> {
    /*private*/ gemId: number;

    public constructor(gemId: number) {
        super("dtps.commands.SimConveyorBelt_get");
        if (this.gemId === undefined) { this.gemId = 0; }
        this.gemId = gemId;
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimConveyorBeltAccessPolicy = new SimConveyorBeltAccessPolicy();
        return ap.checkReadPermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async doAction(): Promise<SimpleResult<SimConveyorBelt>> {
        const simConveyorBelt: (SimConveyorBelt | null) = await DtpsManager.simConveyorBeltOpt(this.gemId);
        if ((simConveyorBelt != null)){
            return <any>(new SimpleResult().createFromObject(this.getId(), ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simConveyorBelt), "dtps.SimConveyorBelt"));
        } else {
            return <any>(new SimpleResult().createFromLoadingState(this.getId(), LoadingState.EMPTY, "dtps.SimConveyorBelt"));
        }
    }

    public getNewlySubscribedGemIds(): Array<number> {
        return /* singleton */[this.gemId];
    }

    public getGemId(): number {
        return this.gemId;
    }
}
SimConveyorBelt_get["__class"] = "dtps.commands.SimConveyorBelt_get";




import { SimConveyorBeltAccessPolicy } from 'dtps/SimConveyorBeltAccessPolicy';


import { SimConveyorBelt } from 'dtps/SimConveyorBelt';


import { DtpsManager } from 'dtps/DtpsManager';

