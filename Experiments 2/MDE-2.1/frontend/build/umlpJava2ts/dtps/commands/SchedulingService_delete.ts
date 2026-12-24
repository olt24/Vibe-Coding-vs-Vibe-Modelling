/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class SchedulingService_delete extends Command<void> {
    /*private*/ gemId: number;

    public constructor(gemId: number) {
        super("dtps.commands.SchedulingService_delete");
        if (this.gemId === undefined) { this.gemId = 0; }
        this.gemId = gemId;
    }

    public async doAction(): Promise<StatusResult> {
        if (DtpsManager.deleteSchedulingService(this.gemId, NotificationScope.LOCAL)){
            return StatusResult.ok(this.getId());
        } else {
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SchedulingServiceAccessPolicy = new SchedulingServiceAccessPolicy();
        return ap.checkDeletePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.gemId];
    }

    public getGemId(): number {
        return this.gemId;
    }
}
SchedulingService_delete["__class"] = "dtps.commands.SchedulingService_delete";




import { SchedulingServiceAccessPolicy } from 'dtps/SchedulingServiceAccessPolicy';


import { SchedulingService } from 'dtps/SchedulingService';


import { DtpsManager } from 'dtps/DtpsManager';

