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

export class SimulationRun_setVectorMConveyorBelt01 extends Command<void> {
    gemId: number;

    vectorMConveyorBelt01: number;

    public constructor(gemId: number, vectorMConveyorBelt01: number) {
        super("ftdt.commands.SimulationRun_setVectorMConveyorBelt01");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.vectorMConveyorBelt01 === undefined) { this.vectorMConveyorBelt01 = null; }
        this.gemId = gemId;
        this.vectorMConveyorBelt01 = vectorMConveyorBelt01;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_vectorMConveyorBelt01 to " + this.vectorMConveyorBelt01 + " on simulationRun " + this.gemId, LogUtil.getLoggerName());
        const simulationRunOpt: (SimulationRun | null) = await FtdtManager.simulationRunOpt(this.gemId);
        if ((simulationRunOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simulationRunOpt).setVectorMConveyorBelt01$java_lang_Double$umlp_backendrte_common_NotificationScope(this.vectorMConveyorBelt01, NotificationScope.LOCAL);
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

    public getVectorMConveyorBelt01(): number {
        return this.vectorMConveyorBelt01;
    }
}
SimulationRun_setVectorMConveyorBelt01["__class"] = "ftdt.commands.SimulationRun_setVectorMConveyorBelt01";




import { SimulationRunAccessPolicy } from 'ftdt/SimulationRunAccessPolicy';


import { SimulationRun } from 'ftdt/SimulationRun';


import { FtdtManager } from 'ftdt/FtdtManager';

