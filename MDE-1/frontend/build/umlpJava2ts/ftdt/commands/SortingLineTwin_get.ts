/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { SimpleResult } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { Request } from '@umlp/commonj2ts';

export class SortingLineTwin_get extends Request<SortingLineTwin> {
    /*private*/ gemId: number;

    public constructor(gemId: number) {
        super("ftdt.commands.SortingLineTwin_get");
        if (this.gemId === undefined) { this.gemId = 0; }
        this.gemId = gemId;
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SortingLineTwinAccessPolicy = new SortingLineTwinAccessPolicy();
        return ap.checkReadPermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async doAction(): Promise<SimpleResult<SortingLineTwin>> {
        const sortingLineTwin: (SortingLineTwin | null) = await FtdtManager.sortingLineTwinOpt(this.gemId);
        if ((sortingLineTwin != null)){
            return <any>(new SimpleResult().createFromObject(this.getId(), ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(sortingLineTwin), "ftdt.SortingLineTwin"));
        } else {
            return <any>(new SimpleResult().createFromLoadingState(this.getId(), LoadingState.EMPTY, "ftdt.SortingLineTwin"));
        }
    }

    public getNewlySubscribedGemIds(): Array<number> {
        return /* singleton */[this.gemId];
    }

    public getGemId(): number {
        return this.gemId;
    }
}
SortingLineTwin_get["__class"] = "ftdt.commands.SortingLineTwin_get";




import { SortingLineTwinAccessPolicy } from 'ftdt/SortingLineTwinAccessPolicy';


import { SortingLineTwin } from 'ftdt/SortingLineTwin';


import { FtdtManager } from 'ftdt/FtdtManager';

