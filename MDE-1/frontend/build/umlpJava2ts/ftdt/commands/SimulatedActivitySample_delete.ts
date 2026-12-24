/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class SimulatedActivitySample_delete extends Command<void> {
    /*private*/ gemId: number;

    public constructor(gemId: number) {
        super("ftdt.commands.SimulatedActivitySample_delete");
        if (this.gemId === undefined) { this.gemId = 0; }
        this.gemId = gemId;
    }

    public async doAction(): Promise<StatusResult> {
        if (await FtdtManager.deleteSimulatedActivitySample$java_lang_Long$umlp_backendrte_common_NotificationScope(this.gemId, NotificationScope.LOCAL)){
            return StatusResult.ok(this.getId());
        } else {
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimulatedActivitySampleAccessPolicy = new SimulatedActivitySampleAccessPolicy();
        return ap.checkDeletePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.gemId];
    }

    public getGemId(): number {
        return this.gemId;
    }
}
SimulatedActivitySample_delete["__class"] = "ftdt.commands.SimulatedActivitySample_delete";




import { SimulatedActivitySampleAccessPolicy } from 'ftdt/SimulatedActivitySampleAccessPolicy';


import { SimulatedActivitySample } from 'ftdt/SimulatedActivitySample';


import { FtdtManager } from 'ftdt/FtdtManager';

