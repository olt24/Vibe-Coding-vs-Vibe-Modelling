/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';

export class MonitoringMultiProcessing_subscribeManagerEvents extends Command<void> {
    public constructor() {
        super("dtps.commands.MonitoringMultiProcessing_subscribeManagerEvents");
    }

    public async doAction(): Promise<StatusResult> {
        CommandManager.subscribeToType(this.getParticipantId(), new MonitoringMultiProcessingFilter());
        return StatusResult.ok(this.getId());
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: MonitoringMultiProcessingAccessPolicy = new MonitoringMultiProcessingAccessPolicy();
        return ap.checkCreatePermission(this);
    }
}
MonitoringMultiProcessing_subscribeManagerEvents["__class"] = "dtps.commands.MonitoringMultiProcessing_subscribeManagerEvents";




import { MonitoringMultiProcessingFilter } from 'dtps/commands/MonitoringMultiProcessingFilter';


import { MonitoringMultiProcessingAccessPolicy } from 'dtps/MonitoringMultiProcessingAccessPolicy';

