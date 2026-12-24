/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { SimpleResult } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { Request } from '@umlp/commonj2ts';

export class VacuumGripperSnapshot_get extends Request<VacuumGripperSnapshot> {
    /*private*/ gemId: number;

    public constructor(gemId: number) {
        super("ftdt.commands.VacuumGripperSnapshot_get");
        if (this.gemId === undefined) { this.gemId = 0; }
        this.gemId = gemId;
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: VacuumGripperSnapshotAccessPolicy = new VacuumGripperSnapshotAccessPolicy();
        return ap.checkReadPermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async doAction(): Promise<SimpleResult<VacuumGripperSnapshot>> {
        const vacuumGripperSnapshot: (VacuumGripperSnapshot | null) = await FtdtManager.vacuumGripperSnapshotOpt(this.gemId);
        if ((vacuumGripperSnapshot != null)){
            return <any>(new SimpleResult().createFromObject(this.getId(), ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(vacuumGripperSnapshot), "ftdt.VacuumGripperSnapshot"));
        } else {
            return <any>(new SimpleResult().createFromLoadingState(this.getId(), LoadingState.EMPTY, "ftdt.VacuumGripperSnapshot"));
        }
    }

    public getNewlySubscribedGemIds(): Array<number> {
        return /* singleton */[this.gemId];
    }

    public getGemId(): number {
        return this.gemId;
    }
}
VacuumGripperSnapshot_get["__class"] = "ftdt.commands.VacuumGripperSnapshot_get";




import { VacuumGripperSnapshotAccessPolicy } from 'ftdt/VacuumGripperSnapshotAccessPolicy';


import { VacuumGripperSnapshot } from 'ftdt/VacuumGripperSnapshot';


import { FtdtManager } from 'ftdt/FtdtManager';

