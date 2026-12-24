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

export class SimulatedActivitySample_setMachineName extends Command<void> {
    gemId: number;

    machineName: string;

    public constructor(gemId: number, machineName: string) {
        super("ftdt.commands.SimulatedActivitySample_setMachineName");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.machineName === undefined) { this.machineName = null; }
        this.gemId = gemId;
        this.machineName = machineName;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_machineName to " + this.machineName + " on simulatedActivitySample " + this.gemId, LogUtil.getLoggerName());
        const simulatedActivitySampleOpt: (SimulatedActivitySample | null) = await FtdtManager.simulatedActivitySampleOpt(this.gemId);
        if ((simulatedActivitySampleOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simulatedActivitySampleOpt).setMachineName$java_lang_String$umlp_backendrte_common_NotificationScope(this.machineName, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimulatedActivitySampleAccessPolicy = new SimulatedActivitySampleAccessPolicy();
        return ap.checkUpdatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.getGemId()];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public getMachineName(): string {
        return this.machineName;
    }
}
SimulatedActivitySample_setMachineName["__class"] = "ftdt.commands.SimulatedActivitySample_setMachineName";




import { SimulatedActivitySampleAccessPolicy } from 'ftdt/SimulatedActivitySampleAccessPolicy';


import { SimulatedActivitySample } from 'ftdt/SimulatedActivitySample';


import { FtdtManager } from 'ftdt/FtdtManager';

