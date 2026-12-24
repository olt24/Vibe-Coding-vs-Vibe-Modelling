/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { SimpleResult } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { Request } from '@umlp/commonj2ts';

export class ConveyorBeltData_get extends Request<ConveyorBeltData> {
    /*private*/ gemId: number;

    public constructor(gemId: number) {
        super("ftdt.commands.ConveyorBeltData_get");
        if (this.gemId === undefined) { this.gemId = 0; }
        this.gemId = gemId;
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: ConveyorBeltDataAccessPolicy = new ConveyorBeltDataAccessPolicy();
        return ap.checkReadPermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async doAction(): Promise<SimpleResult<ConveyorBeltData>> {
        const conveyorBeltData: (ConveyorBeltData | null) = await FtdtManager.conveyorBeltDataOpt(this.gemId);
        if ((conveyorBeltData != null)){
            return <any>(new SimpleResult().createFromObject(this.getId(), ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(conveyorBeltData), "ftdt.ConveyorBeltData"));
        } else {
            return <any>(new SimpleResult().createFromLoadingState(this.getId(), LoadingState.EMPTY, "ftdt.ConveyorBeltData"));
        }
    }

    public getNewlySubscribedGemIds(): Array<number> {
        return /* singleton */[this.gemId];
    }

    public getGemId(): number {
        return this.gemId;
    }
}
ConveyorBeltData_get["__class"] = "ftdt.commands.ConveyorBeltData_get";




import { FtdtManager } from 'ftdt/FtdtManager';


import { ConveyorBeltDataAccessPolicy } from 'ftdt/ConveyorBeltDataAccessPolicy';


import { ConveyorBeltData } from 'ftdt/ConveyorBeltData';

