/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { SimpleResult } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { Request } from '@umlp/commonj2ts';

export class SimPackage_get extends Request<SimPackage> {
    /*private*/ gemId: number;

    public constructor(gemId: number) {
        super("ftdt.commands.SimPackage_get");
        if (this.gemId === undefined) { this.gemId = 0; }
        this.gemId = gemId;
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimPackageAccessPolicy = new SimPackageAccessPolicy();
        return ap.checkReadPermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async doAction(): Promise<SimpleResult<SimPackage>> {
        const simPackage: (SimPackage | null) = await FtdtManager.simPackageOpt(this.gemId);
        if ((simPackage != null)){
            return <any>(new SimpleResult().createFromObject(this.getId(), ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simPackage), "ftdt.SimPackage"));
        } else {
            return <any>(new SimpleResult().createFromLoadingState(this.getId(), LoadingState.EMPTY, "ftdt.SimPackage"));
        }
    }

    public getNewlySubscribedGemIds(): Array<number> {
        return /* singleton */[this.gemId];
    }

    public getGemId(): number {
        return this.gemId;
    }
}
SimPackage_get["__class"] = "ftdt.commands.SimPackage_get";




import { SimPackageAccessPolicy } from 'ftdt/SimPackageAccessPolicy';


import { SimPackage } from 'ftdt/SimPackage';


import { FtdtManager } from 'ftdt/FtdtManager';

