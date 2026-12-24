/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';
import { ValidationResult } from '@umlp/commonj2ts';
import { GeneralErrorCollector } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { LogUtil } from '@umlp/commonj2ts';

export class Simulation_setSimulationId extends Command<void> {
    gemId: number;

    simulationId: string;

    public constructor(gemId: number, simulationId: string) {
        super("dtps.commands.Simulation_setSimulationId");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.simulationId === undefined) { this.simulationId = null; }
        this.gemId = gemId;
        this.simulationId = simulationId;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_simulationId to " + this.simulationId + " on simulation " + this.gemId, LogUtil.getLoggerName());
        const simulationOpt: (Simulation | null) = await DtpsManager.simulationOpt(this.gemId);
        if ((simulationOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simulationOpt).setSimulationId$java_lang_String$umlp_backendrte_common_NotificationScope(this.simulationId, NotificationScope.LOCAL);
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

    public getSimulationId(): string {
        return this.simulationId;
    }
}
Simulation_setSimulationId["__class"] = "dtps.commands.Simulation_setSimulationId";




import { SimulationAccessPolicy } from 'dtps/SimulationAccessPolicy';


import { Simulation } from 'dtps/Simulation';


import { DtpsManager } from 'dtps/DtpsManager';

