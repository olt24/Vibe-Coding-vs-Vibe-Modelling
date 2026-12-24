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

export class MonitoringVacuumGripper_setMqttTopic extends Command<void> {
    gemId: number;

    mqttTopic: string;

    public constructor(gemId: number, mqttTopic: string) {
        super("dtps.commands.MonitoringVacuumGripper_setMqttTopic");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.mqttTopic === undefined) { this.mqttTopic = null; }
        this.gemId = gemId;
        this.mqttTopic = mqttTopic;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_mqttTopic to " + this.mqttTopic + " on monitoringVacuumGripper " + this.gemId, LogUtil.getLoggerName());
        const monitoringVacuumGripperOpt: (MonitoringVacuumGripper | null) = await DtpsManager.monitoringVacuumGripperOpt(this.gemId);
        if ((monitoringVacuumGripperOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(monitoringVacuumGripperOpt).setMqttTopic$java_lang_String$umlp_backendrte_common_NotificationScope(this.mqttTopic, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: MonitoringVacuumGripperAccessPolicy = new MonitoringVacuumGripperAccessPolicy();
        return ap.checkUpdatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.getGemId()];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public getMqttTopic(): string {
        return this.mqttTopic;
    }
}
MonitoringVacuumGripper_setMqttTopic["__class"] = "dtps.commands.MonitoringVacuumGripper_setMqttTopic";




import { MonitoringVacuumGripperAccessPolicy } from 'dtps/MonitoringVacuumGripperAccessPolicy';


import { MonitoringVacuumGripper } from 'dtps/MonitoringVacuumGripper';


import { DtpsManager } from 'dtps/DtpsManager';

