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

export class SimulationRun_addPackagesPerHour extends Command<void> {
    gemId: number;

    packagesPerHour: number;

    indexInList: number;

    public constructor(gemId: number, packagesPerHour: number, indexInList: number) {
        super("ftdt.commands.SimulationRun_addPackagesPerHour");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.packagesPerHour === undefined) { this.packagesPerHour = null; }
        if (this.indexInList === undefined) { this.indexInList = 0; }
        this.gemId = gemId;
        this.packagesPerHour = packagesPerHour;
        this.indexInList = indexInList;
    }

    public async doAction(): Promise<StatusResult> {
        const simulationRunOpt: (SimulationRun | null) = await FtdtManager.simulationRunOpt(this.gemId);
        if ((simulationRunOpt == null)){
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
        await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simulationRunOpt).addPackagesPerHour$int$java_lang_Integer$umlp_backendrte_common_NotificationScope(this.indexInList, this.packagesPerHour, NotificationScope.LOCAL);
        return StatusResult.ok(this.getId());
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimulationRunAccessPolicy = new SimulationRunAccessPolicy();
        return ap.checkCreatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.getGemId()];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public getPackagesPerHour(): number {
        return this.packagesPerHour;
    }

    public getIndexInList(): number {
        return this.indexInList;
    }
}
SimulationRun_addPackagesPerHour["__class"] = "ftdt.commands.SimulationRun_addPackagesPerHour";




import { SimulationRunAccessPolicy } from 'ftdt/SimulationRunAccessPolicy';


import { SimulationRun } from 'ftdt/SimulationRun';


import { FtdtManager } from 'ftdt/FtdtManager';

