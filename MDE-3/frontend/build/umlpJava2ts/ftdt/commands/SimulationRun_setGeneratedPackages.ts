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

export class SimulationRun_setGeneratedPackages extends Command<void> {
    gemId: number;

    generatedPackages: number;

    public constructor(gemId: number, generatedPackages: number) {
        super("ftdt.commands.SimulationRun_setGeneratedPackages");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.generatedPackages === undefined) { this.generatedPackages = null; }
        this.gemId = gemId;
        this.generatedPackages = generatedPackages;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_generatedPackages to " + this.generatedPackages + " on simulationRun " + this.gemId, LogUtil.getLoggerName());
        const simulationRunOpt: (SimulationRun | null) = await FtdtManager.simulationRunOpt(this.gemId);
        if ((simulationRunOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simulationRunOpt).setGeneratedPackages$java_lang_Integer$umlp_backendrte_common_NotificationScope(this.generatedPackages, NotificationScope.LOCAL);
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

    public getGeneratedPackages(): number {
        return this.generatedPackages;
    }
}
SimulationRun_setGeneratedPackages["__class"] = "ftdt.commands.SimulationRun_setGeneratedPackages";




import { SimulationRunAccessPolicy } from 'ftdt/SimulationRunAccessPolicy';


import { SimulationRun } from 'ftdt/SimulationRun';


import { FtdtManager } from 'ftdt/FtdtManager';

