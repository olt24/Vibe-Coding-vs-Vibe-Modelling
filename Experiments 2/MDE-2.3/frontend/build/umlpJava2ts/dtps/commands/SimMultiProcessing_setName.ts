/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';
import { ValidationResult } from '@umlp/commonj2ts';
import { GeneralErrorCollector } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { LogUtil } from '@umlp/commonj2ts';

export class SimMultiProcessing_setName extends Command<void> {
    gemId: number;

    name: string;

    public constructor(gemId: number, name: string) {
        super("dtps.commands.SimMultiProcessing_setName");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.name === undefined) { this.name = null; }
        this.gemId = gemId;
        this.name = name;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_name to " + this.name + " on simMultiProcessing " + this.gemId, LogUtil.getLoggerName());
        const simMultiProcessingOpt: (SimMultiProcessing | null) = await DtpsManager.simMultiProcessingOpt(this.gemId);
        if ((simMultiProcessingOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simMultiProcessingOpt).setName$java_lang_String$umlp_backendrte_common_NotificationScope(this.name, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimMultiProcessingAccessPolicy = new SimMultiProcessingAccessPolicy();
        return ap.checkUpdatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.getGemId()];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public getName(): string {
        return this.name;
    }
}
SimMultiProcessing_setName["__class"] = "dtps.commands.SimMultiProcessing_setName";




import { SimMultiProcessingAccessPolicy } from 'dtps/SimMultiProcessingAccessPolicy';


import { SimMultiProcessing } from 'dtps/SimMultiProcessing';


import { DtpsManager } from 'dtps/DtpsManager';

