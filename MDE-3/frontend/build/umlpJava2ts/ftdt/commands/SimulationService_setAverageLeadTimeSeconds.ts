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

export class SimulationService_setAverageLeadTimeSeconds extends Command<void> {
    gemId: number;

    averageLeadTimeSeconds: number;

    public constructor(gemId: number, averageLeadTimeSeconds: number) {
        super("ftdt.commands.SimulationService_setAverageLeadTimeSeconds");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.averageLeadTimeSeconds === undefined) { this.averageLeadTimeSeconds = null; }
        this.gemId = gemId;
        this.averageLeadTimeSeconds = averageLeadTimeSeconds;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_averageLeadTimeSeconds to " + this.averageLeadTimeSeconds + " on simulationService " + this.gemId, LogUtil.getLoggerName());
        const simulationServiceOpt: (SimulationService | null) = await FtdtManager.simulationServiceOpt(this.gemId);
        if ((simulationServiceOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simulationServiceOpt).setAverageLeadTimeSeconds$java_lang_Double$umlp_backendrte_common_NotificationScope(this.averageLeadTimeSeconds, NotificationScope.LOCAL);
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

    public getAverageLeadTimeSeconds(): number {
        return this.averageLeadTimeSeconds;
    }
}
SimulationService_setAverageLeadTimeSeconds["__class"] = "ftdt.commands.SimulationService_setAverageLeadTimeSeconds";




import { SimulationServiceAccessPolicy } from 'ftdt/SimulationServiceAccessPolicy';


import { SimulationService } from 'ftdt/SimulationService';


import { FtdtManager } from 'ftdt/FtdtManager';

