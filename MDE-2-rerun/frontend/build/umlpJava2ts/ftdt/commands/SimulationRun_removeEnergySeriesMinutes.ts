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

export class SimulationRun_removeEnergySeriesMinutes extends Command<void> {
    gemId: number;

    energySeriesMinutes: number;

    indexInList: number;

    public constructor(gemId: number, energySeriesMinutes: number, indexInList: number) {
        super("ftdt.commands.SimulationRun_removeEnergySeriesMinutes");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.energySeriesMinutes === undefined) { this.energySeriesMinutes = null; }
        if (this.indexInList === undefined) { this.indexInList = 0; }
        this.gemId = gemId;
        this.energySeriesMinutes = energySeriesMinutes;
        this.indexInList = indexInList;
    }

    public async doAction(): Promise<StatusResult> {
        const simulationRunOpt: (SimulationRun | null) = await FtdtManager.simulationRunOpt(this.gemId);
        if ((simulationRunOpt == null)){
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
        await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simulationRunOpt).removeEnergySeriesMinutes$int$umlp_backendrte_common_NotificationScope(this.indexInList, NotificationScope.LOCAL);
        return StatusResult.ok(this.getId());
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimulationRunAccessPolicy = new SimulationRunAccessPolicy();
        return ap.checkDeletePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.getGemId()];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public getEnergySeriesMinutes(): number {
        return this.energySeriesMinutes;
    }

    public getIndexInList(): number {
        return this.indexInList;
    }
}
SimulationRun_removeEnergySeriesMinutes["__class"] = "ftdt.commands.SimulationRun_removeEnergySeriesMinutes";




import { SimulationRunAccessPolicy } from 'ftdt/SimulationRunAccessPolicy';


import { SimulationRun } from 'ftdt/SimulationRun';


import { FtdtManager } from 'ftdt/FtdtManager';

