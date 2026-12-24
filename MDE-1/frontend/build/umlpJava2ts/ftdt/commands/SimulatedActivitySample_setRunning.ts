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

export class SimulatedActivitySample_setRunning extends Command<void> {
    gemId: number;

    running: boolean;

    public constructor(gemId: number, running: boolean) {
        super("ftdt.commands.SimulatedActivitySample_setRunning");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.running === undefined) { this.running = null; }
        this.gemId = gemId;
        this.running = running;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_running to " + this.running + " on simulatedActivitySample " + this.gemId, LogUtil.getLoggerName());
        const simulatedActivitySampleOpt: (SimulatedActivitySample | null) = await FtdtManager.simulatedActivitySampleOpt(this.gemId);
        if ((simulatedActivitySampleOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simulatedActivitySampleOpt).setRunning$java_lang_Boolean$umlp_backendrte_common_NotificationScope(this.running, NotificationScope.LOCAL);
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

    public isRunning(): boolean {
        return this.running;
    }
}
SimulatedActivitySample_setRunning["__class"] = "ftdt.commands.SimulatedActivitySample_setRunning";




import { SimulatedActivitySampleAccessPolicy } from 'ftdt/SimulatedActivitySampleAccessPolicy';


import { SimulatedActivitySample } from 'ftdt/SimulatedActivitySample';


import { FtdtManager } from 'ftdt/FtdtManager';

