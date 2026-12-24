/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { SimpleResult } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { Request } from '@umlp/commonj2ts';

export class HighBayData_get extends Request<HighBayData> {
    /*private*/ gemId: number;

    public constructor(gemId: number) {
        super("ftdt.commands.HighBayData_get");
        if (this.gemId === undefined) { this.gemId = 0; }
        this.gemId = gemId;
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: HighBayDataAccessPolicy = new HighBayDataAccessPolicy();
        return ap.checkReadPermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async doAction(): Promise<SimpleResult<HighBayData>> {
        const highBayData: (HighBayData | null) = await FtdtManager.highBayDataOpt(this.gemId);
        if ((highBayData != null)){
            return <any>(new SimpleResult().createFromObject(this.getId(), ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(highBayData), "ftdt.HighBayData"));
        } else {
            return <any>(new SimpleResult().createFromLoadingState(this.getId(), LoadingState.EMPTY, "ftdt.HighBayData"));
        }
    }

    public getNewlySubscribedGemIds(): Array<number> {
        return /* singleton */[this.gemId];
    }

    public getGemId(): number {
        return this.gemId;
    }
}
HighBayData_get["__class"] = "ftdt.commands.HighBayData_get";




import { HighBayDataAccessPolicy } from 'ftdt/HighBayDataAccessPolicy';


import { HighBayData } from 'ftdt/HighBayData';


import { FtdtManager } from 'ftdt/FtdtManager';

