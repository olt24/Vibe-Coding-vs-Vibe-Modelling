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

export class SimulationService_setCompletedPackages extends Command<void> {
    gemId: number;

    completedPackages: number;

    public constructor(gemId: number, completedPackages: number) {
        super("ftdt.commands.SimulationService_setCompletedPackages");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.completedPackages === undefined) { this.completedPackages = null; }
        this.gemId = gemId;
        this.completedPackages = completedPackages;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_completedPackages to " + this.completedPackages + " on simulationService " + this.gemId, LogUtil.getLoggerName());
        const simulationServiceOpt: (SimulationService | null) = await FtdtManager.simulationServiceOpt(this.gemId);
        if ((simulationServiceOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simulationServiceOpt).setCompletedPackages$java_lang_Integer$umlp_backendrte_common_NotificationScope(this.completedPackages, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimulationServiceAccessPolicy = new SimulationServiceAccessPolicy();
        return ap.checkUpdatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.getGemId()];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public getCompletedPackages(): number {
        return this.completedPackages;
    }
}
SimulationService_setCompletedPackages["__class"] = "ftdt.commands.SimulationService_setCompletedPackages";




import { SimulationServiceAccessPolicy } from 'ftdt/SimulationServiceAccessPolicy';


import { SimulationService } from 'ftdt/SimulationService';


import { FtdtManager } from 'ftdt/FtdtManager';

