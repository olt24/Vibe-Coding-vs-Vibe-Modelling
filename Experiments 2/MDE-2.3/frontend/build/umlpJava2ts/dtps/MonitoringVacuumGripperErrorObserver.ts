/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export interface MonitoringVacuumGripperErrorObserver {
    notifyActVerticalUpInvalid(monitoringVacuumGripper: MonitoringVacuumGripper, msg: string);

    notifyActVerticalDownInvalid(monitoringVacuumGripper: MonitoringVacuumGripper, msg: string);

    notifyActRotRightInvalid(monitoringVacuumGripper: MonitoringVacuumGripper, msg: string);

    notifyActRotLeftInvalid(monitoringVacuumGripper: MonitoringVacuumGripper, msg: string);

    notifyActArmOutInvalid(monitoringVacuumGripper: MonitoringVacuumGripper, msg: string);

    notifyActArmInInvalid(monitoringVacuumGripper: MonitoringVacuumGripper, msg: string);

    notifyCompressorOnInvalid(monitoringVacuumGripper: MonitoringVacuumGripper, msg: string);

    notifyValveInvalid(monitoringVacuumGripper: MonitoringVacuumGripper, msg: string);

    notifyRotationInvalid(monitoringVacuumGripper: MonitoringVacuumGripper, msg: string);

    notifyHeightInvalid(monitoringVacuumGripper: MonitoringVacuumGripper, msg: string);

    notifyForwardInvalid(monitoringVacuumGripper: MonitoringVacuumGripper, msg: string);

    notifyNameInvalid(monitoringVacuumGripper: MonitoringVacuumGripper, msg: string);

    notifyDisplayNameInvalid(monitoringVacuumGripper: MonitoringVacuumGripper, msg: string);

    notifyMqttTopicInvalid(monitoringVacuumGripper: MonitoringVacuumGripper, msg: string);

    notifyStateInvalid(monitoringVacuumGripper: MonitoringVacuumGripper, msg: string);

    notifyTemperatureInvalid(monitoringVacuumGripper: MonitoringVacuumGripper, msg: string);

    notifyRpmInvalid(monitoringVacuumGripper: MonitoringVacuumGripper, msg: string);

    notifyCo2PerEventInvalid(monitoringVacuumGripper: MonitoringVacuumGripper, msg: string);

    notifyElectricityKwhPerEventInvalid(monitoringVacuumGripper: MonitoringVacuumGripper, msg: string);

    notifyLastMaintenanceInvalid(monitoringVacuumGripper: MonitoringVacuumGripper, msg: string);

    notifyMaintenanceDueInvalid(monitoringVacuumGripper: MonitoringVacuumGripper, msg: string);

    notifyRegistrationIndexInvalid(monitoringVacuumGripper: MonitoringVacuumGripper, msg: string);

    notifyLineIndexInvalid(monitoringVacuumGripper: MonitoringVacuumGripper, msg: string);
}



import { MonitoringVacuumGripper } from 'dtps/MonitoringVacuumGripper';

