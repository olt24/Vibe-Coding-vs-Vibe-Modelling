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

export class SimulationRun_setTotalEnergy extends Command<void> {
    gemId: number;

    totalEnergy: number;

    public constructor(gemId: number, totalEnergy: number) {
        super("ftdt.commands.SimulationRun_setTotalEnergy");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.totalEnergy === undefined) { this.totalEnergy = null; }
        this.gemId = gemId;
        this.totalEnergy = totalEnergy;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_totalEnergy to " + this.totalEnergy + " on simulationRun " + this.gemId, LogUtil.getLoggerName());
        const simulationRunOpt: (SimulationRun | null) = await FtdtManager.simulationRunOpt(this.gemId);
        if ((simulationRunOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simulationRunOpt).setTotalEnergy$java_lang_Double$umlp_backendrte_common_NotificationScope(this.totalEnergy, NotificationScope.LOCAL);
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

    public getTotalEnergy(): number {
        return this.totalEnergy;
    }
}
SimulationRun_setTotalEnergy["__class"] = "ftdt.commands.SimulationRun_setTotalEnergy";




import { SimulationRunAccessPolicy } from 'ftdt/SimulationRunAccessPolicy';


import { SimulationRun } from 'ftdt/SimulationRun';


import { FtdtManager } from 'ftdt/FtdtManager';

