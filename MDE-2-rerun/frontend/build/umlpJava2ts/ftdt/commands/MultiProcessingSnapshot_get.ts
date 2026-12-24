/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { SimpleResult } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { Request } from '@umlp/commonj2ts';

export class MultiProcessingSnapshot_get extends Request<MultiProcessingSnapshot> {
    /*private*/ gemId: number;

    public constructor(gemId: number) {
        super("ftdt.commands.MultiProcessingSnapshot_get");
        if (this.gemId === undefined) { this.gemId = 0; }
        this.gemId = gemId;
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: MultiProcessingSnapshotAccessPolicy = new MultiProcessingSnapshotAccessPolicy();
        return ap.checkReadPermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async doAction(): Promise<SimpleResult<MultiProcessingSnapshot>> {
        const multiProcessingSnapshot: (MultiProcessingSnapshot | null) = await FtdtManager.multiProcessingSnapshotOpt(this.gemId);
        if ((multiProcessingSnapshot != null)){
            return <any>(new SimpleResult().createFromObject(this.getId(), ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(multiProcessingSnapshot), "ftdt.MultiProcessingSnapshot"));
        } else {
            return <any>(new SimpleResult().createFromLoadingState(this.getId(), LoadingState.EMPTY, "ftdt.MultiProcessingSnapshot"));
        }
    }

    public getNewlySubscribedGemIds(): Array<number> {
        return /* singleton */[this.gemId];
    }

    public getGemId(): number {
        return this.gemId;
    }
}
MultiProcessingSnapshot_get["__class"] = "ftdt.commands.MultiProcessingSnapshot_get";




import { MultiProcessingSnapshotAccessPolicy } from 'ftdt/MultiProcessingSnapshotAccessPolicy';


import { MultiProcessingSnapshot } from 'ftdt/MultiProcessingSnapshot';


import { FtdtManager } from 'ftdt/FtdtManager';

