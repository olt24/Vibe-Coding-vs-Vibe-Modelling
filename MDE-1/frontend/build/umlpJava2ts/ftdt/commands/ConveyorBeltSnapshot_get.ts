/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { SimpleResult } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { Request } from '@umlp/commonj2ts';

export class ConveyorBeltSnapshot_get extends Request<ConveyorBeltSnapshot> {
    /*private*/ gemId: number;

    public constructor(gemId: number) {
        super("ftdt.commands.ConveyorBeltSnapshot_get");
        if (this.gemId === undefined) { this.gemId = 0; }
        this.gemId = gemId;
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: ConveyorBeltSnapshotAccessPolicy = new ConveyorBeltSnapshotAccessPolicy();
        return ap.checkReadPermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async doAction(): Promise<SimpleResult<ConveyorBeltSnapshot>> {
        const conveyorBeltSnapshot: (ConveyorBeltSnapshot | null) = await FtdtManager.conveyorBeltSnapshotOpt(this.gemId);
        if ((conveyorBeltSnapshot != null)){
            return <any>(new SimpleResult().createFromObject(this.getId(), ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(conveyorBeltSnapshot), "ftdt.ConveyorBeltSnapshot"));
        } else {
            return <any>(new SimpleResult().createFromLoadingState(this.getId(), LoadingState.EMPTY, "ftdt.ConveyorBeltSnapshot"));
        }
    }

    public getNewlySubscribedGemIds(): Array<number> {
        return /* singleton */[this.gemId];
    }

    public getGemId(): number {
        return this.gemId;
    }
}
ConveyorBeltSnapshot_get["__class"] = "ftdt.commands.ConveyorBeltSnapshot_get";




import { FtdtManager } from 'ftdt/FtdtManager';


import { ConveyorBeltSnapshotAccessPolicy } from 'ftdt/ConveyorBeltSnapshotAccessPolicy';


import { ConveyorBeltSnapshot } from 'ftdt/ConveyorBeltSnapshot';

