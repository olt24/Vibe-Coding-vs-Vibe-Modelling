/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';

export class MonitoringHighBay_subscribeManagerEvents extends Command<void> {
    public constructor() {
        super("dtps.commands.MonitoringHighBay_subscribeManagerEvents");
    }

    public async doAction(): Promise<StatusResult> {
        CommandManager.subscribeToType(this.getParticipantId(), new MonitoringHighBayFilter());
        return StatusResult.ok(this.getId());
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: MonitoringHighBayAccessPolicy = new MonitoringHighBayAccessPolicy();
        return ap.checkCreatePermission(this);
    }
}
MonitoringHighBay_subscribeManagerEvents["__class"] = "dtps.commands.MonitoringHighBay_subscribeManagerEvents";




import { MonitoringHighBayFilter } from 'dtps/commands/MonitoringHighBayFilter';


import { MonitoringHighBayAccessPolicy } from 'dtps/MonitoringHighBayAccessPolicy';

