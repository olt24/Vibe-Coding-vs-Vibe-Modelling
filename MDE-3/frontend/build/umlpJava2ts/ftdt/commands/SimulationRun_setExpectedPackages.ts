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

export class SimulationRun_setExpectedPackages extends Command<void> {
    gemId: number;

    expectedPackages: number;

    public constructor(gemId: number, expectedPackages: number) {
        super("ftdt.commands.SimulationRun_setExpectedPackages");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.expectedPackages === undefined) { this.expectedPackages = null; }
        this.gemId = gemId;
        this.expectedPackages = expectedPackages;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_expectedPackages to " + this.expectedPackages + " on simulationRun " + this.gemId, LogUtil.getLoggerName());
        const simulationRunOpt: (SimulationRun | null) = await FtdtManager.simulationRunOpt(this.gemId);
        if ((simulationRunOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simulationRunOpt).setExpectedPackages$java_lang_Integer$umlp_backendrte_common_NotificationScope(this.expectedPackages, NotificationScope.LOCAL);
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

    public getExpectedPackages(): number {
        return this.expectedPackages;
    }
}
SimulationRun_setExpectedPackages["__class"] = "ftdt.commands.SimulationRun_setExpectedPackages";




import { SimulationRunAccessPolicy } from 'ftdt/SimulationRunAccessPolicy';


import { SimulationRun } from 'ftdt/SimulationRun';


import { FtdtManager } from 'ftdt/FtdtManager';

