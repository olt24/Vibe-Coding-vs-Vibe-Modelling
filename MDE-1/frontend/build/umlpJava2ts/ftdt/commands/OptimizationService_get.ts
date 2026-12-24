/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { SimpleResult } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { Request } from '@umlp/commonj2ts';

export class OptimizationService_get extends Request<OptimizationService> {
    /*private*/ gemId: number;

    /*private*/ actualGemId: number;

    public constructor(gemId: number) {
        super("ftdt.commands.OptimizationService_get");
        if (this.gemId === undefined) { this.gemId = 0; }
        this.actualGemId = -1;
        this.gemId = gemId;
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: OptimizationServiceAccessPolicy = new OptimizationServiceAccessPolicy();
        return ap.checkReadPermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async doAction(): Promise<SimpleResult<OptimizationService>> {
        const optimizationService: (OptimizationService | null) = await FtdtManager.optimizationServiceOpt(this.gemId);
        if ((optimizationService != null)){
            this.actualGemId = ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optimizationService).getGemId();
            return <any>(new SimpleResult().createFromObject(this.getId(), ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optimizationService), "ftdt.OptimizationService"));
        } else {
            return <any>(new SimpleResult().createFromLoadingState(this.getId(), LoadingState.EMPTY, "ftdt.OptimizationService"));
        }
    }

    public getNewlySubscribedGemIds(): Array<number> {
        return /* singleton */[this.actualGemId];
    }

    public getGemId(): number {
        return this.gemId;
    }
}
OptimizationService_get["__class"] = "ftdt.commands.OptimizationService_get";




import { OptimizationServiceAccessPolicy } from 'ftdt/OptimizationServiceAccessPolicy';


import { OptimizationService } from 'ftdt/OptimizationService';


import { FtdtManager } from 'ftdt/FtdtManager';

