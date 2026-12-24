/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { SimpleResult } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { Request } from '@umlp/commonj2ts';

export class MultiProcessingData_get extends Request<MultiProcessingData> {
    /*private*/ gemId: number;

    public constructor(gemId: number) {
        super("ftdt.commands.MultiProcessingData_get");
        if (this.gemId === undefined) { this.gemId = 0; }
        this.gemId = gemId;
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: MultiProcessingDataAccessPolicy = new MultiProcessingDataAccessPolicy();
        return ap.checkReadPermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async doAction(): Promise<SimpleResult<MultiProcessingData>> {
        const multiProcessingData: (MultiProcessingData | null) = await FtdtManager.multiProcessingDataOpt(this.gemId);
        if ((multiProcessingData != null)){
            return <any>(new SimpleResult().createFromObject(this.getId(), ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(multiProcessingData), "ftdt.MultiProcessingData"));
        } else {
            return <any>(new SimpleResult().createFromLoadingState(this.getId(), LoadingState.EMPTY, "ftdt.MultiProcessingData"));
        }
    }

    public getNewlySubscribedGemIds(): Array<number> {
        return /* singleton */[this.gemId];
    }

    public getGemId(): number {
        return this.gemId;
    }
}
MultiProcessingData_get["__class"] = "ftdt.commands.MultiProcessingData_get";




import { MultiProcessingDataAccessPolicy } from 'ftdt/MultiProcessingDataAccessPolicy';


import { MultiProcessingData } from 'ftdt/MultiProcessingData';


import { FtdtManager } from 'ftdt/FtdtManager';

