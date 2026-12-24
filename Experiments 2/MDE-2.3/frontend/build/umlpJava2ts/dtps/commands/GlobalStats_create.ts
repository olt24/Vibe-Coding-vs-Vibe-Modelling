/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';
import { ValidationResult } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { ValidationMessage } from '@umlp/commonj2ts';
import { ValidationStatus } from '@umlp/commonj2ts';

export class GlobalStats_create extends Command<void> {
    globalStats: GlobalStats;

    public constructor(globalStats: GlobalStats) {
        super("dtps.commands.GlobalStats_create");
        if (this.globalStats === undefined) { this.globalStats = null; }
        this.globalStats = globalStats;
    }

    public async doAction(): Promise<StatusResult> {
        await DtpsManager.addWithScopeGlobalStats(this.globalStats, NotificationScope.LOCAL);
        return StatusResult.ok(this.getId());
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: GlobalStatsAccessPolicy = new GlobalStatsAccessPolicy();
        return ap.checkCreatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.globalStats.getGemId()];
    }

    public getGlobalStats(): GlobalStats {
        return this.globalStats;
    }
}
GlobalStats_create["__class"] = "dtps.commands.GlobalStats_create";




import { GlobalStatsAccessPolicy } from 'dtps/GlobalStatsAccessPolicy';


import { GlobalStats } from 'dtps/GlobalStats';


import { DtpsManager } from 'dtps/DtpsManager';

