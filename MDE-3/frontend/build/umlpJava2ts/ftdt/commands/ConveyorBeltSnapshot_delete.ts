/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class ConveyorBeltSnapshot_delete extends Command<void> {
    /*private*/ gemId: number;

    public constructor(gemId: number) {
        super("ftdt.commands.ConveyorBeltSnapshot_delete");
        if (this.gemId === undefined) { this.gemId = 0; }
        this.gemId = gemId;
    }

    public async doAction(): Promise<StatusResult> {
        if (await FtdtManager.deleteConveyorBeltSnapshot$java_lang_Long$umlp_backendrte_common_NotificationScope(this.gemId, NotificationScope.LOCAL)){
            return StatusResult.ok(this.getId());
        } else {
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: ConveyorBeltSnapshotAccessPolicy = new ConveyorBeltSnapshotAccessPolicy();
        return ap.checkDeletePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.gemId];
    }

    public getGemId(): number {
        return this.gemId;
    }
}
ConveyorBeltSnapshot_delete["__class"] = "ftdt.commands.ConveyorBeltSnapshot_delete";




import { FtdtManager } from 'ftdt/FtdtManager';


import { ConveyorBeltSnapshotAccessPolicy } from 'ftdt/ConveyorBeltSnapshotAccessPolicy';


import { ConveyorBeltSnapshot } from 'ftdt/ConveyorBeltSnapshot';

