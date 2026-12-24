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

export class Simulation_setMachineKeys extends Command<void> {
    gemId: number;

    machineKeys: string;

    public constructor(gemId: number, machineKeys: string) {
        super("dtps.commands.Simulation_setMachineKeys");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.machineKeys === undefined) { this.machineKeys = null; }
        this.gemId = gemId;
        this.machineKeys = machineKeys;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_machineKeys to " + this.machineKeys + " on simulation " + this.gemId, LogUtil.getLoggerName());
        const simulationOpt: (Simulation | null) = await DtpsManager.simulationOpt(this.gemId);
        if ((simulationOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simulationOpt).setMachineKeys$java_lang_String$umlp_backendrte_common_NotificationScope(this.machineKeys, NotificationScope.LOCAL);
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

    public getMachineKeys(): string {
        return this.machineKeys;
    }
}
Simulation_setMachineKeys["__class"] = "dtps.commands.Simulation_setMachineKeys";




import { SimulationAccessPolicy } from 'dtps/SimulationAccessPolicy';


import { Simulation } from 'dtps/Simulation';


import { DtpsManager } from 'dtps/DtpsManager';

