/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { SimpleResult } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { Request } from '@umlp/commonj2ts';

export class MachineData_get extends Request<MachineData> {
    /*private*/ gemId: number;

    public constructor(gemId: number) {
        super("ftdt.commands.MachineData_get");
        if (this.gemId === undefined) { this.gemId = 0; }
        this.gemId = gemId;
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: MachineDataAccessPolicy = new MachineDataAccessPolicy();
        return ap.checkReadPermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async doAction(): Promise<SimpleResult<MachineData>> {
        const machineData: (MachineData | null) = await FtdtManager.machineDataOpt(this.gemId);
        if ((machineData != null)){
            return <any>(new SimpleResult().createFromObject(this.getId(), ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(machineData), "ftdt.MachineData"));
        } else {
            return <any>(new SimpleResult().createFromLoadingState(this.getId(), LoadingState.EMPTY, "ftdt.MachineData"));
        }
    }

    public getNewlySubscribedGemIds(): Array<number> {
        return /* singleton */[this.gemId];
    }

    public getGemId(): number {
        return this.gemId;
    }
}
MachineData_get["__class"] = "ftdt.commands.MachineData_get";




import { MachineDataAccessPolicy } from 'ftdt/MachineDataAccessPolicy';


import { MachineData } from 'ftdt/MachineData';


import { FtdtManager } from 'ftdt/FtdtManager';

