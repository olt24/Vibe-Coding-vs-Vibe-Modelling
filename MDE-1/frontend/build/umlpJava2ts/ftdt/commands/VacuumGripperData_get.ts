/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { SimpleResult } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { Request } from '@umlp/commonj2ts';

export class VacuumGripperData_get extends Request<VacuumGripperData> {
    /*private*/ gemId: number;

    public constructor(gemId: number) {
        super("ftdt.commands.VacuumGripperData_get");
        if (this.gemId === undefined) { this.gemId = 0; }
        this.gemId = gemId;
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: VacuumGripperDataAccessPolicy = new VacuumGripperDataAccessPolicy();
        return ap.checkReadPermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async doAction(): Promise<SimpleResult<VacuumGripperData>> {
        const vacuumGripperData: (VacuumGripperData | null) = await FtdtManager.vacuumGripperDataOpt(this.gemId);
        if ((vacuumGripperData != null)){
            return <any>(new SimpleResult().createFromObject(this.getId(), ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(vacuumGripperData), "ftdt.VacuumGripperData"));
        } else {
            return <any>(new SimpleResult().createFromLoadingState(this.getId(), LoadingState.EMPTY, "ftdt.VacuumGripperData"));
        }
    }

    public getNewlySubscribedGemIds(): Array<number> {
        return /* singleton */[this.gemId];
    }

    public getGemId(): number {
        return this.gemId;
    }
}
VacuumGripperData_get["__class"] = "ftdt.commands.VacuumGripperData_get";




import { VacuumGripperDataAccessPolicy } from 'ftdt/VacuumGripperDataAccessPolicy';


import { VacuumGripperData } from 'ftdt/VacuumGripperData';


import { FtdtManager } from 'ftdt/FtdtManager';

