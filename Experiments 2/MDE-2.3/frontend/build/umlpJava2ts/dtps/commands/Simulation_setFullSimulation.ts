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

export class Simulation_setFullSimulation extends Command<void> {
    gemId: number;

    fullSimulation: boolean;

    public constructor(gemId: number, fullSimulation: boolean) {
        super("dtps.commands.Simulation_setFullSimulation");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.fullSimulation === undefined) { this.fullSimulation = null; }
        this.gemId = gemId;
        this.fullSimulation = fullSimulation;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_fullSimulation to " + this.fullSimulation + " on simulation " + this.gemId, LogUtil.getLoggerName());
        const simulationOpt: (Simulation | null) = await DtpsManager.simulationOpt(this.gemId);
        if ((simulationOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simulationOpt).setFullSimulation$java_lang_Boolean$umlp_backendrte_common_NotificationScope(this.fullSimulation, NotificationScope.LOCAL);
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

    public isFullSimulation(): boolean {
        return this.fullSimulation;
    }
}
Simulation_setFullSimulation["__class"] = "dtps.commands.Simulation_setFullSimulation";




import { SimulationAccessPolicy } from 'dtps/SimulationAccessPolicy';


import { Simulation } from 'dtps/Simulation';


import { DtpsManager } from 'dtps/DtpsManager';

