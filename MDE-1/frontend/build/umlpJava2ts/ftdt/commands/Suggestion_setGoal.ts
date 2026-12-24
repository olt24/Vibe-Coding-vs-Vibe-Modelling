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

export class Suggestion_setGoal extends Command<void> {
    gemId: number;

    goal: Goal;

    public constructor(gemId: number, goal: Goal) {
        super("ftdt.commands.Suggestion_setGoal");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.goal === undefined) { this.goal = null; }
        this.gemId = gemId;
        this.goal = goal;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_goal to " + this.goal + " on suggestion " + this.gemId, LogUtil.getLoggerName());
        const suggestionOpt: (Suggestion | null) = await FtdtManager.suggestionOpt(this.gemId);
        if ((suggestionOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(suggestionOpt).setGoal$ftdt_Goal$umlp_backendrte_common_NotificationScope(this.goal, NotificationScope.LOCAL);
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

    public getGoal(): Goal {
        return this.goal;
    }
}
Suggestion_setGoal["__class"] = "ftdt.commands.Suggestion_setGoal";




import { SuggestionAccessPolicy } from 'ftdt/SuggestionAccessPolicy';


import { Suggestion } from 'ftdt/Suggestion';


import { Goal } from 'ftdt/Goal';


import { FtdtManager } from 'ftdt/FtdtManager';

