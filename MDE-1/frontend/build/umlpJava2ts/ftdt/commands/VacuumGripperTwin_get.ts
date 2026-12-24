/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { SimpleResult } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { Request } from '@umlp/commonj2ts';

export class VacuumGripperTwin_get extends Request<VacuumGripperTwin> {
    /*private*/ gemId: number;

    public constructor(gemId: number) {
        super("ftdt.commands.VacuumGripperTwin_get");
        if (this.gemId === undefined) { this.gemId = 0; }
        this.gemId = gemId;
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: VacuumGripperTwinAccessPolicy = new VacuumGripperTwinAccessPolicy();
        return ap.checkReadPermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async doAction(): Promise<SimpleResult<VacuumGripperTwin>> {
        const vacuumGripperTwin: (VacuumGripperTwin | null) = await FtdtManager.vacuumGripperTwinOpt(this.gemId);
        if ((vacuumGripperTwin != null)){
            return <any>(new SimpleResult().createFromObject(this.getId(), ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(vacuumGripperTwin), "ftdt.VacuumGripperTwin"));
        } else {
            return <any>(new SimpleResult().createFromLoadingState(this.getId(), LoadingState.EMPTY, "ftdt.VacuumGripperTwin"));
        }
    }

    public getNewlySubscribedGemIds(): Array<number> {
        return /* singleton */[this.gemId];
    }

    public getGemId(): number {
        return this.gemId;
    }
}
VacuumGripperTwin_get["__class"] = "ftdt.commands.VacuumGripperTwin_get";




import { VacuumGripperTwinAccessPolicy } from 'ftdt/VacuumGripperTwinAccessPolicy';


import { VacuumGripperTwin } from 'ftdt/VacuumGripperTwin';


import { FtdtManager } from 'ftdt/FtdtManager';

