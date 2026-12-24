/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { SimpleResult } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { Request } from '@umlp/commonj2ts';

export class MultiProcessingTwin_get extends Request<MultiProcessingTwin> {
    /*private*/ gemId: number;

    public constructor(gemId: number) {
        super("ftdt.commands.MultiProcessingTwin_get");
        if (this.gemId === undefined) { this.gemId = 0; }
        this.gemId = gemId;
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: MultiProcessingTwinAccessPolicy = new MultiProcessingTwinAccessPolicy();
        return ap.checkReadPermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async doAction(): Promise<SimpleResult<MultiProcessingTwin>> {
        const multiProcessingTwin: (MultiProcessingTwin | null) = await FtdtManager.multiProcessingTwinOpt(this.gemId);
        if ((multiProcessingTwin != null)){
            return <any>(new SimpleResult().createFromObject(this.getId(), ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(multiProcessingTwin), "ftdt.MultiProcessingTwin"));
        } else {
            return <any>(new SimpleResult().createFromLoadingState(this.getId(), LoadingState.EMPTY, "ftdt.MultiProcessingTwin"));
        }
    }

    public getNewlySubscribedGemIds(): Array<number> {
        return /* singleton */[this.gemId];
    }

    public getGemId(): number {
        return this.gemId;
    }
}
MultiProcessingTwin_get["__class"] = "ftdt.commands.MultiProcessingTwin_get";




import { MultiProcessingTwinAccessPolicy } from 'ftdt/MultiProcessingTwinAccessPolicy';


import { MultiProcessingTwin } from 'ftdt/MultiProcessingTwin';


import { FtdtManager } from 'ftdt/FtdtManager';

