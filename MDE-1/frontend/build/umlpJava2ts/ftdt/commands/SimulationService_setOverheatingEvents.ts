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

export class SimulationService_setOverheatingEvents extends Command<void> {
    gemId: number;

    overheatingEvents: number;

    public constructor(gemId: number, overheatingEvents: number) {
        super("ftdt.commands.SimulationService_setOverheatingEvents");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.overheatingEvents === undefined) { this.overheatingEvents = null; }
        this.gemId = gemId;
        this.overheatingEvents = overheatingEvents;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_overheatingEvents to " + this.overheatingEvents + " on simulationService " + this.gemId, LogUtil.getLoggerName());
        const simulationServiceOpt: (SimulationService | null) = await FtdtManager.simulationServiceOpt(this.gemId);
        if ((simulationServiceOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simulationServiceOpt).setOverheatingEvents$java_lang_Integer$umlp_backendrte_common_NotificationScope(this.overheatingEvents, NotificationScope.LOCAL);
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

    public getOverheatingEvents(): number {
        return this.overheatingEvents;
    }
}
SimulationService_setOverheatingEvents["__class"] = "ftdt.commands.SimulationService_setOverheatingEvents";




import { SimulationServiceAccessPolicy } from 'ftdt/SimulationServiceAccessPolicy';


import { SimulationService } from 'ftdt/SimulationService';


import { FtdtManager } from 'ftdt/FtdtManager';

