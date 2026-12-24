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

export class Simulation_setCountMachines extends Command<void> {
    gemId: number;

    countMachines: number;

    public constructor(gemId: number, countMachines: number) {
        super("dtps.commands.Simulation_setCountMachines");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.countMachines === undefined) { this.countMachines = null; }
        this.gemId = gemId;
        this.countMachines = countMachines;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_countMachines to " + this.countMachines + " on simulation " + this.gemId, LogUtil.getLoggerName());
        const simulationOpt: (Simulation | null) = await DtpsManager.simulationOpt(this.gemId);
        if ((simulationOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simulationOpt).setCountMachines$java_lang_Integer$umlp_backendrte_common_NotificationScope(this.countMachines, NotificationScope.LOCAL);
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

    public getCountMachines(): number {
        return this.countMachines;
    }
}
Simulation_setCountMachines["__class"] = "dtps.commands.Simulation_setCountMachines";




import { SimulationAccessPolicy } from 'dtps/SimulationAccessPolicy';


import { Simulation } from 'dtps/Simulation';


import { DtpsManager } from 'dtps/DtpsManager';

