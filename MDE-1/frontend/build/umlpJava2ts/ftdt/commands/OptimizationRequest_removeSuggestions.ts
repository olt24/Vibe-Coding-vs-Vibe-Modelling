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

export class OptimizationRequest_removeSuggestions extends Command<void> {
    gemId: number;

    suggestionsGemId: number;

    indexInList: number;

    public constructor(gemId: number, suggestionsGemId: number, indexInList: number) {
        super("ftdt.commands.OptimizationRequest_removeSuggestions");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.suggestionsGemId === undefined) { this.suggestionsGemId = 0; }
        if (this.indexInList === undefined) { this.indexInList = 0; }
        this.gemId = gemId;
        this.suggestionsGemId = suggestionsGemId;
        this.indexInList = indexInList;
    }

    public async doAction(): Promise<StatusResult> {
        const optimizationRequestOpt: (OptimizationRequest | null) = await FtdtManager.optimizationRequestOpt(this.gemId);
        if ((optimizationRequestOpt == null)){
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
        await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optimizationRequestOpt).removeSuggestionsByIdSure(this.suggestionsGemId);
        return StatusResult.ok(this.getId());
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: OptimizationRequestAccessPolicy = new OptimizationRequestAccessPolicy();
        return ap.checkDeletePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.getGemId(), this.suggestionsGemId];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public getSuggestionsGemId(): number {
        return this.suggestionsGemId;
    }

    public getIndexInList(): number {
        return this.indexInList;
    }
}
OptimizationRequest_removeSuggestions["__class"] = "ftdt.commands.OptimizationRequest_removeSuggestions";




import { OptimizationRequestAccessPolicy } from 'ftdt/OptimizationRequestAccessPolicy';


import { OptimizationRequest } from 'ftdt/OptimizationRequest';


import { FtdtManager } from 'ftdt/FtdtManager';

