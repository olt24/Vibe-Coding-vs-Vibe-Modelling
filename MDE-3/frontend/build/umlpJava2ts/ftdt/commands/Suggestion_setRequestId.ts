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

export class Suggestion_setRequestId extends Command<void> {
    gemId: number;

    requestId: number;

    public constructor(gemId: number, requestId: number) {
        super("ftdt.commands.Suggestion_setRequestId");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.requestId === undefined) { this.requestId = null; }
        this.gemId = gemId;
        this.requestId = requestId;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_requestId to " + this.requestId + " on suggestion " + this.gemId, LogUtil.getLoggerName());
        const suggestionOpt: (Suggestion | null) = await FtdtManager.suggestionOpt(this.gemId);
        if ((suggestionOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(suggestionOpt).setRequestId$java_lang_Long$umlp_backendrte_common_NotificationScope(this.requestId, NotificationScope.LOCAL);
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

    public getRequestId(): number {
        return this.requestId;
    }
}
Suggestion_setRequestId["__class"] = "ftdt.commands.Suggestion_setRequestId";




import { SuggestionAccessPolicy } from 'ftdt/SuggestionAccessPolicy';


import { Suggestion } from 'ftdt/Suggestion';


import { FtdtManager } from 'ftdt/FtdtManager';

