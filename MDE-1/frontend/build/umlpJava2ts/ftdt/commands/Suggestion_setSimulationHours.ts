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

export class Suggestion_setSimulationHours extends Command<void> {
    gemId: number;

    simulationHours: number;

    public constructor(gemId: number, simulationHours: number) {
        super("ftdt.commands.Suggestion_setSimulationHours");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.simulationHours === undefined) { this.simulationHours = null; }
        this.gemId = gemId;
        this.simulationHours = simulationHours;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_simulationHours to " + this.simulationHours + " on suggestion " + this.gemId, LogUtil.getLoggerName());
        const suggestionOpt: (Suggestion | null) = await FtdtManager.suggestionOpt(this.gemId);
        if ((suggestionOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(suggestionOpt).setSimulationHours$java_lang_Integer$umlp_backendrte_common_NotificationScope(this.simulationHours, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SuggestionAccessPolicy = new SuggestionAccessPolicy();
        return ap.checkUpdatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.getGemId()];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public getSimulationHours(): number {
        return this.simulationHours;
    }
}
Suggestion_setSimulationHours["__class"] = "ftdt.commands.Suggestion_setSimulationHours";




import { SuggestionAccessPolicy } from 'ftdt/SuggestionAccessPolicy';


import { Suggestion } from 'ftdt/Suggestion';


import { FtdtManager } from 'ftdt/FtdtManager';

