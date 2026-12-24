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

export class MultiProcessingSnapshot_setState extends Command<void> {
    gemId: number;

    state: MachineState;

    public constructor(gemId: number, state: MachineState) {
        super("ftdt.commands.MultiProcessingSnapshot_setState");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.state === undefined) { this.state = null; }
        this.gemId = gemId;
        this.state = state;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_state to " + this.state + " on multiProcessingSnapshot " + this.gemId, LogUtil.getLoggerName());
        const multiProcessingSnapshotOpt: (MultiProcessingSnapshot | null) = await FtdtManager.multiProcessingSnapshotOpt(this.gemId);
        if ((multiProcessingSnapshotOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(multiProcessingSnapshotOpt).setState$ftdt_MachineState$umlp_backendrte_common_NotificationScope(this.state, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: MultiProcessingSnapshotAccessPolicy = new MultiProcessingSnapshotAccessPolicy();
        return ap.checkUpdatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.getGemId()];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public getState(): MachineState {
        return this.state;
    }
}
MultiProcessingSnapshot_setState["__class"] = "ftdt.commands.MultiProcessingSnapshot_setState";




import { MultiProcessingSnapshotAccessPolicy } from 'ftdt/MultiProcessingSnapshotAccessPolicy';


import { MultiProcessingSnapshot } from 'ftdt/MultiProcessingSnapshot';


import { MachineState } from 'ftdt/MachineState';


import { FtdtManager } from 'ftdt/FtdtManager';

