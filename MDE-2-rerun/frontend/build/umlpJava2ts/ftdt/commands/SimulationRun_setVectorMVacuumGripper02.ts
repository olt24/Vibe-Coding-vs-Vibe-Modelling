/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';
import { ValidationResult } from '@umlp/commonj2ts';
import { GeneralErrorCollector } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { LogUtil } from '@umlp/commonj2ts';

export class SimulationRun_setVectorMVacuumGripper02 extends Command<void> {
    gemId: number;

    vectorMVacuumGripper02: number;

    public constructor(gemId: number, vectorMVacuumGripper02: number) {
        super("ftdt.commands.SimulationRun_setVectorMVacuumGripper02");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.vectorMVacuumGripper02 === undefined) { this.vectorMVacuumGripper02 = null; }
        this.gemId = gemId;
        this.vectorMVacuumGripper02 = vectorMVacuumGripper02;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_vectorMVacuumGripper02 to " + this.vectorMVacuumGripper02 + " on simulationRun " + this.gemId, LogUtil.getLoggerName());
        const simulationRunOpt: (SimulationRun | null) = await FtdtManager.simulationRunOpt(this.gemId);
        if ((simulationRunOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simulationRunOpt).setVectorMVacuumGripper02$java_lang_Double$umlp_backendrte_common_NotificationScope(this.vectorMVacuumGripper02, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimulationRunAccessPolicy = new SimulationRunAccessPolicy();
        return ap.checkUpdatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.getGemId()];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public getVectorMVacuumGripper02(): number {
        return this.vectorMVacuumGripper02;
    }
}
SimulationRun_setVectorMVacuumGripper02["__class"] = "ftdt.commands.SimulationRun_setVectorMVacuumGripper02";




import { SimulationRunAccessPolicy } from 'ftdt/SimulationRunAccessPolicy';


import { SimulationRun } from 'ftdt/SimulationRun';


import { FtdtManager } from 'ftdt/FtdtManager';

