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

export class Simulation_setAvgConsumption extends Command<void> {
    gemId: number;

    avgConsumption: number;

    public constructor(gemId: number, avgConsumption: number) {
        super("dtps.commands.Simulation_setAvgConsumption");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.avgConsumption === undefined) { this.avgConsumption = null; }
        this.gemId = gemId;
        this.avgConsumption = avgConsumption;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_avgConsumption to " + this.avgConsumption + " on simulation " + this.gemId, LogUtil.getLoggerName());
        const simulationOpt: (Simulation | null) = await DtpsManager.simulationOpt(this.gemId);
        if ((simulationOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simulationOpt).setAvgConsumption$java_lang_Integer$umlp_backendrte_common_NotificationScope(this.avgConsumption, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimulationAccessPolicy = new SimulationAccessPolicy();
        return ap.checkUpdatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.getGemId()];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public getAvgConsumption(): number {
        return this.avgConsumption;
    }
}
Simulation_setAvgConsumption["__class"] = "dtps.commands.Simulation_setAvgConsumption";




import { SimulationAccessPolicy } from 'dtps/SimulationAccessPolicy';


import { Simulation } from 'dtps/Simulation';


import { DtpsManager } from 'dtps/DtpsManager';

