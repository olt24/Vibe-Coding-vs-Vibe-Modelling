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

export class Simulation_setTotalConsumption extends Command<void> {
    gemId: number;

    totalConsumption: number;

    public constructor(gemId: number, totalConsumption: number) {
        super("dtps.commands.Simulation_setTotalConsumption");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.totalConsumption === undefined) { this.totalConsumption = null; }
        this.gemId = gemId;
        this.totalConsumption = totalConsumption;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_totalConsumption to " + this.totalConsumption + " on simulation " + this.gemId, LogUtil.getLoggerName());
        const simulationOpt: (Simulation | null) = await DtpsManager.simulationOpt(this.gemId);
        if ((simulationOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simulationOpt).setTotalConsumption$java_lang_Integer$umlp_backendrte_common_NotificationScope(this.totalConsumption, NotificationScope.LOCAL);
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

    public getTotalConsumption(): number {
        return this.totalConsumption;
    }
}
Simulation_setTotalConsumption["__class"] = "dtps.commands.Simulation_setTotalConsumption";




import { SimulationAccessPolicy } from 'dtps/SimulationAccessPolicy';


import { Simulation } from 'dtps/Simulation';


import { DtpsManager } from 'dtps/DtpsManager';

