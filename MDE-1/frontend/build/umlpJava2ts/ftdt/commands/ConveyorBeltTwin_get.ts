/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { SimpleResult } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { Request } from '@umlp/commonj2ts';

export class ConveyorBeltTwin_get extends Request<ConveyorBeltTwin> {
    /*private*/ gemId: number;

    public constructor(gemId: number) {
        super("ftdt.commands.ConveyorBeltTwin_get");
        if (this.gemId === undefined) { this.gemId = 0; }
        this.gemId = gemId;
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: ConveyorBeltTwinAccessPolicy = new ConveyorBeltTwinAccessPolicy();
        return ap.checkReadPermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async doAction(): Promise<SimpleResult<ConveyorBeltTwin>> {
        const conveyorBeltTwin: (ConveyorBeltTwin | null) = await FtdtManager.conveyorBeltTwinOpt(this.gemId);
        if ((conveyorBeltTwin != null)){
            return <any>(new SimpleResult().createFromObject(this.getId(), ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(conveyorBeltTwin), "ftdt.ConveyorBeltTwin"));
        } else {
            return <any>(new SimpleResult().createFromLoadingState(this.getId(), LoadingState.EMPTY, "ftdt.ConveyorBeltTwin"));
        }
    }

    public getNewlySubscribedGemIds(): Array<number> {
        return /* singleton */[this.gemId];
    }

    public getGemId(): number {
        return this.gemId;
    }
}
ConveyorBeltTwin_get["__class"] = "ftdt.commands.ConveyorBeltTwin_get";




import { FtdtManager } from 'ftdt/FtdtManager';


import { ConveyorBeltTwinAccessPolicy } from 'ftdt/ConveyorBeltTwinAccessPolicy';


import { ConveyorBeltTwin } from 'ftdt/ConveyorBeltTwin';

