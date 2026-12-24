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

export class Suggestion_addMachinePowerMultipliers extends Command<void> {
    gemId: number;

    machinePowerMultipliers: number;

    indexInList: number;

    public constructor(gemId: number, machinePowerMultipliers: number, indexInList: number) {
        super("ftdt.commands.Suggestion_addMachinePowerMultipliers");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.machinePowerMultipliers === undefined) { this.machinePowerMultipliers = null; }
        if (this.indexInList === undefined) { this.indexInList = 0; }
        this.gemId = gemId;
        this.machinePowerMultipliers = machinePowerMultipliers;
        this.indexInList = indexInList;
    }

    public async doAction(): Promise<StatusResult> {
        const suggestionOpt: (Suggestion | null) = await FtdtManager.suggestionOpt(this.gemId);
        if ((suggestionOpt == null)){
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
        await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(suggestionOpt).addMachinePowerMultipliers$int$java_lang_Double$umlp_backendrte_common_NotificationScope(this.indexInList, this.machinePowerMultipliers, NotificationScope.LOCAL);
        return StatusResult.ok(this.getId());
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SuggestionAccessPolicy = new SuggestionAccessPolicy();
        return ap.checkCreatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.getGemId()];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public getMachinePowerMultipliers(): number {
        return this.machinePowerMultipliers;
    }

    public getIndexInList(): number {
        return this.indexInList;
    }
}
Suggestion_addMachinePowerMultipliers["__class"] = "ftdt.commands.Suggestion_addMachinePowerMultipliers";




import { SuggestionAccessPolicy } from 'ftdt/SuggestionAccessPolicy';


import { Suggestion } from 'ftdt/Suggestion';


import { FtdtManager } from 'ftdt/FtdtManager';

