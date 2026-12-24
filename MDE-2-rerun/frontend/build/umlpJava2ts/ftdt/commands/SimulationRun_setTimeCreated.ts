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

export class SimulationRun_setTimeCreated extends Command<void> {
    gemId: number;

    timeCreated: Date;

    public constructor(gemId: number, timeCreated: Date) {
        super("ftdt.commands.SimulationRun_setTimeCreated");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.timeCreated === undefined) { this.timeCreated = null; }
        this.gemId = gemId;
        this.timeCreated = timeCreated;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_timeCreated to " + this.timeCreated + " on simulationRun " + this.gemId, LogUtil.getLoggerName());
        const simulationRunOpt: (SimulationRun | null) = await FtdtManager.simulationRunOpt(this.gemId);
        if ((simulationRunOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simulationRunOpt).setTimeCreated$java_time_LocalDateTime$umlp_backendrte_common_NotificationScope(this.timeCreated, NotificationScope.LOCAL);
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

    public getTimeCreated(): Date {
        return this.timeCreated;
    }
}
SimulationRun_setTimeCreated["__class"] = "ftdt.commands.SimulationRun_setTimeCreated";




import { SimulationRunAccessPolicy } from 'ftdt/SimulationRunAccessPolicy';


import { SimulationRun } from 'ftdt/SimulationRun';


import { FtdtManager } from 'ftdt/FtdtManager';

