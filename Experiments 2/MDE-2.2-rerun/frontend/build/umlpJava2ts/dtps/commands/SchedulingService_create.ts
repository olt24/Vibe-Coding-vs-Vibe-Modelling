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

export class SchedulingService_create extends Command<void> {
    schedulingService: SchedulingService;

    public constructor(schedulingService: SchedulingService) {
        super("dtps.commands.SchedulingService_create");
        if (this.schedulingService === undefined) { this.schedulingService = null; }
        this.schedulingService = schedulingService;
    }

    public async doAction(): Promise<StatusResult> {
        DtpsManager.addWithScopeSchedulingService(this.schedulingService, NotificationScope.LOCAL);
        return StatusResult.ok(this.getId());
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SchedulingServiceAccessPolicy = new SchedulingServiceAccessPolicy();
        return ap.checkCreatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.schedulingService.getGemId()];
    }

    public getSchedulingService(): SchedulingService {
        return this.schedulingService;
    }
}
SchedulingService_create["__class"] = "dtps.commands.SchedulingService_create";




import { SchedulingServiceAccessPolicy } from 'dtps/SchedulingServiceAccessPolicy';


import { SchedulingService } from 'dtps/SchedulingService';


import { DtpsManager } from 'dtps/DtpsManager';

